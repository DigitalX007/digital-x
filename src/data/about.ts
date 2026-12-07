import type { IconName } from '@/lib/icons';
import type { SectionCopy } from './home';
import type { NavLink } from './navigation';

/** Under the H1 */
export const intro = {
  tagline: 'Performance marketing, development and creative, working as one team.',
  paragraphs: [
    'Digital X helps ambitious brands grow with creative ideas that are backed by data. We run paid media, SEO and AI search visibility, build websites, apps and software, and create brands and content, always starting from what your business actually needs.',
    'We’re not an ordinary agency. We’ve run campaigns, built and optimized websites and handled SEO for businesses in the USA, the UK, the UAE and Pakistan, from home services and construction to fashion, beauty, health, tech, travel and e-commerce. That range shows in our work: we don’t reach for a template. We find what makes your customers stop, trust and buy, then build it and measure it.',
  ],
};

/** "What we do": one card per service category, from src/data/services.ts */
export const whatWeDo: SectionCopy & { blurbs: Record<string, string> } = {
  eyebrow: 'What we do',
  title: 'Marketing, development and creative in one team',
  description: '',
  blurbs: {
    marketing: 'Get discovered, build trust and generate demand with',
    technology: 'Build smarter and scale with',
    creative: 'Look distinctive and speak clearly with',
  },
};

export const differentSection: SectionCopy = {
  eyebrow: 'Why us',
  title: 'Why we’re not an ordinary agency',
  description: '',
};

export const different: { title: string; icon: IconName; text: string }[] = [
  {
    title: 'A fresh idea for every brand',
    icon: 'sparkles',
    text: 'We don’t reuse a template. Each project starts with your market, your customers and a creative angle that fits you.',
  },
  {
    title: 'Experience across many industries',
    icon: 'layers',
    text: 'From local trades to online stores, software and non-profits, we bring what works in one field to the next, so you benefit from lessons we’ve already learned.',
  },
  {
    title: 'Creative that performs',
    icon: 'trendingUp',
    text: 'We judge an idea by two questions: is it original, and do the numbers improve?',
  },
  {
    title: 'Built for how people search now',
    icon: 'search',
    text: 'From SEO to AI search visibility, we help you get found in search and in AI answers.',
  },
  {
    title: 'Clear and honest',
    icon: 'eye',
    text: 'You always know what we’re doing, why, and what comes next. We won’t promise results we can’t control.',
  },
];

export const industriesSection: SectionCopy & { items: { name: string; icon: IconName }[] } = {
  eyebrow: 'Industries',
  title: 'Industries we’ve worked in',
  description:
    'We’ve run paid ads and social media, built and optimized websites and handled SEO for businesses in the USA, the UK, the UAE and Pakistan, across these industries and more.',
  items: [
    { name: 'Home services & trades', icon: 'wrench' },
    { name: 'Construction & remodeling', icon: 'building' },
    { name: 'Real estate', icon: 'mapPin' },
    { name: 'Home décor & furniture', icon: 'home' },
    { name: 'Fashion, clothing & footwear', icon: 'shirt' },
    { name: 'Beauty, skincare & personal care', icon: 'sparkles' },
    { name: 'Health, clinics & wellness', icon: 'heartPulse' },
    { name: 'Food & grocery', icon: 'utensils' },
    { name: 'E-commerce, D2C & dropshipping', icon: 'shoppingCart' },
    { name: 'Tech products & appliances', icon: 'smartphone' },
    { name: 'SaaS, software & AI', icon: 'cloud' },
    { name: 'Agencies & B2B services', icon: 'briefcase' },
    { name: 'Transportation & car services', icon: 'truck' },
    { name: 'Travel, tourism & leisure', icon: 'plane' },
    { name: 'Education & edtech', icon: 'graduationCap' },
    { name: 'Non-profits', icon: 'heart' },
  ],
};

/** "Work and results": rating comes from testimonials; the projects are portfolio slugs. */
export const workSection: SectionCopy & {
  ratingLabel: (rating: string, count: number) => string;
  projectsIntro: string;
  projects: string[];
  links: NavLink[];
} = {
  eyebrow: 'Work and results',
  title: 'A few projects we’re proud of',
  description: '',
  ratingLabel: (rating, count) => `Rated ${rating} from ${count} client reviews`,
  projectsIntro: 'See all of it in our portfolio and case studies.',
  projects: ['luxury-real-estate-website', 'b2b-saas-rebrand-growth', 'clinic-telehealth-platform'],
  links: [
    { label: 'View the portfolio', href: '/portfolio' },
    { label: 'Read the case studies', href: '/case-studies' },
  ],
};

