import type {
  Stage1Output,
  Stage2Output,
  Stage3Output,
} from '../types/research.ts';

interface StageOutputsPanelProps {
  stage1: Stage1Output | null;
  stage2: Stage2Output | null;
  stage3: Stage3Output | null;
  activeStage: 1 | 2 | 3;
  onSelectStage: (stage: 1 | 2 | 3) => void;
}

export function StageOutputsPanel({
  stage1,
  stage2,
  stage3,
  activeStage,
  onSelectStage,
}: StageOutputsPanelProps) {
  return (
    <div className="rounded-xl border border-slate-800 bg-[#11192C] p-6">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-base font-semibold text-slate-100">
            Three-Stage Prompt-Chaining Outputs
          </h2>
          <p className="mt-0.5 text-xs text-slate-400">
            Inspect each intermediate stage output separately.
          </p>
        </div>

        <div
          className="inline-flex rounded-lg border border-slate-800 bg-[#0D1526] p-1"
          role="tablist"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeStage === 1}
            disabled={!stage1}
            onClick={() => onSelectStage(1)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 disabled:opacity-40 ${
              activeStage === 1
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:text-slate-100'
            }`}
          >
            Prompt 1: Problem
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeStage === 2}
            disabled={!stage2}
            onClick={() => onSelectStage(2)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 disabled:opacity-40 ${
              activeStage === 2
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:text-slate-100'
            }`}
          >
            Prompt 2: Objectives &amp; RQs
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeStage === 3}
            disabled={!stage3}
            onClick={() => onSelectStage(3)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 disabled:opacity-40 ${
              activeStage === 3
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:text-slate-100'
            }`}
          >
            Prompt 3: Methodology
          </button>
        </div>
      </div>

      {activeStage === 1 && stage1 && (
        <div className="mt-5 space-y-5 text-sm text-slate-200">
          <div>
            <h3 className="text-xs font-semibold text-blue-300">
              Background of the Research
            </h3>
            <p className="mt-1.5 leading-relaxed text-slate-300">
              {stage1.background}
            </p>
          </div>
          <div className="border-t border-slate-800/80 pt-4">
            <h3 className="text-xs font-semibold text-blue-300">
              Main Research Problem
            </h3>
            <p className="mt-1.5 leading-relaxed text-slate-300">
              {stage1.mainProblem}
            </p>
          </div>
          <div className="border-t border-slate-800/80 pt-4">
            <h3 className="text-xs font-semibold text-blue-300">
              Research Gap / Area Requiring Further Investigation
            </h3>
            <p className="mt-1.5 leading-relaxed text-slate-300">
              {stage1.researchGap}
            </p>
          </div>
          <div className="border-t border-slate-800/80 pt-4">
            <h3 className="text-xs font-semibold text-blue-300">
              Target Population
            </h3>
            <p className="mt-1.5 leading-relaxed text-slate-300">
              {stage1.targetPopulation}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 border-t border-slate-800/80 pt-4 md:grid-cols-2">
            <div>
              <h3 className="text-xs font-semibold text-blue-300">
                Key Concepts &amp; Variables
              </h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-300">
                {stage1.keyConceptsAndVariables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-semibold text-blue-300">
                Relevant Research Keywords
              </h3>
              <p className="mt-2 text-slate-300">
                {stage1.keywords.join(' · ')}
              </p>
              <p className="mt-3 text-xs text-slate-400">
                Verification note: {stage1.epistemicNote}
              </p>
            </div>
          </div>
        </div>
      )}

      {activeStage === 2 && stage2 && (
        <div className="mt-5 space-y-5 text-sm text-slate-200">
          <div>
            <h3 className="text-xs font-semibold text-blue-300">
              Overall Research Aim
            </h3>
            <p className="mt-1.5 leading-relaxed text-slate-300">
              {stage2.overallAim}
            </p>
          </div>

          <div className="border-t border-slate-800/80 pt-4">
            <h3 className="text-xs font-semibold text-blue-300">
              Measurable Research Objectives
            </h3>
            <div className="mt-2.5 space-y-2.5">
              {stage2.objectives.map((obj) => (
                <div
                  key={obj.id}
                  className="rounded-lg border border-slate-800 bg-[#0F172A] px-4 py-3"
                >
                  <p className="font-medium text-slate-100">
                    <span className="font-mono-tabular text-blue-400">
                      {obj.id}.
                    </span>{' '}
                    {obj.objective}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Measurable indicator: {obj.measurableIndicator}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-800/80 pt-4">
            <h3 className="text-xs font-semibold text-blue-300">
              Corresponding Research Questions &amp; Alignment
            </h3>
            <div className="mt-2.5 space-y-2.5">
              {stage2.researchQuestions.map((rq) => (
                <div
                  key={rq.id}
                  className="rounded-lg border border-slate-800 bg-[#0F172A] px-4 py-3"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-medium text-slate-100">
                      <span className="font-mono-tabular text-blue-400">
                        {rq.id}.
                      </span>{' '}
                      {rq.question}
                    </p>
                    <span className="font-mono-tabular text-xs text-slate-400">
                      Maps to {rq.linkedObjectiveId}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {stage2.alignmentMatrix.length > 0 && (
            <div className="border-t border-slate-800/80 pt-4">
              <h3 className="text-xs font-semibold text-blue-300">
                Objective-to-Question Alignment Rationale
              </h3>
              <div className="mt-2 space-y-2 text-xs text-slate-300">
                {stage2.alignmentMatrix.map((row) => (
                  <p key={`${row.objectiveId}-${row.questionId}`}>
                    <span className="font-mono-tabular font-semibold text-slate-100">
                      {row.objectiveId} → {row.questionId}:
                    </span>{' '}
                    {row.rationale}
                  </p>
                ))}
              </div>
            </div>
          )}

          <div className="border-t border-slate-800/80 pt-4">
            <h3 className="text-xs font-semibold text-blue-300">
              Hypotheses Assessment
            </h3>
            <p className="mt-1.5 text-xs text-slate-400">
              {stage2.hypothesesAppropriate
                ? 'Hypotheses included for quantitative testing:'
                : 'Formal hypotheses omitted:'}{' '}
              {stage2.hypothesesRationale}
            </p>
            {stage2.hypotheses.length > 0 && (
              <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-300">
                {stage2.hypotheses.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {activeStage === 3 && stage3 && (
        <div className="mt-5 grid grid-cols-1 gap-5 text-sm text-slate-200 md:grid-cols-2">
          <div>
            <h3 className="text-xs font-semibold text-blue-300">
              Research Design
            </h3>
            <p className="mt-1 leading-relaxed text-slate-300">
              {stage3.researchDesign}
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold text-blue-300">
              Research Approach
            </h3>
            <p className="mt-1 leading-relaxed text-slate-300">
              {stage3.researchApproach}
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold text-blue-300">
              Sampling Method
            </h3>
            <p className="mt-1 leading-relaxed text-slate-300">
              {stage3.samplingMethod}
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold text-blue-300">
              Target Population &amp; Sample Size
            </h3>
            <p className="mt-1 leading-relaxed text-slate-300">
              {stage3.targetPopulation} · {stage3.sampleSize}
            </p>
          </div>
          <div className="md:col-span-2 border-t border-slate-800/80 pt-4">
            <h3 className="text-xs font-semibold text-blue-300">
              Data Collection Methods
            </h3>
            <p className="mt-1 leading-relaxed text-slate-300">
              {stage3.dataCollectionMethods}
            </p>
          </div>
          <div className="md:col-span-2 border-t border-slate-800/80 pt-4">
            <h3 className="text-xs font-semibold text-blue-300">
              Data Analysis Methods
            </h3>
            <p className="mt-1 leading-relaxed text-slate-300">
              {stage3.dataAnalysisMethods}
            </p>
          </div>
          <div className="border-t border-slate-800/80 pt-4">
            <h3 className="text-xs font-semibold text-blue-300">
              Ethical Considerations
            </h3>
            <p className="mt-1 leading-relaxed text-slate-300">
              {stage3.ethicalConsiderations}
            </p>
          </div>
          <div className="border-t border-slate-800/80 pt-4">
            <h3 className="text-xs font-semibold text-blue-300">
              Research Limitations
            </h3>
            <p className="mt-1 leading-relaxed text-slate-300">
              {stage3.limitations}
            </p>
          </div>
          <div className="md:col-span-2 border-t border-slate-800/80 pt-4">
            <h3 className="text-xs font-semibold text-blue-300">
              Student Requirements Alignment Summary
            </h3>
            <p className="mt-1 leading-relaxed text-slate-300">
              {stage3.requirementsAlignmentSummary}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
