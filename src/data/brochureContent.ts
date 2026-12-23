export const BRAND_IDENTITY = {
  legalName: 'Workforce Development Hub Limited',
  wordmark: 'Workforce Development Hub',
  headlineLead: 'From training',
  headlineRest: 'to transformation.',
  subTagline: 'Building people. Strengthening organisations. Growing economies.',
  motto: 'Cultivating a culture of Exponential Intelligence and Human Engineering',
  vision:
    'To build a creative and productive workforce that can achieve continuous and sustainable growth in the workplace.',
  mission:
    'To transform people and organisations by developing employability, entrepreneurial, professional and leadership capabilities through practical learning, human-centred development, innovation and measurable workplace application.',
  promise:
    'We move beyond attendance and certificates. We help people translate learning into competence, competence into productivity, and productivity into sustainable performance and growth.',
  foundationIntro:
    'We combine a clear set of values with practical capabilities that help individuals, teams and institutions adapt, contribute and grow.',
  programmesIntro:
    'Three connected pathways support a talent-to-leadership pipeline: preparing people to enter work, helping employees excel in their roles, and enabling leaders to build productive and future-ready organisations.',
  economicIntro:
    'A stronger workforce creates value at every level of the economy. Our programmes are designed to turn capability development into practical economic contribution.',
  commitment:
    'We partner with graduates, employers, institutions and leaders to create learning experiences that are practical, relevant and connected to measurable outcomes. Our goal is not simply to train a workforce, but to transform how people think, work, lead and create value.',
};

export interface OfficeLocation {
  name: string;
  label: string;
  addressLines: string[];
  phone: string;
  phoneHref: string;
}

export const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    name: 'Revolving Change',
    label: 'Strategic Partnership',
    addressLines: [
      'Location',
      'Im Erlengrund 17',
      'DE 53757 Sankt Augustin',
      'Germany',
    ],
    phone: '+33 6 80 86 61 44',
    phoneHref: '+33680866144',
  },
  {
    name: 'Workforce Development Hub Limited',
    label: 'Nigeria Offices',
    addressLines: [
      'Abuja Hub',
      'No. 23. Ibrahim Waziri Crescent Abuja',
      'Jos Hub',
      'A10 New Yingi Layout Rayfield Jos Plateau State',
    ],
    phone: '+2348033541790',
    phoneHref: '+2348033541790',
  },
];

export interface ValueChainStage {
  index: string;
  label: string;
  color: string;
  summary: string;
}

export const VALUE_CHAIN_STAGES: ValueChainStage[] = [
  {
    index: '01',
    label: 'Talent',
    color: '#0E2949',
    summary: 'Emerging graduates and workplace contributors ready to enter and shape productive work.',
  },
  {
    index: '02',
    label: 'Development',
    color: '#0B71A9',
    summary: 'Practical, human-centred learning grounded in measurable workplace application.',
  },
  {
    index: '03',
    label: 'Competence',
    color: '#2690BD',
    summary: 'Translating knowledge into real-world capability, communication, and execution.',
  },
  {
    index: '04',
    label: 'Productivity',
    color: '#F8712A',
    summary: 'Applying improved habits, tools, and problem-solving directly to workplace tasks.',
  },
  {
    index: '05',
    label: 'Performance',
    color: '#FA922B',
    summary: 'Sustained gains in service quality, accountability, leadership, and team outcomes.',
  },
  {
    index: '06',
    label: 'Growth',
    color: '#0E2949',
    summary: 'Continuous value creation for people, organisations, and the wider economy.',
  },
];

export interface Discipline {
  id: string;
  index: string;
  title: string;
  summary: string;
  accentHex: string;
  softBg: string;
}

export const DISCIPLINES: Discipline[] = [
  {
    id: 'exponential-intelligence',
    index: '01',
    title: 'Exponential Intelligence',
    summary:
      'Expanding the capacity to think boldly, learn continuously, solve complex problems, innovate and create value.',
    accentHex: '#0B71A9',
    softBg: '#E6F2F9',
  },
  {
    id: 'human-engineering',
    index: '02',
    title: 'Human Engineering',
    summary:
      'Intentionally developing people, behaviours, skills, systems and work environments so human potential becomes practical performance.',
    accentHex: '#B8470A',
    softBg: '#FEF1E8',
  },
];

export interface CoreValueItem {
  index: string;
  title: string;
  description: string;
  accentHex: string;
}

export const CORE_VALUES_FIVE_RS: CoreValueItem[] = [
  {
    index: '01',
    title: 'Reshaping',
    description: 'Reframing mindsets, practices and work habits to meet changing realities.',
    accentHex: '#0E2949',
  },
  {
    index: '02',
    title: 'Reinventing',
    description: 'Creating better ways of working, serving customers and solving problems.',
    accentHex: '#0B71A9',
  },
  {
    index: '03',
    title: 'Redefining',
    description: 'Challenging limiting assumptions and setting higher standards for value and impact.',
    accentHex: '#F8712A',
  },
  {
    index: '04',
    title: 'Repositioning',
    description: 'Building relevant capabilities and placing people and organisations for future opportunities.',
    accentHex: '#2690BD',
  },
  {
    index: '05',
    title: 'Rethinking',
    description: 'Using curiosity, evidence and fresh perspectives to make smarter decisions.',
    accentHex: '#B8470A',
  },
];

export interface CoreComponentItem {
  index: string;
  title: string;
  description: string;
}

