import type { IconName } from '@/lib/icons';
import type { SectionCopy } from './home';

export const story: SectionCopy & { paragraphs: string[]; highlightsTitle: string; highlights: string[] } = {
  eyebrow: 'Our story',
  title: 'Built to close the gap between marketing and technology',
  description: '',
  paragraphs: [
    'Digital X started with a simple observation: too many businesses were paying one agency to drive traffic and another to build the website that traffic lands on, and the two rarely talked to each other. Campaigns promised things the product couldn’t deliver, and great products went unnoticed.',
    'So we built a team that does both. Strategists, marketers, designers and engineers work side by side on every engagement, sharing the same goals and the same numbers. The result is faster execution, fewer handoffs and growth that holds up over time.',
  ],
  highlightsTitle: 'What makes us different',
  highlights: [
    'Marketing and development under one roof',
    'Senior specialists on every project, not endless handoffs',
    'Transparent reporting tied to business outcomes',
    'Performance, accessibility and security built in from day one',
  ],
};

export const missionVision = [
  {
    label: 'Our mission',
    icon: 'target' as IconName,
    text: 'To help ambitious businesses grow by combining smart, measurable marketing with technology that is fast, reliable and built to scale.',
  },
  {
    label: 'Our vision',
    icon: 'eye' as IconName,
    text: 'A world where every growing business has access to the kind of joined-up digital team that used to be reserved for the biggest brands.',
  },
];

export const valuesSection: SectionCopy = {
  eyebrow: 'Our values',
  title: 'The principles behind every project',
  description: 'These aren’t posters on a wall. They shape how we plan, build, report and communicate every day.',
};

export const values: { title: string; icon: IconName; text: string }[] = [
  {
    title: 'Results over vanity metrics',
    icon: 'trendingUp',
    text: 'We measure success by the outcomes that matter to your business: leads, revenue, retention and efficiency.',
  },
  {
    title: 'Radical transparency',
    icon: 'eye',
    text: 'Clear pricing, honest timelines and reporting you can actually understand. No black boxes, no surprises.',
  },
  {
    title: 'One team, shared goals',
    icon: 'users',
    text: 'Our marketers and engineers plan together and work toward the same targets, alongside your own team.',
  },
  {
    title: 'Built to last',
    icon: 'shield',
    text: 'Quality, security and maintainability come first, so what we build keeps performing long after launch.',
  },
];

export const aboutProcess: SectionCopy = {
  eyebrow: 'How we work',
  title: 'Our five-stage approach',
  description: 'From first insight to sustained scale. Each service adapts these stages to its own work.',
};
