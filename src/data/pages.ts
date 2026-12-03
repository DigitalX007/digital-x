/** Per-page SEO + header copy. Keys match route names. */
export interface PageMeta {
  /** <title> (site name is appended automatically) */
  title: string;
  description: string;
  eyebrow?: string;
  heading: string;
  /** Optional words after the heading, shown in the brand gradient. */
  highlight?: string;
  intro: string;
  /** Optional body paragraphs under the header (blog index) */
  paragraphs?: string[];
}

export const pages = {
  home: {
    title: 'Digital Marketing, Web & App Development Agency',
    description:
      'Digital X is a digital marketing and development agency: paid media, SEO, branding, content, and custom web, app and software development.',
    heading: 'Digital X',
    intro: 'Growth marketing and technology, under one roof.',
  },
  about: {
    title: 'About Digital X | Creative Growth Marketing Agency',
    description:
      'Digital X is a creative growth marketing agency that combines performance marketing, development and brand creative in one team. See how we work.',
    eyebrow: 'About us',
    heading: 'A Creative Growth Marketing Agency',
    intro: 'Performance marketing, development and creative, working as one team.',
  },
  services: {
    title: 'Digital Marketing, Development & Design Services',
    description:
      'Paid media, influencer marketing, SEO, AI search, web, app and software development, logo and brand identity, content strategy and UI/UX design.',
    eyebrow: 'Services',
    heading: 'Digital marketing, development & creative services',
    intro:
      'Marketing that grows demand, development that turns it into revenue, and creative that makes your brand memorable. Explore what we do across all three.',
  },
  portfolio: {
    title: 'Portfolio: Web, App & Brand Projects',
    description:
      'Selected websites, apps, marketing campaigns and creative work by Digital X, a digital technology and growth agency.',
    eyebrow: 'Portfolio',
    heading: 'Work that speaks',
    highlight: 'for itself.',
    intro: 'Websites, apps, SaaS platforms, campaigns and brands we’ve designed and built for clients across industries.',
  },
  caseStudies: {
    title: 'Case Studies: Web, App & Marketing Projects',
    description:
      'Digital X case studies: the challenges, strategy and measurable results behind our web, app, SaaS and digital marketing projects for clients.',
    eyebrow: 'Case Studies',
    heading: 'The work behind',
    highlight: 'real growth.',
    intro: 'Explore the challenges, decisions and measurable progress behind our client projects, from SaaS platforms and apps to full-funnel marketing.',
  },
  testimonials: {
    title: 'Testimonials',
    description:
      'What clients say about working with Digital X on digital marketing, development, branding and content.',
    eyebrow: 'Testimonials',
    heading: 'Client Testimonials',
    intro: 'Don’t just take our word for it. Here’s what the teams we work with say about partnering with Digital X.',
  },
  blog: {
    title: 'Digital Marketing & Web Development Blog',
    description: 'Practical guides on digital marketing, SEO, content, web development and building digital products, from the Digital X team.',
    eyebrow: 'Blog',
    heading: 'Digital marketing & development insights',
    intro: 'Practical advice on marketing, SEO, web development and building digital products that grow.',
    paragraphs: [
      'The Digital X blog is where our marketers, designers and engineers write down what actually works. Expect hands-on guides to paid media, search engine optimization and AI search visibility, honest notes on what a website or app really costs, and the technical checklists we run on our own projects.',
      'Every post links to the service it relates to, so you can go from reading to planning in one step. New articles are published regularly; if there is a topic you would like us to cover, tell us through the contact page.',
    ],
  },
  contact: {
    title: 'Contact Us for a Free Consultation',
    description: 'Contact Digital X for a free consultation on digital marketing, SEO, branding or web, app and software development. We reply quickly.',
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
