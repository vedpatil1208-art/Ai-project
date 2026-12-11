import { useState } from 'react';
import { WorkflowDiagram } from './WorkflowDiagram.tsx';

type AboutTab = 'overview' | 'prompt-engineering' | 'workflow';

const COMPARISON_ROWS = [
  {
    criterion: 'Completeness',
    singleStep:
      'Often omits methodology sub-details, ethics, or hypotheses when asked for an entire proposal in one short prompt.',
    structuredSingle:
      'Covers requested headings, though later sections like limitations and analysis become compressed under one output budget.',
    threeStage:
      'Dedicates focused reasoning to Problem Identification, Objectives/RQs, and Methodology before assembling all 12 sections.',
  },
  {
    criterion: 'Consistency',
    singleStep:
      'High risk of drift where methodology instruments do not correspond to the stated research questions.',
    structuredSingle:
      'Improved heading order, but objectives and sample constraints can still contradict across a long single generation.',
    threeStage:
      'Explicitly passes Stage 1 into Stage 2 and Stages 1+2 into Stage 3, anchoring each stage to prior outputs.',
  },
  {
    criterion: 'Structure',
    singleStep:
      'Variable paragraph structure; headings and numbering often fluctuate between runs.',
    structuredSingle:
      'Enforces a fixed template, though internal objective-to-question mappings remain implicit.',
    threeStage:
      'Produces explicit structured schemas per stage (key concepts, O1–RQ1 alignment matrix, methodology breakdown) plus 12 uniform sections.',
  },
  {
    criterion: 'Context Retention',
    singleStep:
      'Initial student constraints (e.g., privacy exclusions or duration limits) are frequently forgotten by the methodology paragraph.',
    structuredSingle:
      'Moderate retention, but attention is split simultaneously across literature framing, RQs, and instrumentation.',
    threeStage:
      'Re-injects student constraints alongside prior stage JSON at every step, preserving population, sample size, and ethical limits.',
  },
  {
    criterion: 'Alignment (Objectives vs Methodology)',
    singleStep:
      'Weak coupling; qualitative questions sometimes receive quantitative survey methods without rationale.',
    structuredSingle:
      'Moderate coupling if instructed, yet lacks an explicit intermediate alignment matrix to verify against.',
    threeStage:
      'Stage 2 builds an objective-to-question alignment matrix first, and Stage 3 designs collection/analysis directly around those RQs.',
  },
];

