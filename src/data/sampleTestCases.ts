import type { ProposalInput } from '../types/research.ts';

export interface SampleTestCase {
  id: string;
  label: string;
  input: ProposalInput;
}

export const SAMPLE_TEST_CASES: SampleTestCase[] = [
  {
    id: 'ai-education',
    label: 'Test Case 1: AI in Education',
    input: {
      topic:
        'Impact of AI-Powered Study Assistants on Learning and Academic Performance of College Students',
      domain: 'Educational Technology',
      problemDescription:
        'College students increasingly use AI-powered study assistants for summarizing readings, drafting study guides, and checking concepts, yet it remains unclear how structured usage relates to comprehension, self-regulated learning, and exam readiness over a short academic period.',
      objectives:
        'Evaluate how undergraduate students use AI-powered study assistants, identify perceived learning gains and challenges, and examine potential associations with academic performance and study habits.',
      requirements:
        'Online questionnaire and 5–8 semi-structured interviews; strict voluntary participation and participant privacy protection (anonymized responses, no personal academic transcripts collected without consent).',
      targetPopulation: 'Undergraduate college students',
      sampleSize: 'Approximately 60 participants',
      duration: '4 weeks',
      researchType: 'Mixed Methods',
    },
  },
  {
    id: 'cybersecurity-awareness',
    label: 'Test Case 2: Cybersecurity Awareness',
    input: {
      topic:
        'Cybersecurity Awareness and Safe Online Practices Among College Students',
      domain: 'Cybersecurity & Information Systems',
      problemDescription:
        'College students rely heavily on campus networks, personal devices, and cloud tools for coursework, creating exposure to phishing, weak credential hygiene, and unsecured public Wi-Fi despite institutional advisories.',
      objectives:
        'Measure current cybersecurity awareness levels among undergraduate students, assess the frequency of safe online practices, and identify common knowledge gaps regarding phishing and account security.',
      requirements:
        'Online questionnaire only; strictly do not collect passwords, PINs, account credentials, or sensitive personal security information.',
      targetPopulation: 'Undergraduate college students',
      sampleSize: 'Approximately 50 participants',
      duration: '3 weeks',
      researchType: 'Quantitative',
    },
  },
  {
    id: 'social-media',
    label: 'Test Case 3: Social Media & Study Habits',
    input: {
      topic:
        'Impact of Social Media Usage on Study Habits and Academic Productivity Among College Students',
      domain: 'Academic Psychology & Media Studies',
      problemDescription:
        'Frequent social media notifications and short-form content consumption during study sessions may fragment attention and delay assignment completion, though students also report using social platforms for peer academic coordination.',
      objectives:
        'Examine patterns of daily social media use among undergraduates, analyze perceived effects on focus and time management, and explore qualitative strategies students use to regulate digital distractions.',
      requirements:
        'Questionnaires and follow-up interviews; protect participant privacy through pseudonyms and aggregated reporting.',
      targetPopulation: 'Undergraduate college students',
      sampleSize: 'Approximately 60 participants',
      duration: '4 weeks',
      researchType: 'Mixed Methods',
    },
  },
  {
    id: 'ecommerce-reviews',
    label: 'Test Case 4: E-Commerce Customer Reviews',
    input: {
      topic:
        'Impact of Online Customer Reviews on Consumer Purchasing Decisions',
      domain: 'Digital Commerce & Consumer Behavior',
      problemDescription:
        'Online shoppers encounter star ratings, written reviews, and verified-purchase labels before checkout, but the relative influence of review volume, sentiment consistency, and perceived credibility on purchase intention requires systematic evaluation.',
      objectives:
        'Assess how review ratings, written detail, and perceived review trustworthiness affect purchasing confidence and decision-making among adult online shoppers.',
      requirements:
        'Structured questionnaires only; participants must be aged 18 or above; strictly do not collect financial information, payment card details, or income records.',
      targetPopulation: 'Online shoppers aged 18 or above',
      sampleSize: 'Approximately 60 participants',
      duration: '3 weeks',
      researchType: 'Quantitative',
    },
  },
  {
    id: 'green-computing',
    label: 'Test Case 5: Green Computing Practices',
    input: {
      topic:
        'Awareness and Adoption of Green Computing Practices Among College Students',
      domain: 'Sustainable Computing & Environmental Informatics',
      problemDescription:
        'Student computing habits—such as continuous device standby, cloud storage redundancy, and short hardware replacement cycles—carry energy and e-waste implications, yet student awareness and practical barriers to sustainable computing remain underexplored on campus.',
      objectives:
        'Measure undergraduate awareness of green computing concepts, document self-reported sustainable device habits, and identify barriers to adoption without claiming unmeasured environmental impact.',
      requirements:
        'Questionnaire and 5 interviews; strictly do not claim unmeasured carbon or environmental impact reductions as empirical outcomes.',
      targetPopulation: 'Undergraduate college students',
      sampleSize: 'Approximately 50 participants',
      duration: '3 weeks',
      researchType: 'Mixed Methods',
    },
  },
];
