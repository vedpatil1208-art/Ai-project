import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  FlaskConical,
  Loader2,
  Play,
  RotateCcw,
} from 'lucide-react';
import { SAMPLE_TEST_CASES } from '../data/sampleTestCases.ts';
import type {
  ProposalInput,
  ResearchType,
  SavedProposal,
  Stage1Output,
  Stage2Output,
  Stage3Output,
} from '../types/research.ts';
import { ProposalDetailView } from './ProposalDetailView.tsx';
import { StageOutputsPanel } from './StageOutputsPanel.tsx';
import { parseApiResponse } from '../utils/api.ts';

interface CreateProposalViewProps {
  onProposalCreated: (proposal: SavedProposal) => void;
  onProposalUpdated: (proposal: SavedProposal) => void;
}

const INITIAL_INPUT: ProposalInput = {
  topic: '',
  domain: '',
  problemDescription: '',
  objectives: '',
  requirements: '',
  targetPopulation: '',
  sampleSize: '',
  duration: '',
  researchType: 'Mixed Methods',
};

type GenerationPhase =
  | 'idle'
  | 'stage1'
  | 'stage2'
  | 'stage3'
  | 'compiling'
  | 'done'
  | 'error';

const RESEARCH_TYPES: ResearchType[] = [
  'Qualitative',
  'Quantitative',
  'Mixed Methods',
];

