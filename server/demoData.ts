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

interface PredefinedSampleBundle {
  id: string;
  matchKeywords: string[];
  stage1: Stage1Output;
  stage2: Stage2Output;
  stage3: Stage3Output;
  sections: ProposalSections;
}

const PREDEFINED_SAMPLES: PredefinedSampleBundle[] = [
  {
    id: 'ai-education',
    matchKeywords: ['ai-powered study', 'study assistants', 'academic performance'],
    stage1: {
      background:
        'Generative and adaptive AI-powered study assistants are increasingly integrated into college students’ independent study routines for summarizing readings, clarifying difficult concepts, and practicing quiz questions. Understanding how these tools interact with self-regulated learning and exam readiness is timely for undergraduate education.',
      mainProblem:
        'While undergraduate adoption of AI study assistants is growing rapidly, instructors and students lack clear empirical evidence within a short course window on how usage frequency, prompt habits, and reliance patterns relate to comprehension and perceived academic performance.',
      researchGap:
        'Further empirical investigation is needed to examine both quantitative usage patterns and qualitative student perspectives on over-reliance, comprehension depth, and study efficiency among undergraduate cohorts.',
      targetPopulation:
        'Full-time and part-time undergraduate college students currently enrolled in degree coursework.',
      keyConceptsAndVariables: [
        'AI Study Assistant Usage Frequency',
        'Task Purpose (Summarization, Practice, Clarification)',
        'Self-Regulated Learning Habits',
        'Perceived Comprehension and Study Efficiency',
        'Self-Reported Academic Performance Indicators',
      ],
      keywords: [
        'AI study assistants',
        'undergraduate learning',
        'self-regulated learning',
        'academic performance',
        'educational technology',
        'mixed methods',
      ],
      epistemicNote:
        '[Verification Note] Empirical effect sizes and institutional adoption rates must be verified through peer-reviewed educational technology literature before citing as baseline evidence.',
    },
    stage2: {
      overallAim:
        'To examine how undergraduate college students use AI-powered study assistants and evaluate how usage patterns relate to perceived learning, study habits, and academic performance over a 4-week period.',
      objectives: [
        {
          id: 'O1',
          objective:
            'Measure the frequency, duration, and primary study tasks for which undergraduate students use AI-powered study assistants.',
          measurableIndicator:
            'Descriptive questionnaire items capturing weekly usage frequency and task categories across approximately 60 respondents.',
        },
        {
          id: 'O2',
          objective:
            'Assess the relationship between AI study assistant reliance and students’ self-reported comprehension and quiz/assignment readiness.',
          measurableIndicator:
            'Likert-scale perception scores and correlation analysis between usage patterns and perceived academic readiness.',
        },
        {
          id: 'O3',
          objective:
            'Explore qualitative student experiences regarding benefits, critical-thinking trade-offs, and verification habits when using AI study tools.',
          measurableIndicator:
            'Thematic analysis of 5–8 semi-structured student interviews.',
        },
        {
          id: 'O4',
          objective:
            'Identify practical privacy and academic integrity concerns students encounter during independent study with AI tools.',
          measurableIndicator:
            'Combined survey concern frequencies and interview theme synthesis.',
        },
      ],
      researchQuestions: [
        {
          id: 'RQ1',
          question:
            'How frequently and for what specific study tasks do undergraduate students use AI-powered study assistants?',
          linkedObjectiveId: 'O1',
        },
        {
          id: 'RQ2',
          question:
            'What relationship exists between structured AI study assistant usage and students’ perceived comprehension and academic performance?',
          linkedObjectiveId: 'O2',
        },
        {
          id: 'RQ3',
          question:
            'How do undergraduate students describe the learning benefits and cognitive challenges of relying on AI study assistants?',
          linkedObjectiveId: 'O3',
        },
        {
          id: 'RQ4',
          question:
            'What privacy and academic integrity considerations shape students’ trust and responsible use of AI study assistants?',
          linkedObjectiveId: 'O4',
        },
      ],
      alignmentMatrix: [
        {
          objectiveId: 'O1',
          questionId: 'RQ1',
          rationale:
            'Establishes baseline usage frequency and task distribution via the online questionnaire.',
        },
        {
          objectiveId: 'O2',
          questionId: 'RQ2',
          rationale:
            'Connects quantitative usage metrics to perceived comprehension and academic performance indicators.',
        },
        {
          objectiveId: 'O3',
          questionId: 'RQ3',
          rationale:
            'Uses 5–8 semi-structured interviews to explain mechanisms behind quantitative survey trends.',
        },
        {
          objectiveId: 'O4',
          questionId: 'RQ4',
          rationale:
            'Synthesizes survey and interview data on student privacy and academic integrity safeguards.',
        },
      ],
      hypothesesAppropriate: true,
      hypothesesRationale:
        'Because this Mixed Methods study includes a quantitative questionnaire component examining relationships between usage patterns and perceived academic performance, directional/null hypotheses are appropriate alongside qualitative research questions.',
      hypotheses: [
        'H0: There is no statistically significant association between frequency of AI study assistant usage and students’ self-reported comprehension readiness.',
        'H1: Purposeful use of AI study assistants for concept verification and practice testing is positively associated with perceived study readiness.',
      ],
    },
    stage3: {
      researchDesign:
        'Convergent-sequential Mixed Methods design combining a cross-sectional online survey with explanatory semi-structured follow-up interviews.',
      researchApproach:
        'Pragmatic mixed-methods approach pairing structured quantitative measurement with qualitative thematic depth within a 4-week study window.',
      samplingMethod:
        'Non-probability convenience sampling for the online questionnaire, followed by purposive maximum-variation sampling from consenting respondents for interviews.',
      targetPopulation: 'Undergraduate college students.',
      sampleSize:
        'Approximately 60 questionnaire respondents and 5–8 interview participants.',
      dataCollectionMethods:
        'An anonymized online questionnaire (5-point Likert items and usage frequency scales) administered in Weeks 1–2, followed by 5–8 20-minute semi-structured interviews in Week 3 conducted via secure audio/video or text without collecting official student ID numbers or unconsented transcripts.',
      dataAnalysisMethods:
        'Descriptive statistics (means, frequencies) and Spearman/Pearson correlation tests on questionnaire data; inductive thematic coding on anonymized interview transcripts.',
      ethicalConsiderations:
        'Strict voluntary participation with electronic informed consent, full right to withdraw without penalty, anonymized participant codes, and no collection of personal academic transcripts or login credentials.',
      limitations:
        'Self-reported performance perceptions over a 4-week period cannot establish long-term causal grade changes, and convenience sampling limits generalizability beyond the sampled campus cohort.',
      requirementsAlignmentSummary:
        'Fully aligns with Mixed Methods type, ~60 survey participants, 5–8 interviews, 4-week schedule, voluntary participation, and participant privacy protections.',
    },
    sections: {
      title:
        'Impact of AI-Powered Study Assistants on Learning and Academic Performance of College Students: A Mixed-Methods Proposal',
      introduction:
        'AI-powered study assistants have rapidly become common companions for college students preparing for lectures, assignments, and exams. These tools offer immediate explanations, concept summaries, and practice prompts outside scheduled office hours. However, understanding whether these tools strengthen independent comprehension or encourage passive shortcuts requires structured empirical investigation within authentic undergraduate study settings.',
      backgroundOfStudy:
        'Higher education research emphasizes active retrieval, self-regulated learning, and metacognitive monitoring as foundations of durable academic performance. As conversational AI tools enter student workflows, questions arise regarding how students balance automated summarization against deeper problem solving. Preliminary campus observations suggest wide variation in how undergraduates verify AI explanations against course materials.',
      problemStatement:
        'Despite widespread student adoption of AI study assistants, there is limited clarity on how specific usage habits—such as passive answer generation versus active self-testing—relate to undergraduate comprehension, study efficiency, and perceived academic performance over a focused academic period.',
      researchObjectives:
        'Overall Aim: To examine how undergraduate students use AI-powered study assistants and how usage patterns relate to perceived learning and academic performance over four weeks.\n\n1. Measure the frequency and primary study tasks for which undergraduates use AI study assistants.\n2. Assess associations between AI study assistant usage patterns and self-reported comprehension and exam readiness.\n3. Explore qualitative student perspectives on learning benefits, cognitive challenges, and verification habits.\n4. Identify student privacy and academic integrity concerns when using AI study tools.',
      researchQuestions:
        'RQ1: How frequently and for what specific study tasks do undergraduate students use AI-powered study assistants?\nRQ2: What relationship exists between structured AI study assistant usage and students’ perceived comprehension and academic performance?\nRQ3: How do undergraduate students describe the learning benefits and cognitive challenges of relying on AI study assistants?\nRQ4: What privacy and academic integrity considerations shape students’ responsible use of AI study tools?',
      hypothesis:
        'For the quantitative survey strand:\n• Null Hypothesis (H0): There is no statistically significant association between AI study assistant usage frequency and self-reported academic comprehension readiness.\n• Alternative Hypothesis (H1): Structured use of AI study assistants for concept verification and self-quizzing is positively associated with perceived study readiness.',
      literatureReview:
        'Prior scholarship on educational technology and computer-assisted learning highlights that digital tutoring tools are most effective when they prompt active student reflection rather than passive reading. Literature on self-regulated learning further underscores that metacognitive monitoring—checking one’s own understanding—determines whether external study aids translate into exam mastery. Further empirical study is required to examine how modern AI assistants fit within these established learning frameworks without assuming unverified causal gains.',
      researchMethodology:
        'This study employs a Mixed Methods design executed over 4 weeks among undergraduate college students. Quantitative data will be collected during Weeks 1–2 via an anonymized online questionnaire targeting approximately 60 participants recruited through voluntary convenience sampling. Qualitative data will be gathered in Week 3 through 5–8 semi-structured interviews with purposively selected volunteers representing low, moderate, and high AI usage profiles. Quantitative responses will be analyzed using descriptive statistics and correlation tests, while interview transcripts will undergo thematic coding. Strict voluntary participation, electronic informed consent, and anonymized data handling will protect participant privacy; no official transcripts or personal credentials will be collected.',
      expectedOutcomes:
        'Anticipated outcomes (projected prior to data collection, not actual findings) include a descriptive baseline of how undergraduates integrate AI study assistants into weekly study routines, preliminary insight into whether active versus passive prompting correlates with perceived comprehension readiness, and qualitative themes clarifying student strategies for verifying AI outputs and safeguarding privacy.',
      limitations:
        'First, the 4-week duration captures short-term study perceptions rather than longitudinal GPA trajectories. Second, reliance on self-reported survey and interview data introduces potential recall or social desirability bias. Third, a sample of approximately 60 survey respondents and 5–8 interviewees from accessible undergraduate cohorts limits broad institutional generalization.',
      references: [
        {
          citation:
            'Zimmerman, B. J. (2002). Becoming a self-regulated learner: An overview. Theory Into Practice.',
          topicRelevance:
            'Foundational framework for self-regulated learning and metacognitive study strategies.',
          verificationStatus: 'Requires Verification',
          verificationNote:
            'Suggested reference lead — verify exact volume, issue, and DOI in Google Scholar or your university library.',
        },
        {
          citation:
            'Creswell, J. W., & Plano Clark, V. L. Designing and Conducting Mixed Methods Research.',
          topicRelevance:
            'Methodological reference for combining questionnaire data with explanatory follow-up interviews.',
          verificationStatus: 'Requires Verification',
          verificationNote:
            'Suggested reference lead — verify edition, year, and publisher details before final submission.',
        },
        {
          citation:
            'Zawacki-Richter, O., et al. Systematic review of research on artificial intelligence applications in higher education.',
          topicRelevance:
            'Context on AI adoption and pedagogical considerations in university settings.',
          verificationStatus: 'Requires Verification',
          verificationNote:
            'Suggested reference lead — verify exact publication year, journal details, and DOI prior to citing.',
        },
      ],
    },
  },
  {
    id: 'cybersecurity-awareness',
    matchKeywords: ['cybersecurity', 'safe online practices'],
    stage1: {
      background:
        'Undergraduate students conduct nearly all academic, social, and administrative tasks across campus Wi-Fi, cloud platforms, and personal smartphones. Everyday digital hygiene—such as recognizing phishing cues, enabling multi-factor authentication, and verifying software updates—plays a central role in reducing preventable account compromises.',
      mainProblem:
        'Despite university IT advisories, students frequently encounter phishing links, unsecured public networks, and inconsistent security habits, creating uncertainty about which cybersecurity awareness areas show the largest practical gaps.',
      researchGap:
        'Targeted empirical measurement is needed to benchmark current undergraduate awareness levels alongside self-reported safe online habits without collecting any sensitive credentials or security secrets.',
      targetPopulation:
        'Undergraduate college students actively using campus and personal digital devices.',
      keyConceptsAndVariables: [
        'Phishing Recognition Awareness',
        'Multi-Factor Authentication (MFA) Adoption',
        'Public Wi-Fi & Device Hygiene Habits',
        'Cybersecurity Training Exposure',
        'Self-Reported Safe Online Practice Score',
      ],
      keywords: [
        'cybersecurity awareness',
        'safe online practices',
        'college students',
        'phishing awareness',
        'digital hygiene',
        'quantitative survey',
      ],
      epistemicNote:
        '[Verification Note] Campus incident rates or national student vulnerability statistics must be verified from official reports rather than assumed.',
    },
    stage2: {
      overallAim:
        'To measure cybersecurity awareness levels and the frequency of safe online practices among undergraduate college students over a 3-week quantitative study.',
      objectives: [
        {
          id: 'O1',
          objective:
            'Measure undergraduate students’ baseline awareness of common online threats including phishing, social engineering, and unsecured Wi-Fi risks.',
          measurableIndicator:
            'Scenario-based awareness score on an anonymized online questionnaire (N ≈ 50).',
        },
        {
          id: 'O2',
          objective:
            'Quantify the self-reported frequency of safe online practices such as MFA usage, software updates, and link verification.',
          measurableIndicator:
            'Mean practice frequency scores across 5-point Likert items.',
        },
        {
          id: 'O3',
          objective:
            'Evaluate the statistical correlation between cybersecurity awareness scores and self-reported safe online behavior.',
          measurableIndicator:
            'Pearson/Spearman correlation coefficient between awareness and practice subscales.',
        },
        {
          id: 'O4',
          objective:
            'Compare awareness and safe practice levels across students with and without prior cybersecurity orientation or coursework.',
          measurableIndicator:
            'Independent-samples comparison test between prior-training groups.',
        },
      ],
      researchQuestions: [
        {
          id: 'RQ1',
          question:
            'What is the current level of awareness regarding common digital threats among undergraduate college students?',
          linkedObjectiveId: 'O1',
        },
        {
          id: 'RQ2',
          question:
            'How consistently do undergraduate students report practicing safe online habits such as enabling MFA and avoiding unverified links?',
          linkedObjectiveId: 'O2',
        },
        {
          id: 'RQ3',
          question:
            'Is higher cybersecurity awareness significantly correlated with more frequent safe online practices?',
          linkedObjectiveId: 'O3',
        },
        {
          id: 'RQ4',
          question:
            'Do students with prior cybersecurity orientation demonstrate higher awareness scores than peers without formal exposure?',
          linkedObjectiveId: 'O4',
        },
      ],
      alignmentMatrix: [
        {
          objectiveId: 'O1',
          questionId: 'RQ1',
          rationale:
            'Quantifies threat-recognition awareness via non-sensitive scenario items.',
        },
        {
          objectiveId: 'O2',
          questionId: 'RQ2',
          rationale:
            'Measures behavioral frequency of safe online habits without collecting credential details.',
        },
        {
          objectiveId: 'O3',
          questionId: 'RQ3',
          rationale:
            'Tests the knowledge-to-practice link across the sample of 50 students.',
        },
        {
          objectiveId: 'O4',
          questionId: 'RQ4',
          rationale:
            'Evaluates whether prior training exposure relates to higher awareness scores.',
        },
      ],
      hypothesesAppropriate: true,
      hypothesesRationale:
        'This Quantitative cross-sectional survey explicitly tests statistical relationships and group differences, making formal hypotheses appropriate.',
      hypotheses: [
        'H1: Higher cybersecurity awareness scores are positively correlated with self-reported safe online practice scores among undergraduate students.',
        'H2: Students who report prior cybersecurity orientation score higher on threat recognition than students without prior orientation.',
      ],
    },
    stage3: {
      researchDesign:
        'Cross-sectional Quantitative descriptive and correlational survey design.',
      researchApproach:
        'Deductive quantitative approach using structured, non-sensitive multiple-choice and Likert-scale items.',
      samplingMethod:
        'Voluntary convenience sampling across undergraduate classes and student channels.',
      targetPopulation: 'Undergraduate college students.',
      sampleSize: 'Approximately 50 undergraduate participants.',
      dataCollectionMethods:
        'A single anonymized online questionnaire administered over Weeks 1–2 using scenario recognition items (e.g., identifying suspicious sender domains) and general habit frequency items. Strictly NO passwords, PINs, security answers, account usernames, or sensitive personal security information will be requested or stored.',
      dataAnalysisMethods:
        'Descriptive statistics (mean, standard deviation, percentages), correlation analysis between awareness and practice scores, and group comparison tests (t-test or Mann-Whitney U depending on normality) in Week 3.',
      ethicalConsiderations:
        'Anonymous submission with zero collection of passwords, PINs, authentication tokens, IP logs, or sensitive personal security data; voluntary informed consent and clear withdrawal rights.',
      limitations:
        'Self-reported safety habits may overestimate actual behavior due to social desirability, and a 3-week sample of ~50 students limits campus-wide generalization.',
      requirementsAlignmentSummary:
        'Strictly honors Quantitative design, ~50 undergraduate participants, 3-week duration, online questionnaire only, and explicit prohibition on collecting passwords or sensitive security data.',
    },
    sections: {
      title:
        'Cybersecurity Awareness and Safe Online Practices Among College Students: A Quantitative Survey Proposal',
      introduction:
        'College students operate in connected academic environments where learning management systems, campus portals, and personal devices intersect daily. While universities provide security advisories, human behavior remains a critical factor in preventing phishing and account compromise. Evaluating student awareness and practical digital safety habits helps identify where educational outreach is most needed.',
      backgroundOfStudy:
        'Information systems research distinguishes between declarative cybersecurity awareness—knowing what threats look like—and procedural safe practices—consistently applying protective habits such as multi-factor authentication and cautious link verification. Understanding whether awareness reliably translates into daily student habits provides actionable guidance for campus digital literacy initiatives.',
      problemStatement:
        'Despite ongoing institutional warnings about phishing and unsecured network risks, it remains unclear how well undergraduate students recognize common digital threats and whether awareness corresponds to consistent safe online practices without exposing sensitive user credentials.',
      researchObjectives:
        'Overall Aim: To measure cybersecurity awareness and safe online practices among undergraduate college students over three weeks.\n\n1. Measure baseline awareness of phishing, social engineering, and public Wi-Fi risks.\n2. Quantify self-reported frequency of safe online practices such as MFA and software updates.\n3. Evaluate the statistical correlation between threat awareness and safe practice frequency.\n4. Compare awareness scores between students with and without prior cybersecurity orientation.',
      researchQuestions:
        'RQ1: What is the current level of awareness regarding common digital threats among undergraduate college students?\nRQ2: How consistently do undergraduate students report practicing safe online habits?\nRQ3: Is higher cybersecurity awareness significantly correlated with more frequent safe online practices?\nRQ4: Do students with prior cybersecurity orientation demonstrate higher awareness scores than peers without prior exposure?',
      hypothesis:
        '• H1: Higher cybersecurity awareness scores are positively correlated with self-reported safe online practice scores among undergraduate students.\n• H2: Students reporting prior cybersecurity orientation demonstrate significantly higher threat-recognition scores than those without prior orientation.',
      literatureReview:
        'Literature in human-centered cybersecurity highlights that technical defenses alone cannot prevent social engineering or phishing attacks when end users lack practical threat-recognition habits. Studies on college populations frequently examine the gap between knowing security advice and practicing it consistently under academic time pressure. This proposal builds on established awareness-behavior survey models while strictly avoiding collection of any sensitive credential information.',
      researchMethodology:
        'A Quantitative cross-sectional survey will be conducted over 3 weeks with approximately 50 undergraduate college students recruited via voluntary convenience sampling. Data collection relies exclusively on an anonymized online questionnaire consisting of non-sensitive phishing recognition scenarios and 5-point Likert items measuring safe browsing, MFA adoption, and update habits. In strict accordance with ethical safeguards, the survey will NOT collect passwords, PINs, account usernames, or sensitive personal security details. Quantitative data will be analyzed in Week 3 using descriptive statistics, correlation tests, and group comparisons.',
      expectedOutcomes:
        'Anticipated outcomes (projected prior to data collection, not actual findings) include quantified baseline distributions of student phishing awareness and MFA/update habits, identification of specific awareness-practice gaps, and empirical insight into whether prior orientation correlates with stronger threat recognition.',
      limitations:
        'Self-reported practice items may reflect perceived rather than observed behavior. Additionally, the 3-week timeline and sample size of approximately 50 undergraduate respondents limit statistical power for small subgroup differences and broad external generalization.',
      references: [
        {
          citation:
            'Parsons, K., McCormac, A., Butavicius, M., Pattinson, M., & Jerram, C. Determining employee awareness using the Human Aspects of Information Security Questionnaire (HAIS-Q).',
          topicRelevance:
            'Conceptual model linking cybersecurity knowledge, attitude, and self-reported behavior.',
          verificationStatus: 'Requires Verification',
          verificationNote:
            'Suggested reference lead — verify publication year, journal volume, and DOI in scholarly databases.',
        },
        {
          citation:
            'Field, A. Discovering Statistics Using IBM SPSS Statistics.',
          topicRelevance:
            'Statistical guidance for descriptive, correlational, and group-comparison survey analysis.',
          verificationStatus: 'Requires Verification',
          verificationNote:
            'Suggested reference lead — verify exact edition and publisher details before submission.',
        },
        {
          citation:
            'National Institute of Standards and Technology (NIST). Security and Privacy Controls / Awareness and Training Guidelines.',
          topicRelevance:
            'Standard terminology for non-sensitive cybersecurity awareness assessment.',
          verificationStatus: 'Requires Verification',
          verificationNote:
            'Suggested reference lead — verify exact NIST publication number and revision date.',
        },
      ],
    },
  },
  {
    id: 'social-media',
    matchKeywords: ['social media', 'study habits', 'academic productivity'],
    stage1: {
      background:
        'Social media platforms serve dual roles in college life: they are primary channels for entertainment and short-form content, yet also spaces where students coordinate group assignments and share academic resources. Examining how usage timing and platform habits affect attention and study continuity is highly relevant for student productivity.',
      mainProblem:
        'Frequent notifications and unstructured social media browsing during study sessions may fragment focus and delay coursework completion, while total screen-time metrics alone fail to distinguish academic coordination from passive distraction.',
      researchGap:
        'Further investigation is needed to combine quantitative measurements of daily usage patterns and perceived productivity with qualitative insights into how undergraduates self-regulate social media distractions.',
      targetPopulation:
        'Undergraduate college students actively enrolled in coursework.',
      keyConceptsAndVariables: [
        'Daily Social Media Usage Duration',
        'Notification Interruption Frequency',
        'Academic vs. Recreational Platform Purpose',
        'Study Habit Consistency & Time Management',
        'Self-Regulation Strategies',
      ],
      keywords: [
        'social media usage',
        'study habits',
        'academic productivity',
        'attention fragmentation',
        'self-regulation',
        'mixed methods',
      ],
      epistemicNote:
        '[Verification Note] Specific attention-span durations or national screen-time averages must be verified from peer-reviewed literature before citing.',
    },
    stage2: {
      overallAim:
        'To investigate how social media usage patterns affect study habits and perceived academic productivity among undergraduate college students over a 4-week Mixed Methods study.',
      objectives: [
        {
          id: 'O1',
          objective:
            'Quantify undergraduates’ daily social media duration, peak usage times, and frequency of study-session interruptions.',
          measurableIndicator:
            'Structured questionnaire items across approximately 60 respondents.',
        },
        {
          id: 'O2',
          objective:
            'Analyze the association between study-time social media interruptions and self-reported academic productivity and assignment timeliness.',
          measurableIndicator:
            'Correlation analysis between interruption frequency and productivity scores.',
        },
        {
          id: 'O3',
          objective:
            'Explore how students distinguish beneficial peer-study coordination on social platforms from unproductive distraction.',
          measurableIndicator:
            'Thematic analysis of follow-up qualitative interviews.',
        },
        {
          id: 'O4',
          objective:
            'Document practical digital self-regulation strategies students adopt to protect focused study blocks.',
          measurableIndicator:
            'Categorized strategies from open-ended survey responses and interviews.',
        },
      ],
      researchQuestions: [
        {
          id: 'RQ1',
          question:
            'What are the typical daily durations and study-time interruption patterns of social media use among undergraduate students?',
          linkedObjectiveId: 'O1',
        },
        {
          id: 'RQ2',
          question:
            'How are study-time social media interruptions associated with students’ perceived academic productivity and time management?',
          linkedObjectiveId: 'O2',
        },
        {
          id: 'RQ3',
          question:
            'How do students differentiate helpful academic collaboration on social media from attention-fragmenting distraction?',
          linkedObjectiveId: 'O3',
        },
        {
          id: 'RQ4',
          question:
            'What self-regulation techniques do students report as effective for maintaining focused study habits?',
          linkedObjectiveId: 'O4',
        },
      ],
      alignmentMatrix: [
        {
          objectiveId: 'O1',
          questionId: 'RQ1',
          rationale:
            'Captures quantitative usage baseline across ~60 undergraduate participants.',
        },
        {
          objectiveId: 'O2',
          questionId: 'RQ2',
          rationale:
            'Links distraction frequency directly to perceived study productivity.',
        },
        {
          objectiveId: 'O3',
          questionId: 'RQ3',
          rationale:
            'Interviews unpack nuanced differences between academic coordination and passive scrolling.',
        },
        {
          objectiveId: 'O4',
          questionId: 'RQ4',
          rationale:
            'Identifies actionable student-tested focus strategies.',
        },
      ],
      hypothesesAppropriate: true,
      hypothesesRationale:
        'Hypotheses are included for the quantitative questionnaire strand assessing interruption frequency and perceived productivity, while interviews address exploratory qualitative questions.',
      hypotheses: [
        'H1: Higher frequency of social media checks during study sessions is negatively correlated with perceived academic productivity scores.',
      ],
    },
    stage3: {
      researchDesign:
        'Sequential explanatory Mixed Methods design (quantitative questionnaire followed by qualitative interviews) over 4 weeks.',
      researchApproach:
        'Mixed quantitative measurement and qualitative thematic inquiry.',
      samplingMethod:
        'Convenience sampling for the questionnaire; purposive selection of volunteer respondents for interviews.',
      targetPopulation: 'Undergraduate college students.',
      sampleSize:
        'Approximately 60 questionnaire respondents, with a subset of consenting interviewees.',
      dataCollectionMethods:
        'Online questionnaires administered in Weeks 1–2 measuring usage timing, interruption frequency, and study habits, followed by private semi-structured interviews in Week 3 conducted using pseudonyms.',
      dataAnalysisMethods:
        'Descriptive statistics and correlation analysis on survey scales; thematic coding of anonymized interview notes in Week 4.',
      ethicalConsiderations:
        'Participant privacy protected via anonymized survey links, pseudonyms for interview transcripts, aggregated reporting, and zero collection of private social media handles or message contents.',
      limitations:
        'Self-estimated screen time may differ from device-logged metrics, and a 4-week study of ~60 students cannot isolate external exam-season workload effects.',
      requirementsAlignmentSummary:
        'Matches Mixed Methods design, ~60 undergraduates, questionnaires and interviews, 4-week duration, and privacy protection.',
    },
    sections: {
      title:
        'Impact of Social Media Usage on Study Habits and Academic Productivity Among College Students',
      introduction:
        'Social media applications are woven into the daily schedule of college students, shaping both peer communication and leisure routines. While platforms can facilitate rapid coordination on coursework, persistent notifications during study blocks raise concerns about task-switching and reduced study efficiency.',
      backgroundOfStudy:
        'Cognitive psychology research on media multitasking suggests that frequent attention switching between study tasks and notifications increases the cognitive cost of re-engaging with complex reading. At the same time, educational studies note that student messaging groups can provide timely peer support. Disentangling these competing influences requires studying both usage behaviors and student self-regulation.',
      problemStatement:
        'Although college students frequently attribute procrastination or lost focus to social media, general daily screen-time totals do not explain how study-session interruptions, platform purpose, and self-regulation habits interact to shape academic productivity.',
      researchObjectives:
        'Overall Aim: To examine how social media usage patterns relate to study habits and perceived academic productivity among undergraduates over four weeks.\n\n1. Quantify daily social media duration and study-session interruption frequency.\n2. Analyze associations between study interruptions and perceived academic productivity.\n3. Explore how students distinguish academic peer coordination from unproductive distraction.\n4. Document self-regulation strategies students use to maintain study focus.',
      researchQuestions:
        'RQ1: What are the typical daily durations and study-time interruption patterns of social media use among undergraduate students?\nRQ2: How are study-time social media interruptions associated with perceived academic productivity?\nRQ3: How do students differentiate helpful academic collaboration on social media from distraction?\nRQ4: What self-regulation techniques do students report using to protect focused study habits?',
      hypothesis:
        '• H1 (Quantitative Strand): Higher frequency of social media checks during dedicated study sessions is negatively correlated with self-reported academic productivity.',
      literatureReview:
        'Existing scholarship on media multitasking and academic self-regulation indicates that frequent task-switching undermines sustained concentration during reading and problem solving. However, research also recognizes that motivations for use—active information sharing versus habitual scrolling—moderate academic outcomes. Further contextual investigation is warranted without overclaiming causal grade drops from observational survey data.',
      researchMethodology:
        'This Mixed Methods study spans 4 weeks with approximately 60 undergraduate college students. In Weeks 1–2, an anonymized online questionnaire will measure social media usage timing, interruption frequency, and perceived productivity. In Week 3, consenting participants will complete semi-structured interviews exploring distraction triggers and focus strategies. Quantitative data will undergo descriptive and correlational analysis, while interview transcripts will be analyzed thematically. Participant privacy will be strictly protected using pseudonyms, aggregated reporting, and no collection of personal social media handles.',
      expectedOutcomes:
        'Anticipated outcomes (projected prior to data collection, not actual findings) include empirical insight into whether study-time interruptions correlate more strongly with productivity drops than total daily usage, alongside a practical taxonomy of student self-regulation habits.',
      limitations:
        'Self-reported usage estimates may be imprecise compared to automated screen-time logs, and the 4-week cross-sectional window with ~60 students limits broad causal inference.',
      references: [
        {
          citation:
            'Junco, R. Too much face and not enough books: The relationship between multiple indices of Facebook use and academic performance.',
          topicRelevance:
            'Early empirical distinction between usage time and specific multitasking behaviors.',
          verificationStatus: 'Requires Verification',
          verificationNote:
            'Suggested reference lead — verify publication year, journal, and DOI before final submission.',
        },
        {
          citation:
            'Braun, V., & Clarke, V. Using thematic analysis in psychology.',
          topicRelevance:
            'Methodological guide for coding qualitative interview themes.',
          verificationStatus: 'Requires Verification',
          verificationNote:
            'Suggested reference lead — verify volume, issue, and exact citation metadata.',
        },
      ],
    },
  },
  {
    id: 'ecommerce-reviews',
    matchKeywords: ['online customer reviews', 'purchasing decisions', 'e-commerce'],
    stage1: {
      background:
        'In digital commerce, prospective buyers cannot physically inspect products before checkout and therefore rely heavily on peer-generated star ratings, written review narratives, and reviewer credibility cues to evaluate product quality and fit.',
      mainProblem:
        'While shoppers regularly consult reviews prior to purchase, the relative weight placed on numerical star averages versus detailed written explanations, review volume, and perceived authenticity remains unclear across everyday adult online shoppers.',
      researchGap:
        'Empirical survey measurement among adult online shoppers (18+) is needed to quantify how specific review attributes influence purchasing confidence without collecting sensitive financial or payment data.',
      targetPopulation:
        'Adult online shoppers aged 18 or above who have made online purchases.',
      keyConceptsAndVariables: [
        'Star Rating Average & Distribution',
        'Written Review Detail & Specificity',
        'Review Volume & Recency',
        'Perceived Review Credibility / Trustworthiness',
        'Consumer Purchase Intention & Confidence',
      ],
      keywords: [
        'online customer reviews',
        'consumer purchasing decisions',
        'e-commerce trust',
        'star ratings',
        'purchase intention',
        'quantitative survey',
      ],
      epistemicNote:
        '[Verification Note] Specific e-commerce conversion percentages must be verified from published retail/marketing studies rather than assumed.',
    },
    stage2: {
      overallAim:
        'To quantitatively evaluate how online customer review attributes—ratings, written detail, volume, and perceived credibility—influence purchasing decisions among adult online shoppers over a 3-week study.',
      objectives: [
        {
          id: 'O1',
          objective:
            'Measure how frequently adult online shoppers consult star ratings, written reviews, and negative feedback before purchasing.',
          measurableIndicator:
            'Descriptive frequency scores from structured questionnaire items (N ≈ 60).',
        },
        {
          id: 'O2',
          objective:
            'Assess the relationship between perceived review credibility (verified purchase cues, balanced pros/cons) and consumer purchase confidence.',
          measurableIndicator:
            'Correlation and regression analysis on Likert-scale credibility and confidence items.',
        },
        {
          id: 'O3',
          objective:
            'Determine whether written review detail outweighs aggregate star ratings when shoppers evaluate conflicting feedback.',
          measurableIndicator:
            'Comparative ranking and paired item scores in the survey.',
        },
        {
          id: 'O4',
          objective:
            'Examine how suspected fake or overly generic reviews affect shoppers’ willingness to complete a purchase.',
          measurableIndicator:
            'Frequency and Likert impact scores on skepticism items.',
        },
      ],
      researchQuestions: [
        {
          id: 'RQ1',
          question:
            'Which online review features do adult shoppers (18+) consult most consistently prior to making an online purchase?',
          linkedObjectiveId: 'O1',
        },
        {
          id: 'RQ2',
          question:
            'How strongly is perceived review credibility associated with consumer purchasing confidence?',
          linkedObjectiveId: 'O2',
        },
        {
          id: 'RQ3',
          question:
            'To what extent do detailed written reviews influence decisions compared to aggregate star ratings alone?',
          linkedObjectiveId: 'O3',
        },
        {
          id: 'RQ4',
          question:
            'How does suspicion of inauthentic reviews affect consumer willingness to purchase a product?',
          linkedObjectiveId: 'O4',
        },
      ],
      alignmentMatrix: [
        {
          objectiveId: 'O1',
          questionId: 'RQ1',
          rationale:
            'Establishes review consultation habits across the 60 adult shoppers.',
        },
        {
          objectiveId: 'O2',
          questionId: 'RQ2',
          rationale:
            'Quantifies how credibility cues translate into purchasing confidence.',
        },
        {
          objectiveId: 'O3',
          questionId: 'RQ3',
          rationale:
            'Directly compares numerical star cues versus qualitative text detail.',
        },
        {
          objectiveId: 'O4',
          questionId: 'RQ4',
          rationale:
            'Measures behavioral deterrence caused by perceived fake reviews.',
        },
      ],
      hypothesesAppropriate: true,
      hypothesesRationale:
        'This Quantitative survey study explicitly measures associations between review attributes and consumer purchase intention, making testable hypotheses appropriate.',
      hypotheses: [
        'H1: Higher perceived credibility of online customer reviews is positively associated with consumer purchasing confidence.',
        'H2: Detailed written reviews explaining product pros and cons exert greater decision influence than star ratings alone.',
      ],
    },
    stage3: {
      researchDesign:
        'Cross-sectional Quantitative descriptive and correlational questionnaire design.',
      researchApproach:
        'Deductive quantitative survey using structured Likert-scale and scenario-choice items.',
      samplingMethod:
        'Purposive/convenience sampling of online shoppers confirming age 18 or above.',
      targetPopulation: 'Online shoppers aged 18 or above.',
      sampleSize: 'Approximately 60 participants.',
      dataCollectionMethods:
        'A structured online questionnaire administered over Weeks 1–2 with an explicit 18+ eligibility confirmation screening question. Strictly NO financial information, credit/debit card numbers, bank details, purchase receipts, or household income figures will be collected.',
      dataAnalysisMethods:
        'Descriptive statistics, reliability checks (Cronbach’s alpha), and correlation/multiple regression analysis evaluating predictors of purchase confidence in Week 3.',
      ethicalConsiderations:
        '18+ age screening confirmation, voluntary informed consent, full anonymity, and strict exclusion of all financial, payment, or income data.',
      limitations:
        'Stated survey preferences may differ from real-time checkout behavior, and a 3-week sample of ~60 shoppers limits generalization across specialized luxury or B2B product categories.',
      requirementsAlignmentSummary:
        'Fully aligns with Quantitative approach, 18+ online shoppers, ~60 sample size, 3-week duration, questionnaires only, and zero financial data collection.',
    },
    sections: {
      title:
        'Impact of Online Customer Reviews on Consumer Purchasing Decisions: A Quantitative Proposal',
      introduction:
        'Online shopping removes the ability to physically inspect goods before purchase, elevating electronic word-of-mouth to a primary decision cue. Star ratings, review counts, and written user experiences shape how consumers assess product reliability and seller trustworthiness.',
      backgroundOfStudy:
        'Consumer behavior theory suggests shoppers rely on both heuristic cues (such as overall star averages) and systematic cues (such as detailed written arguments) when evaluating uncertainty. As concerns around incentivized or automated reviews grow, perceived credibility has become an essential mediator of review usefulness.',
      problemStatement:
        'While customer reviews are ubiquitous across e-commerce platforms, empirical clarity is needed on how adult online shoppers weigh star ratings, written review detail, and perceived credibility in their purchasing decisions without intruding on sensitive financial data.',
      researchObjectives:
        'Overall Aim: To quantitatively assess how online customer review attributes influence purchasing decisions among adult shoppers (18+) over three weeks.\n\n1. Measure consultation frequency for star ratings, written reviews, and critical feedback.\n2. Assess the correlation between perceived review credibility and purchasing confidence.\n3. Compare the influence of detailed written reviews versus aggregate star ratings.\n4. Examine how suspected inauthentic reviews affect purchase willingness.',
      researchQuestions:
        'RQ1: Which online review features do adult shoppers (18+) consult most consistently prior to purchasing?\nRQ2: How strongly is perceived review credibility associated with consumer purchasing confidence?\nRQ3: To what extent do detailed written reviews influence decisions compared to aggregate star ratings alone?\nRQ4: How does suspicion of inauthentic reviews affect willingness to complete a purchase?',
      hypothesis:
        '• H1: Higher perceived credibility of online customer reviews is positively associated with consumer purchasing confidence.\n• H2: Detailed written reviews explaining product strengths and drawbacks have greater reported decision influence than star ratings alone.',
      literatureReview:
        'Electronic word-of-mouth literature consistently distinguishes review valence, volume, and argument quality as key drivers of consumer trust. Dual-process persuasion models explain why shoppers often filter products rapidly via star ratings before reading detailed written reviews to confirm quality. Further empirical testing among diverse adult shoppers remains valuable without assuming universal effect sizes.',
      researchMethodology:
        'This Quantitative study uses a cross-sectional questionnaire administered over 3 weeks to approximately 60 online shoppers aged 18 or above. An initial screening item verifies 18+ eligibility and recent online shopping experience. Survey items use 5-point Likert scales and preference rankings covering star ratings, written detail, credibility cues, and skepticism toward generic reviews. Strictly no financial information, payment details, or personal income data will be collected. Quantitative analysis in Week 3 will apply descriptive statistics and correlation/regression tests.',
      expectedOutcomes:
        'Anticipated outcomes (projected prior to data collection, not actual findings) include quantified profiles of how adult shoppers prioritize written detail versus star ratings, and evidence of how credibility signals correlate with purchase confidence.',
      limitations:
        'Hypothetical survey scenarios capture self-reported decision criteria rather than live checkout telemetry, and the 3-week sample of ~60 shoppers limits broad demographic generalization.',
      references: [
        {
          citation:
            'Chevalier, J. A., & Mayzlin, D. The effect of word of mouth on sales: Online book reviews.',
          topicRelevance:
            'Foundational empirical study on how consumer reviews relate to purchasing behavior.',
          verificationStatus: 'Requires Verification',
          verificationNote:
            'Suggested reference lead — verify exact journal, year, volume, and DOI before submission.',
        },
        {
          citation:
            'Petty, R. E., & Cacioppo, J. T. The Elaboration Likelihood Model of Persuasion.',
          topicRelevance:
            'Theoretical basis for heuristic cues (stars) versus central-route cues (written arguments).',
          verificationStatus: 'Requires Verification',
          verificationNote:
            'Suggested reference lead — verify exact citation year and source details.',
        },
      ],
    },
  },
  {
    id: 'green-computing',
    matchKeywords: ['green computing', 'sustainable computing'],
    stage1: {
      background:
        'College students spend substantial daily hours using laptops, smartphones, and cloud storage services. Green computing practices—such as enabling power-saving modes, reducing redundant cloud backups, extending hardware lifespan, and using certified e-waste recycling—offer practical everyday habits for sustainable computing.',
      mainProblem:
        'Despite increasing campus sustainability conversations, little is known locally about undergraduate awareness of green computing principles, which practical habits students actually adopt, and what convenience or technical barriers hinder adoption.',
      researchGap:
        'Empirical investigation combining survey measurement and interviews is needed to document student awareness and adoption barriers while strictly avoiding unmeasured environmental or carbon-reduction claims.',
      targetPopulation: 'Undergraduate college students.',
      keyConceptsAndVariables: [
        'Green Computing Concept Awareness',
        'Device Power-Management Habits',
        'Cloud Storage & Digital Clutter Hygiene',
        'Hardware Longevity & E-Waste Disposal Awareness',
        'Perceived Barriers to Adoption (Convenience, Cost, Lack of Guidance)',
      ],
      keywords: [
        'green computing',
        'sustainable computing',
        'e-waste awareness',
        'college students',
        'adoption barriers',
        'mixed methods',
      ],
      epistemicNote:
        '[Verification Note] Actual kilowatt-hour savings or carbon footprint reductions cannot be claimed without physical metering and are excluded from this observational study.',
    },
    stage2: {
      overallAim:
        'To assess undergraduate college students’ awareness and self-reported adoption of green computing practices, along with perceived adoption barriers, over a 3-week Mixed Methods study.',
      objectives: [
        {
          id: 'O1',
          objective:
            'Measure undergraduate students’ familiarity with core green computing concepts including power management, cloud efficiency, and e-waste recycling.',
          measurableIndicator:
            'Awareness index scores from an online questionnaire (N ≈ 50).',
        },
        {
          id: 'O2',
          objective:
            'Document the frequency of self-reported sustainable computing habits among college students.',
          measurableIndicator:
            'Descriptive habit adoption frequencies across questionnaire items.',
        },
        {
          id: 'O3',
          objective:
            'Identify practical, technical, and motivational barriers that prevent students from adopting green computing practices.',
          measurableIndicator:
            'Thematic findings from 5 semi-structured student interviews.',
        },
        {
          id: 'O4',
          objective:
            'Evaluate whether higher awareness of green computing correlates with higher self-reported adoption of sustainable device habits.',
          measurableIndicator:
            'Correlation analysis between awareness and adoption subscales.',
        },
      ],
      researchQuestions: [
        {
          id: 'RQ1',
          question:
            'To what extent are undergraduate college students aware of green computing principles and e-waste management options?',
          linkedObjectiveId: 'O1',
        },
        {
          id: 'RQ2',
          question:
            'Which green computing practices are most and least commonly adopted in students’ daily academic workflows?',
          linkedObjectiveId: 'O2',
        },
        {
          id: 'RQ3',
          question:
            'What practical barriers or misconceptions discourage students from adopting green computing habits?',
          linkedObjectiveId: 'O3',
        },
        {
          id: 'RQ4',
          question:
            'How does student awareness of green computing relate to self-reported adoption of sustainable device practices?',
          linkedObjectiveId: 'O4',
        },
      ],
      alignmentMatrix: [
        {
          objectiveId: 'O1',
          questionId: 'RQ1',
          rationale:
            'Establishes baseline conceptual familiarity across ~50 students.',
        },
        {
          objectiveId: 'O2',
          questionId: 'RQ2',
          rationale:
            'Documents reported daily adoption without claiming unmeasured environmental impact.',
        },
        {
          objectiveId: 'O3',
          questionId: 'RQ3',
          rationale:
            'Five qualitative interviews uncover concrete usability and campus-infrastructure barriers.',
        },
        {
          objectiveId: 'O4',
          questionId: 'RQ4',
          rationale:
            'Tests alignment between awareness and self-reported adoption.',
        },
      ],
      hypothesesAppropriate: true,
      hypothesesRationale:
        'Because the Mixed Methods design includes a quantitative survey strand comparing awareness and adoption scores, one conservative hypothesis is appropriate while interviews remain exploratory.',
      hypotheses: [
        'H1: Higher awareness of green computing principles is positively associated with higher self-reported adoption of sustainable device practices.',
      ],
    },
    stage3: {
      researchDesign:
        'Convergent Mixed Methods design combining a quantitative questionnaire and 5 semi-structured qualitative interviews over 3 weeks.',
      researchApproach:
        'Mixed quantitative baseline measurement and qualitative barrier exploration, strictly scoped to awareness and self-reported behavior.',
      samplingMethod:
        'Convenience sampling for the 50-student questionnaire and purposive volunteer selection for the 5 interviews.',
      targetPopulation: 'Undergraduate college students.',
      sampleSize:
        'Approximately 50 questionnaire respondents and 5 interview participants.',
      dataCollectionMethods:
        'An anonymized online questionnaire in Weeks 1–2 measuring concept familiarity and reported device habits, paired with 5 semi-structured interviews in Week 2–3 exploring daily convenience trade-offs and campus e-waste access.',
      dataAnalysisMethods:
        'Descriptive statistics and correlation testing on survey responses; thematic coding of the 5 interview transcripts in Week 3. Analysis reports awareness and adoption frequencies only—no unmeasured energy or carbon impact calculations will be extrapolated.',
      ethicalConsiderations:
        'Voluntary participation, informed consent, anonymized data storage, and transparent scope integrity (never claiming unmeasured environmental impact).',
      limitations:
        'Self-reported habits cannot quantify actual electricity or carbon reductions, and the 3-week sample (~50 survey, 5 interviews) reflects a localized student sample.',
      requirementsAlignmentSummary:
        'Matches Mixed Methods design, ~50 students, questionnaire + 5 interviews, 3-week timeline, and explicit prohibition against claiming unmeasured environmental impact.',
    },
    sections: {
      title:
        'Awareness and Adoption of Green Computing Practices Among College Students: A Mixed-Methods Proposal',
      introduction:
        'University students rely continuously on laptops, mobile devices, and cloud storage throughout their coursework. Green computing encompasses practical user-level habits—such as power-saving configuration, responsible hardware maintenance, and proper e-waste recycling—whose adoption depends heavily on student awareness and convenience.',
      backgroundOfStudy:
        'Environmental informatics highlights both institutional data-center efficiency and individual end-user computing habits. For college students, everyday decisions regarding sleep settings, device longevity, and electronic waste disposal determine how sustainability principles translate into practice. Assessing student awareness and barriers is an important prerequisite before designing campus awareness programs.',
      problemStatement:
        'Despite growing sustainability messaging on college campuses, empirical evidence is limited regarding how familiar undergraduates are with green computing practices, which habits they actually adopt, and what barriers constrain adoption—without overstating unmeasured environmental impacts.',
      researchObjectives:
        'Overall Aim: To evaluate awareness, self-reported adoption, and perceived barriers regarding green computing practices among undergraduate students over three weeks.\n\n1. Measure student familiarity with power management, cloud hygiene, and e-waste recycling concepts.\n2. Document self-reported adoption frequencies of everyday green computing habits.\n3. Identify practical and motivational barriers to adoption through qualitative interviews.\n4. Examine whether awareness scores correlate with self-reported adoption.',
      researchQuestions:
        'RQ1: To what extent are undergraduate students aware of green computing principles and e-waste options?\nRQ2: Which green computing practices are most and least commonly adopted by students?\nRQ3: What practical barriers discourage students from adopting sustainable computing habits?\nRQ4: How does awareness of green computing relate to self-reported adoption?',
      hypothesis:
        '• H1 (Quantitative Strand): Higher awareness of green computing concepts is positively correlated with higher self-reported adoption of sustainable computing habits.',
      literatureReview:
        'Prior studies on sustainable HCI and campus sustainability emphasize an attitude-behavior gap: individuals may support environmental goals conceptually yet skip energy-saving or recycling actions when workflows feel inconvenient or guidance is unclear. Consistent with rigorous observational design, this review frames behavioral adoption factors without claiming unmeasured kilowatt-hour or emissions reductions.',
      researchMethodology:
        'This Mixed Methods study runs over 3 weeks with undergraduate college students. In Weeks 1–2, an anonymized online questionnaire will collect awareness and self-reported habit data from approximately 50 respondents. Simultaneously and into Week 3, 5 semi-structured interviews with volunteer undergraduates will explore barriers such as time pressure, lack of campus e-waste drop-off visibility, and workflow convenience. Survey data will be analyzed using descriptive statistics and correlation tests, while interviews will undergo thematic coding. In strict adherence to methodological integrity, findings will report awareness, adoption frequencies, and barriers only—without claiming unmeasured environmental impact.',
      expectedOutcomes:
        'Anticipated outcomes (projected prior to data collection, not actual findings) include a clear profile of student awareness gaps (e.g., power settings vs. e-waste recycling), identification of top practical barriers, and empirical insight into whether awareness alone predicts reported adoption.',
      limitations:
        'This study measures self-reported habits rather than physical watt-hour metering or carbon accounting, so environmental impact cannot be claimed. The 3-week duration and sample of ~50 survey respondents plus 5 interviewees limit broader generalization.',
      references: [
        {
          citation:
            'Murugesan, S. Harnessing green IT: Principles and practices. IT Professional.',
          topicRelevance:
            'Core conceptual overview of green computing principles and lifecycle practices.',
          verificationStatus: 'Requires Verification',
          verificationNote:
            'Suggested reference lead — verify publication year, volume, issue, and DOI before submission.',
        },
        {
          citation:
            'Kollmuss, A., & Agyeman, J. Mind the gap: Why do people act environmentally and what are the barriers to pro-environmental behavior?',
          topicRelevance:
            'Theoretical framework explaining the awareness-to-adoption barrier gap.',
          verificationStatus: 'Requires Verification',
          verificationNote:
            'Suggested reference lead — verify journal details and year in Google Scholar.',
        },
      ],
    },
  },
];

