import { GoogleGenAI, Type } from '@google/genai';
import type {
  ProposalInput,
  ProposalSections,
  SavedProposal,
  Stage1Output,
  Stage2Output,
  Stage3Output,
  ValidationCheckResult,
  ValidationReport,
  ValidationStatus,
} from '../src/types/research.ts';

const MODEL_NAME = 'gemini-4-hydrogen';

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    const err = new Error(
      'GEMINI_API_KEY is not configured. Please add a valid Gemini API key in Settings > Secrets.'
    );
    (err as Error & { statusCode?: number }).statusCode = 422;
    throw err;
  }

  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function generateStructuredJson<T>(
  systemInstruction: string,
  prompt: string,
  responseSchema: Record<string, unknown>
): Promise<T> {
  const ai = getAiClient();
  const maxAttempts = 3;
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema,
        },
      });

      const rawText = response.text?.trim();
      if (!rawText) {
        throw new Error('AI returned an empty response.');
      }

      const parsed = JSON.parse(rawText) as T;
      return parsed;
    } catch (err: unknown) {
      lastError = err;
      const message = err instanceof Error ? err.message : String(err);
      const isNonRetryable =
        message.includes('API_KEY_INVALID') ||
        message.includes('PERMISSION_DENIED') ||
        message.includes('NOT_FOUND') ||
        message.includes('RESOURCE_EXHAUSTED') ||
        message.includes('400') ||
        message.includes('403') ||
        message.includes('404') ||
        message.includes('429');

      if (isNonRetryable || attempt === maxAttempts) {
        break;
      }

      const delayMs = 600 * Math.pow(2, attempt - 1);
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }

  const message =
    lastError instanceof Error
      ? lastError.message
      : 'Failed to generate structured response from Gemini API.';

  if (message.includes('free tier is not available') || message.includes('billing')) {
    const wrapped = new Error(
      'Gemini API free tier is unavailable for this project. Please attach a billing-enabled Gemini API key in Settings > Secrets.'
    );
    (wrapped as Error & { statusCode?: number }).statusCode = 422;
    throw wrapped;
  }

  if (message.includes('PERMISSION_DENIED') || message.includes('API_KEY_INVALID')) {
    const wrapped = new Error(
      'Gemini API key was rejected. Please verify GEMINI_API_KEY in Settings > Secrets.'
    );
    (wrapped as Error & { statusCode?: number }).statusCode = 422;
    throw wrapped;
  }

  if (message.includes('RESOURCE_EXHAUSTED')) {
    const wrapped = new Error(
      'Gemini API quota limit reached (429). Please wait or check your billing quota in Settings > Secrets.'
    );
    (wrapped as Error & { statusCode?: number }).statusCode = 429;
    throw wrapped;
  }

  throw new Error(message);
}

export async function runStage1(input: ProposalInput): Promise<Stage1Output> {
  const systemInstruction = `You are an academic research advisor conducting Stage 1: Research Problem Identification.
Analyze the student's topic, domain, problem description, target population, and requirements.
Strict academic integrity rules:
- Do NOT invent empirical research findings, statistics, or study results.
- Do NOT claim an unverified research gap as an established absolute fact; frame gaps cautiously as areas needing further empirical investigation within the proposed context.
- Keep language clear, structured, and suitable for college-level academic proposals.`;

  const prompt = `Student Research Input:
- Research Topic: ${input.topic}
- Research Domain: ${input.domain}
- Problem Description: ${input.problemDescription}
- Initial Student Objectives: ${input.objectives || 'Not specified'}
- Research Requirements & Constraints: ${input.requirements || 'None specified'}
- Target Population: ${input.targetPopulation}
- Planned Sample Size: ${input.sampleSize}
- Research Duration: ${input.duration}
- Research Type: ${input.researchType}

Generate Stage 1 (Research Problem Identification) with:
1. background: Contextual background of the research topic.
2. mainProblem: Clear statement of the central research problem.
3. researchGap: Areas requiring further investigation, framed cautiously without inventing prior study results.
4. targetPopulation: Refined definition of the target population matching the student's scope.
5. keyConceptsAndVariables: Array of 4 to 7 key concepts, constructs, or variables.
6. keywords: Array of 5 to 8 relevant academic search keywords.
7. epistemicNote: A brief note clarifying what requires empirical verification in literature.`;

  const schema = {
    type: Type.OBJECT,
    properties: {
      background: { type: Type.STRING },
      mainProblem: { type: Type.STRING },
      researchGap: { type: Type.STRING },
      targetPopulation: { type: Type.STRING },
      keyConceptsAndVariables: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
      },
      keywords: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
      },
      epistemicNote: { type: Type.STRING },
    },
    required: [
      'background',
      'mainProblem',
      'researchGap',
      'targetPopulation',
      'keyConceptsAndVariables',
      'keywords',
      'epistemicNote',
    ],
  };

  return generateStructuredJson<Stage1Output>(systemInstruction, prompt, schema);
}

