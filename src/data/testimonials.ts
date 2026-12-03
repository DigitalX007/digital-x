import type { CategoryId } from './services';

export interface Testimonial {
  /** The client's own words. Fix typos or trim with "…", but don't change the meaning. */
  quote: string;
  /** How the client agreed to be named, e.g. "Sarah M." or "E-commerce founder". */
  name: string;
  /** Optional role and company, e.g. "Founder" + "Skincare brand". */
  role?: string;
  company?: string;
  country?: string;
  /** Star rating out of 5. Leave out when there is none. */
  rating?: number;
  category: CategoryId;
  /** The exact service(s), shown on the card, e.g. "SEO, Paid Media & Social". Falls back to the category name. */
  service?: string;
  /** Shown on the home page */
  featured?: boolean;
  /** Preview data: shown only on the local dev server, never in a production build. */
  sample?: boolean;
}

/*
 * Real, attributable client reviews only, with the client's permission.
 * While this list is empty, the home testimonials section is hidden, /testimonials shows a
 * neutral message and is noindex, and the nav link is hidden.
 */
const realTestimonials: Testimonial[] = [
  {
    quote: "Really happy with how the website came together. We had a few ideas that changed during the project, but the team was very easy to work with and never made the revisions feel like a problem. They kept us posted, met the deadline, and were quick to respond whenever we had a question.",
    name: "Surraiya Ali",
    country: "USA",
    rating: 4.5,
    category: 'technology',
    service: "Web Development",
    featured: true,
  },
  {
    quote: "We had a fairly specific software requirement, and the team got to grips with it very quickly. There were a couple of changes once we saw the first version, which they sorted without any fuss. Everything was delivered when promised, and the communication throughout was very good. Would happily work with them again.",
    name: "Ronald David",
    country: "USA",
    rating: 5,
    category: 'technology',
    service: "Software Development",
    featured: true,
  },
  {
    quote: "They did a lovely job with the brand. We came in with a rough idea rather than a fully formed direction, and they helped us turn that into something much more cohesive. They were also very accommodating with the revisions. The end result feels like our brand, which was the main thing we were after.",
    name: "Calvin Jr.",
    country: "United Kingdom",
    rating: 5,
    category: 'creative',
    service: "Brand Identity & Content Strategy",
    featured: true,
  },
  {
    quote: "We initially brought them in for the UI/UX work, but what I liked was that they looked at the whole experience rather than just the visual side. They understood where we were trying to go with search and the product as well. Communication was straightforward, changes were handled quickly, and we’re really happy with where the site landed.",
    name: "Oliver Williams",
    country: "Canada",
    rating: 4.8,
    category: 'marketing',
    service: "SEO, AI Search Visibility & UI/UX Redesign",
  },
  {
    quote: "Our business was growing and we needed a team that could move quickly with us. From the beginning, they were very responsive and took the time to understand what we wanted to achieve. Even when we asked for adjustments, they were flexible and worked through them with us. Very pleased with the support from the team.",
    name: "Noreh Bassey",
    country: "UAE",
    rating: 5,
    category: 'marketing',
    service: "Digital Marketing",
    featured: true,
  },
  {
    quote: "We’re an early-stage startup, so naturally a few things were still changing while the dashboard was being built. The team handled that side of things really well. They were flexible, kept the development moving and were happy to go through several revisions with us. That made the whole process considerably easier.",
    name: "River Ivor",
    country: "United Kingdom",
    rating: 5,
    category: 'technology',
    service: "SaaS Dashboard",
    featured: true,
  },
  {
    quote: "The team was easy to work with and stayed on top of things throughout the project. We made a few changes to the original plan and they adjusted without making it a big deal. I appreciated the communication and the fact that we could actually talk through what was and wasn’t working.",
    name: "Michael Liam",
    country: "USA",
    rating: 4.5,
    category: 'marketing',
    service: "Digital Marketing",
  },
  {
    quote: "We had a clear idea for the app, but some of the details became clearer once development started. The team was patient with us and made the necessary changes along the way. They were always available when we needed to discuss something, and the app was delivered on schedule. Very good experience overall.",
    name: "Sheikh Josey",
    country: "Dubai",
    rating: 4.8,
    category: 'technology',
    service: "App Development",
  },
  {
    quote: "I really liked working with the team. They understood the requirements properly and kept sharing progress with us, so we always knew where things stood. We had quite a few changes during development, but they handled all the revisions without any problem. The final application turned out very well.",
    name: "Asad Khan",
    country: "Pakistan",
    rating: 4.7,
    category: 'technology',
    service: "Web Application",
  },
  {
    quote: "We needed support across SEO, paid media, and social, and having one team manage the different pieces made things much easier. They were responsive, understood the business before jumping into the work, and were open to our feedback. Overall, they’ve been a solid team to have in our corner.",
    name: "Murphy Smith",
    country: "USA",
    rating: 5,
    category: 'marketing',
    service: "SEO, Paid Media & Social",
    featured: true,
  },
];

