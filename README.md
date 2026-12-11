# ResearchMate AI — Academic Research Proposal Assistant

ResearchMate AI is an AI-powered academic research proposal assistant built to help college students connect their research problem, objectives, research questions, hypotheses, literature review, research methodology, expected outcomes, and references into a coherent 12-section proposal.

## Architecture & Workflow Diagram

```text
Student Input
  ↓
Research Topic and Requirements
  ↓
Prompt 1 — Research Problem Identification
  ↓
Prompt 2 — Objectives and Research Questions
  ↓
Prompt 3 — Research Methodology
  ↓
Complete Research Proposal (12 Sections)
  ↓
Validation (5 Alignment & Requirements Checks)
  ↓
Reference Verification (Manual Verification Flagging)
  ↓
SQLite History Storage (researchmate.db)
  ↓
PDF / DOCX Export
```

## Key Features

- **Three-Stage Prompt Chaining (`server/gemini.ts`)**: Runs sequential Gemini API stages (`Stage 1 -> Stage 2 -> Stage 3 -> 12-Section Compilation`), passing structured JSON forward to preserve methodological alignment and student constraints.
- **Five-Point Validation Audit**: Evaluates Problem vs Objectives, Objectives vs Research Questions, Research Questions vs Methodology, Methodology vs Student Requirements, and Reference Verification without falsely marking unverified references as verified.
- **Persistent SQLite History (`server/db.ts`)**: Stores generated proposals, intermediate stage outputs, edits, and validation reports locally in `researchmate.db`.
- **Academic PDF & DOCX Export (`server/export.ts`)**: Generates formatted `.pdf` (via `pdfkit`) and `.docx` (via `docx`) files containing the proposal title, metadata, creation date, all 12 numbered sections, and reference verification notes.
- **Five Sample Test Cases (`src/data/sampleTestCases.ts`)**: Covers AI in Education, Cybersecurity Awareness, Social Media & Study Habits, E-Commerce Customer Reviews, and Green Computing Practices.

## Scripts

- `npm run dev` — Starts the Express + Vite development server on port 3000.
- `npm run build` — Builds the React frontend bundle into `dist/`.
- `npm run lint` — Runs TypeScript type checking (`tsc --noEmit`).
- `npm start` — Starts `server.ts` in production mode.
