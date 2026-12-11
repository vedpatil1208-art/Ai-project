export type ResearchType = 'Qualitative' | 'Quantitative' | 'Mixed Methods';

export interface ProposalInput {
  topic: string;
  domain: string;
  problemDescription: string;
  objectives: string;
  requirements: string;
  targetPopulation: string;
  sampleSize: string;
  duration: string;
  researchType: ResearchType;
}

export interface Stage1Output {
  background: string;
  mainProblem: string;
  researchGap: string;
  targetPopulation: string;
  keyConceptsAndVariables: string[];
  keywords: string[];
  epistemicNote: string;
}

export interface ObjectiveItem {
  id: string;
  objective: string;
  measurableIndicator: string;
}

export interface ResearchQuestionItem {
  id: string;
  question: string;
  linkedObjectiveId: string;
}

export interface AlignmentItem {
  objectiveId: string;
  questionId: string;
  rationale: string;
}

export interface Stage2Output {
  overallAim: string;
  objectives: ObjectiveItem[];
  researchQuestions: ResearchQuestionItem[];
  alignmentMatrix: AlignmentItem[];
  hypothesesAppropriate: boolean;
  hypothesesRationale: string;
  hypotheses: string[];
}

export interface Stage3Output {
  researchDesign: string;
  researchApproach: string;
  samplingMethod: string;
  targetPopulation: string;
  sampleSize: string;
  dataCollectionMethods: string;
  dataAnalysisMethods: string;
  ethicalConsiderations: string;
  limitations: string;
  requirementsAlignmentSummary: string;
}

export interface ProposalReference {
  citation: string;
  topicRelevance: string;
  verificationStatus: 'Requires Verification';
  verificationNote: string;
}

export interface ProposalSections {
  title: string;
  introduction: string;
  backgroundOfStudy: string;
  problemStatement: string;
  researchObjectives: string;
  researchQuestions: string;
  hypothesis: string;
  literatureReview: string;
  researchMethodology: string;
  expectedOutcomes: string;
  limitations: string;
  references: ProposalReference[];
}

export type ExecutionMode = 'live' | 'demo';

export type CheckOutcome = 'Passed' | 'Needs Review' | 'Failed';
export type ValidationStatus = 'Passed' | 'Needs Review' | 'Failed';

export interface ValidationCheckResult {
  criterion: string;
  status: CheckOutcome;
  score: number;
  maxScore: number;
  findings: string;
  suggestion: string;
}

export interface ValidationReport {
  id: number;
  proposalId: number;
  proposalTitle?: string;
  researchDomain?: string;
  validationMode: ExecutionMode;
  overallScore: number;
  status: ValidationStatus;
  checks: ValidationCheckResult[];
  passedChecks: string[];
  issuesIdentified: string[];
  suggestions: string[];
  disclaimer: string;
  createdAt: string;
}

export interface SavedProposal {
  id: number;
  title: string;
  domain: string;
  researchType: ResearchType;
  generationMode: ExecutionMode;
  input: ProposalInput;
  stage1: Stage1Output;
  stage2: Stage2Output;
  stage3: Stage3Output;
  sections: ProposalSections;
  latestValidation: ValidationReport | null;
  createdAt: string;
  updatedAt: string;
}

export interface DashboardStats {
  totalProposals: number;
  totalValidated: number;
  averageValidationScore: number | null;
}

export type ActivePage =
  | 'dashboard'
  | 'create'
  | 'history'
  | 'validation'
  | 'about';