export const valuesSection: SectionCopy = {
  eyebrow: 'Our values',
  title: 'What we stand for',
  description: '',
};

export const values: { title: string; icon: IconName; text: string }[] = [
  { title: 'Creativity with a purpose', icon: 'penTool', text: 'Ideas must earn their place by helping you grow.' },
  { title: 'Honesty over hype', icon: 'shield', text: 'Straight answers, realistic timelines, no vanity numbers.' },
  { title: 'Results you can measure', icon: 'barChart', text: 'Every project starts with goals and ends with a report.' },
  { title: 'Care in the details', icon: 'check', text: 'Speed matters, but so does getting it right.' },
];

/** Questions are worded to match how people search; keep them as written. */
export const faqSection: SectionCopy = {
  eyebrow: 'FAQ',
  title: 'Frequently asked questions',
  description: '',
};

export const faqs: { question: string; answer: string }[] = [
  {
    question: 'What is a growth marketing agency?',
    answer:
      'A growth marketing agency focuses on measurable business growth, not just activity like posts or impressions. It combines strategy, paid media, SEO, creative and technology, then tests and improves based on data. Digital X adds development and brand creative to marketing, so your campaigns, website and brand work together to bring in customers.',
  },
  {
    question: 'What makes Digital X a creative marketing agency?',
    answer:
      'Creative is part of how we get results, not an add-on. We build distinctive brands, content and interfaces, then back them with paid media, SEO and AI search visibility. The goal is work people remember that also performs, so we judge ideas by whether they are original and whether the numbers improve.',
  },
  {
    question: 'What services does Digital X offer?',
    answer:
      'We offer digital marketing (paid media and social, influencer marketing, SEO and AI search visibility), development (web, app, software and SaaS dashboards), and creative and content (logo design, brand identity, content strategy and UI/UX design). You can hire one service or combine several in a single plan.',
  },
  {
    question: 'Which industries has Digital X worked in?',
    answer:
      'We have worked with businesses in the USA, the UK, the UAE and Pakistan across home services and trades (such as roofing, plumbing, electrical, HVAC, painting, flooring and paving), construction and remodeling, real estate, home décor and furniture, fashion and footwear, beauty and skincare, health and wellness, food, e-commerce and dropshipping, tech products, SaaS and AI software, agencies, transportation, travel and leisure, education and non-profits. Besides paid ads and social media, we have built and optimized websites and handled SEO for many of them. Because every project starts with research into your market and customers, we can bring what works in one industry to the next and adapt quickly to a new one.',
  },
  {
    question: 'What is AI search visibility, and how is it different from SEO?',
    answer:
      'SEO helps your website rank in search engines such as Google. AI search visibility, sometimes called generative engine optimization (GEO), helps your brand appear and be cited in answers from tools such as ChatGPT, Gemini and Perplexity. The two overlap, since clear content and strong technical foundations help both, so we often plan them together.',
  },
  {
    question: 'How long does it take to see results from digital marketing?',
    answer:
      'It depends on the service. Paid media can start producing leads within weeks once campaigns are tested and tuned, while SEO and AI search visibility usually build over several months. Websites, apps and software follow a project timeline we agree upfront. We can’t promise specific rankings or sales, but we set clear goals and report progress against them.',
  },
  {
    question: 'Does Digital X work with B2B, B2C and C2C businesses?',
    answer:
      'Yes. We have worked with B2B, B2C and C2C businesses, from local service companies to online stores and software products. The approach changes with the audience: B2B usually focuses on lead quality and longer decisions, B2C on reach and conversion, and C2C on trust and activity between users.',
  },
  {
    question: 'How much does it cost to work with Digital X, and how do I get started?',
    answer:
      'Pricing depends on the scope, the services and how fast you want to move, so we quote after understanding your goals. The first step is a free strategy call: you tell us where you want to grow, and we suggest a clear plan with next steps. You can book through our website or message us on WhatsApp.',
  },
];
