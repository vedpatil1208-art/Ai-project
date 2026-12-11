import { ArrowRight, FilePlus2, GitBranch, ShieldCheck } from 'lucide-react';
import type { ActivePage, DashboardStats } from '../types/research.ts';

interface DashboardViewProps {
  stats: DashboardStats | null;
  loading: boolean;
  error: string | null;
  onNavigate: (page: ActivePage) => void;
}

export function DashboardView({
  stats,
  loading,
  error,
  onNavigate,
}: DashboardViewProps) {
  return (
    <div className="mx-auto max-w-5xl space-y-8">
      {/* Welcome Header & Primary Quick Action */}
      <section className="rounded-xl border border-slate-800 bg-[#11192C] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl space-y-2.5">
            <h1 className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl text-balance">
              Welcome to ResearchMate AI
            </h1>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              An academic research proposal assistant for college students.
              Transform your research topic and study constraints into an
              aligned 12-section proposal linking problems, objectives,
              research questions, hypotheses, methodology, expected outcomes,
              and verification-flagged references.
            </p>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('create')}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-500 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-400"
            >
              <FilePlus2 className="h-4 w-4" />
              <span>Create New Proposal</span>
            </button>
          </div>
        </div>
      </section>

      {error && (
        <div className="rounded-lg border border-red-500/30 bg-red-950/30 px-4 py-3 text-sm text-red-200">
          {error}
        </div>
      )}

      {/* Database-Backed Statistics (Strictly no fake data and no history cards) */}
      <section aria-label="Proposal Statistics">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-[#11192C] p-5">
            <p className="text-xs font-medium text-slate-400">
              Total Proposals Generated
            </p>
            <p className="mt-2 font-mono-tabular text-3xl font-semibold text-slate-50">
              {loading ? '—' : (stats?.totalProposals ?? 0)}
            </p>
            <p className="mt-1.5 text-xs text-slate-400">
              Stored in SQLite history
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#11192C] p-5">
            <p className="text-xs font-medium text-slate-400">
              Total Proposals Validated
            </p>
            <p className="mt-2 font-mono-tabular text-3xl font-semibold text-slate-50">
              {loading ? '—' : (stats?.totalValidated ?? 0)}
            </p>
            <p className="mt-1.5 text-xs text-slate-400">
              Evaluated across 5 alignment checks
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#11192C] p-5">
            <p className="text-xs font-medium text-slate-400">
              Average Validation Score
            </p>
            <p className="mt-2 font-mono-tabular text-3xl font-semibold text-slate-50">
              {loading
                ? '—'
                : stats && stats.averageValidationScore !== null
                  ? `${stats.averageValidationScore} / 100`
                  : 'No data yet'}
            </p>
            <p className="mt-1.5 text-xs text-slate-400">
              {stats && stats.averageValidationScore !== null
                ? 'Computed from saved validations'
                : 'Run validation on a proposal to compute'}
            </p>
          </div>
        </div>
      </section>

      {/* Three-Stage AI Workflow Explanation */}
      <section className="rounded-xl border border-slate-800 bg-[#11192C] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold text-slate-100">
              Three-Stage Prompt-Chaining Workflow
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Each AI stage consumes the verified output of the previous stage
              to preserve methodological alignment.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300 whitespace-nowrap shrink-0"
          >
            <GitBranch className="h-4 w-4" />
            <span>View Workflow Diagram</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="space-y-2">
            <p className="font-mono-tabular text-xs font-medium text-blue-400">
              Stage 01
            </p>
            <h3 className="text-base font-semibold text-slate-100">
              Research Problem Identification
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              Analyzes your topic and problem statement to define study
              background, core research problem, cautious areas for further
              investigation, variables, and search keywords without fabricating
              findings.
            </p>
          </div>

          <div className="space-y-2">
            <p className="font-mono-tabular text-xs font-medium text-blue-400">
              Stage 02
            </p>
            <h3 className="text-base font-semibold text-slate-100">
              Objectives &amp; Research Questions
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              Builds on Stage 1 to formulate one overall aim, 4–5 measurable
              objectives, mapped research questions, an alignment matrix, and
              hypotheses only when appropriate for the research type.
            </p>
          </div>

          <div className="space-y-2">
            <p className="font-mono-tabular text-xs font-medium text-blue-400">
              Stage 03
            </p>
            <h3 className="text-base font-semibold text-slate-100">
              Research Methodology &amp; Validation
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              Synthesizes Stages 1 and 2 into design, sampling, collection,
              analysis, ethics, and limitations matched to your constraints,
              then compiles a 12-section proposal ready for validation and
              PDF/DOCX export.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 pt-5">
          <div className="flex items-center gap-2.5 text-xs text-slate-400">
            <ShieldCheck className="h-4 w-4 text-blue-400 shrink-0" />
            <span>
              Proposals are persisted in SQLite and accessible via the History
              and Validation Results pages.
            </span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('history')}
            className="text-xs font-medium text-slate-300 hover:text-blue-300 whitespace-nowrap shrink-0"
          >
            Open Proposal History
          </button>
        </div>
      </section>
    </div>
  );
}
