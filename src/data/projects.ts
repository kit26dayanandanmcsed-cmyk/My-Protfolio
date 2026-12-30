export type ProjectStatus = 'Live Web App' | 'Innovation Concept' | 'Hackathon Concept';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  tagline?: string;
  status: ProjectStatus;
  description: string;
  longDescription: string;
  highlights: string[];
  tags: string[];
  image: string;
  accent: 'cyan' | 'violet' | 'blue';
  liveUrl?: string;
  githubUrl?: string;
  conceptNote?: string;
}

/**
 * Add future projects by appending a new object to this array.
 * Leave `githubUrl` omitted until the repository URL is public and ready.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'cybershield',
    index: '01',
    title: 'CyberShield',
    subtitle: 'Secure Browsing & Cyber Threat Awareness',
    status: 'Live Web App',
    description:
      'A cybersecurity-focused web application designed to help users identify potentially dangerous websites and improve their browsing safety.',
    longDescription:
      'CyberShield focuses on practical online safety and awareness. It guides users toward recognizing risky web links and adopting safer browsing habits through a clean, accessible web interface deployed live on Netlify.',
    highlights: [
      'Designed around everyday phishing and unsafe-link awareness',
      'Clean, security-first interface focused on rapid readability',
      'Deployed as a live, publicly accessible web application on Netlify',
    ],
    tags: ['Cybersecurity', 'Web Application', 'Threat Awareness', 'Netlify'],
    image: '/images/cybershield.jpg',
    accent: 'cyan',
    liveUrl: 'https://cybershieldbrowerser.netlify.app',
  },
  {
    id: 'the-web',
    index: '02',
    title: 'THE WEB',
    subtitle: 'Digital Work Identity Platform',
    tagline: 'Your Work. Your Proof. Your Benefits.',
    status: 'Hackathon Concept',
    description:
      "A blockchain-based digital work identity platform concept designed for India's unorganized workforce. It aims to help workers maintain verifiable work history, employment records, and digital credentials across multiple companies.",
    longDescription:
      "Workers in India's unorganized sector often lack portable proof of employment when moving between employers or applying for benefits. THE WEB envisions a privacy-preserving digital identity layer where verified work records stay owned by the worker.",
    highlights: [
      'Portable digital work history designed for multi-employer mobility',
      'Privacy-preserving verification model for worker records',
      'Built as a hackathon innovation concept addressing real socioeconomic impact',
    ],
    tags: [
      'Blockchain',
      'Digital Identity',
      'Web Development',
      'Privacy-Preserving Verification',
    ],
    image: '/images/the-web.jpg',
    accent: 'violet',
    conceptNote:
      'Presented as an innovation and hackathon concept — not a production blockchain deployment.',
  },
  {
    id: 'evlo',
    index: '03',
    title: 'Evlo?',
    subtitle: 'Smart Price Comparison',
    status: 'Innovation Concept',
    description:
      'A shopping comparison platform concept that helps users discover affordable products, compare online prices, and identify better shopping options.',
    longDescription:
      'Evlo? explores how a clean, distraction-free web interface can simplify comparing products and prices across online storefronts so shoppers can make smarter, budget-friendly decisions.',
    highlights: [
      'Streamlined comparison-first UI for quick price evaluation',
      'Focused on clarity and discovering affordable alternatives',
      'Structured with core frontend technologies (HTML, CSS, JavaScript)',
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'Web UI'],
    image: '/images/evlo.jpg',
    accent: 'blue',
    conceptNote: 'Concept design focused on frontend UX and comparison workflows.',
  },
  {
    id: 'smart-bus-ticketing',
    index: '04',
    title: 'Smart Bus Ticketing System',
    subtitle: 'Intelligent Public Transit Concept',
    status: 'Innovation Concept',
    description:
      'A smart transportation concept focused on improving passenger counting, ticketing accuracy, and public transport efficiency through intelligent digital systems.',
    longDescription:
      'Public buses often face manual ticketing errors and limited visibility into real-time occupancy. This concept proposes pairing digital ticketing flows with accurate passenger counting to improve transit operations and commuter experience.',
    highlights: [
      'Aims to reduce ticketing discrepancies and manual overhead',
      'Explores digital passenger-counting approaches for bus transit',
      'Designed around everyday public transportation reliability',
    ],
    tags: ['Smart Mobility', 'System Concept', 'Passenger Counting', 'Digital Ticketing'],
    image: '/images/smart-bus.jpg',
    accent: 'cyan',
    conceptNote: 'System architecture and problem-solving concept.',
  },
  {
    id: 'smart-road-safety',
    index: '05',
    title: 'Smart Road Safety & Overspeed Prevention',
    subtitle: 'Early Warning & Monitoring Concept',
    status: 'Innovation Concept',
    description:
      'A technology-driven road safety concept focused on reducing overspeeding-related accidents through intelligent monitoring and early warning systems.',
    longDescription:
      'Overspeeding remains a major contributor to preventable road accidents. This concept outlines how intelligent monitoring and timely warning mechanisms can encourage safer driving behavior before critical situations occur.',
    highlights: [
      'Proactive early-warning focus rather than post-incident reporting',
      'Targets overspeeding prevention through smart monitoring concepts',
      'Oriented toward high-impact civic safety challenges',
    ],
    tags: ['Road Safety', 'Smart Monitoring', 'Early Warning', 'Concept'],
    image: '/images/road-safety.jpg',
    accent: 'violet',
    conceptNote: 'Innovation concept exploring preventive safety systems.',
  },
];