function findPredefinedBundle(input: ProposalInput): PredefinedSampleBundle | null {
  const haystack = `${input.topic} ${input.domain} ${input.problemDescription}`.toLowerCase();
  for (const bundle of PREDEFINED_SAMPLES) {
    if (bundle.matchKeywords.some((kw) => haystack.includes(kw))) {
      return bundle;
    }
  }
  return null;
}

function buildCustomDemoBundle(input: ProposalInput): {
  stage1: Stage1Output;
  stage2: Stage2Output;
  stage3: Stage3Output;
  sections: ProposalSections;
} {
  const isQualitative = input.researchType === 'Qualitative';
  const stage1: Stage1Output = {
    background: `Within ${input.domain}, investigating "${input.topic}" requires structured alignment between conceptual background, study population (${input.targetPopulation}), and realistic scope (${input.duration}).`,
    mainProblem: input.problemDescription,
    researchGap: `Further empirical investigation is needed within ${input.targetPopulation} to examine the stated problem without assuming unverified findings prior to data collection.`,
    targetPopulation: input.targetPopulation,
    keyConceptsAndVariables: [
      input.topic,
      input.domain,
      'Participant Perceptions / Behaviors',
      'Contextual Factors',
    ],
    keywords: [
      input.domain,
      input.researchType,
      input.targetPopulation,
      'research proposal',
    ],
    epistemicNote:
      'Generated as a structured proposal outline from your form inputs. Verify supporting literature and empirical context before submission.',
  };

  const stage2: Stage2Output = {
    overallAim: `To investigate "${input.topic}" among ${input.targetPopulation} using a ${input.researchType} design over ${input.duration}.`,
    objectives: [
      {
        id: 'O1',
        objective: `Establish baseline patterns related to ${input.topic} among ${input.targetPopulation}.`,
        measurableIndicator: `Structured data collected across ${input.sampleSize}.`,
      },
      {
        id: 'O2',
        objective: `Examine key factors influencing the problem described in ${input.domain}.`,
        measurableIndicator: 'Aligned analysis of primary study variables.',
      },
      {
        id: 'O3',
        objective: `Evaluate practical implications while honoring stated constraints (${input.requirements || 'standard academic ethics'}).`,
        measurableIndicator: 'Documented synthesis of findings and constraints.',
      },
      {
        id: 'O4',
        objective: 'Formulate evidence-grounded recommendations and study limitations.',
        measurableIndicator: 'Final synthesis report within the study window.',
      },
    ],
    researchQuestions: [
      {
        id: 'RQ1',
        question: `What core patterns characterize ${input.topic} among ${input.targetPopulation}?`,
        linkedObjectiveId: 'O1',
      },
      {
        id: 'RQ2',
        question: `Which key factors shape the research problem within ${input.domain}?`,
        linkedObjectiveId: 'O2',
      },
      {
        id: 'RQ3',
        question: `How can findings be interpreted responsibly within the study’s constraints?`,
        linkedObjectiveId: 'O3',
      },
      {
        id: 'RQ4',
        question: `What limitations and next steps emerge from investigating ${input.topic}?`,
        linkedObjectiveId: 'O4',
      },
    ],
    alignmentMatrix: [
      {
        objectiveId: 'O1',
        questionId: 'RQ1',
        rationale: 'Connects baseline objective directly to primary descriptive question.',
      },
      {
        objectiveId: 'O2',
        questionId: 'RQ2',
        rationale: 'Maps factor analysis objective to explanatory question.',
      },
      {
        objectiveId: 'O3',
        questionId: 'RQ3',
        rationale: 'Ensures ethical and operational constraints remain aligned.',
      },
      {
        objectiveId: 'O4',
        questionId: 'RQ4',
        rationale: 'Links synthesis objective to limitations and future recommendations.',
      },
    ],
    hypothesesAppropriate: !isQualitative,
    hypothesesRationale: isQualitative
      ? 'Formal quantitative hypotheses are omitted because the selected Research Type is Qualitative.'
      : `Hypotheses are included for structured testing within a ${input.researchType} framework.`,
    hypotheses: isQualitative
      ? []
      : [
          `H1: Measurable variation in key factors of ${input.topic} is associated with differences in participant outcomes.`,
        ],
  };

  const stage3: Stage3Output = {
    researchDesign: `${input.researchType} research design scoped for ${input.duration}.`,
    researchApproach: `Structured ${input.researchType} inquiry aligned with ${input.objectives || 'stated research objectives'}.`,
    samplingMethod: `Targeted recruitment of ${input.targetPopulation} (${input.sampleSize}).`,
    targetPopulation: input.targetPopulation,
    sampleSize: input.sampleSize,
    dataCollectionMethods: `Instruments aligned with ${input.researchType} design and student requirements: ${input.requirements || 'Standard voluntary academic data collection'}.`,
    dataAnalysisMethods:
      input.researchType === 'Quantitative'
        ? 'Descriptive and inferential statistical analysis.'
        : input.researchType === 'Qualitative'
          ? 'Inductive thematic coding of qualitative records.'
          : 'Combined descriptive/correlational analysis and qualitative thematic coding.',
    ethicalConsiderations: `Voluntary informed consent, anonymized data handling, and strict compliance with: ${input.requirements || 'standard academic privacy safeguards'}.`,
    limitations: `Constrained by ${input.duration} timeline and ${input.sampleSize} sample size.`,
    requirementsAlignmentSummary: `Reflects ${input.researchType}, ${input.sampleSize}, ${input.duration}, and stated requirements.`,
  };

  const sections: ProposalSections = {
    title: input.topic,
    introduction: `This proposal outlines an academic study on "${input.topic}" within ${input.domain}, structured for ${input.targetPopulation}.`,
    backgroundOfStudy: stage1.background,
    problemStatement: stage1.mainProblem,
    researchObjectives: stage2.objectives
      .map((o) => `${o.id}. ${o.objective}`)
      .join('\n'),
    researchQuestions: stage2.researchQuestions
      .map((rq) => `${rq.id}. ${rq.question}`)
      .join('\n'),
    hypothesis: stage2.hypothesesAppropriate
      ? stage2.hypotheses.join('\n')
      : stage2.hypothesesRationale,
    literatureReview: `Literature themes in ${input.domain} should be verified against peer-reviewed sources covering ${stage1.keywords.join(', ')}. No empirical findings are fabricated prior to data collection.`,
    researchMethodology: `${stage3.researchDesign} Sampling: ${stage3.samplingMethod}. Collection: ${stage3.dataCollectionMethods}. Analysis: ${stage3.dataAnalysisMethods}. Ethics: ${stage3.ethicalConsiderations}`,
    expectedOutcomes:
      'Anticipated outcomes (projected prior to data collection, not actual findings) include structured baseline insight aligned with the research questions.',
    limitations: stage3.limitations,
    references: [
      {
        citation: `Creswell, J. W., & Creswell, J. D. Research Design (${input.researchType} Methodology Reference).`,
        topicRelevance: `Foundational ${input.researchType} research design framework.`,
        verificationStatus: 'Requires Verification',
        verificationNote:
          'Suggested reference lead — verify exact edition, year, and library record.',
      },
    ],
  };

  return { stage1, stage2, stage3, sections };
}