export async function runStage2(
  input: ProposalInput,
  stage1: Stage1Output
): Promise<Stage2Output> {
  const systemInstruction = `You are an academic research methodologist conducting Stage 2: Research Objectives and Questions.
You must build directly on the Stage 1 Problem Identification output.
Strict rules:
- Produce exactly 1 overall research aim.
- Produce 4 to 5 measurable research objectives (id: "O1", "O2", ...).
- Produce corresponding research questions (id: "RQ1", "RQ2", ...) so EVERY objective connects logically to a research question via linkedObjectiveId.
- Provide an explicit alignmentMatrix linking each objectiveId to its questionId and explaining the logical connection.
- Include hypotheses ONLY when appropriate (e.g., for Quantitative or quantitative components of Mixed Methods studies testing relationships/differences). For purely Qualitative studies, set hypothesesAppropriate to false, explain why in hypothesesRationale, and return an empty hypotheses array.`;

  const prompt = `Student Input Summary:
- Topic: ${input.topic}
- Domain: ${input.domain}
- Research Type: ${input.researchType}
- Student's Initial Objectives: ${input.objectives || 'Not specified'}
- Requirements & Constraints: ${input.requirements || 'None specified'}

Stage 1 Output (Research Problem Identification):
${JSON.stringify(stage1, null, 2)}

Generate Stage 2 (Research Objectives and Research Questions) with full alignment to Stage 1.`;

  const schema = {
    type: Type.OBJECT,
    properties: {
      overallAim: { type: Type.STRING },
      objectives: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            objective: { type: Type.STRING },
            measurableIndicator: { type: Type.STRING },
          },
          required: ['id', 'objective', 'measurableIndicator'],
        },
      },
      researchQuestions: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            question: { type: Type.STRING },
            linkedObjectiveId: { type: Type.STRING },
          },
          required: ['id', 'question', 'linkedObjectiveId'],
        },
      },
      alignmentMatrix: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            objectiveId: { type: Type.STRING },
            questionId: { type: Type.STRING },
            rationale: { type: Type.STRING },
          },
          required: ['objectiveId', 'questionId', 'rationale'],
        },
      },
      hypothesesAppropriate: { type: Type.BOOLEAN },
      hypothesesRationale: { type: Type.STRING },
      hypotheses: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
      },
    },
    required: [
      'overallAim',
      'objectives',
      'researchQuestions',
      'alignmentMatrix',
      'hypothesesAppropriate',
      'hypothesesRationale',
      'hypotheses',
    ],
  };

  return generateStructuredJson<Stage2Output>(systemInstruction, prompt, schema);
}

export async function runStage3(
  input: ProposalInput,
  stage1: Stage1Output,
  stage2: Stage2Output
): Promise<Stage3Output> {
  const systemInstruction = `You are an academic research methodologist conducting Stage 3: Research Methodology.
You must synthesize Stage 1 and Stage 2 outputs while STRICTLY honoring all student requirements and constraints.
Strict rules:
- The research design, sampling, data collection, and analysis MUST directly answer the Stage 2 research questions.
- Match the student's specified Research Type (${input.researchType}), Target Population, Sample Size, Duration, and Instruments/Ethical constraints.
- If the student prohibits collecting sensitive data (e.g., passwords, financial data) or prohibits claiming unmeasured impacts, explicitly enforce those safeguards in Data Collection and Ethical Considerations.
- Do NOT invent results or claim statistical findings before data collection.`;

  const prompt = `Student Requirements:
- Research Topic: ${input.topic}
- Research Domain: ${input.domain}
- Research Type: ${input.researchType}
- Target Population: ${input.targetPopulation}
- Sample Size: ${input.sampleSize}
- Research Duration: ${input.duration}
- Specific Requirements & Constraints: ${input.requirements || 'None specified'}

Stage 1 Output:
${JSON.stringify(stage1, null, 2)}

Stage 2 Output:
${JSON.stringify(stage2, null, 2)}

Generate Stage 3 (Research Methodology) covering researchDesign, researchApproach, samplingMethod, targetPopulation, sampleSize, dataCollectionMethods, dataAnalysisMethods, ethicalConsiderations, limitations, and requirementsAlignmentSummary.`;

  const schema = {
    type: Type.OBJECT,
    properties: {
      researchDesign: { type: Type.STRING },
      researchApproach: { type: Type.STRING },
      samplingMethod: { type: Type.STRING },
      targetPopulation: { type: Type.STRING },
      sampleSize: { type: Type.STRING },
      dataCollectionMethods: { type: Type.STRING },
      dataAnalysisMethods: { type: Type.STRING },
      ethicalConsiderations: { type: Type.STRING },
      limitations: { type: Type.STRING },
      requirementsAlignmentSummary: { type: Type.STRING },
    },
    required: [
      'researchDesign',
      'researchApproach',
      'samplingMethod',
      'targetPopulation',
      'sampleSize',
      'dataCollectionMethods',
      'dataAnalysisMethods',
      'ethicalConsiderations',
      'limitations',
      'requirementsAlignmentSummary',
    ],
  };

  return generateStructuredJson<Stage3Output>(systemInstruction, prompt, schema);
}

