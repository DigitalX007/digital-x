/** Per-page SEO + header copy. Keys match route names. */
export interface PageMeta {
  /** <title> (site name is appended automatically) */
  title: string;
  description: string;
  eyebrow?: string;
  heading: string;
  intro: string;
}

export const pages = {
  home: {
    title: 'Digital Technology & Growth Agency',
    description:
      'Digital X is a digital technology and growth agency. Performance marketing, SEO, content and custom web, app and software development.',
    heading: 'Digital X',
    intro: 'Growth marketing and technology, under one roof.',
  },
  about: {
    title: 'About Us',
    description: 'Meet Digital X: the team, values and approach behind our marketing and technology work.',
    eyebrow: 'About',
    heading: 'About Digital X',
    intro: 'Who we are and how we work.',
  },
  services: {
    title: 'Services',
    description:
      'Marketing & Growth and Technology & Development services: performance marketing, SEO, social, content, PR, web, app, SaaS and software development.',
    eyebrow: 'Services',
    heading: 'Our Services',
    intro: 'Marketing & Growth and Technology & Development.',
  },
  portfolio: {
    title: 'Portfolio',
    description: 'Selected websites, apps, campaigns and creative work by Digital X.',
    eyebrow: 'Portfolio',
    heading: 'Our Work',
    intro: 'A selection of projects we’re proud of.',
  },
  caseStudies: {
    title: 'Case Studies',
    description: 'In-depth case studies showing the strategy and results behind Digital X projects.',
    eyebrow: 'Case Studies',
    heading: 'Case Studies',
    intro: 'The strategy, execution and results behind our work.',
  },
  testimonials: {
    title: 'Testimonials',
    description: 'What clients say about working with Digital X.',
    eyebrow: 'Testimonials',
    heading: 'Client Testimonials',
    intro: 'Hear it from the people we work with.',
  },
  blog: {
    title: 'Blog',
    description: 'Insights on growth marketing, SEO, content and building digital products from the Digital X team.',
    eyebrow: 'Blog',
    heading: 'Insights & Ideas',
    intro: 'Notes on marketing, growth and technology.',
  },
  contact: {
    title: 'Contact',
    description: 'Get a free consultation. Tell Digital X about your project and we’ll get back to you soon.',
    eyebrow: 'Contact',
    heading: 'Let’s Talk',
    intro: 'Tell us about your project and get a free consultation.',
  },
} satisfies Record<string, PageMeta>;
