import { useCallback, useEffect, useState } from 'react';
import {
  Download,
  FileText,
  FolderOpen,
  Loader2,
  Pencil,
  Search,
  Trash2,
} from 'lucide-react';
import type { SavedProposal } from '../types/research.ts';
import { ProposalDetailView } from './ProposalDetailView.tsx';
import { ValidationStatusLabel } from './ValidationReportCard.tsx';
import { parseApiResponse } from '../utils/api.ts';

interface HistoryViewProps {
  onDataChanged: () => void;
  onNavigateCreate: () => void;
}

export function HistoryView({
  onDataChanged,
  onNavigateCreate,
}: HistoryViewProps) {
  const [proposals, setProposals] = useState<SavedProposal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState('');
  const [researchType, setResearchType] = useState('All');
  const [validationStatus, setValidationStatus] = useState('All');
  const [sort, setSort] = useState<
    'newest' | 'oldest' | 'title_asc' | 'score_desc'
  >('newest');

  const [selectedProposal, setSelectedProposal] =
    useState<SavedProposal | null>(null);
  const [openInEditMode, setOpenInEditMode] = useState(false);

  const [confirmDeleteProposal, setConfirmDeleteProposal] =
    useState<SavedProposal | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [exportingKey, setExportingKey] = useState<string | null>(null);

  const fetchHistory = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set('search', search.trim());
      if (researchType !== 'All') params.set('researchType', researchType);
      if (validationStatus !== 'All')
        params.set('validationStatus', validationStatus);
      params.set('sort', sort);

      const res = await fetch(`/api/proposals?${params.toString()}`);
      const data = await parseApiResponse<{ proposals: SavedProposal[] }>(res);
      setProposals(data.proposals || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to load proposal history.'
      );
    } finally {
      setLoading(false);
    }
  }, [search, researchType, validationStatus, sort]);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  const handleDownload = async (
    proposal: SavedProposal,
    format: 'pdf' | 'docx'
  ) => {
    const key = `${proposal.id}-${format}`;
    setExportingKey(key);
    setError(null);
    try {
      const res = await fetch(`/api/proposals/${proposal.id}/export/${format}`);
      if (!res.ok) {
        throw new Error(`Failed to export ${format.toUpperCase()}.`);
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const slug = proposal.title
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
      setError(
        err instanceof Error
          ? err.message
          : `Failed to download ${format.toUpperCase()}.`
      );
    } finally {
      setExportingKey(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!confirmDeleteProposal) return;
    setDeleting(true);
    setError(null);
    try {
      const res = await fetch(`/api/proposals/${confirmDeleteProposal.id}`, {
        method: 'DELETE',
      });
      await parseApiResponse<{ deleted: boolean }>(res);
      setConfirmDeleteProposal(null);
      await fetchHistory();
      onDataChanged();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to delete proposal.'
      );
    } finally {
      setDeleting(false);
    }
  };

  if (selectedProposal) {
    return (
      <ProposalDetailView
        proposal={selectedProposal}
        initialEditMode={openInEditMode}
        onBack={() => {
          setSelectedProposal(null);
          setOpenInEditMode(false);
          fetchHistory();
        }}
        onProposalUpdated={(updated) => {
          setSelectedProposal(updated);
          setProposals((prev) =>
            prev.map((item) => (item.id === updated.id ? updated : item))
          );
          onDataChanged();
        }}
      />
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-50">
          Proposal History
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Search, filter, open, edit, export, or manage proposals stored in
          SQLite.
        </p>
      </div>

      {/* Search, Filtering, and Sorting Controls */}
      <section className="rounded-xl border border-slate-800 bg-[#11192C] p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title, domain, or topic..."
              aria-label="Search proposals"
              className="w-full rounded-lg border border-slate-700 bg-[#0B1120] py-2 pl-9 pr-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <select
              value={researchType}
              onChange={(e) => setResearchType(e.target.value)}
              aria-label="Filter by research type"
              className="w-full rounded-lg border border-slate-700 bg-[#0B1120] px-3 py-2 text-sm text-slate-100 focus:border-blue-500 focus:outline-none"
            >
              <option value="All">All Types</option>
              <option value="Qualitative">Qualitative</option>
              <option value="Quantitative">Quantitative</option>
              <option value="Mixed Methods">Mixed Methods</option>
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={validationStatus}
              onChange={(e) => setValidationStatus(e.target.value)}
              aria-label="Filter by validation status"
              className="w-full rounded-lg border border-slate-700 bg-[#0B1120] px-3 py-2 text-sm text-slate-100 focus:border-blue-500 focus:outline-none"
            >
              <option value="All">All Validation States</option>
              <option value="Passed">Passed</option>
              <option value="Needs Review">Needs Review</option>
              <option value="Failed">Failed</option>
              <option value="Unvalidated">Unvalidated</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={sort}
              onChange={(e) =>
                setSort(
                  e.target.value as
                    | 'newest'
                    | 'oldest'
                    | 'title_asc'
                    | 'score_desc'
                )
              }
              aria-label="Sort proposals"
              className="w-full rounded-lg border border-slate-700 bg-[#0B1120] px-3 py-2 text-sm text-slate-100 focus:border-blue-500 focus:outline-none"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="title_asc">Title A–Z</option>
              <option value="score_desc">Highest Score</option>
            </select>
          </div>
        </div>
      </section>

      {error && (
        <div className="rounded-lg border border-red-500/30 bg-red-950/30 px-4 py-3 text-sm text-red-200">
          {error}
        </div>
      )}

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="h-24 animate-pulse rounded-xl border border-slate-800 bg-[#11192C]"
            />
          ))}
        </div>
      ) : proposals.length === 0 ? (
        <div className="rounded-xl border border-slate-800 bg-[#11192C] p-10 text-center space-y-3">
          <p className="text-base font-medium text-slate-200">
            No matching proposals found
          </p>
          <p className="text-xs text-slate-400">
            {search || researchType !== 'All' || validationStatus !== 'All'
              ? 'Try clearing your search or filter settings.'
              : 'Create your first research proposal to store it in SQLite history.'}
          </p>
          <div>
            <button
              type="button"
              onClick={onNavigateCreate}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white hover:bg-blue-500"
            >
              Create Proposal
            </button>
          </div>
        </div>
      ) : (
        <div className="divide-y divide-slate-800/90 rounded-xl border border-slate-800 bg-[#11192C]">
          {proposals.map((proposal) => {
            const dateStr = new Date(proposal.createdAt).toLocaleDateString(
              'en-US',
              {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              }
            );

            return (
              <div
                key={proposal.id}
                className="flex flex-col justify-between gap-4 p-5 lg:flex-row lg:items-center"
              >
                <div className="min-w-0 space-y-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setOpenInEditMode(false);
                      setSelectedProposal(proposal);
                    }}
                    className="text-left text-base font-semibold text-slate-100 hover:text-blue-300 transition-colors"
                  >
                    {proposal.title}
                  </button>

                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                    <span>{proposal.domain}</span>
                    <span aria-hidden="true">·</span>
                    <span>{proposal.researchType}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{dateStr}</span>
                    <span aria-hidden="true">·</span>
                    {proposal.latestValidation ? (
                      <span className="inline-flex items-center gap-2">
                        <span className="font-mono-tabular text-slate-200">
                          Score: {proposal.latestValidation.overallScore}/100
                        </span>
                        <ValidationStatusLabel
                          status={proposal.latestValidation.status}
                        />
                      </span>
                    ) : (
                      <span>Not validated yet</span>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setOpenInEditMode(false);
                      setSelectedProposal(proposal);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-500 whitespace-nowrap shrink-0"
                  >
                    <FolderOpen className="h-3.5 w-3.5" />
                    <span>Open</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setOpenInEditMode(true);
                      setSelectedProposal(proposal);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0F172A] px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800 whitespace-nowrap shrink-0"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    <span>Edit</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDownload(proposal, 'pdf')}
                    disabled={exportingKey === `${proposal.id}-pdf`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0F172A] px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800 disabled:opacity-50 whitespace-nowrap shrink-0"
                  >
                    {exportingKey === `${proposal.id}-pdf` ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Download className="h-3.5 w-3.5" />
                    )}
                    <span>PDF</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDownload(proposal, 'docx')}
                    disabled={exportingKey === `${proposal.id}-docx`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0F172A] px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800 disabled:opacity-50 whitespace-nowrap shrink-0"
                  >
                    {exportingKey === `${proposal.id}-docx` ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <FileText className="h-3.5 w-3.5" />
                    )}
                    <span>DOCX</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setConfirmDeleteProposal(proposal)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-red-500/30 bg-red-950/20 px-3 py-1.5 text-xs font-medium text-red-300 hover:bg-red-950/40 whitespace-nowrap shrink-0"
                    aria-label={`Delete ${proposal.title}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Confirmation Modal */}
      {confirmDeleteProposal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-modal-title"
        >
          <div className="w-full max-w-md rounded-xl border border-slate-700 bg-[#11192C] p-6 space-y-4">
            <h2
              id="delete-modal-title"
              className="text-lg font-semibold text-slate-100"
            >
              Delete Saved Proposal?
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              Are you sure you want to permanently remove{' '}
              <span className="font-semibold text-slate-100">
                {confirmDeleteProposal.title}
              </span>{' '}
              and its validation history from SQLite? This action cannot be
              undone.
            </p>
            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setConfirmDeleteProposal(null)}
                className="rounded-lg border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleConfirmDelete}
                className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-4 py-2 text-xs font-medium text-white hover:bg-red-500 disabled:opacity-60"
              >
                {deleting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>{deleting ? 'Deleting...' : 'Confirm Delete'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