export function CreateProposalView({
  onProposalCreated,
  onProposalUpdated,
}: CreateProposalViewProps) {
  const [form, setForm] = useState<ProposalInput>(INITIAL_INPUT);
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof ProposalInput, string>>
  >({});
  const [phase, setPhase] = useState<GenerationPhase>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [stage1, setStage1] = useState<Stage1Output | null>(null);
  const [stage2, setStage2] = useState<Stage2Output | null>(null);
  const [stage3, setStage3] = useState<Stage3Output | null>(null);
  const [activeStageTab, setActiveStageTab] = useState<1 | 2 | 3>(1);
  const [createdProposal, setCreatedProposal] = useState<SavedProposal | null>(
    null
  );

  const isRunning =
    phase === 'stage1' ||
    phase === 'stage2' ||
    phase === 'stage3' ||
    phase === 'compiling';

  const validateForm = (): boolean => {
    const errors: Partial<Record<keyof ProposalInput, string>> = {};
    if (!form.topic.trim()) errors.topic = 'Research Topic is required.';
    if (!form.domain.trim()) errors.domain = 'Research Domain is required.';
    if (!form.problemDescription.trim())
      errors.problemDescription = 'Problem Description is required.';
    if (!form.targetPopulation.trim())
      errors.targetPopulation = 'Target Population is required.';
    if (!form.sampleSize.trim())
      errors.sampleSize = 'Sample Size is required.';
    if (!form.duration.trim())
      errors.duration = 'Research Duration is required.';

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleLoadSample = (sampleId: string) => {
    const found = SAMPLE_TEST_CASES.find((t) => t.id === sampleId);
    if (!found) return;
    setForm(found.input);
    setFieldErrors({});
    setErrorMessage(null);
  };

  const handleReset = () => {
    setForm(INITIAL_INPUT);
    setFieldErrors({});
    setPhase('idle');
    setErrorMessage(null);
    setStage1(null);
    setStage2(null);
    setStage3(null);
    setCreatedProposal(null);
  };

  const executePipeline = async () => {
    if (!validateForm()) return;

    setErrorMessage(null);
    setStage1(null);
    setStage2(null);
    setStage3(null);
    setCreatedProposal(null);

    try {
      // Stage 1: Research Problem Identification
      setPhase('stage1');
      await new Promise((r) => setTimeout(r, 180));
      const res1 = await fetch('/api/ai/stage1', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input: form }),
      });
      const data1 = await parseApiResponse<{ stage1: Stage1Output }>(res1);
      setStage1(data1.stage1);
      setActiveStageTab(1);

      // Stage 2: Research Objectives & Questions
      setPhase('stage2');
      await new Promise((r) => setTimeout(r, 180));
      const res2 = await fetch('/api/ai/stage2', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          input: form,
          stage1: data1.stage1,
        }),
      });
      const data2 = await parseApiResponse<{ stage2: Stage2Output }>(res2);
      setStage2(data2.stage2);
      setActiveStageTab(2);

      // Stage 3: Research Methodology
      setPhase('stage3');
      await new Promise((r) => setTimeout(r, 180));
      const res3 = await fetch('/api/ai/stage3', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          input: form,
          stage1: data1.stage1,
          stage2: data2.stage2,
        }),
      });
      const data3 = await parseApiResponse<{ stage3: Stage3Output }>(res3);
      setStage3(data3.stage3);
      setActiveStageTab(3);

      // Compile 12 sections and persist to SQLite
      setPhase('compiling');
      await new Promise((r) => setTimeout(r, 180));
      const resCompile = await fetch('/api/ai/compile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          input: form,
          stage1: data1.stage1,
          stage2: data2.stage2,
          stage3: data3.stage3,
        }),
      });
      const dataCompile = await parseApiResponse<{ proposal: SavedProposal }>(
        resCompile
      );

      setPhase('done');
      setCreatedProposal(dataCompile.proposal);
      onProposalCreated(dataCompile.proposal);
    } catch (err) {
      setPhase('error');
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'An unexpected error occurred during proposal generation.'
      );
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await executePipeline();
  };

  if (createdProposal) {
    return (
      <ProposalDetailView
        proposal={createdProposal}
        onBack={() => setCreatedProposal(null)}
        onProposalUpdated={(updated) => {
          setCreatedProposal(updated);
          onProposalUpdated(updated);
        }}
      />
    );
  }

  const stageStatus = (target: 'stage1' | 'stage2' | 'stage3' | 'compiling') => {
    const order = ['stage1', 'stage2', 'stage3', 'compiling', 'done'];
    const currentIdx = order.indexOf(phase);
    const targetIdx = order.indexOf(target);

    if (target === 'stage1' && stage1) return 'completed';
    if (target === 'stage2' && stage2) return 'completed';
    if (target === 'stage3' && stage3) return 'completed';
    if (phase === target) return 'running';
    if (currentIdx > targetIdx && phase !== 'error') return 'completed';
    return 'pending';
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-50">
            Create Research Proposal
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Enter your study parameters or load a sample research case to run
            the three-stage prompt chain.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          disabled={isRunning}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0F172A] px-3.5 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800 disabled:opacity-50 whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Form</span>
        </button>
      </div>

      {/* Sample Test Cases Loader */}
      <section className="rounded-xl border border-slate-800 bg-[#11192C] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-300">
            <FlaskConical className="h-4 w-4" />
            <span>Load Sample Test Case</span>
          </div>
          <span className="text-xs text-slate-400">
            Pre-fills all form fields with a structured academic research case
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {SAMPLE_TEST_CASES.map((tc) => (
            <button
              key={tc.id}
              type="button"
              disabled={isRunning}
              onClick={() => handleLoadSample(tc.id)}
              className="rounded-lg border border-slate-700/80 bg-[#0F172A] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-blue-500/60 hover:bg-blue-950/30 hover:text-blue-200 disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              {tc.label}
            </button>
          ))}
        </div>
      </section>

      {/* Proposal Input Form */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-xl border border-slate-800 bg-[#11192C] p-6 sm:p-8 space-y-5"
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="md:col-span-2">
            <label
              htmlFor="topic"
              className="block text-xs font-semibold text-slate-200"
            >
              Research Topic *
            </label>
            <input
              id="topic"
              type="text"
              value={form.topic}
              disabled={isRunning}
              onChange={(e) => {
                setForm({ ...form, topic: e.target.value });
                if (fieldErrors.topic)
                  setFieldErrors({ ...fieldErrors, topic: undefined });
              }}
              placeholder="e.g., Impact of AI-Powered Study Assistants on Learning and Academic Performance"
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1120] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none disabled:opacity-60"
            />
            {fieldErrors.topic && (
              <p className="mt-1 text-xs text-red-400">{fieldErrors.topic}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="domain"
              className="block text-xs font-semibold text-slate-200"
            >
              Research Domain *
            </label>
            <input
              id="domain"
              type="text"
              value={form.domain}
              disabled={isRunning}
              onChange={(e) => {
                setForm({ ...form, domain: e.target.value });
                if (fieldErrors.domain)
                  setFieldErrors({ ...fieldErrors, domain: undefined });
              }}
              placeholder="e.g., Educational Technology, Cybersecurity"
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1120] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none disabled:opacity-60"
            />
            {fieldErrors.domain && (
              <p className="mt-1 text-xs text-red-400">{fieldErrors.domain}</p>
            )}
          </div>

          <div>
            <span className="block text-xs font-semibold text-slate-200">
              Research Type *
            </span>
            <div
              className="mt-1.5 grid grid-cols-3 gap-1.5 rounded-lg border border-slate-700 bg-[#0B1120] p-1"
              role="radiogroup"
              aria-label="Research Type"
            >
              {RESEARCH_TYPES.map((rt) => (
                <button
                  key={rt}
                  type="button"
                  disabled={isRunning}
                  onClick={() => setForm({ ...form, researchType: rt })}
                  className={`rounded-md px-2.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    form.researchType === rt
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:text-slate-100'
                  }`}
                >
                  {rt}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="problemDescription"
              className="block text-xs font-semibold text-slate-200"
            >
              Problem Description *
            </label>
            <textarea
              id="problemDescription"
              rows={3}
              value={form.problemDescription}
              disabled={isRunning}
              onChange={(e) => {
                setForm({ ...form, problemDescription: e.target.value });
                if (fieldErrors.problemDescription)
                  setFieldErrors({
                    ...fieldErrors,
                    problemDescription: undefined,
                  });
              }}
              placeholder="Describe the core academic or practical problem your research addresses..."
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1120] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none disabled:opacity-60"
            />
            {fieldErrors.problemDescription && (
              <p className="mt-1 text-xs text-red-400">
                {fieldErrors.problemDescription}
              </p>
            )}
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="objectives"
              className="block text-xs font-semibold text-slate-200"
            >
              Research Objectives (Initial Goals)
            </label>
            <textarea
              id="objectives"
              rows={2}
              value={form.objectives}
              disabled={isRunning}
              onChange={(e) =>
                setForm({ ...form, objectives: e.target.value })
              }
              placeholder="Outline what you aim to evaluate, measure, or explore..."
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1120] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none disabled:opacity-60"
            />
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="requirements"
              className="block text-xs font-semibold text-slate-200"
            >
              Research Requirements &amp; Ethical Constraints
            </label>
            <textarea
              id="requirements"
              rows={2}
              value={form.requirements}
              disabled={isRunning}
              onChange={(e) =>
                setForm({ ...form, requirements: e.target.value })
              }
              placeholder="e.g., Online questionnaire and 5–8 interviews; protect participant privacy; do not collect passwords or financial information"
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1120] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none disabled:opacity-60"
            />
          </div>

          <div className="md:col-span-2 grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div>
              <label
                htmlFor="targetPopulation"
                className="block text-xs font-semibold text-slate-200"
              >
                Target Population *
              </label>
              <input
                id="targetPopulation"
                type="text"
                value={form.targetPopulation}
                disabled={isRunning}
                onChange={(e) => {
                  setForm({ ...form, targetPopulation: e.target.value });
                  if (fieldErrors.targetPopulation)
                    setFieldErrors({
                      ...fieldErrors,
                      targetPopulation: undefined,
                    });
                }}
                placeholder="e.g., Undergraduate college students"
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1120] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none disabled:opacity-60"
              />
              {fieldErrors.targetPopulation && (
                <p className="mt-1 text-xs text-red-400">
                  {fieldErrors.targetPopulation}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="sampleSize"
                className="block text-xs font-semibold text-slate-200"
              >
                Sample Size *
              </label>
              <input
                id="sampleSize"
                type="text"
                value={form.sampleSize}
                disabled={isRunning}
                onChange={(e) => {
                  setForm({ ...form, sampleSize: e.target.value });
                  if (fieldErrors.sampleSize)
                    setFieldErrors({ ...fieldErrors, sampleSize: undefined });
                }}
                placeholder="e.g., Approximately 60"
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1120] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none disabled:opacity-60"
              />
              {fieldErrors.sampleSize && (
                <p className="mt-1 text-xs text-red-400">
                  {fieldErrors.sampleSize}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="duration"
                className="block text-xs font-semibold text-slate-200"
              >
                Research Duration *
              </label>
              <input
                id="duration"
                type="text"
                value={form.duration}
                disabled={isRunning}
                onChange={(e) => {
                  setForm({ ...form, duration: e.target.value });
                  if (fieldErrors.duration)
                    setFieldErrors({ ...fieldErrors, duration: undefined });
                }}
                placeholder="e.g., 4 weeks"
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1120] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none disabled:opacity-60"
              />
              {fieldErrors.duration && (
                <p className="mt-1 text-xs text-red-400">
                  {fieldErrors.duration}
                </p>
              )}
            </div>
          </div>
        </div>

        {errorMessage && (
          <div className="rounded-lg border border-red-500/30 bg-red-950/30 px-4 py-3 text-sm text-red-200">
            <p>{errorMessage}</p>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 pt-5">
          <p className="text-xs text-slate-400">
            Runs three sequential prompt stages, compiles 12 sections, and saves
            to SQLite.
          </p>

          <button
            type="submit"
            disabled={isRunning}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-500 disabled:opacity-60 whitespace-nowrap shrink-0"
          >
            {isRunning ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Play className="h-4 w-4" />
            )}
            <span>
              {isRunning ? 'Generating Proposal...' : 'Generate Proposal'}
            </span>
          </button>
        </div>
      </form>

      {/* Three-Stage Progress Indicator */}
      {phase !== 'idle' && (
        <section className="rounded-xl border border-slate-800 bg-[#11192C] p-6">
          <h2 className="text-sm font-semibold text-slate-100">
            Three-Stage Generation Progress
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-4">
            {[
              {
                key: 'stage1' as const,
                label: 'Stage 1: Problem Identification',
              },
              {
                key: 'stage2' as const,
                label: 'Stage 2: Objectives & RQs',
              },
              {
                key: 'stage3' as const,
                label: 'Stage 3: Methodology',
              },
              {
                key: 'compiling' as const,
                label: 'Compile 12 Sections & Save',
              },
            ].map((step) => {
              const status = stageStatus(step.key);
              return (
                <div
                  key={step.key}
                  className={`flex items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-xs font-medium ${
                    status === 'completed'
                      ? 'border-emerald-500/35 bg-emerald-950/20 text-emerald-300'
                      : status === 'running'
                        ? 'border-blue-500/45 bg-blue-950/30 text-blue-200'
                        : 'border-slate-800 bg-[#0F172A] text-slate-400'
                  }`}
                >
                  {status === 'completed' ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  ) : status === 'running' ? (
                    <Loader2 className="h-4 w-4 shrink-0 animate-spin text-blue-400" />
                  ) : (
                    <span className="h-2 w-2 rounded-full bg-slate-600 shrink-0" />
                  )}
                  <span className="truncate">{step.label}</span>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Intermediate Stage Outputs (displayed separately as each completes) */}
      {(stage1 || stage2 || stage3) && (
        <StageOutputsPanel
          stage1={stage1}
          stage2={stage2}
          stage3={stage3}
          activeStage={activeStageTab}
          onSelectStage={setActiveStageTab}
        />
      )}
    </div>
  );
}