export async function compileProposal(
  input: ProposalInput,
  stage1: Stage1Output,
  stage2: Stage2Output,
  stage3: Stage3Output
): Promise<ProposalSections> {
  const systemInstruction = `You are an academic research editor compiling the outputs of a three-stage prompt chain into a complete 12-section college research proposal.
Strict academic integrity rules:
1. Write in clear, formal, understandable academic prose without repeating identical paragraphs across sections.
2. Maintain strict consistency between Problem Statement, Objectives, Research Questions, Hypothesis, Methodology, and Expected Outcomes.
3. In Expected Outcomes, clearly frame outcomes as anticipated/projected outcomes of the proposed study—NEVER fabricate empirical data, sample percentages, or completed study findings.
4. In Literature Review, summarize key thematic areas, concepts, and theoretical lenses relevant to the topic using cautious academic framing; NEVER fabricate specific study statistics or fake author findings.
5. In References, NEVER fabricate fake DOIs, fake page numbers, or pretend citations are verified. Instead, provide 5-7 recommended foundational search references / seminal conceptual works or search-ready bibliographic leads clearly marked with verificationStatus: "Requires Verification" and an honest verificationNote explaining that the student must verify exact publication details in Google Scholar or their university library before submission.`;

  const prompt = `Compile a complete 12-section research proposal from these inputs and three chained outputs:

Student Input:
${JSON.stringify(input, null, 2)}

Stage 1 (Problem Identification):
${JSON.stringify(stage1, null, 2)}

Stage 2 (Objectives & Questions):
${JSON.stringify(stage2, null, 2)}

Stage 3 (Methodology):
${JSON.stringify(stage3, null, 2)}

Return all 12 sections:
1. title (polished academic title)
2. introduction
3. backgroundOfStudy
4. problemStatement
5. researchObjectives
6. researchQuestions
7. hypothesis (either numbered testable hypotheses or a clear academic explanation if hypotheses are not appropriate for a qualitative study)
8. literatureReview
9. researchMethodology
10. expectedOutcomes (explicitly framed as anticipated outcomes, not actual findings)
11. limitations
12. references (array of objects with citation, topicRelevance, verificationStatus="Requires Verification", verificationNote)`;

  const schema = {
    type: Type.OBJECT,
    properties: {
      title: { type: Type.STRING },
      introduction: { type: Type.STRING },
      backgroundOfStudy: { type: Type.STRING },
      problemStatement: { type: Type.STRING },
      researchObjectives: { type: Type.STRING },
      researchQuestions: { type: Type.STRING },
      hypothesis: { type: Type.STRING },
      literatureReview: { type: Type.STRING },
      researchMethodology: { type: Type.STRING },
      expectedOutcomes: { type: Type.STRING },
      limitations: { type: Type.STRING },
      references: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            citation: { type: Type.STRING },
            topicRelevance: { type: Type.STRING },
            verificationStatus: { type: Type.STRING },
            verificationNote: { type: Type.STRING },
          },
          required: [
            'citation',
            'topicRelevance',
            'verificationStatus',
            'verificationNote',
          ],
        },
      },
    },
    required: [
      'title',
      'introduction',
      'backgroundOfStudy',
      'problemStatement',
      'researchObjectives',
      'researchQuestions',
      'hypothesis',
      'literatureReview',
      'researchMethodology',
      'expectedOutcomes',
      'limitations',
      'references',
    ],
  };

  const result = await generateStructuredJson<ProposalSections>(
    systemInstruction,
    prompt,
    schema
  );

  // Enforce honest reference verification marking server-side regardless of model drift
  result.references = (result.references || []).map((ref) => ({
    citation: ref.citation || 'Untitled reference lead',
    topicRelevance: ref.topicRelevance || '',
    verificationStatus: 'Requires Verification',
    verificationNote:
      ref.verificationNote?.trim() ||
      'Requires manual verification against Google Scholar, Crossref, or university library databases.',
  }));

  return result;
}

