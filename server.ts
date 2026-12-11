import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { createServer as createViteServer } from 'vite';
import {
  createProposal,
  deleteProposal,
  getDashboardStats,
  getDb,
  getProposalById,
  listAllValidations,
  listProposals,
  saveValidation,
  updateProposalSections,
} from './server/db.ts';
import {
  compileDemoProposal,
  runDemoStage1,
  runDemoStage2,
  runDemoStage3,
  runDemoValidation,
} from './server/demoData.ts';
import {
  generateProposalDocxBuffer,
  generateProposalPdfBuffer,
} from './server/export.ts';
import type {
  ProposalInput,
  ProposalSections,
  Stage1Output,
  Stage2Output,
  Stage3Output,
} from './src/types/research.ts';

function validateProposalInput(input: Partial<ProposalInput>): string | null {
  if (!input.topic?.trim()) return 'Research Topic is required.';
  if (!input.domain?.trim()) return 'Research Domain is required.';
  if (!input.problemDescription?.trim())
    return 'Problem Description is required.';
  if (!input.targetPopulation?.trim()) return 'Target Population is required.';
  if (!input.sampleSize?.trim()) return 'Sample Size is required.';
  if (!input.duration?.trim()) return 'Research Duration is required.';
  if (
    input.researchType !== 'Qualitative' &&
    input.researchType !== 'Quantitative' &&
    input.researchType !== 'Mixed Methods'
  ) {
    return 'Research Type must be Qualitative, Quantitative, or Mixed Methods.';
  }
  return null;
}

function sanitizeFilename(title: string): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
  return slug || 'research-proposal';
}

function getErrorStatus(err: unknown): number {
  if (
    typeof err === 'object' &&
    err !== null &&
    'statusCode' in err &&
    typeof (err as { statusCode: unknown }).statusCode === 'number'
  ) {
    return (err as { statusCode: number }).statusCode;
  }
  return 500;
}

