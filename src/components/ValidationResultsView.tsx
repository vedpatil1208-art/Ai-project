import { useCallback, useEffect, useState } from 'react';
import { Loader2, ShieldCheck } from 'lucide-react';
import type { SavedProposal, ValidationReport } from '../types/research.ts';
import { ValidationReportCard } from './ValidationReportCard.tsx';
import { parseApiResponse } from '../utils/api.ts';

interface ValidationResultsViewProps {
  onDataChanged: () => void;
  onNavigateCreate: () => void;
}

export function ValidationResultsView({
  onDataChanged,
  onNavigateCreate,
}: ValidationResultsViewProps) {
  const [validations, setValidations] = useState<ValidationReport[]>([]);
  const [proposals, setProposals] = useState<SavedProposal[]>([]);
  const [selectedProposalId, setSelectedProposalId] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [valRes, propRes] = await Promise.all([
        fetch('/api/validations'),
        fetch('/api/proposals'),
      ]);
      const valData = await parseApiResponse<{
        validations: ValidationReport[];
      }>(valRes);
      const propData = await parseApiResponse<{ proposals: SavedProposal[] }>(
        propRes
      );

      const loadedProposals: SavedProposal[] = propData.proposals || [];
      setValidations(valData.validations || []);
      setProposals(loadedProposals);
      if (loadedProposals.length > 0 && !selectedProposalId) {
        setSelectedProposalId(String(loadedProposals[0].id));
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to load validation reports.'
      );
    } finally {
      setLoading(false);
    }
  }, [selectedProposalId]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleRunValidation = async () => {
    if (!selectedProposalId) return;
    setRunning(true);
    setError(null);

    try {
      const res = await fetch(`/api/proposals/${selectedProposalId}/validate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
      });
      await parseApiResponse<{ validation: ValidationReport }>(res);
      await loadData();
      onDataChanged();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to validate proposal.'
      );
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-50">
          Validation Results
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Evaluate proposals across five alignment checks including student
          requirements compliance and reference verification status.
        </p>
      </div>

      {/* Run Validation Launcher */}
      <section className="rounded-xl border border-slate-800 bg-[#11192C] p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex-1">
            <label
              htmlFor="proposal-validate-select"
              className="mb-1.5 block text-xs font-semibold text-slate-300"
            >
              Select Saved Proposal to Validate
            </label>
            <select
              id="proposal-validate-select"
              value={selectedProposalId}
              onChange={(e) => setSelectedProposalId(e.target.value)}
              disabled={proposals.length === 0 || running}
              className="w-full rounded-lg border border-slate-700 bg-[#0B1120] px-3.5 py-2 text-sm text-slate-100 focus:border-blue-500 focus:outline-none disabled:opacity-50"
            >
              {proposals.length === 0 ? (
                <option value="">No saved proposals available</option>
              ) : (
                proposals.map((p) => (
                  <option key={p.id} value={String(p.id)}>
                    {p.title} ({p.researchType})
                  </option>
                ))
              )}
            </select>
          </div>

          <div className="sm:self-end">
            <button
              type="button"
              onClick={() => void handleRunValidation()}
              disabled={!selectedProposalId || running}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-medium text-white hover:bg-blue-500 disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              {running ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <ShieldCheck className="h-4 w-4" />
              )}
              <span>{running ? 'Running Audit...' : 'Validate Proposal'}</span>
            </button>
          </div>
        </div>
      </section>

      {error && (
        <div className="rounded-lg border border-red-500/30 bg-red-950/30 px-4 py-3 text-sm text-red-200">
          <p>{error}</p>
        </div>
      )}

      {loading ? (
        <div className="space-y-4">
          {[1, 2].map((idx) => (
            <div
              key={idx}
              className="h-48 animate-pulse rounded-xl border border-slate-800 bg-[#11192C]"
            />
          ))}
        </div>
      ) : validations.length === 0 ? (
        <div className="rounded-xl border border-slate-800 bg-[#11192C] p-10 text-center space-y-3">
          <p className="text-base font-medium text-slate-200">
            No validation reports recorded yet
          </p>
          <p className="text-xs text-slate-400">
            {proposals.length > 0
              ? 'Select a proposal above and click Validate Proposal to generate an alignment audit.'
              : 'Create a research proposal first, then run the 5-point alignment validation.'}
          </p>
          {proposals.length === 0 && (
            <div>
              <button
                type="button"
                onClick={onNavigateCreate}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white hover:bg-blue-500"
              >
                Create Proposal
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {validations.map((report) => (
            <ValidationReportCard
              key={report.id}
              report={report}
              showProposalHeader
            />
          ))}
        </div>
      )}
    </div>
  );
}
