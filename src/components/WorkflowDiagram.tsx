import { ArrowDown } from 'lucide-react';

interface WorkflowStep {
  title: string;
  subtitle: string;
  kind: 'input' | 'prompt' | 'output' | 'check' | 'storage';
}

const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    title: 'Student Input',
    subtitle: 'Initial topic idea, domain, and problem context',
    kind: 'input',
  },
  {
    title: 'Research Topic and Requirements',
    subtitle:
      'Population, sample size, duration, research type, and ethical constraints',
    kind: 'input',
  },
  {
    title: 'Prompt 1 — Research Problem Identification',
    subtitle:
      'Generates background, core problem, cautious research gaps, variables, and keywords',
    kind: 'prompt',
  },
  {
    title: 'Prompt 2 — Objectives and Research Questions',
    subtitle:
      'Consumes Prompt 1 to produce overall aim, 4–5 measurable objectives, mapped RQs, and conditional hypotheses',
    kind: 'prompt',
  },
  {
    title: 'Prompt 3 — Research Methodology',
    subtitle:
      'Consumes Prompt 1 + Prompt 2 + constraints to design sampling, collection, analysis, and ethics',
    kind: 'prompt',
  },
  {
    title: 'Complete Research Proposal',
    subtitle:
      'Compiles all 12 standardized academic sections without fabricated empirical findings',
    kind: 'output',
  },
  {
    title: 'Validation',
    subtitle:
      'Audits Problem vs Objectives, Objectives vs RQs, RQs vs Methodology, and Student Requirements',
    kind: 'check',
  },
  {
    title: 'Reference Verification',
    subtitle:
      'Flags AI-suggested citations as Requires Verification rather than falsely marking them verified',
    kind: 'check',
  },
  {
    title: 'SQLite History Storage',
    subtitle:
      'Persists inputs, 3-stage outputs, 12-section document, and validation scores locally on disk',
    kind: 'storage',
  },
  {
    title: 'PDF / DOCX Export',
    subtitle:
      'Generates formatted academic documents with title, creation date, 12 sections, and references',
    kind: 'storage',
  },
];

function getStepAccent(kind: WorkflowStep['kind']): string {
  switch (kind) {
    case 'prompt':
      return 'border-blue-500/40 bg-blue-950/25';
    case 'check':
      return 'border-amber-500/35 bg-amber-950/15';
    case 'storage':
      return 'border-emerald-500/35 bg-emerald-950/15';
    default:
      return 'border-slate-700/90 bg-[#0F172A]';
  }
}

export function WorkflowDiagram() {
  return (
    <div className="rounded-xl border border-slate-800 bg-[#11192C] p-6 sm:p-8">
      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-lg font-semibold text-slate-100">
            End-to-End Architecture &amp; Pipeline Diagram
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Sequential data flow from student specification through three-stage
            prompt chaining, validation, and export.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
          <span>Blue: AI Chaining Stage</span>
          <span aria-hidden="true">·</span>
          <span>Amber: Quality &amp; Verification</span>
          <span aria-hidden="true">·</span>
          <span>Green: Persistence &amp; Export</span>
        </div>
      </div>

      <div className="mx-auto flex max-w-2xl flex-col items-center">
        {WORKFLOW_STEPS.map((step, index) => (
          <div key={step.title} className="flex w-full flex-col items-center">
            <div
              className={`w-full rounded-lg border px-5 py-3.5 transition-colors ${getStepAccent(
                step.kind
              )}`}
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-sm font-semibold text-slate-100">
                  {step.title}
                </h3>
                <span className="font-mono-tabular text-xs text-slate-400 shrink-0">
                  Step {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                {step.subtitle}
              </p>
            </div>

            {index < WORKFLOW_STEPS.length - 1 && (
              <div className="flex h-7 items-center justify-center text-blue-400/80">
                <ArrowDown className="h-4 w-4" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