export const CORE_COMPONENTS: CoreComponentItem[] = [
  {
    index: '01',
    title: 'Exponential Thinking',
    description:
      'Creative thinking, imagination, ideation, curiosity, critical thinking and opportunity recognition.',
  },
  {
    index: '02',
    title: 'Human Potential',
    description:
      'Self-awareness, growth mindset, emotional intelligence, adaptability, resilience and lifelong learning.',
  },
  {
    index: '03',
    title: 'Professional Competence',
    description:
      'Role-specific knowledge, digital and technology fluency, communication, collaboration and execution.',
  },
  {
    index: '04',
    title: 'Innovation & Value Creation',
    description:
      'Problem-solving, experimentation, customer focus, process improvement and entrepreneurial action.',
  },
  {
    index: '05',
    title: 'Leadership & Culture',
    description:
      'Strategic direction, people development, accountability, ethical judgement and change leadership.',
  },
];

export const CORE_COMPETENCIES: string[] = [
  'Think creatively',
  'Communicate clearly',
  'Collaborate effectively',
  'Solve problems',
  'Use technology confidently',
  'Lead responsibly',
  'Deliver results',
  'Learn and adapt continuously',
];

export type ProgrammeId = 'GEEP' | 'SSAP' | 'LEAP';

export interface Programme {
  id: ProgrammeId;
  stageIndex: string;
  pipelineRole: string;
  fullTitle: string;
  description: string;
  competencies: string[];
  accentOnDark: string;
  barColor: string;
  inquiryLabel: string;
}

export const FLAGSHIP_PROGRAMMES: Programme[] = [
  {
    id: 'GEEP',
    stageIndex: '01',
    pipelineRole: 'Prepare talent',
    fullTitle: 'Graduate Employability and Entrepreneurship Programme',
    description:
      'Equips graduates and emerging talent with workplace readiness, career navigation, enterprise thinking and practical skills to secure opportunities or create work.',
    competencies: [
      'Employability',
      'Entrepreneurship',
      'Communication',
      'Digital readiness',
      'Problem-solving',
      'Professional conduct',
    ],
    accentOnDark: '#69C2EC',
    barColor: '#2690BD',
    inquiryLabel: 'GEEP — Graduate Employability & Entrepreneurship',
  },
  {
    id: 'SSAP',
    stageIndex: '02',
    pipelineRole: 'Advance staff',
    fullTitle: 'The Smart Staff Advancement Programme',
    description:
      'Develops employees into strategic, adaptable, resourceful and productive contributors who take ownership, improve processes and make a difference.',
    competencies: [
      'Strategic thinking',
      'Mindful action',
      'Adaptability',
      'Resourcefulness',
      'Resilience',
      'Tech-savviness',
    ],
    accentOnDark: '#8DD3F2',
    barColor: '#0B71A9',
    inquiryLabel: 'SSAP — Smart Staff Advancement',
  },
  {
    id: 'LEAP',
    stageIndex: '03',
    pipelineRole: 'Empower leaders',
    fullTitle: 'Leaders Empowerment Advantage Programme',
    description:
      'Strengthens current and emerging leaders to lead people, manage change, build high-performing teams and create sustainable organisational value.',
    competencies: [
      'Strategic leadership',
      'People development',
      'Decision-making',
      'Innovation',
      'Change leadership',
      'Performance management',
    ],
    accentOnDark: '#FA922B',
    barColor: '#F8712A',
    inquiryLabel: 'LEAP — Leaders Empowerment Advantage',
  },
];

export interface EconomicImpactLevel {
  index: string;
  title: string;
  outcomes: string[];
  accentHex: string;
}

export const ECONOMIC_IMPACT_LEVELS: EconomicImpactLevel[] = [
  {
    index: '01',
    title: 'Individual & Household',
    outcomes: [
      'Improved employability and earning potential',
      'Stronger career mobility',
      'Confidence to start or grow an enterprise',
      'Better financial resilience and quality of life',
    ],
    accentHex: '#0E2949',
  },
  {
    index: '02',
    title: 'Business & Organisation',
    outcomes: [
      'Higher productivity and service quality',
      'Stronger customer relationships',
      'Reduced avoidable errors and rework',
      'Better innovation, staff engagement, leadership and retention',
    ],
    accentHex: '#0B71A9',
  },
  {
    index: '03',
    title: 'Sector & Industry',
    outcomes: [
      'A deeper pool of skilled talent',
      'Stronger professional standards',
      'Improved competitiveness',
      'Faster adoption of technology and more effective collaboration across value chains',
    ],
    accentHex: '#2690BD',
  },
  {
    index: '04',
    title: 'Community & National Economy',
    outcomes: [
      'Greater participation in productive work',
      'Enterprise creation and job opportunities',
      'Stronger local value creation',
      'Improved competitiveness and more inclusive, sustainable growth',
    ],
    accentHex: '#F8712A',
  },
];

export interface ValueStep {
  index: string;
  verb: string;
  description: string;
}

export const LEARNING_TO_VALUE_STEPS: ValueStep[] = [
  {
    index: '01',
    verb: 'Learn',
    description: 'Build relevant knowledge and skills',
  },
  {
    index: '02',
    verb: 'Apply',
    description: 'Transfer learning into real tasks and decisions',
  },
  {
    index: '03',
    verb: 'Improve',
    description: 'Strengthen quality, efficiency and innovation',
  },
  {
    index: '04',
    verb: 'Measure',
    description: 'Track performance, productivity and value created',
  },
  {
    index: '05',
    verb: 'Sustain',
    description: 'Embed continuous learning and improvement',
  },
];
