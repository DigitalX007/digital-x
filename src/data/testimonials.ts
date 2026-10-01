export interface Testimonial {
  quote: string;
  role: string;
  company: string;
  category: 'marketing' | 'technology';
  /** Shown on the home page */
  featured?: boolean;
}

// PLACEHOLDER testimonials: replace with real, attributable client quotes before launch.
export const testimonials: Testimonial[] = [
  {
    quote:
      'Digital X felt like an extension of our own team. They rebuilt our funnel end to end and the numbers spoke for themselves within the first quarter.',
    role: 'Head of Marketing',
    company: 'E-commerce brand',
    category: 'marketing',
    featured: true,
  },
  {
    quote:
      'Clear communication, realistic timelines and a product our customers genuinely enjoy using. Exactly what we needed from a development partner.',
    role: 'Co-founder & CEO',
    company: 'SaaS startup',
    category: 'technology',
    featured: true,
  },
  {
    quote:
      'Having marketing and development under one roof changed everything. Campaigns and the website finally work together instead of against each other.',
    role: 'Managing Director',
    company: 'Professional services firm',
    category: 'marketing',
    featured: true,
  },
  {
    quote:
      'The new dashboard replaced a dozen spreadsheets overnight. Our leadership meetings now start from the same live numbers, which has saved us hours every week.',
    role: 'Head of Operations',
    company: 'Fintech company',
    category: 'technology',
  },
  {
    quote:
      'Our organic traffic has grown every single month since we started. They explain what they are doing and why, which makes it easy to trust the process.',
    role: 'Marketing Manager',
    company: 'Healthcare provider',
    category: 'marketing',
  },
  {
    quote:
      'They took our app from a rough idea to a polished launch in the App Store, and they were proactive about suggesting improvements we hadn’t thought of.',
    role: 'Founder',
    company: 'Consumer app startup',
    category: 'technology',
  },
];

export const testimonialsPage = {
  categoryLabels: { marketing: 'Marketing & Growth', technology: 'Technology & Development' },
};
