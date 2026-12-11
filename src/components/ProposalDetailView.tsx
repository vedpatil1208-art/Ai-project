import { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Download,
  FileText,
  Loader2,
  Pencil,
  ShieldCheck,
  X,
} from 'lucide-react';
import type {
  ProposalReference,
  ProposalSections,
  SavedProposal,
} from '../types/research.ts';
import { StageOutputsPanel } from './StageOutputsPanel.tsx';
import {
  ValidationReportCard,
  ValidationStatusLabel,
} from './ValidationReportCard.tsx';
import { parseApiResponse } from '../utils/api.ts';

interface ProposalDetailViewProps {
  proposal: SavedProposal;
  initialEditMode?: boolean;
  onBack?: () => void;
  onProposalUpdated: (updated: SavedProposal) => void;
}

type DetailTab = 'proposal' | 'stages' | 'validation';

const EDITABLE_TEXT_SECTIONS: Array<{
  key: Exclude<keyof ProposalSections, 'references'>;
  number: number;
  label: string;
  rows: number;
}> = [
  { key: 'title', number: 1, label: 'Title', rows: 2 },
  { key: 'introduction', number: 2, label: 'Introduction', rows: 5 },
  {
    key: 'backgroundOfStudy',
    number: 3,
    label: 'Background of the Study',
    rows: 5,
  },
  { key: 'problemStatement', number: 4, label: 'Problem Statement', rows: 4 },
  {
    key: 'researchObjectives',
    number: 5,
    label: 'Research Objectives',
    rows: 5,
  },
  {
    key: 'researchQuestions',
    number: 6,
    label: 'Research Questions',
    rows: 5,
  },
  { key: 'hypothesis', number: 7, label: 'Hypothesis', rows: 4 },
  { key: 'literatureReview', number: 8, label: 'Literature Review', rows: 6 },
  {
    key: 'researchMethodology',
    number: 9,
    label: 'Research Methodology',
    rows: 7,
  },
  { key: 'expectedOutcomes', number: 10, label: 'Expected Outcomes', rows: 4 },
  { key: 'limitations', number: 11, label: 'Limitations', rows: 4 },
];

