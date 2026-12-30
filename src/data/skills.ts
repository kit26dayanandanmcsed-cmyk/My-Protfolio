export type SkillCategoryKey =
  | 'programming'
  | 'frontend'
  | 'backend'
  | 'tools'
  | 'interests';

export interface SkillItem {
  name: string;
  note: string;
  icon:
    | 'code'
    | 'terminal'
    | 'layout'
    | 'palette'
    | 'braces'
    | 'smartphone'
    | 'server'
    | 'layers'
    | 'laptop'
    | 'github'
    | 'sparkles'
    | 'cloud'
    | 'shield'
    | 'brain'
    | 'link'
    | 'app'
    | 'gamepad';
}

export interface SkillCategory {
  id: SkillCategoryKey;
  label: string;
  eyebrow: string;
  description: string;
  items: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    label: 'Programming',
    eyebrow: '01 / Core Languages',
    description: 'Strong foundations in structured thinking and general-purpose programming.',
    items: [
      {
        name: 'Python',
        note: 'Scripting, web backends & problem solving',
        icon: 'code',
      },
      {
        name: 'C++',
        note: 'Core programming logic & algorithmic foundations',
        icon: 'terminal',
      },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    eyebrow: '02 / Web Interfaces',
    description: 'Building clean, responsive, and accessible web experiences.',
    items: [
      {
        name: 'HTML5',
        note: 'Semantic document structure & accessibility',
        icon: 'layout',
      },
      {
        name: 'CSS3',
        note: 'Modern layouts, grid, flex & visual styling',
        icon: 'palette',
      },
      {
        name: 'JavaScript',
        note: 'Interactive UI logic & DOM behavior',
        icon: 'braces',
      },
      {
        name: 'Responsive Web Design',
        note: 'Fluid experiences across desktop & mobile',
        icon: 'smartphone',
      },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    eyebrow: '03 / Server Foundations',
    description: 'Connecting user interfaces to lightweight application logic.',
    items: [
      {
        name: 'Python Flask',
        note: 'Lightweight routing & web app structure',
        icon: 'server',
      },
      {
        name: 'Basic Web Application Development',
        note: 'End-to-end prototypes from concept to browser',
        icon: 'layers',
      },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    eyebrow: '04 / Developer Workflow',
    description: 'Modern tools for writing, versioning, exploring, and shipping projects.',
    items: [
      {
        name: 'Visual Studio Code',
        note: 'Primary editor & debugging environment',
        icon: 'laptop',
      },
      {
        name: 'GitHub',
        note: 'Source control & project collaboration',
        icon: 'github',
      },
      {
        name: 'Google Antigravity',
        note: 'AI-assisted development & rapid prototyping',
        icon: 'sparkles',
      },
      {
        name: 'Netlify',
        note: 'Fast static hosting & live project deployment',
        icon: 'cloud',
      },
    ],
  },
  {
    id: 'interests',
    label: 'Technology Interests',
    eyebrow: '05 / Exploring Next',
    description: 'Domains driving my curiosity, learning roadmap, and hackathon ideas.',
    items: [
      {
        name: 'Cybersecurity',
        note: 'Browsing safety, threat awareness & secure design',
        icon: 'shield',
      },
      {
        name: 'Artificial Intelligence',
        note: 'Intelligent systems & practical automation',
        icon: 'brain',
      },
      {
        name: 'Blockchain',
        note: 'Verifiable digital identity & decentralized trust',
        icon: 'link',
      },
      {
        name: 'Application Development',
        note: 'Useful, user-centered software products',
        icon: 'app',
      },
      {
        name: 'Game Development',
        note: 'Interactive mechanics & creative storytelling',
        icon: 'gamepad',
      },
    ],
  },
];