export function AboutProjectView() {
  const [activeTab, setActiveTab] = useState<AboutTab>('overview');

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-50">
            About ResearchMate AI
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Architecture, three-stage prompt engineering rationale, workflow
            diagram, and academic limitations.
          </p>
        </div>

        <div
          className="inline-flex rounded-lg border border-slate-800 bg-[#0D1526] p-1"
          role="tablist"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'overview'}
            onClick={() => setActiveTab('overview')}
            className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'overview'
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:text-slate-100'
            }`}
          >
            Project Overview
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'prompt-engineering'}
            onClick={() => setActiveTab('prompt-engineering')}
            className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'prompt-engineering'
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:text-slate-100'
            }`}
          >
            Prompt Engineering
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'workflow'}
            onClick={() => setActiveTab('workflow')}
            className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'workflow'
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:text-slate-100'
            }`}
          >
            Workflow Diagram
          </button>
        </div>
      </div>

      {activeTab === 'overview' && (
        <div className="space-y-6">
          <section className="rounded-xl border border-slate-800 bg-[#11192C] p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="text-base font-semibold text-blue-300">
                Project Title
              </h2>
              <p className="mt-1.5 text-lg font-semibold text-slate-100">
                ResearchMate AI: AI-Based Academic Research Proposal Assistant
              </p>
            </div>

            <div className="border-t border-slate-800/80 pt-5">
              <h2 className="text-base font-semibold text-blue-300">
                Problem Statement
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                Undergraduate and college students frequently struggle to align
                their research problem statement with measurable objectives,
                focused research questions, appropriate hypotheses, and a
                coherent methodology within realistic sample size and duration
                limits. Single-prompt AI drafts often introduce logical gaps,
                fabricate citations, or violate study constraints.
              </p>
            </div>

            <div className="border-t border-slate-800/80 pt-5">
              <h2 className="text-base font-semibold text-blue-300">
                Project Objectives
              </h2>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-slate-300">
                <li>
                  Structure academic proposal drafting into a transparent
                  three-stage prompt-chaining workflow.
                </li>
                <li>
                  Enforce logical traceability between research problems,
                  objectives, research questions, hypotheses, and methodology.
                </li>
                <li>
                  Audit completed proposals against five explicit alignment and
                  requirement-compliance checks.
                </li>
                <li>
                  Prevent academic integrity pitfalls by refusing to fabricate
                  empirical findings and flagging references requiring manual
                  verification.
                </li>
                <li>
                  Persist all proposals and validations in SQLite with full
                  editing, search, and formatted PDF/DOCX export.
                </li>
              </ul>
            </div>

            <div className="grid grid-cols-1 gap-6 border-t border-slate-800/80 pt-5 md:grid-cols-2">
              <div>
                <h2 className="text-base font-semibold text-blue-300">
                  Technologies Used
                </h2>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-300">
                  <li>Frontend: React, TypeScript, Tailwind CSS</li>
                  <li>Backend: Node.js + Express (TypeScript server)</li>
                  <li>Workflow Engine: Three-Stage Predefined Prompt Pipeline</li>
                  <li>Database: SQLite (better-sqlite3 persistent storage)</li>
                  <li>Document Export: PDFKit (PDF) &amp; docx (Word DOCX)</li>
                </ul>
              </div>

              <div>
                <h2 className="text-base font-semibold text-blue-300">
                  Three-Stage Prompt-Chaining &amp; Validation
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Instead of generating a proposal in one monolithic call,
                  ResearchMate AI executes Stage 1 (Problem Identification),
                  feeds its structured output into Stage 2 (Objectives &amp;
                  Questions), feeds both into Stage 3 (Methodology), compiles
                  the 12-section proposal, and runs an independent 5-point
                  alignment audit.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 border-t border-slate-800/80 pt-5 md:grid-cols-3">
              <div>
                <h2 className="text-base font-semibold text-blue-300">
                  Expected Benefits
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Helps students learn research structure, inspect intermediate
                  reasoning at every stage, identify requirement mismatches
                  early, and export advisor-ready drafts for review.
                </p>
              </div>

              <div>
                <h2 className="text-base font-semibold text-blue-300">
                  Limitations
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Does not connect to live bibliographic databases (Crossref,
                  Scopus, IEEE Xplore) to verify DOIs or citation metadata;
                  AI-generated validation checks internal coherence rather than
                  guaranteeing scholarly correctness.
                </p>
              </div>

              <div>
                <h2 className="text-base font-semibold text-blue-300">
                  Future Scope
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Integration with Crossref/OpenAlex APIs for live DOI
                  verification, institutional citation style presets (APA 7,
                  IEEE), and faculty review comment workflows.
                </p>
              </div>
            </div>
          </section>
        </div>
      )}

      {activeTab === 'prompt-engineering' && (
        <div className="space-y-6">
          <section className="rounded-xl border border-slate-800 bg-[#11192C] p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-slate-100">
                How Three-Stage Prompt Chaining Works
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Context flows forward sequentially across three focused schemas
                before final compilation.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              <div className="rounded-lg border border-slate-800 bg-[#0F172A] p-4 space-y-2">
                <p className="font-mono-tabular text-xs font-medium text-blue-400">
                  Prompt 1
                </p>
                <h3 className="text-sm font-semibold text-slate-100">
                  Research Problem Identification
                </h3>
                <p className="text-xs leading-relaxed text-slate-300">
                  Receives raw student inputs (topic, domain, problem
                  description, population, constraints). Outputs structured
                  background, main problem, cautiously framed research gap,
                  concepts/variables, and search keywords.
                </p>
              </div>

              <div className="rounded-lg border border-slate-800 bg-[#0F172A] p-4 space-y-2">
                <p className="font-mono-tabular text-xs font-medium text-blue-400">
                  Prompt 2
                </p>
                <h3 className="text-sm font-semibold text-slate-100">
                  Research Objectives &amp; Questions
                </h3>
                <p className="text-xs leading-relaxed text-slate-300">
                  Receives student inputs plus the complete JSON output of
                  Prompt 1. Outputs 1 overall aim, 4–5 measurable objectives,
                  mapped research questions (RQ1–RQ5), an explicit alignment
                  matrix, and hypotheses only when appropriate.
                </p>
              </div>

              <div className="rounded-lg border border-slate-800 bg-[#0F172A] p-4 space-y-2">
                <p className="font-mono-tabular text-xs font-medium text-blue-400">
                  Prompt 3
                </p>
                <h3 className="text-sm font-semibold text-slate-100">
                  Research Methodology
                </h3>
                <p className="text-xs leading-relaxed text-slate-300">
                  Receives student requirements plus both Prompt 1 and Prompt 2
                  outputs. Outputs design, approach, sampling, instruments,
                  analysis, ethical safeguards, and limitations tailored to the
                  exact RQs and constraints.
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-slate-800 bg-[#11192C] p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-slate-100">
              Qualitative Comparison of Prompting Approaches
            </h2>
            <p className="mt-1 mb-5 text-sm text-slate-400">
              Honest architectural comparison across five academic quality
              dimensions (no fabricated experimental scores).
            </p>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-800 text-xs font-semibold text-slate-300">
                    <th className="py-3 pr-4">Dimension</th>
                    <th className="py-3 px-4">1. Single-Step Prompting</th>
                    <th className="py-3 px-4">
                      2. Structured Single-Prompt Approach
                    </th>
                    <th className="py-3 pl-4 text-blue-300">
                      3. Three-Stage Prompt Chaining
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 text-xs leading-relaxed text-slate-300">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.criterion} className="align-top">
                      <td className="py-3.5 pr-4 font-semibold text-slate-100 whitespace-nowrap">
                        {row.criterion}
                      </td>
                      <td className="py-3.5 px-4">{row.singleStep}</td>
                      <td className="py-3.5 px-4">{row.structuredSingle}</td>
                      <td className="py-3.5 pl-4 text-slate-100">
                        {row.threeStage}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {activeTab === 'workflow' && <WorkflowDiagram />}
    </div>
  );
}
