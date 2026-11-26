import type { IconName } from '@/lib/icons';
import type { NavLink } from './navigation';

export interface SectionCopy {
  eyebrow: string;
  title: string;
  description: string;
}

export const hero = {
  eyebrow: 'Digital Marketing · Development · Creative & Content',
  heading: {
    before: 'Smarter marketing. Stronger technology. Real',
    highlight: 'growth.',
    after: '',
  },
  subtext:
    'One team for paid media, SEO, branding, content and custom web, app and software development, focused on results you can measure.',
  primaryCta: { label: 'Book a Free Strategy Call', href: '/book' } satisfies NavLink,
  secondaryCta: { label: 'View Our Services', href: '/services' } satisfies NavLink,
};

/** Short About section on the home page (the full story is on /about). */
export const aboutSection: SectionCopy & { paragraphs: string[]; primary: NavLink } = {
  eyebrow: 'About Digital X',
  title: 'A growth marketing agency with a creative edge',
  description: '',
  paragraphs: [
    'Digital X is a growth marketing agency with a creative edge. We don’t run the same playbook for everyone. We start with your market, your customers and your numbers, then build the idea, the campaign and the experience that earn attention and turn it into sales.',
    'We’re a creative marketing agency, not an ordinary one. We’ve grown businesses in e-commerce, real estate, construction and home services, home interiors, beauty, food, transportation and more, for B2B, B2C and C2C brands. Every industry has taught us what makes people stop, trust and buy, and we bring that into your project.',
  ],
  primary: { label: 'Learn more about us', href: '/about' },
};

export const servicesSection = {
  eyebrow: 'Our services',
  title: { before: 'End-to-End', highlight: 'Digital Solutions' },
  description:
    'From digital marketing and development to creative and content, we help businesses build, scale and stay ahead in the digital world.',
  flow: ['Strategy', 'Execution', 'Growth'],
  cta: { label: 'View All Services', href: '/services' } satisfies NavLink,
  /** Floating icon tiles around the logo (icons from src/lib/icons.ts) */
  tiles: ['megaphone', 'search', 'code', 'palette', 'cloud', 'trendingUp', 'smartphone'] satisfies IconName[],
};

export interface ProcessStep {
  id: string;
  title: string;
  icon: IconName;
  summary: string;
  description: string;
  deliverables: string[];
}

export const processSection: SectionCopy & { listLabel: string; stepLabel: string; deliverablesLabel: string } = {
  eyebrow: 'How we work',
  title: 'A clear process, from first insight to sustained scale',
  description: 'Our work moves through five clear stages, so you always know what’s happening, why, and what comes next. Each service adapts them to its own work.',
  listLabel: 'Our process',
  stepLabel: 'Step',
  deliverablesLabel: 'What you get',
};

export const processSteps: ProcessStep[] = [
  {
    id: 'research',
    title: 'Research',
    icon: 'search',
    summary: 'Understand the market, the audience and the opportunity.',
    description:
      'We dig into your business goals, customers, competitors and current performance to find where the biggest opportunities are, before a single dollar is spent.',
    deliverables: ['Discovery workshop', 'Audience & competitor analysis', 'Performance and technical audit'],
  },
  {
    id: 'strategy',
    title: 'Strategy',
    icon: 'target',
    summary: 'Turn what we learn into a clear plan with goals you can measure.',
    description:
      'We define the channels, messaging, product roadmap and KPIs that will move the needle, and agree on exactly how success will be measured.',
    deliverables: ['Growth & channel strategy', 'Technical architecture or roadmap', 'KPI and measurement framework'],
  },
  {
    id: 'launch',
    title: 'Launch',
    icon: 'rocket',
    summary: 'Build and ship the campaign, website, app or brand.',
    description:
      'Our marketers, designers and engineers execute the plan: campaigns go live, content is published, and products ship on a predictable schedule.',
    deliverables: ['Campaigns, content & creative', 'Website, app or software release', 'Analytics and tracking set-up'],
  },
  {
    id: 'optimize',
    title: 'Optimize',
    icon: 'sliders',
    summary: 'Test, measure and improve using real data.',
    description:
      'We monitor performance closely, run structured experiments and refine targeting, creative and user experience to improve results week over week.',
    deliverables: ['A/B and conversion testing', 'Performance reporting', 'Iterative UX and campaign improvements'],
  },
  {
    id: 'scale',
    title: 'Scale',
    icon: 'trendingUp',
    summary: 'Put more behind what works.',
    description:
      'With the strongest channels and a solid technical foundation, we expand budgets, markets and features confidently, growing results without growing risk.',
    deliverables: ['Budget & channel expansion', 'New markets and features', 'Quarterly growth planning'],
  },
];

export interface Stat {
  value: number;
  /** Decimal places to show */
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  icon: IconName;
}

/* Figures confirmed by Digital X (Nov 2026). The strip hides itself while this is empty. */
export const stats: Stat[] = [
  { value: 200, suffix: '+', label: 'Projects delivered', icon: 'rocket' },
  { value: 98, suffix: '%', label: 'Clients satisfied', icon: 'users' },
  { value: 4.7, decimals: 1, suffix: '★', label: 'Average client rating', icon: 'star' },
];

export const workSection: SectionCopy & { cta: NavLink } = {
  eyebrow: 'Featured work',
  title: 'Results we’re proud of',
  description: 'A snapshot of recent projects across marketing and technology.',
  cta: { label: 'View all work', href: '/portfolio' },
};

export const testimonialsSection: SectionCopy & { cta: NavLink } = {
  eyebrow: 'Testimonials',
  title: 'What our clients say',
  description: 'What working with Digital X feels like, in our clients’ words.',
  cta: { label: 'Read all client reviews', href: '/testimonials' },
};

export const finalCta = {
  title: 'Ready to grow what’s next?',
  description:
    'Book a free, no-obligation consultation call and leave with a clear plan of action.',
  primary: { label: 'Book a Free Strategy Call', href: '/book' } satisfies NavLink,
  secondaryLabel: 'Chat on WhatsApp',
};