/* Layout preview only. Fictional, flagged `sample`, and dropped from production builds. */
const sampleTestimonials: Testimonial[] = [
  {
    quote: 'They rebuilt our Shopify store from scratch and our conversion rate jumped within the first month. Communication was fast and clear the whole way through.',
    name: 'Sample client A.',
    role: 'Founder',
    company: 'Skincare brand',
    country: 'United Kingdom',
    rating: 5,
    category: 'technology',
    featured: true,
    sample: true,
  },
  {
    quote: 'Our Meta and Google ads finally make sense. Cost per lead dropped and the weekly reports are easy to follow.',
    name: 'Sample client B.',
    role: 'Marketing Manager',
    company: 'Real estate agency',
    country: 'UAE',
    rating: 5,
    category: 'marketing',
    featured: true,
    sample: true,
  },
  {
    quote: 'Loved the new logo and brand guide. The team understood our style on the first draft.',
    name: 'Sample client C.',
    role: 'Owner',
    company: 'Artisan bakery',
    country: 'Pakistan',
    category: 'creative',
    featured: true,
    sample: true,
  },
  {
    quote: 'Delivered a complex React dashboard ahead of schedule. Clean code, great documentation and they were happy to walk our developers through it.',
    name: 'Sample client D.',
    role: 'CTO',
    company: 'Logistics startup',
    country: 'United States',
    rating: 5,
    category: 'technology',
    featured: true,
    sample: true,
  },
  {
    quote: 'Great SEO work. We are now ranking on page one for our main keywords.',
    name: 'Sample client E.',
    company: 'Dental clinic',
    country: 'Canada',
    rating: 5,
    category: 'marketing',
    sample: true,
  },
  {
    quote: 'The app looks amazing and our customers keep complimenting it. Thank you for being so patient with all our changes!',
    name: 'Sample client F.',
    role: 'Operations Director',
    company: 'Restaurant group',
    country: 'Saudi Arabia',
    category: 'technology',
    featured: true,
    sample: true,
  },
  {
    quote: 'Very professional. Quick turnaround on our social media content and the designs matched our brand perfectly.',
    name: 'Sample client G.',
    role: 'Co-founder',
    company: 'Coffee roaster',
    country: 'Australia',
    rating: 4.9,
    category: 'creative',
    sample: true,
  },
  {
    quote: 'Second project with this team and it will not be the last. They treat our business like their own.',
    name: 'Sample client H.',
    role: 'CEO',
    company: 'SaaS company',
    country: 'Germany',
    rating: 5,
    category: 'technology',
    sample: true,
  },
];

const isDev = import.meta.env?.DEV === true;

export const testimonials: Testimonial[] = isDev && realTestimonials.length === 0 ? sampleTestimonials : realTestimonials;

export const testimonialsPage = {
  categoryLabels: { marketing: 'Digital Marketing', technology: 'Development', creative: 'Creative & Content' } satisfies Record<CategoryId, string>,
};

/** Average star rating across the published reviews (0 when none are rated). One source for every place that shows it. */
const rated = testimonials.filter((t) => t.rating);
export const averageRating = rated.length ? rated.reduce((sum, t) => sum + t.rating!, 0) / rated.length : 0;
