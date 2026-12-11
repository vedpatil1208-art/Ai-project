import Database from 'better-sqlite3';
import path from 'node:path';
import type {
  DashboardStats,
  ExecutionMode,
  ProposalInput,
  ProposalSections,
  ResearchType,
  SavedProposal,
  Stage1Output,
  Stage2Output,
  Stage3Output,
  ValidationCheckResult,
  ValidationReport,
  ValidationStatus,
} from '../src/types/research.ts';

const DB_PATH = path.resolve(process.cwd(), 'researchmate.db');

let dbInstance: Database.Database | null = null;

export function getDb(): Database.Database {
  if (dbInstance) {
    return dbInstance;
  }

  const db = new Database(DB_PATH);
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');

  db.exec(`
    CREATE TABLE IF NOT EXISTS proposals (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      domain TEXT NOT NULL,
      research_type TEXT NOT NULL,
      input_json TEXT NOT NULL,
      stage1_json TEXT NOT NULL,
      stage2_json TEXT NOT NULL,
      stage3_json TEXT NOT NULL,
      sections_json TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS validations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      proposal_id INTEGER NOT NULL,
      overall_score INTEGER NOT NULL,
      status TEXT NOT NULL,
      checks_json TEXT NOT NULL,
      passed_checks_json TEXT NOT NULL,
      issues_identified_json TEXT NOT NULL,
      suggestions_json TEXT NOT NULL,
      disclaimer TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (proposal_id) REFERENCES proposals(id) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_validations_proposal_id
      ON validations(proposal_id, created_at DESC);
  `);

  // Non-destructive column migrations to preserve existing SQLite records
  const proposalCols = db
    .prepare(`PRAGMA table_info(proposals)`)
    .all() as Array<{ name: string }>;
  if (!proposalCols.some((c) => c.name === 'generation_mode')) {
    db.exec(
      `ALTER TABLE proposals ADD COLUMN generation_mode TEXT NOT NULL DEFAULT 'live'`
    );
  }

  const validationCols = db
    .prepare(`PRAGMA table_info(validations)`)
    .all() as Array<{ name: string }>;
  if (!validationCols.some((c) => c.name === 'validation_mode')) {
    db.exec(
      `ALTER TABLE validations ADD COLUMN validation_mode TEXT NOT NULL DEFAULT 'live'`
    );
  }

  dbInstance = db;
  return db;
}

interface ProposalRow {
  id: number;
  title: string;
  domain: string;
  research_type: string;
  generation_mode: string;
  input_json: string;
  stage1_json: string;
  stage2_json: string;
  stage3_json: string;
  sections_json: string;
  created_at: string;
  updated_at: string;
}

interface ValidationRow {
  id: number;
  proposal_id: number;
  proposal_title?: string;
  research_domain?: string;
  validation_mode: string;
  overall_score: number;
  status: string;
  checks_json: string;
  passed_checks_json: string;
  issues_identified_json: string;
  suggestions_json: string;
  disclaimer: string;
  created_at: string;
}

function mapValidationRow(row: ValidationRow): ValidationReport {
  return {
    id: row.id,
    proposalId: row.proposal_id,
    proposalTitle: row.proposal_title,
    researchDomain: row.research_domain,
    validationMode: row.validation_mode === 'demo' ? 'demo' : 'live',
    overallScore: row.overall_score,
    status: row.status as ValidationStatus,
    checks: JSON.parse(row.checks_json) as ValidationCheckResult[],
    passedChecks: JSON.parse(row.passed_checks_json) as string[],
    issuesIdentified: JSON.parse(row.issues_identified_json) as string[],
    suggestions: JSON.parse(row.suggestions_json) as string[],
    disclaimer: row.disclaimer,
    createdAt: row.created_at,
  };
}

function getLatestValidationForProposal(
  db: Database.Database,
  proposalId: number
): ValidationReport | null {
  const row = db
    .prepare(
      `SELECT id, proposal_id, validation_mode, overall_score, status, checks_json,
              passed_checks_json, issues_identified_json, suggestions_json,
              disclaimer, created_at
       FROM validations
       WHERE proposal_id = ?
       ORDER BY id DESC
       LIMIT 1`
    )
    .get(proposalId) as ValidationRow | undefined;

  return row ? mapValidationRow(row) : null;
}