export async function validateProposalWithAi(
  proposal: SavedProposal
): Promise<Omit<ValidationReport, 'id' | 'proposalId' | 'createdAt'>> {
  const systemInstruction = `You are an academic quality auditor evaluating a student's research proposal across 5 strict alignment checks.
Each check has maxScore = 20 (total 100 across 5 checks).
Checks to perform:
1. "Problem Statement vs Research Objectives": Do the objectives directly address the core problem without drifting off-topic?
2. "Research Objectives vs Research Questions": Does every objective map clearly to research questions, and are they consistent?
3. "Research Questions vs Methodology": Can the proposed research design, data collection, and analysis actually answer every research question?
4. "Methodology vs Student Requirements": Does the methodology faithfully honor ALL student constraints (Research Type: ${proposal.input.researchType}, Target Population: ${proposal.input.targetPopulation}, Sample Size: ${proposal.input.sampleSize}, Duration: ${proposal.input.duration}, and specific requirements: ${proposal.input.requirements})? Penalize heavily (status: "Failed" or "Needs Review", lower score) if there is ANY contradiction or omitted constraint!
5. "Reference Verification": Audit the References section. Because this system does not perform live bibliographic database lookups, NEVER mark unverified references as verified. Check if references are clearly flagged for verification and relevant to the topic. If references appear fabricated without verification notices or are empty, mark "Failed" (score <= 10). If references are present and honestly flagged as requiring verification, mark "Needs Review" (score 12-16) and advise manual citation verification.

Be strict, objective, and specific. Cite exact inconsistencies if any exist.`;

  const prompt = `Evaluate this saved research proposal:

Original Student Requirements:
${JSON.stringify(proposal.input, null, 2)}

Complete 12-Section Proposal:
${JSON.stringify(proposal.sections, null, 2)}

Return the 5 check evaluations, passedChecks list, issuesIdentified list, and actionable suggestions list.`;

  const schema = {
    type: Type.OBJECT,
    properties: {
      checks: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            criterion: { type: Type.STRING },
            status: { type: Type.STRING },
            score: { type: Type.INTEGER },
            findings: { type: Type.STRING },
            suggestion: { type: Type.STRING },
          },
          required: ['criterion', 'status', 'score', 'findings', 'suggestion'],
        },
      },
      passedChecks: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
      },
      issuesIdentified: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
      },
      suggestions: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
      },
    },
    required: ['checks', 'passedChecks', 'issuesIdentified', 'suggestions'],
  };

  const aiResult = await generateStructuredJson<{
    checks: Array<{
      criterion: string;
      status: string;
      score: number;
      findings: string;
      suggestion: string;
    }>;
    passedChecks: string[];
    issuesIdentified: string[];
    suggestions: string[];
  }>(systemInstruction, prompt, schema);

  const normalizedChecks: ValidationCheckResult[] = (aiResult.checks || [])
    .slice(0, 5)
    .map((c) => {
      const clampedScore = Math.max(0, Math.min(20, Math.round(c.score)));
      let normalizedStatus: ValidationCheckResult['status'] = 'Needs Review';
      if (c.status === 'Passed' && clampedScore >= 16) {
        normalizedStatus = 'Passed';
      } else if (c.status === 'Failed' || clampedScore < 10) {
        normalizedStatus = 'Failed';
      }

      // Enforce reference verification honesty rule server-side
      if (
        c.criterion.toLowerCase().includes('reference') &&
        normalizedStatus === 'Passed'
      ) {
        normalizedStatus = 'Needs Review';
      }

      return {
        criterion: c.criterion,
        status: normalizedStatus,
        score: clampedScore,
        maxScore: 20,
        findings: c.findings,
        suggestion: c.suggestion,
      };
    });

  const overallScore = normalizedChecks.reduce((sum, c) => sum + c.score, 0);
  const hasFailed = normalizedChecks.some((c) => c.status === 'Failed');
  const hasNeedsReview = normalizedChecks.some(
    (c) => c.status === 'Needs Review'
  );

  let status: ValidationStatus = 'Passed';
  if (hasFailed || overallScore < 60) {
    status = 'Failed';
  } else if (hasNeedsReview || overallScore < 85) {
    status = 'Needs Review';
  }

  return {
    validationMode: 'live',
    overallScore,
    status,
    checks: normalizedChecks,
    passedChecks: aiResult.passedChecks || [],
    issuesIdentified: aiResult.issuesIdentified || [],
    suggestions: aiResult.suggestions || [],
    disclaimer:
      'AI-assisted validation checks internal logical alignment and requirement consistency only. It does not guarantee academic correctness, empirical validity, or verified bibliographic citations—always review with your faculty advisor and verify all references in scholarly databases.',
  };
}
