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
    intro:
      'We’re a digital technology and growth agency that brings marketers, designers and engineers together to help ambitious businesses grow.',
  },
  services: {
    title: 'Services',
    description:
      'Performance marketing, SEO, AI search visibility, social media, content & creative, PR, and web, app, SaaS and software development from Digital X.',
    eyebrow: 'Services',
    heading: 'Our Services',
    intro:
      'From the first click to the finished product: marketing that grows demand and technology that turns it into revenue. Explore what we do across both disciplines.',
  },
  portfolio: {
    title: 'Portfolio',
    description:
      'Selected websites, apps, marketing campaigns and creative work by Digital X, a digital technology and growth agency.',
    eyebrow: 'Portfolio',
    heading: 'Our Work',
    intro: 'A selection of marketing campaigns, websites, apps and platforms we’ve delivered for clients across industries.',
  },
  caseStudies: {
    title: 'Case Studies',
    description: 'In-depth case studies showing the strategy and results behind Digital X projects.',
    eyebrow: 'Case Studies',
    heading: 'Case Studies',
    intro: 'A closer look at the challenges our clients faced, the approach we took, and the results that followed.',
  },
  testimonials: {
    title: 'Testimonials',
    description:
      'What clients say about working with Digital X on performance marketing, SEO, social media, web and app development.',
    eyebrow: 'Testimonials',
    heading: 'Client Testimonials',
    intro: 'Don’t just take our word for it. Here’s what the teams we work with say about partnering with Digital X.',
  },
  blog: {
    title: 'Blog',
    description: 'Insights on growth marketing, SEO, content and building digital products from the Digital X team.',
    eyebrow: 'Blog',
    heading: 'Insights & Ideas',
    intro: 'Practical advice on marketing, SEO, web development and building digital products that grow.',
  },
  contact: {
    title: 'Contact',
    description: 'Get a free consultation. Tell Digital X about your project and we’ll get back to you soon.',
    eyebrow: 'Contact',
    heading: 'Let’s Talk',
    intro: 'Tell us about your project and get a free consultation.',
  },
  book: {
    title: 'Book a Free Strategy Call',
    description: 'Book a free 30-minute strategy call with Digital X on Google Meet. Pick a time that suits you and tell us about your goals.',
    eyebrow: 'Free strategy call',
    heading: 'Book a free strategy call',
    intro: 'Pick a time that suits you. In 30 minutes on Google Meet we’ll talk through your goals and suggest practical next steps, with no obligation.',
  },
  notFound: {
    title: 'Page Not Found',
    description: 'The page you’re looking for doesn’t exist or has moved. Explore Digital X services, work and insights instead.',
    eyebrow: 'Error 404',
    heading: 'This page took a wrong turn',
    intro: 'The page you’re looking for doesn’t exist or may have moved. Here are some good places to continue.',
  },
  privacy: {
    title: 'Privacy Policy',
    description: 'How Digital X collects, uses and protects the personal information you share through this website and its contact form.',
    eyebrow: 'Legal',
    heading: 'Privacy Policy',
    intro: 'How we collect, use and protect your personal information.',
  },
} satisfies Record<string, PageMeta>;