async function startServer() {
  // Initialize SQLite schema without clearing existing records
  getDb();

  const app = express();
  app.use(express.json({ limit: '4mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.get('/api/stats', (_req, res) => {
    try {
      const stats = getDashboardStats();
      res.json(stats);
    } catch (err) {
      res.status(500).json({
        error:
          err instanceof Error
            ? err.message
            : 'Failed to load dashboard statistics.',
      });
    }
  });

  app.get('/api/proposals', (req, res) => {
    try {
      const search =
        typeof req.query.search === 'string' ? req.query.search : undefined;
      const researchType =
        typeof req.query.researchType === 'string'
          ? req.query.researchType
          : undefined;
      const validationStatus =
        typeof req.query.validationStatus === 'string'
          ? req.query.validationStatus
          : undefined;
      const sortParam =
        typeof req.query.sort === 'string' ? req.query.sort : 'newest';
      const sort =
        sortParam === 'oldest' ||
        sortParam === 'title_asc' ||
        sortParam === 'score_desc'
          ? sortParam
          : 'newest';

      const proposals = listProposals({
        search,
        researchType,
        validationStatus,
        sort,
      });
      res.json({ proposals });
    } catch (err) {
      res.status(500).json({
        error:
          err instanceof Error ? err.message : 'Failed to fetch proposals.',
      });
    }
  });

  app.get('/api/proposals/:id', (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid proposal ID.' });
      return;
    }

    try {
      const proposal = getProposalById(id);
      if (!proposal) {
        res.status(404).json({ error: 'Proposal not found.' });
        return;
      }
      res.json({ proposal });
    } catch (err) {
      res.status(500).json({
        error: err instanceof Error ? err.message : 'Failed to load proposal.',
      });
    }
  });

  app.post('/api/ai/stage1', (req, res) => {
    const body = req.body as Partial<ProposalInput> & {
      input?: Partial<ProposalInput>;
    };
    const input = body.input ?? body;

    const validationErr = validateProposalInput(input);
    if (validationErr) {
      res.status(400).json({ error: validationErr });
      return;
    }

    try {
      const stage1 = runDemoStage1(input as ProposalInput);
      res.json({ stage1 });
    } catch (err) {
      res.status(getErrorStatus(err)).json({
        error:
          err instanceof Error
            ? err.message
            : 'Stage 1 (Problem Identification) failed.',
      });
    }
  });

  app.post('/api/ai/stage2', (req, res) => {
    const body = req.body as {
      input?: Partial<ProposalInput>;
      stage1?: Stage1Output;
    };
    const validationErr = validateProposalInput(body.input || {});
    if (validationErr) {
      res.status(400).json({ error: validationErr });
      return;
    }
    if (!body.stage1) {
      res
        .status(400)
        .json({ error: 'Stage 1 output is required for Stage 2.' });
      return;
    }

    try {
      const stage2 = runDemoStage2(body.input as ProposalInput);
      res.json({ stage2 });
    } catch (err) {
      res.status(getErrorStatus(err)).json({
        error:
          err instanceof Error
            ? err.message
            : 'Stage 2 (Objectives & Questions) failed.',
      });
    }
  });

  app.post('/api/ai/stage3', (req, res) => {
    const body = req.body as {
      input?: Partial<ProposalInput>;
      stage1?: Stage1Output;
      stage2?: Stage2Output;
    };
    const validationErr = validateProposalInput(body.input || {});
    if (validationErr) {
      res.status(400).json({ error: validationErr });
      return;
    }
    if (!body.stage1 || !body.stage2) {
      res.status(400).json({
        error: 'Stage 1 and Stage 2 outputs are required for Stage 3.',
      });
      return;
    }

    try {
      const stage3 = runDemoStage3(body.input as ProposalInput);
      res.json({ stage3 });
    } catch (err) {
      res.status(getErrorStatus(err)).json({
        error:
          err instanceof Error ? err.message : 'Stage 3 (Methodology) failed.',
      });
    }
  });

  app.post('/api/ai/compile', (req, res) => {
    const body = req.body as {
      input?: Partial<ProposalInput>;
      stage1?: Stage1Output;
      stage2?: Stage2Output;
      stage3?: Stage3Output;
    };
    const validationErr = validateProposalInput(body.input || {});
    if (validationErr) {
      res.status(400).json({ error: validationErr });
      return;
    }
    if (!body.stage1 || !body.stage2 || !body.stage3) {
      res.status(400).json({
        error: 'All three stage outputs are required to compile the proposal.',
      });
      return;
    }

    try {
      const sections = compileDemoProposal(body.input as ProposalInput);
      const saved = createProposal({
        input: body.input as ProposalInput,
        stage1: body.stage1,
        stage2: body.stage2,
        stage3: body.stage3,
        sections,
        generationMode: 'demo',
      });
      res.status(201).json({ proposal: saved });
    } catch (err) {
      res.status(getErrorStatus(err)).json({
        error:
          err instanceof Error
            ? err.message
            : 'Failed to compile and save complete proposal.',
      });
    }
  });

  app.post('/api/proposals', (req, res) => {
    const body = req.body as {
      input?: Partial<ProposalInput>;
      stage1?: Stage1Output;
      stage2?: Stage2Output;
      stage3?: Stage3Output;
      sections?: ProposalSections;
    };

    const validationErr = validateProposalInput(body.input || {});
    if (validationErr) {
      res.status(400).json({ error: validationErr });
      return;
    }
    if (!body.stage1 || !body.stage2 || !body.stage3 || !body.sections) {
      res.status(400).json({
        error: 'Complete proposal stages and 12 sections are required.',
      });
      return;
    }

    try {
      const saved = createProposal({
        input: body.input as ProposalInput,
        stage1: body.stage1,
        stage2: body.stage2,
        stage3: body.stage3,
        sections: body.sections,
      });
      res.status(201).json({ proposal: saved });
    } catch (err) {
      res.status(500).json({
        error: err instanceof Error ? err.message : 'Failed to save proposal.',
      });
    }
  });

  app.patch('/api/proposals/:id', (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid proposal ID.' });
      return;
    }

    const body = req.body as { sections?: ProposalSections };
    if (!body.sections || typeof body.sections !== 'object') {
      res.status(400).json({ error: 'Updated sections object is required.' });
      return;
    }

    try {
      const updated = updateProposalSections(id, body.sections);
      if (!updated) {
        res.status(404).json({ error: 'Proposal not found.' });
        return;
      }
      res.json({ proposal: updated });
    } catch (err) {
      res.status(500).json({
        error:
          err instanceof Error ? err.message : 'Failed to update proposal.',
      });
    }
  });

  app.delete('/api/proposals/:id', (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid proposal ID.' });
      return;
    }

    try {
      const deleted = deleteProposal(id);
      if (!deleted) {
        res.status(404).json({ error: 'Proposal not found.' });
        return;
      }
      res.json({ deleted: true, id });
    } catch (err) {
      res.status(500).json({
        error:
          err instanceof Error ? err.message : 'Failed to delete proposal.',
      });
    }
  });

  app.post('/api/proposals/:id/validate', (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid proposal ID.' });
      return;
    }

    try {
      const proposal = getProposalById(id);
      if (!proposal) {
        res.status(404).json({ error: 'Proposal not found.' });
        return;
      }

      const reportData = runDemoValidation(proposal);
      const savedReport = saveValidation(id, reportData);
      res.json({ validation: savedReport });
    } catch (err) {
      res.status(getErrorStatus(err)).json({
        error:
          err instanceof Error ? err.message : 'Proposal validation failed.',
      });
    }
  });

  app.get('/api/validations', (_req, res) => {
    try {
      const validations = listAllValidations();
      res.json({ validations });
    } catch (err) {
      res.status(500).json({
        error:
          err instanceof Error
            ? err.message
            : 'Failed to load validation results.',
      });
    }
  });

  app.get('/api/proposals/:id/export/pdf', async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid proposal ID.' });
      return;
    }

    try {
      const proposal = getProposalById(id);
      if (!proposal) {
        res.status(404).json({ error: 'Proposal not found.' });
        return;
      }

      const pdfBuffer = await generateProposalPdfBuffer(proposal);
      const filename = `${sanitizeFilename(proposal.title)}.pdf`;

      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader(
        'Content-Disposition',
        `attachment; filename="${filename}"`
      );
      res.setHeader('Content-Length', pdfBuffer.length);
      res.send(pdfBuffer);
    } catch (err) {
      res.status(500).json({
        error:
          err instanceof Error ? err.message : 'Failed to generate PDF export.',
      });
    }
  });

  app.get('/api/proposals/:id/export/docx', async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid proposal ID.' });
      return;
    }

    try {
      const proposal = getProposalById(id);
      if (!proposal) {
        res.status(404).json({ error: 'Proposal not found.' });
        return;
      }

      const docxBuffer = await generateProposalDocxBuffer(proposal);
      const filename = `${sanitizeFilename(proposal.title)}.docx`;

      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      );
      res.setHeader(
        'Content-Disposition',
        `attachment; filename="${filename}"`
      );
      res.setHeader('Content-Length', docxBuffer.length);
      res.send(docxBuffer);
    } catch (err) {
      res.status(500).json({
        error:
          err instanceof Error
            ? err.message
            : 'Failed to generate DOCX export.',
      });
    }
  });

  // Ensure unknown /api/* routes or middleware errors always respond with JSON
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  app.use(
    (
      err: unknown,
      req: express.Request,
      res: express.Response,
      next: express.NextFunction
    ) => {
      if (req.path.startsWith('/api')) {
        const message =
          err instanceof Error ? err.message : 'Internal server error.';
        res.status(getErrorStatus(err)).json({ error: message });
        return;
      }
      next(err);
    }
  );

  const isProd = process.env.NODE_ENV === 'production';
  const distDir = path.resolve(process.cwd(), 'dist');

  if (isProd && fs.existsSync(distDir)) {
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`ResearchMate AI server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});
