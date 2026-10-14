import type { IconName } from '@/lib/icons';
import type { NavLink } from './navigation';

export interface SectionCopy {
  eyebrow: string;
  title: string;
  description: string;
}

export const hero = {
  eyebrow: 'Marketing & Growth · Technology & Development',
  heading: {
    before: 'Smarter marketing. Stronger technology. Real',
    highlight: 'growth.',
    after: '',
  },
  subtext:
    'One team for performance marketing, SEO, creative and custom web, app and software development, focused on results you can measure.',
  primaryCta: { label: 'Book a Free Strategy Call', href: '/book' } satisfies NavLink,
  secondaryCta: { label: 'View Our Services', href: '/services' } satisfies NavLink,
};

export const servicesSection = {
  eyebrow: 'Our services',
  title: { before: 'End-to-End', highlight: 'Digital Solutions' },
  description:
    'From marketing and growth to technology and development, we help businesses build, scale and stay ahead in the digital world.',
  flow: ['Strategy', 'Execution', 'Growth'],
  cta: { label: 'View All Services', href: '/services' } satisfies NavLink,
  /** Decorative card next to the visual. Labels only: no figures until real results exist. */
  growthCard: { title: 'Digital Growth', labels: ['Traffic', 'Leads', 'Revenue'] },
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

export const processSection: SectionCopy & { deliverablesLabel: string } = {
  eyebrow: 'How we work',
  title: 'A proven process, from first insight to sustained scale',
  description: 'Every engagement follows five clear stages, so you always know what’s happening, why, and what comes next.',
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
    summary: 'Turn insight into a clear, prioritised plan.',
    description:
      'We define the channels, messaging, product roadmap and KPIs that will move the needle, and agree on exactly how success will be measured.',
    deliverables: ['Growth & channel strategy', 'Technical architecture or roadmap', 'KPI and measurement framework'],
  },
  {
    id: 'launch',
    title: 'Launch',
    icon: 'rocket',
    summary: 'Build and ship with speed and quality.',
    description:
      'Our marketers, designers and engineers execute the plan: campaigns go live, content is published, and products ship on a predictable schedule.',
    deliverables: ['Campaigns, content & creative', 'Website, app or software release', 'Analytics and tracking set-up'],
  },
  {
    id: 'optimize',
    title: 'Optimize',
    icon: 'sliders',
    summary: 'Test, learn and improve continuously.',
    description:
      'We monitor performance closely, run structured experiments and refine targeting, creative and user experience to improve results week over week.',
    deliverables: ['A/B and conversion testing', 'Performance reporting', 'Iterative UX and campaign improvements'],
  },
  {
    id: 'scale',
    title: 'Scale',
    icon: 'trendingUp',
    summary: 'Double down on what works.',
    description:
      'With proven channels and a solid technical foundation, we expand budgets, markets and features confidently, growing results without growing risk.',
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
}

// PLACEHOLDER figures: replace with real, verifiable numbers before launch.
export const stats: Stat[] = [
  { value: 120, suffix: '+', label: 'Projects delivered' },
  { value: 3.5, decimals: 1, suffix: 'x', label: 'Average return on ad spend' },
  { value: 95, suffix: '%', label: 'Client retention rate' },
  { value: 12, suffix: '+', label: 'Industries served' },
];

export const workSection: SectionCopy & { cta: NavLink } = {
  eyebrow: 'Featured work',
  title: 'Results we’re proud of',
  description: 'A snapshot of recent projects across marketing and technology.',
  cta: { label: 'View all work', href: '/portfolio' },
};

export const testimonialsSection: SectionCopy & { cta: NavLink } = {
  eyebrow: 'Testimonials',
  title: 'Trusted by teams who expect results',
  description: 'What working with Digital X feels like, in our clients’ words.',
  cta: { label: 'Read more testimonials', href: '/testimonials' },
};

export const finalCta = {
  title: 'Ready to grow what’s next?',
  description:
    'Tell us where you want to be. We’ll show you how to get there with a free, no-obligation consultation and a clear plan of action.',
  primary: { label: 'Book a Free Strategy Call', href: '/book' } satisfies NavLink,
  secondaryLabel: 'Chat on WhatsApp',
};
