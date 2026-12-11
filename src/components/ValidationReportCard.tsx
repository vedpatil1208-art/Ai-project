import { AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react';
import type { ValidationReport } from '../types/research.ts';

interface ValidationReportCardProps {
  report: ValidationReport;
  showProposalHeader?: boolean;
}

export function ValidationStatusLabel({
  status,
}: {
  status: 'Passed' | 'Needs Review' | 'Failed';
}) {
  if (status === 'Passed') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 whitespace-nowrap shrink-0">
        <CheckCircle2 className="h-3.5 w-3.5" />
        <span>Passed</span>
      </span>
    );
  }
  if (status === 'Needs Review') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 whitespace-nowrap shrink-0">
        <AlertTriangle className="h-3.5 w-3.5" />
        <span>Needs Review</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-400 whitespace-nowrap shrink-0">
      <XCircle className="h-3.5 w-3.5" />
      <span>Failed</span>
    </span>
  );
}

export function ValidationReportCard({
  report,
  showProposalHeader = false,
}: ValidationReportCardProps) {
  const formattedDate = new Date(report.createdAt).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="rounded-xl border border-slate-800 bg-[#11192C] p-6 space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-5 sm:flex-row sm:items-center">
        <div className="space-y-1">
          {showProposalHeader && report.proposalTitle && (
            <h3 className="text-base font-semibold text-slate-100">
              {report.proposalTitle}
            </h3>
          )}
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            {report.researchDomain && (
              <>
                <span>{report.researchDomain}</span>
                <span aria-hidden="true">·</span>
              </>
            )}
            <span>Validated {formattedDate}</span>
          </div>
        </div>

        <div className="flex items-center gap-6 shrink-0">
          <div className="text-right">
            <p className="text-xs text-slate-400">Validation Score</p>
            <p className="font-mono-tabular text-2xl font-semibold text-slate-50">
              {report.overallScore} / 100
            </p>
          </div>
          <ValidationStatusLabel status={report.status} />
        </div>
      </div>

      {/* 5 Check Breakdown */}
      <div className="space-y-3">
        <h4 className="text-xs font-semibold text-slate-300">
          Five-Point Alignment Audit
        </h4>
        <div className="divide-y divide-slate-800/80 rounded-lg border border-slate-800 bg-[#0F172A]">
          {report.checks.map((check) => (
            <div key={check.criterion} className="p-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm font-medium text-slate-100">
                  {check.criterion}
                </span>
                <div className="flex items-center gap-4 shrink-0">
                  <span className="font-mono-tabular text-xs text-slate-300">
                    {check.score} / {check.maxScore}
                  </span>
                  <ValidationStatusLabel status={check.status} />
                </div>
              </div>
              <p className="text-xs leading-relaxed text-slate-300">
                {check.findings}
              </p>
              {check.suggestion && (
                <p className="text-xs leading-relaxed text-blue-300">
                  Suggestion: {check.suggestion}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Passed Checks, Issues Identified, Suggestions */}
      <div className="grid grid-cols-1 gap-5 border-t border-slate-800/80 pt-5 md:grid-cols-3">
        <div>
          <h4 className="text-xs font-semibold text-emerald-400">
            Passed Checks
          </h4>
          {report.passedChecks.length === 0 ? (
            <p className="mt-2 text-xs text-slate-400">No checks passed cleanly.</p>
          ) : (
            <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs text-slate-300">
              {report.passedChecks.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <h4 className="text-xs font-semibold text-amber-400">
            Issues Identified
          </h4>
          {report.issuesIdentified.length === 0 ? (
            <p className="mt-2 text-xs text-slate-400">
              No major alignment issues identified.
            </p>
          ) : (
            <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs text-slate-300">
              {report.issuesIdentified.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <h4 className="text-xs font-semibold text-blue-400">
            Suggestions for Improvement
          </h4>
          {report.suggestions.length === 0 ? (
            <p className="mt-2 text-xs text-slate-400">
              No additional improvements flagged.
            </p>
          ) : (
            <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs text-slate-300">
              {report.suggestions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Academic Honesty Disclaimer */}
      <div className="flex items-start gap-2.5 rounded-lg border border-slate-800 bg-[#0D1526] px-4 py-3 text-xs leading-relaxed text-slate-400">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
        <p>{report.disclaimer}</p>
      </div>
    </div>
  );
}
