export interface InnovationPillar {
  index: string;
  title: string;
  description: string;
  icon: 'trophy' | 'users' | 'lightbulb' | 'zap' | 'globe';
}

export const INNOVATION_PILLARS: InnovationPillar[] = [
  {
    index: '01',
    title: 'Hackathon Participation',
    description:
      'Stepping into intense build-first environments to explore unfamiliar domains, test ideas under real constraints, and learn rapidly.',
    icon: 'trophy',
  },
  {
    index: '02',
    title: 'Team Collaboration',
    description:
      'Working alongside peers to combine strengths across ideation, problem framing, frontend design, and technical execution.',
    icon: 'users',
  },
  {
    index: '03',
    title: 'Innovation & Problem Solving',
    description:
      'Looking closely at everyday challenges—from worker identity to road safety—and framing practical, technology-driven approaches.',
    icon: 'lightbulb',
  },
  {
    index: '04',
    title: 'Rapid Prototyping',
    description:
      'Turning rough sketches and concepts into clickable interfaces and working web demos to validate ideas quickly.',
    icon: 'zap',
  },
  {
    index: '05',
    title: 'Real-World Technology Solutions',
    description:
      'Focusing on software concepts that prioritize accessibility, security, and tangible benefit for real people.',
    icon: 'globe',
  },
];

export interface VerifiedAchievement {
  id: string;
  title: string;
  event: string;
  date: string;
  role?: string;
  summary: string;
  link?: string;
}

/**
 * Add verified hackathon participations, awards, or certificates here as you earn them.
 * Example:
 * {
 *   id: 'example-hackathon-2027',
 *   title: 'Project Name',
 *   event: 'Event Name',
 *   date: 'Month Year',
 *   role: 'Participant / Finalist',
 *   summary: 'Short verified summary of what you built.',
 * }
 */
export const VERIFIED_ACHIEVEMENTS: VerifiedAchievement[] = [];