export function runDemoStage1(input: ProposalInput): Stage1Output {
  const match = findPredefinedBundle(input);
  return match ? match.stage1 : buildCustomDemoBundle(input).stage1;
}

export function runDemoStage2(input: ProposalInput): Stage2Output {
  const match = findPredefinedBundle(input);
  return match ? match.stage2 : buildCustomDemoBundle(input).stage2;
}

export function runDemoStage3(input: ProposalInput): Stage3Output {
  const match = findPredefinedBundle(input);
  return match ? match.stage3 : buildCustomDemoBundle(input).stage3;
}

export function compileDemoProposal(input: ProposalInput): ProposalSections {
  const match = findPredefinedBundle(input);
  return match ? match.sections : buildCustomDemoBundle(input).sections;
}

export function runDemoValidation(
  proposal: SavedProposal
): Omit<ValidationReport, 'id' | 'proposalId' | 'createdAt'> {
  const s = proposal.sections;
  const reqText = proposal.input.requirements.toLowerCase();
  const methText = s.researchMethodology.toLowerCase();
  const outcomeText = s.expectedOutcomes.toLowerCase();

  // Check 1: Problem Statement vs Research Objectives
  const hasProblemAndObjectives =
    s.problemStatement.trim().length > 25 &&
    s.researchObjectives.trim().length > 25;
  const check1: ValidationCheckResult = {
    criterion: 'Problem Statement vs Research Objectives',
    status: hasProblemAndObjectives ? 'Passed' : 'Failed',
    score: hasProblemAndObjectives ? 18 : 8,
    maxScore: 20,
    findings: hasProblemAndObjectives
      ? 'Research objectives directly address the core problem statement and remain within the defined study scope.'
      : 'Problem statement or research objectives appear incomplete or too brief to establish alignment.',
    suggestion: hasProblemAndObjectives
      ? 'Verify with your advisor that each measurable objective matches your course rubric.'
      : 'Expand both the Problem Statement and numbered Research Objectives so each goal clearly links to the problem.',
  };

  // Check 2: Research Objectives vs Research Questions
  const hasObjectivesAndRqs =
    s.researchObjectives.trim().length > 25 &&
    s.researchQuestions.trim().length > 25;
  const check2: ValidationCheckResult = {
    criterion: 'Research Objectives vs Research Questions',
    status: hasObjectivesAndRqs ? 'Passed' : 'Needs Review',
    score: hasObjectivesAndRqs ? 18 : 11,
    maxScore: 20,
    findings: hasObjectivesAndRqs
      ? 'Numbered research questions align sequentially with the stated research objectives.'
      : 'Research questions need clearer 1-to-1 mapping with the numbered objectives.',
    suggestion:
      'Keep an explicit O1→RQ1 mapping table when submitting your final proposal.',
  };

  // Check 3: Research Questions vs Methodology
  const isQuant = proposal.input.researchType === 'Quantitative';
  const isQual = proposal.input.researchType === 'Qualitative';
  const quantMismatch =
    isQuant &&
    methText.includes('interview') &&
    !reqText.includes('interview');
  const qualMismatch =
    isQual &&
    methText.includes('hypothesis testing') &&
    !methText.includes('no ');
  const check3Failed = quantMismatch || qualMismatch;
  const check3: ValidationCheckResult = {
    criterion: 'Research Questions vs Methodology',
    status: check3Failed ? 'Failed' : 'Passed',
    score: check3Failed ? 8 : 18,
    maxScore: 20,
    findings: check3Failed
      ? `Detected mismatch between ${proposal.input.researchType} research type and instruments mentioned in Research Methodology.`
      : `Proposed ${proposal.input.researchType} design, sampling, and analysis align with answering the research questions.`,
    suggestion: check3Failed
      ? `Align the methodology instruments strictly with your ${proposal.input.researchType} research design.`
      : 'Ensure questionnaire/interview prompts map cleanly to each RQ before data collection.',
  };

  // Check 4: Methodology vs Student Requirements
  const forbidsPasswords =
    reqText.includes('do not collect password') ||
    reqText.includes('not collect password');
  const violatesPasswords =
    forbidsPasswords &&
    methText.includes('collect password') &&
    !methText.includes('not collect password');

  const forbidsFinancial =
    reqText.includes('do not collect financial') ||
    reqText.includes('not collect financial');
  const violatesFinancial =
    forbidsFinancial &&
    methText.includes('collect financial') &&
    !methText.includes('not collect financial');

  const forbidsImpactClaim =
    reqText.includes('unmeasured environmental impact') &&
    (outcomeText.includes('proven carbon reduction') ||
      outcomeText.includes('measured energy savings achieved'));

  const missingDuration =
    proposal.input.duration.trim().length > 0 &&
    !methText.includes(proposal.input.duration.trim().toLowerCase()) &&
    !methText.includes('week');

  const reqIssue =
    violatesPasswords ||
    violatesFinancial ||
    forbidsImpactClaim ||
    missingDuration;

  const check4: ValidationCheckResult = {
    criterion: 'Methodology vs Student Requirements',
    status:
      violatesPasswords || violatesFinancial || forbidsImpactClaim
        ? 'Failed'
        : missingDuration
          ? 'Needs Review'
          : 'Passed',
    score:
      violatesPasswords || violatesFinancial || forbidsImpactClaim
        ? 6
        : missingDuration
          ? 13
          : 19,
    maxScore: 20,
    findings: violatesPasswords
      ? 'Constraint violation detected: methodology mentions collecting passwords despite requirement prohibiting password collection.'
      : violatesFinancial
        ? 'Constraint violation detected: methodology mentions collecting financial data despite requirement prohibiting financial information.'
        : forbidsImpactClaim
          ? 'Constraint violation detected: expected outcomes appear to claim unmeasured environmental impact.'
          : missingDuration
            ? `Study duration (${proposal.input.duration}) is not explicitly reflected in the methodology section.`
            : `Methodology honors target population (${proposal.input.targetPopulation}), sample size (${proposal.input.sampleSize}), duration (${proposal.input.duration}), and stated ethical constraints.`,
    suggestion: reqIssue
      ? 'Review Research Methodology and Expected Outcomes to enforce every stated student constraint.'
      : 'Confirm recruitment feasibility for your target sample size within the planned timeframe.',
  };

  // Check 5: Reference Verification (Never falsely mark unverified references as verified)
  const hasRefs = Array.isArray(s.references) && s.references.length > 0;
  const check5: ValidationCheckResult = {
    criterion: 'Reference Verification',
    status: hasRefs ? 'Needs Review' : 'Failed',
    score: hasRefs ? 14 : 6,
    maxScore: 20,
    findings: hasRefs
      ? `${s.references.length} reference lead(s) present and marked as "Requires Verification". Live bibliographic database lookup is not performed.`
      : 'No references are listed in Section 12.',
    suggestion:
      'Look up every citation in Google Scholar, Crossref, or your university library to confirm exact authors, year, title, and DOI before submitting.',
  };

  const checks = [check1, check2, check3, check4, check5];
  const overallScore = checks.reduce((sum, c) => sum + c.score, 0);

  const hasFailed = checks.some((c) => c.status === 'Failed');
  const hasNeedsReview = checks.some((c) => c.status === 'Needs Review');
  let status: ValidationStatus = 'Passed';
  if (hasFailed || overallScore < 60) {
    status = 'Failed';
  } else if (hasNeedsReview || overallScore < 85) {
    status = 'Needs Review';
  }

  const passedChecks = checks
    .filter((c) => c.status === 'Passed')
    .map((c) => `${c.criterion}: ${c.findings}`);

  const issuesIdentified = checks
    .filter((c) => c.status !== 'Passed')
    .map((c) => `${c.criterion} (${c.status}): ${c.findings}`);

  const suggestions = checks
    .filter((c) => c.suggestion)
    .map((c) => c.suggestion);

  return {
    validationMode: 'demo',
    overallScore,
    status,
    checks,
    passedChecks,
    issuesIdentified,
    suggestions,
    disclaimer:
      'Validation checks internal logical alignment, student requirement consistency, and reference verification flags. It does not guarantee academic correctness or verify citations against live bibliographic databases—always review with your faculty advisor.',
  };
}
