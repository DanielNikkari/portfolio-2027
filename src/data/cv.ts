// Content for the terminal commands, taken from the 2027 CV.

export const NAME = 'Daniel Nikkari';

export const ABOUT =
  "Agentic AI Developer at Trimble, building Agent Studio, a platform where customers build, evaluate and operate their own AI agents, along with MCP servers and apps around the agent service. My background is in AI automation and backend development with Python, with a Master's in Human-Computer Interaction from Aalto University, so I care about AI products that people actually find usable.";

export interface Education {
  title: string;
  school: string;
  period: string;
  major?: string;
  minor?: string;
}

export const EDUCATION: Education[] = [
  {
    title: "Master's Programme in Computer, Communication and Information Sciences",
    school: 'Aalto University',
    period: '2022 - 2025',
    major: 'Human Computer Interaction',
    minor: 'Computer Science',
  },
  {
    title: 'Erasmus exchange',
    school: 'TU Wien',
    period: '10/2023 - 02/2024',
  },
  {
    title: 'Bachelor of Electrical Engineering',
    school: 'Aalto University',
    period: '2018 - 2021',
    major: 'Information technology',
    minor: 'Industrial engineering and management',
  },
];

export interface Project {
  /** e.g. "Product" or "Project"; omitted when the CV gives no label. */
  label?: string;
  name: string;
  description: string;
  points?: string[];
}

export interface Role {
  /** Short key used by `experience <id>`. */
  id: string;
  title: string;
  company: string;
  period: string;
  projects?: Project[];
}

export const EXPERIENCE: Role[] = [
  {
    id: 'trimble',
    title: 'Agentic AI Developer',
    company: 'Trimble',
    period: '3/2026 - present',
    projects: [
      {
        label: 'Product',
        name: 'Agent Studio - agent platform',
        description:
          'Building a platform where customers build their own AI agents (instructions, sharing, connectors, knowledge libraries, skills) and evaluate and operate them.',
        points: [
          'One of the main contributors in shipping Agent Studio to Trimble-wide use.',
          'Implemented using TypeScript, React, Vite, TanStack and shadcn/ui.',
        ],
      },
      {
        label: 'Product',
        name: 'Trimble Assist',
        description: 'Contributed to the development of Trimble Assist.',
      },
      {
        name: 'MCP servers and MCP apps',
        description: 'Built MCP servers and MCP apps that integrate with the agent service.',
      },
    ],
  },
  {
    id: 'digia',
    title: 'AI Engineer',
    company: 'Digia',
    period: '3/2024 - 2/2026',
    projects: [
      {
        label: 'Project',
        name: 'Pension insurance client',
        description:
          'Scalable AI workflow automation system using Cloud Run Containers, Vertex AI, Google ADK and Java Spring Boot, orchestrated with Cloud Workflows and integrated with Cloud Storage.',
      },
      {
        label: 'Project',
        name: 'Söderberg & Partners - AI automation',
        description:
          'Designed and developed an AI automation solution to process large volumes of insurance documents into the in-house customer system using Python, Azure OpenAI, LangChain, Azure VMs, OCR and Web UI Automation.',
        points: ['Handles 6k+ insurance documents/month, freeing up the equivalent of 2–3 FTEs.'],
      },
      {
        label: 'Project',
        name: 'Customer assistant agent PoC',
        description:
          'Designed and deployed an agentic customer assistant for unemployment funds that receives and responds to customer inquiries.',
        points: [
          'Implemented using Python, Azure OpenAI, RAG, Azure Container Apps and Functions and webhook events.',
        ],
      },
    ],
  },
  {
    id: 'nokia',
    title: 'MN RAN A&S Summer Trainee',
    company: 'Nokia',
    period: '5/2023 - 8/2023',
  },
  {
    id: 'neste',
    title: 'IT Junior Specialist',
    company: 'Neste',
    period: '9/2022 - 4/2023',
  },
  {
    id: 'neste',
    title: 'IT Delivery Trainee',
    company: 'Neste',
    period: '5/2022 - 8/2022',
  },
  {
    id: 'aalto',
    title: 'Teaching Assistant',
    company: 'Aalto University',
    period: '2/2022 - 5/2022',
  },
  {
    id: 'schneider',
    title: 'Digital Customer Experience Trainee',
    company: 'Schneider Electric',
    period: '5/2021 - 8/2021',
  },
];

export interface SkillBar {
  name: string;
  /** 0 to 1, as drawn on the CV. */
  level: number;
}

export const PROGRAMMING: SkillBar[] = [
  { name: 'TypeScript', level: 0.95 },
  { name: 'React', level: 0.95 },
  { name: 'Python', level: 0.9 },
  { name: 'C++', level: 0.6 },
  { name: 'Java', level: 0.5 },
];

export const SKILL_GROUPS: { title: string; items: string[] }[] = [
  { title: 'Frontend', items: ['Vite', 'TanStack', 'shadcn/ui', 'TailwindCSS', 'Figma'] },
  {
    title: 'Tools',
    items: [
      'FastAPI',
      'Express',
      'Docker',
      'Git',
      'PostgreSQL',
      'MongoDB',
      'Power BI',
      'Excel',
      'LaTeX',
      'Matlab',
      'Jira',
    ],
  },
  { title: 'Operating systems', items: ['Windows', 'MacOS', 'Ubuntu'] },
  { title: 'Cloud', items: ['AWS', 'Azure', 'Google Cloud Platform'] },
  {
    title: 'AI',
    items: [
      'Agent platforms',
      'Agent evaluation',
      'Context engineering',
      'RAG',
      'MCP',
      'Azure AI Foundry',
      'Vertex AI',
      'LangChain',
      'Agno',
      'Claude Code',
    ],
  },
];

export const LANGUAGES: (SkillBar & { label: string })[] = [
  { name: 'Finnish', level: 1, label: 'Native' },
  { name: 'English', level: 0.86, label: 'Proficient' },
  { name: 'Swedish', level: 0.44, label: 'Intermediate' },
];

// The phone number from the CV is intentionally left out of the public site.
export const CONTACT = {
  city: 'Helsinki, Finland',
  email: 'daniel.nikkari@gmail.com',
  linkedin: 'https://www.linkedin.com/in/danielnikkari-9a67b9178',
  github: 'https://github.com/DanielNikkari',
};
