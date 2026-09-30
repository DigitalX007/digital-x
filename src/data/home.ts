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
    before: 'Growth marketing and technology that',
    highlight: 'move your business forward',
    after: '',
  },
  subtext:
    'Digital X brings performance marketing, SEO and creative together with custom web, app and software development, so strategy and execution work as one team toward the results you care about.',
  primaryCta: { label: 'Get a Free Consultation', href: '/contact' } satisfies NavLink,
  secondaryCta: { label: 'Explore Our Services', href: '/services' } satisfies NavLink,
};

export const servicesSection: SectionCopy & { linkLabel: string } = {
  eyebrow: 'What we do',
  title: 'Two disciplines. One growth partner.',
  description:
    'Most brands juggle a marketing agency and a development shop. We bring both together, so campaigns, content and technology are planned and built side by side.',
  linkLabel: 'Explore',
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

export interface FeaturedProject {
  title: string;
  industry: string;
  category: 'Marketing & Growth' | 'Technology & Development';
  summary: string;
  result: string;
  icon: IconName;
  /** Two brand color tokens for the placeholder artwork */
  gradient: [string, string];
  href: string;
}

export const workSection: SectionCopy & { cta: NavLink; cardLinkLabel: string } = {
  eyebrow: 'Featured work',
  title: 'Results we’re proud of',
  description: 'A snapshot of recent projects across marketing and technology. Full case studies coming soon.',
  cta: { label: 'View all work', href: '/portfolio' },
  cardLinkLabel: 'View case study',
};

// PLACEHOLDER projects: replace with real client work (and real results) before launch.
export const featuredProjects: FeaturedProject[] = [
  {
    title: 'E-commerce growth engine',
    industry: 'Retail & E-commerce',
    category: 'Marketing & Growth',
    summary: 'Full-funnel paid social and search strategy with a rebuilt product feed and creative testing program.',
    result: '+180% online revenue',
    icon: 'trendingUp',
    gradient: ['var(--color-cyan-brand)', 'var(--color-blue-deep)'],
    href: '/case-studies',
  },
  {
    title: 'Analytics dashboard for a fintech',
    industry: 'Financial Services',
    category: 'Technology & Development',
    summary: 'A secure, real-time SaaS dashboard that replaced a patchwork of spreadsheets and manual reports.',
    result: '20 hrs saved per week',
    icon: 'code',
    gradient: ['var(--color-blue-brand)', 'var(--color-violet-brand)'],
    href: '/case-studies',
  },
  {
    title: 'Healthcare brand relaunch',
    industry: 'Healthcare',
    category: 'Marketing & Growth',
    summary: 'New positioning, a fast accessible website and an SEO content hub built to earn patient trust.',
    result: '3x organic traffic',
    icon: 'search',
    gradient: ['var(--color-violet-brand)', 'var(--color-magenta-brand)'],
    href: '/case-studies',
  },
];

export interface Testimonial {
  quote: string;
  role: string;
  company: string;
}

export const testimonialsSection: SectionCopy & { cta: NavLink } = {
  eyebrow: 'Testimonials',
  title: 'Trusted by teams who expect results',
  description: 'What working with Digital X feels like, in our clients’ words.',
  cta: { label: 'Read more testimonials', href: '/testimonials' },
};

// PLACEHOLDER testimonials: replace with real, attributable client quotes before launch.
export const testimonials: Testimonial[] = [
  {
    quote:
      'Digital X felt like an extension of our own team. They rebuilt our funnel end to end and the numbers spoke for themselves within the first quarter.',
    role: 'Head of Marketing',
    company: 'E-commerce brand',
  },
  {
    quote:
      'Clear communication, realistic timelines and a product our customers genuinely enjoy using. Exactly what we needed from a development partner.',
    role: 'Co-founder & CEO',
    company: 'SaaS startup',
  },
  {
    quote:
      'Having marketing and development under one roof changed everything. Campaigns and the website finally work together instead of against each other.',
    role: 'Managing Director',
    company: 'Professional services firm',
  },
];

export const finalCta = {
  title: 'Ready to grow what’s next?',
  description:
    'Tell us where you want to be. We’ll show you how to get there with a free, no-obligation consultation and a clear plan of action.',
  primary: { label: 'Get a Free Consultation', href: '/contact' } satisfies NavLink,
  secondaryLabel: 'Chat on WhatsApp',
};
