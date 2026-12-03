/** UI copy for the portfolio, case study and blog listings and detail pages. */

/** Client work is real but anonymised: names and some details stay private under client agreements. */
export const confidentialityCopy = {
  note: 'Client names and some project details are kept confidential under our agreements with clients.',
  clientNote: 'Name withheld for confidentiality',
};

export const portfolioCopy = {
  filterLabel: 'Filter projects by category',
  allLabel: 'All work',
  countSingular: 'project',
  countPlural: 'projects',
  cardLinkLabel: 'View project',
  caseStudyLabel: 'Read the full case study',
  visitLabel: 'Visit website',
  backLabel: 'All projects',
  moreTitle: 'More projects',
  /** Appended to short project summaries for the meta description */
  metaSuffix: 'A Digital X client project.',
  meta: { client: 'Client', industry: 'Industry', year: 'Year', services: 'Services' },
};

export const caseStudyCopy = {
  cardLinkLabel: 'Read case study',
  resultsLabel: 'Key results',
  backLabel: 'All case studies',
  nextLabel: 'Next case study',
  ctaLabel: 'Start your project',
  /** Appended to short case study summaries for the meta description */
  metaSuffix: 'Read the Digital X case study.',
  meta: { client: 'Client', industry: 'Industry', duration: 'Duration', team: 'Team', services: 'Services' },
  featuredLabel: 'Featured case study',
  explore: { title: 'Explore work relevant to', highlight: 'your business.' },
  filterLabel: 'Filter case studies by industry',
  allLabel: 'All work',
  emptyFilter: 'No projects in that industry yet.',
  approach: {
    eyebrow: 'Our approach',
    title: 'Results with',
    highlight: 'context.',
    intro: 'Every case study is written the same way, so you can see where a project started, what changed and how we measured it.',
    steps: [
      { title: 'A clear starting point', text: 'Where the business stood before we began: the problem, the numbers and what was holding growth back.' },
      { title: 'Documented changes', text: 'What we designed, built or launched, and the reason behind each decision.' },
      { title: 'Defined measurement', text: 'The metrics we agreed up front and how they moved after launch.' },
    ],
  },
};

export const blogCopy = {
  featuredLabel: 'Featured',
  latestTitle: 'Latest articles',
  readLabel: 'Read article',
  minRead: 'min read',
  byLabel: 'By',
  backLabel: 'All articles',
  moreTitle: 'Keep reading',
  updatedLabel: 'Updated',
};

/**
 * Shown on /portfolio, /case-studies and /testimonials while nothing is published there yet.
 * Those pages are then noindex, left out of the sitemap and hidden from the nav.
 */
export const emptyStates = {
  portfolio: {
    intro: 'A selection of our marketing, website, app and software work will appear here soon.',
    title: 'Our portfolio is being prepared',
    text: 'We’re putting together recent work to share here. In the meantime, explore what we do or book a free call to talk through your project.',
  },
  caseStudies: {
    intro: 'In-depth write-ups of our projects, from the challenge to the approach and outcome, will appear here soon.',
    title: 'Case studies are on the way',
    text: 'We’re preparing detailed write-ups of recent projects. Until then, we’re happy to walk you through relevant work on a free strategy call.',
  },
  testimonials: {
    intro: 'Feedback from the businesses we work with will appear here soon.',
    title: 'Client feedback is on the way',
    text: 'We’re gathering feedback from the businesses we work with. Book a free call and judge our approach for yourself.',
  },
  actions: {
    primary: { label: 'Explore our services', href: '/services' },
    secondary: { label: 'Book a free strategy call', href: '/book' },
  },
};

export const testimonialsCopy = {
  sampleLabel: 'Sample',
  ratingLabel: (rating: number) => `Rated ${rating} out of 5`,
  summary: {
    average: 'average rating',
    reviews: (n: number) => `${n} ${n === 1 ? 'review' : 'reviews'}`,
    from: 'from happy clients',
  },
  carousel: {
    label: 'Client reviews',
    prev: 'Previous review',
    next: 'Next review',
    goTo: (n: number) => `Show review ${n}`,
    slide: (n: number, total: number) => `${n} of ${total}`,
  },
  filterLabel: 'Filter reviews by service',
  allLabel: 'All reviews',
};
