import PDFDocument from 'pdfkit';
import {
  AlignmentType,
  Document,
  HeadingLevel,
  Packer,
  Paragraph,
  TextRun,
} from 'docx';
import type { SavedProposal } from '../src/types/research.ts';

function formatDisplayDate(isoDate: string): string {
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) {
    return isoDate;
  }
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function getOrderedSections(proposal: SavedProposal): Array<{
  number: number;
  heading: string;
  body: string;
}> {
  const s = proposal.sections;
  const refsText =
    s.references && s.references.length > 0
      ? s.references
          .map(
            (ref, idx) =>
              `${idx + 1}. ${ref.citation}\n   Status: ${ref.verificationStatus}\n   Relevance: ${ref.topicRelevance}\n   Note: ${ref.verificationNote}`
          )
          .join('\n\n')
      : 'No references listed.';

  return [
    { number: 1, heading: 'Title', body: s.title || proposal.title },
    { number: 2, heading: 'Introduction', body: s.introduction },
    {
      number: 3,
      heading: 'Background of the Study',
      body: s.backgroundOfStudy,
    },
    { number: 4, heading: 'Problem Statement', body: s.problemStatement },
    { number: 5, heading: 'Research Objectives', body: s.researchObjectives },
    { number: 6, heading: 'Research Questions', body: s.researchQuestions },
    { number: 7, heading: 'Hypothesis', body: s.hypothesis },
    { number: 8, heading: 'Literature Review', body: s.literatureReview },
    { number: 9, heading: 'Research Methodology', body: s.researchMethodology },
    { number: 10, heading: 'Expected Outcomes', body: s.expectedOutcomes },
    { number: 11, heading: 'Limitations', body: s.limitations },
    { number: 12, heading: 'References', body: refsText },
  ];
}

export async function generateProposalPdfBuffer(
  proposal: SavedProposal
): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({
        size: 'A4',
        margins: { top: 56, bottom: 56, left: 56, right: 56 },
        bufferPages: true,
        info: {
          Title: proposal.title,
          Author: 'ResearchMate AI',
          Subject: `${proposal.domain} Research Proposal`,
        },
      });

      const chunks: Buffer[] = [];
      doc.on('data', (chunk: Buffer) => chunks.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(chunks)));
      doc.on('error', (err: Error) => reject(err));

      // Header Banner
      doc
        .font('Helvetica-Bold')
        .fontSize(10)
        .fillColor('#1D4ED8')
        .text('RESEARCHMATE AI — ACADEMIC RESEARCH PROPOSAL', {
          align: 'left',
        });

      doc.moveDown(0.5);

      // Proposal Title
      doc
        .font('Helvetica-Bold')
        .fontSize(20)
        .fillColor('#0F172A')
        .text(proposal.sections.title || proposal.title, {
          align: 'left',
          lineGap: 3,
        });

      doc.moveDown(0.6);

      // Metadata summary
      const metaLines = [
        `Research Domain: ${proposal.domain}`,
        `Research Type: ${proposal.researchType}`,
        `Target Population: ${proposal.input.targetPopulation}`,
        `Planned Sample Size: ${proposal.input.sampleSize}`,
        `Research Duration: ${proposal.input.duration}`,
        `Created Date: ${formatDisplayDate(proposal.createdAt)}`,
      ];

      doc.font('Helvetica').fontSize(10).fillColor('#475569');
      for (const line of metaLines) {
        doc.text(line, { lineGap: 2 });
      }

      doc.moveDown(0.6);
      doc
        .moveTo(56, doc.y)
        .lineTo(doc.page.width - 56, doc.y)
        .strokeColor('#CBD5E1')
        .lineWidth(1)
        .stroke();

      doc.moveDown(1);

      const orderedSections = getOrderedSections(proposal);

      for (const sec of orderedSections) {
        if (doc.y > doc.page.height - 130) {
          doc.addPage();
        }

        doc
          .font('Helvetica-Bold')
          .fontSize(13)
          .fillColor('#1E3A8A')
          .text(`${sec.number}. ${sec.heading}`);

        doc.moveDown(0.35);

        doc
          .font('Helvetica')
          .fontSize(10.5)
          .fillColor('#1E293B')
          .text(sec.body || 'Not provided.', {
            align: 'left',
            lineGap: 4,
          });

        doc.moveDown(0.9);
      }

      // Page numbers footer
      const range = doc.bufferedPageRange();
      for (let i = range.start; i < range.start + range.count; i++) {
        doc.switchToPage(i);
        doc
          .font('Helvetica')
          .fontSize(8.5)
          .fillColor('#64748B')
          .text(
            `ResearchMate AI · Page ${i + 1} of ${range.count}`,
            56,
            doc.page.height - 36,
            { align: 'center', width: doc.page.width - 112 }
          );
      }

      doc.end();
    } catch (err) {
      reject(err);
    }
  });
}

export async function generateProposalDocxBuffer(
  proposal: SavedProposal
): Promise<Buffer> {
  const children: Paragraph[] = [
    new Paragraph({
      text: 'RESEARCHMATE AI — ACADEMIC RESEARCH PROPOSAL',
      heading: HeadingLevel.HEADING_4,
      spacing: { after: 120 },
    }),
    new Paragraph({
      children: [
        new TextRun({
          text: proposal.sections.title || proposal.title,
          bold: true,
          size: 36,
          color: '0F172A',
        }),
      ],
      spacing: { after: 200 },
    }),
    new Paragraph({
      children: [
        new TextRun({
          text: `Research Domain: ${proposal.domain}  |  Research Type: ${proposal.researchType}`,
          size: 20,
          color: '475569',
        }),
      ],
      spacing: { after: 80 },
    }),
    new Paragraph({
      children: [
        new TextRun({
          text: `Target Population: ${proposal.input.targetPopulation}  |  Sample Size: ${proposal.input.sampleSize}  |  Duration: ${proposal.input.duration}`,
          size: 20,
          color: '475569',
        }),
      ],
      spacing: { after: 80 },
    }),
    new Paragraph({
      children: [
        new TextRun({
          text: `Created Date: ${formatDisplayDate(proposal.createdAt)}`,
          size: 20,
          color: '475569',
        }),
      ],
      spacing: { after: 280 },
    }),
  ];

  const orderedSections = getOrderedSections(proposal);

  for (const sec of orderedSections) {
    children.push(
      new Paragraph({
        text: `${sec.number}. ${sec.heading}`,
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 240, after: 100 },
      })
    );

    const paragraphs = (sec.body || 'Not provided.').split(/\n\n+/);
    for (const para of paragraphs) {
      const lines = para.split('\n');
      const runs: TextRun[] = [];
      lines.forEach((line, idx) => {
        runs.push(
          new TextRun({
            text: line,
            size: 22,
            color: '1E293B',
            break: idx > 0 ? 1 : 0,
          })
        );
      });
      children.push(
        new Paragraph({
          children: runs,
          alignment: AlignmentType.LEFT,
          spacing: { after: 140, line: 320 },
        })
      );
    }
  }

  const doc = new Document({
    creator: 'ResearchMate AI',
    title: proposal.sections.title || proposal.title,
    description: `${proposal.domain} research proposal`,
    sections: [
      {
        properties: {},
        children,
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);
  return Buffer.from(buffer);
}