function mapProposalRow(
  db: Database.Database,
  row: ProposalRow
): SavedProposal {
  return {
    id: row.id,
    title: row.title,
    domain: row.domain,
    researchType: row.research_type as ResearchType,
    generationMode: row.generation_mode === 'demo' ? 'demo' : 'live',
    input: JSON.parse(row.input_json) as ProposalInput,
    stage1: JSON.parse(row.stage1_json) as Stage1Output,
    stage2: JSON.parse(row.stage2_json) as Stage2Output,
    stage3: JSON.parse(row.stage3_json) as Stage3Output,
    sections: JSON.parse(row.sections_json) as ProposalSections,
    latestValidation: getLatestValidationForProposal(db, row.id),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export interface ListProposalsFilters {
  search?: string;
  researchType?: string;
  validationStatus?: string;
  sort?: 'newest' | 'oldest' | 'title_asc' | 'score_desc';
}

export function listProposals(
  filters: ListProposalsFilters = {}
): SavedProposal[] {
  const db = getDb();
  const rows = db
    .prepare(
      `SELECT id, title, domain, research_type, generation_mode, input_json, stage1_json,
              stage2_json, stage3_json, sections_json, created_at, updated_at
       FROM proposals
       ORDER BY datetime(created_at) DESC, id DESC`
    )
    .all() as ProposalRow[];

  let proposals = rows.map((row) => mapProposalRow(db, row));

  if (filters.search && filters.search.trim().length > 0) {
    const q = filters.search.trim().toLowerCase();
    proposals = proposals.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.domain.toLowerCase().includes(q) ||
        p.input.topic.toLowerCase().includes(q) ||
        p.input.problemDescription.toLowerCase().includes(q)
    );
  }

  if (
    filters.researchType &&
    filters.researchType !== 'All' &&
    filters.researchType.trim().length > 0
  ) {
    proposals = proposals.filter(
      (p) => p.researchType === filters.researchType
    );
  }

  if (
    filters.validationStatus &&
    filters.validationStatus !== 'All' &&
    filters.validationStatus.trim().length > 0
  ) {
    if (filters.validationStatus === 'Unvalidated') {
      proposals = proposals.filter((p) => p.latestValidation === null);
    } else {
      proposals = proposals.filter(
        (p) => p.latestValidation?.status === filters.validationStatus
      );
    }
  }

  switch (filters.sort) {
    case 'oldest':
      proposals.sort((a, b) => a.id - b.id);
      break;
    case 'title_asc':
      proposals.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case 'score_desc':
      proposals.sort(
        (a, b) =>
          (b.latestValidation?.overallScore ?? -1) -
          (a.latestValidation?.overallScore ?? -1)
      );
      break;
    case 'newest':
    default:
      proposals.sort((a, b) => b.id - a.id);
      break;
  }

  return proposals;
}

export function getProposalById(id: number): SavedProposal | null {
  const db = getDb();
  const row = db
    .prepare(
      `SELECT id, title, domain, research_type, generation_mode, input_json, stage1_json,
              stage2_json, stage3_json, sections_json, created_at, updated_at
       FROM proposals
       WHERE id = ?`
    )
    .get(id) as ProposalRow | undefined;

  return row ? mapProposalRow(db, row) : null;
}

export function createProposal(payload: {
  input: ProposalInput;
  stage1: Stage1Output;
  stage2: Stage2Output;
  stage3: Stage3Output;
  sections: ProposalSections;
  generationMode?: ExecutionMode;
}): SavedProposal {
  const db = getDb();
  const now = new Date().toISOString();
  const title = payload.sections.title?.trim() || payload.input.topic.trim();
  const generationMode: ExecutionMode =
    payload.generationMode === 'demo' ? 'demo' : 'live';

  const result = db
    .prepare(
      `INSERT INTO proposals (
        title, domain, research_type, generation_mode, input_json, stage1_json,
        stage2_json, stage3_json, sections_json, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      title,
      payload.input.domain.trim(),
      payload.input.researchType,
      generationMode,
      JSON.stringify(payload.input),
      JSON.stringify(payload.stage1),
      JSON.stringify(payload.stage2),
      JSON.stringify(payload.stage3),
      JSON.stringify(payload.sections),
      now,
      now
    );

  const created = getProposalById(Number(result.lastInsertRowid));
  if (!created) {
    throw new Error('Failed to retrieve newly saved proposal from SQLite.');
  }
  return created;
}

export function updateProposalSections(
  id: number,
  sections: ProposalSections
): SavedProposal | null {
  const db = getDb();
  const existing = getProposalById(id);
  if (!existing) {
    return null;
  }

  const now = new Date().toISOString();
  const updatedTitle = sections.title?.trim() || existing.title;

  db.prepare(
    `UPDATE proposals
     SET title = ?, sections_json = ?, updated_at = ?
     WHERE id = ?`
  ).run(updatedTitle, JSON.stringify(sections), now, id);

  return getProposalById(id);
}

export function deleteProposal(id: number): boolean {
  const db = getDb();
  const result = db.prepare(`DELETE FROM proposals WHERE id = ?`).run(id);
  return result.changes > 0;
}

export function saveValidation(
  proposalId: number,
  report: Omit<ValidationReport, 'id' | 'proposalId' | 'createdAt'>
): ValidationReport {
  const db = getDb();
  const now = new Date().toISOString();
  const validationMode: ExecutionMode =
    report.validationMode === 'demo' ? 'demo' : 'live';

  const result = db
    .prepare(
      `INSERT INTO validations (
        proposal_id, validation_mode, overall_score, status, checks_json,
        passed_checks_json, issues_identified_json, suggestions_json,
        disclaimer, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      proposalId,
      validationMode,
      report.overallScore,
      report.status,
      JSON.stringify(report.checks),
      JSON.stringify(report.passedChecks),
      JSON.stringify(report.issuesIdentified),
      JSON.stringify(report.suggestions),
      report.disclaimer,
      now
    );

  const row = db
    .prepare(
      `SELECT v.id, v.proposal_id, p.title AS proposal_title, p.domain AS research_domain,
              v.validation_mode, v.overall_score, v.status, v.checks_json, v.passed_checks_json,
              v.issues_identified_json, v.suggestions_json, v.disclaimer, v.created_at
       FROM validations v
       JOIN proposals p ON p.id = v.proposal_id
       WHERE v.id = ?`
    )
    .get(Number(result.lastInsertRowid)) as ValidationRow;

  return mapValidationRow(row);
}

export function listAllValidations(): ValidationReport[] {
  const db = getDb();
  const rows = db
    .prepare(
      `SELECT v.id, v.proposal_id, p.title AS proposal_title, p.domain AS research_domain,
              v.validation_mode, v.overall_score, v.status, v.checks_json, v.passed_checks_json,
              v.issues_identified_json, v.suggestions_json, v.disclaimer, v.created_at
       FROM validations v
       JOIN proposals p ON p.id = v.proposal_id
       ORDER BY v.id DESC`
    )
    .all() as ValidationRow[];

  return rows.map(mapValidationRow);
}

export function getDashboardStats(): DashboardStats {
  const db = getDb();
  const proposalCountRow = db
    .prepare(`SELECT COUNT(*) AS count FROM proposals`)
    .get() as { count: number };

  // Count distinct proposals that have at least one validation, using their latest validation score
  const validatedRow = db
    .prepare(
      `SELECT COUNT(*) AS validated_count, AVG(v.overall_score) AS avg_score
       FROM validations v
       INNER JOIN (
         SELECT proposal_id, MAX(id) AS max_id
         FROM validations
         GROUP BY proposal_id
       ) latest ON v.id = latest.max_id`
    )
    .get() as { validated_count: number; avg_score: number | null };

  return {
    totalProposals: proposalCountRow.count,
    totalValidated: validatedRow.validated_count,
    averageValidationScore:
      validatedRow.validated_count > 0 && validatedRow.avg_score !== null
        ? Math.round(validatedRow.avg_score * 10) / 10
        : null,
  };
}