export function ProposalDetailView({
  proposal,
  initialEditMode = false,
  onBack,
  onProposalUpdated,
}: ProposalDetailViewProps) {
  const [activeTab, setActiveTab] = useState<DetailTab>('proposal');
  const [activeStage, setActiveStage] = useState<1 | 2 | 3>(1);
  const [isEditing, setIsEditing] = useState(initialEditMode);
  const [draftSections, setDraftSections] = useState<ProposalSections>(
    proposal.sections
  );
  const [saving, setSaving] = useState(false);
  const [validating, setValidating] = useState(false);
  const [exportingFormat, setExportingFormat] = useState<
    'pdf' | 'docx' | null
  >(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  const handleSaveEdit = async () => {
    setSaving(true);
    setActionError(null);
    setActionNotice(null);

    try {
      const res = await fetch(`/api/proposals/${proposal.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sections: draftSections }),
      });
      const data = await parseApiResponse<{ proposal: SavedProposal }>(res);
      onProposalUpdated(data.proposal);
      setIsEditing(false);
      setActionNotice('Proposal changes saved to SQLite database.');
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : 'Failed to save edits.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleRunValidation = async () => {
    setValidating(true);
    setActionError(null);
    setActionNotice(null);

    try {
      const res = await fetch(`/api/proposals/${proposal.id}/validate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
      });
      await parseApiResponse<{ validation: unknown }>(res);

      const refreshed = await fetch(`/api/proposals/${proposal.id}`);
      const refreshedData = await parseApiResponse<{
        proposal?: SavedProposal;
      }>(refreshed);
      if (refreshedData.proposal) {
        onProposalUpdated(refreshedData.proposal);
      }
      setActiveTab('validation');
      setActionNotice('Validation completed and saved to SQLite database.');
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : 'Failed to validate proposal.'
      );
    } finally {
      setValidating(false);
    }
  };

  const handleDownload = async (format: 'pdf' | 'docx') => {
    setExportingFormat(format);
    setActionError(null);

    try {
      const res = await fetch(`/api/proposals/${proposal.id}/export/${format}`);
      if (!res.ok) {
        let errMessage = `Failed to export ${format.toUpperCase()}.`;
        try {
          const errJson = await res.json();
          if (errJson.error) errMessage = errJson.error;
        } catch {
          // ignore JSON parse failure on binary route
        }
        throw new Error(errMessage);
      }

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const slug = (proposal.title || 'proposal')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 60);
      a.href = url;
      a.download = `${slug || 'proposal'}.${format}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      setActionError(
        err instanceof Error
          ? err.message
          : `Failed to download ${format.toUpperCase()}.`
      );
    } finally {
      setExportingFormat(null);
    }
  };

  const updateReferenceField = (
    idx: number,
    field: keyof ProposalReference,
    value: string
  ) => {
    setDraftSections((prev) => {
      const nextRefs = [...prev.references];
      nextRefs[idx] = { ...nextRefs[idx], [field]: value };
      return { ...prev, references: nextRefs };
    });
  };

  const createdLabel = new Date(proposal.createdAt).toLocaleDateString(
    'en-US',
    {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }
  );

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Header + Toolbar */}
      <div className="rounded-xl border border-slate-800 bg-[#11192C] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {onBack ? (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-blue-300 whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back</span>
            </button>
          ) : (
            <span className="text-xs font-medium text-blue-300">
              Saved Research Proposal
            </span>
          )}

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void handleRunValidation()}
              disabled={validating}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-500 disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              {validating ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <ShieldCheck className="h-3.5 w-3.5" />
              )}
              <span>
                {validating
                  ? 'Validating...'
                  : proposal.latestValidation
                    ? 'Re-run Validation'
                    : 'Run Validation'}
              </span>
            </button>

            {!isEditing ? (
              <button
                type="button"
                onClick={() => {
                  setDraftSections(proposal.sections);
                  setIsEditing(true);
                  setActiveTab('proposal');
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0F172A] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                <Pencil className="h-3.5 w-3.5" />
                <span>Edit Proposal</span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleSaveEdit}
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-emerald-500 disabled:opacity-50 whitespace-nowrap shrink-0"
                >
                  {saving ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Check className="h-3.5 w-3.5" />
                  )}
                  <span>{saving ? 'Saving...' : 'Save Changes'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDraftSections(proposal.sections);
                    setIsEditing(false);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800 whitespace-nowrap shrink-0"
                >
                  <X className="h-3.5 w-3.5" />
                  <span>Cancel</span>
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => handleDownload('pdf')}
              disabled={exportingFormat !== null}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0F172A] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-800 disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              {exportingFormat === 'pdf' ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Download className="h-3.5 w-3.5" />
              )}
              <span>PDF</span>
            </button>

            <button
              type="button"
              onClick={() => handleDownload('docx')}
              disabled={exportingFormat !== null}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0F172A] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-800 disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              {exportingFormat === 'docx' ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <FileText className="h-3.5 w-3.5" />
              )}
              <span>DOCX</span>
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl text-balance">
            {proposal.title}
          </h1>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span>{proposal.domain}</span>
            <span aria-hidden="true">·</span>
            <span>{proposal.researchType}</span>
            <span aria-hidden="true">·</span>
            <span>{proposal.input.sampleSize}</span>
            <span aria-hidden="true">·</span>
            <span>{proposal.input.duration}</span>
            <span aria-hidden="true">·</span>
            <span>Created {createdLabel}</span>
            {proposal.latestValidation && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular text-slate-200">
                  Score: {proposal.latestValidation.overallScore}/100
                </span>
                <ValidationStatusLabel
                  status={proposal.latestValidation.status}
                />
              </>
            )}
          </div>
        </div>

        {actionError && (
          <div className="rounded-lg border border-red-500/30 bg-red-950/30 px-4 py-2.5 text-xs text-red-200">
            <p>{actionError}</p>
          </div>
        )}
        {actionNotice && (
          <div className="rounded-lg border border-emerald-500/30 bg-emerald-950/25 px-4 py-2.5 text-xs text-emerald-200">
            {actionNotice}
          </div>
        )}

        {/* Workspace View Tabs */}
        <div
          className="inline-flex flex-wrap rounded-lg border border-slate-800 bg-[#0D1526] p-1"
          role="tablist"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'proposal'}
            onClick={() => setActiveTab('proposal')}
            className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'proposal'
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:text-slate-100'
            }`}
          >
            Complete Proposal (12 Sections)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'stages'}
            onClick={() => setActiveTab('stages')}
            className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'stages'
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:text-slate-100'
            }`}
          >
            Three Prompt Stages
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'validation'}
            onClick={() => setActiveTab('validation')}
            className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'validation'
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:text-slate-100'
            }`}
          >
            Validation Report
          </button>
        </div>
      </div>

      {/* Tab 1: Complete 12-Section Proposal (Read or Edit) */}
      {activeTab === 'proposal' && (
        <div className="rounded-xl border border-slate-800 bg-[#11192C] p-6 sm:p-8 space-y-7">
          {EDITABLE_TEXT_SECTIONS.map((sec) => (
            <section
              key={sec.key}
              className="border-b border-slate-800/80 pb-6 last:border-b-0 last:pb-0"
            >
              <h2 className="text-sm font-semibold text-blue-300">
                {sec.number}. {sec.label}
              </h2>
              {isEditing ? (
                <textarea
                  rows={sec.rows}
                  value={draftSections[sec.key]}
                  onChange={(e) =>
                    setDraftSections((prev) => ({
                      ...prev,
                      [sec.key]: e.target.value,
                    }))
                  }
                  className="mt-2.5 w-full rounded-lg border border-slate-700 bg-[#0B1120] px-3.5 py-2.5 text-sm leading-relaxed text-slate-100 focus:border-blue-500 focus:outline-none"
                />
              ) : (
                <div className="mt-2.5 whitespace-pre-line font-serif-academic text-[15.5px] leading-relaxed text-slate-200">
                  {proposal.sections[sec.key]}
                </div>
              )}
            </section>
          ))}

          {/* Section 12: References */}
          <section className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-sm font-semibold text-blue-300">
                12. References
              </h2>
              <span className="text-xs text-amber-400">
                Verify all bibliographic details in Google Scholar or university
                databases before submission
              </span>
            </div>

            {isEditing ? (
              <div className="space-y-4">
                {draftSections.references.map((ref, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-slate-800 bg-[#0F172A] p-4 space-y-2.5"
                  >
                    <label className="block text-xs font-medium text-slate-300">
                      Reference {idx + 1} Citation
                      <input
                        type="text"
                        value={ref.citation}
                        onChange={(e) =>
                          updateReferenceField(idx, 'citation', e.target.value)
                        }
                        className="mt-1 w-full rounded-md border border-slate-700 bg-[#0B1120] px-3 py-1.5 text-sm text-slate-100 focus:border-blue-500 focus:outline-none"
                      />
                    </label>
                    <label className="block text-xs font-medium text-slate-300">
                      Topic Relevance
                      <input
                        type="text"
                        value={ref.topicRelevance}
                        onChange={(e) =>
                          updateReferenceField(
                            idx,
                            'topicRelevance',
                            e.target.value
                          )
                        }
                        className="mt-1 w-full rounded-md border border-slate-700 bg-[#0B1120] px-3 py-1.5 text-xs text-slate-200 focus:border-blue-500 focus:outline-none"
                      />
                    </label>
                  </div>
                ))}
              </div>
            ) : (
              <ol className="space-y-3.5">
                {proposal.sections.references.map((ref, idx) => (
                  <li
                    key={idx}
                    className="rounded-lg border border-slate-800 bg-[#0F172A] p-4 space-y-1.5"
                  >
                    <p className="font-serif-academic text-sm leading-relaxed text-slate-100">
                      {idx + 1}. {ref.citation}
                    </p>
                    <p className="text-xs text-slate-400">
                      Relevance: {ref.topicRelevance}
                    </p>
                    <p className="text-xs font-medium text-amber-400">
                      Status: {ref.verificationStatus} · {ref.verificationNote}
                    </p>
                  </li>
                ))}
              </ol>
            )}
          </section>
        </div>
      )}

      {/* Tab 2: Three Prompt Stages */}
      {activeTab === 'stages' && (
        <StageOutputsPanel
          stage1={proposal.stage1}
          stage2={proposal.stage2}
          stage3={proposal.stage3}
          activeStage={activeStage}
          onSelectStage={setActiveStage}
        />
      )}

      {/* Tab 3: Validation Report */}
      {activeTab === 'validation' && (
        <div>
          {proposal.latestValidation ? (
            <ValidationReportCard report={proposal.latestValidation} />
          ) : (
            <div className="rounded-xl border border-slate-800 bg-[#11192C] p-8 text-center space-y-3">
              <p className="text-sm font-medium text-slate-200">
                This proposal has not been validated yet.
              </p>
              <p className="text-xs text-slate-400">
                Run the 5-point alignment audit to check consistency between the
                problem statement, objectives, research questions, methodology,
                student requirements, and reference verification.
              </p>
              <button
                type="button"
                onClick={() => void handleRunValidation()}
                disabled={validating}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white hover:bg-blue-500 disabled:opacity-50"
              >
                {validating ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <ShieldCheck className="h-3.5 w-3.5" />
                )}
                <span>
                  {validating ? 'Validating...' : 'Run Validation Now'}
                </span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
