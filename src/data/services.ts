import type { IconName } from '@/lib/icons';

export interface ServiceFeature {
  /** Sub-service name */
  title: string;
  /** Short explanation */
  description: string;
  /** Optional detail list, e.g. Graphic Design → brand identity, social creative, collateral */
  items?: string[];
}

export interface Service {
  slug: string;
  title: string;
  /** Short qualifier shown next to the title, e.g. "GEO / AEO" */
  badge?: string;
  /** One-line summary for cards, the orbit panel and the detail page header */
  summary: string;
  /** Longer overview paragraph for the detail page */
  description: string;
  icon: IconName;
  /** Sub-services: shown in the orbit panel, cards and the detail page */
  features: ServiceFeature[];
  /** What the client can expect, shown on the detail page (qualitative, no statistics) */
  outcomes: string[];
  /** This service's own five-stage approach (Services page panel + detail page) */
  process: ProcessStage[];
}

export interface ProcessStage {
  title: string;
  description: string;
}

export interface ServiceCategory {
  id: 'marketing' | 'technology';
  title: string;
  tagline: string;
  description: string;
  icon: IconName;
  /** Label of the category's link to its Services page section */
  ctaLabel: string;
  services: Service[];
}

/*
 * Service structure (categories, services, sub-services) is the client's.
 * Summaries, descriptions and outcomes are draft copy for the client to review.
 * Designing & Development sub-services come from the client's earlier service list.
 * Adding a service here creates its /services/<slug> page and updates the nav,
 * footer, home overview, contact form and sitemap automatically.
 */
export const serviceCategories: ServiceCategory[] = [
  {
    id: 'marketing',
    title: 'Digital Marketing',
    tagline: 'Get discovered. Build trust. Generate demand.',
    description:
      'Paid media, search, AI visibility, social, content and PR planned together and measured against the numbers that matter to your business.',
    icon: 'trendingUp',
    ctaLabel: 'Explore Digital Marketing Services',
    services: [
      {
        slug: 'performance-marketing',
        title: 'Performance Marketing',
        summary: 'Paid campaigns across Meta, Google, TikTok, LinkedIn and Snapchat, built to generate leads and sales.',
        description:
          'We plan, launch and manage paid campaigns on the platforms where your customers spend their time. Every campaign starts with accurate tracking and clear goals, then improves through ongoing testing of audiences, creative and budgets.',
        icon: 'megaphone',
        features: [
          { title: 'Meta Ads', description: 'Facebook and Instagram campaigns that reach the right audiences with creative made for each placement.' },
          { title: 'Google Ads', description: 'Search, Performance Max, Display and YouTube campaigns that capture people already looking for what you offer.' },
          { title: 'TikTok Ads', description: 'Native short-form video campaigns that earn attention and drive action.' },
          { title: 'LinkedIn Ads', description: 'B2B campaigns that reach decision-makers by role, industry and company.' },
          { title: 'Snapchat Ads', description: 'Full-screen, mobile-first campaigns for younger, highly engaged audiences.' },
        ],
        outcomes: [
          'Campaigns tied to clear, measurable goals',
          'Transparent reporting on spend and results',
          'A repeatable process for testing and scaling what works',
        ],
        process: [
          { title: 'Audit', description: 'Review your ad accounts, tracking and past results to see what works and what wastes budget.' },
          { title: 'Target', description: 'Define audiences, offers and budgets for each platform, tied to clear goals.' },
          { title: 'Launch', description: 'Set up conversion tracking and go live with creative built for each placement.' },
          { title: 'Test', description: 'Run structured tests on audiences, creative and landing pages.' },
          { title: 'Optimize', description: 'Move budget toward what performs and report clearly on spend and results.' },
        ],
      },
      {
        slug: 'seo',
        title: 'SEO & Search Visibility',
        summary: 'Technical, on-page and local SEO that helps the right customers find you in search.',
        description:
          'We make your website easy for search engines to crawl and understand, and genuinely useful for the people searching. The result is organic visibility that keeps working without paying for every click.',
        icon: 'search',
        features: [
          { title: 'Technical SEO', description: 'Fixing crawl, indexing, speed and structured-data issues that hold your site back.' },
          { title: 'On-page SEO', description: 'Optimizing titles, headings, content and internal links around what your customers search for.' },
          { title: 'Local SEO', description: 'Google Business Profile, location pages and local listings that put you on the map in your area.' },
        ],
        outcomes: [
          'A faster, search-friendly website',
          'Better visibility for high-intent searches',
          'Clear reporting on rankings, traffic and enquiries',
        ],
        process: [
          { title: 'Audit', description: 'Check crawling, indexing, speed and on-page basics to find what holds the site back.' },
          { title: 'Research', description: 'Map the searches your customers make and the pages that should rank for them.' },
          { title: 'Optimize', description: 'Fix technical issues and improve titles, content, structure and internal links.' },
          { title: 'Publish', description: 'Create and update pages around priority topics and local searches.' },
          { title: 'Measure', description: 'Track rankings, traffic and enquiries, and adjust priorities each month.' },
        ],
      },
      {
        slug: 'ai-search-visibility',
        title: 'AI Search Visibility',
        badge: 'GEO / AEO',
        summary: 'Helping your brand get mentioned and cited in AI answers from ChatGPT, Gemini, Perplexity and Google AI Overviews.',
        description:
          'More people now ask AI assistants instead of scrolling search results. Generative and answer engine optimization (GEO and AEO) structures your content and brand information so AI tools can understand it, trust it and reference it when it’s relevant.',
        icon: 'sparkles',
        features: [
          {
            title: 'ChatGPT, Gemini & Perplexity visibility',
            description: 'Reviewing how AI assistants describe your brand and strengthening the content and sources they draw on.',
          },
          {
            title: 'AI Overview optimization',
            description: 'Structuring pages with clear answers and structured data so they are eligible for Google’s AI Overviews.',
          },
          {
            title: 'Citation tracking',
            description: 'Monitoring when and where AI tools mention or cite your brand, and how that changes over time.',
          },
        ],
        outcomes: [
          'A clear picture of how AI tools describe your brand',
          'Content structured for AI answers and search alike',
          'Ongoing monitoring of mentions and citations',
        ],
        process: [
          { title: 'Assess', description: 'See how AI assistants describe your brand today and which sources they rely on.' },
          { title: 'Structure', description: 'Organize key pages with clear answers and structured data.' },
          { title: 'Strengthen', description: 'Improve the trusted sources and mentions that AI tools draw on.' },
          { title: 'Track', description: 'Monitor mentions and citations across ChatGPT, Gemini, Perplexity and AI Overviews.' },
          { title: 'Refine', description: 'Update content and priorities as AI answers change.' },
        ],
      },
      {
        slug: 'social-media-management',
        title: 'Social Media Management',
        summary: 'Planned, consistent social channels that build community and support your business goals.',
        description:
          'We take the day-to-day work of social media off your plate, from strategy and planning to publishing and community care, so your brand shows up consistently and engages the right audience.',
        icon: 'users',
        features: [
          { title: 'Content calendars', description: 'Monthly plans aligned with your campaigns, launches and key dates.' },
          { title: 'Community management', description: 'Timely, on-brand replies to comments and messages that build trust.' },
          { title: 'Platform strategy', description: 'Choosing the right channels, formats and tone for your audience and goals.' },
        ],
        outcomes: [
          'A consistent, professional presence on social',
          'Content planned ahead instead of last-minute',
          'An engaged community around your brand',
        ],
        process: [
          { title: 'Discover', description: 'Learn your audience, competitors and brand voice, and review your current channels.' },
          { title: 'Plan', description: 'Choose platforms and formats and build a monthly content calendar.' },
          { title: 'Create', description: 'Produce posts, captions and visuals, ready for your approval.' },
          { title: 'Engage', description: 'Publish on schedule and reply to comments and messages.' },
          { title: 'Report', description: 'Share what resonated and plan the next month around it.' },
        ],
      },
      {
        slug: 'content-design',
        title: 'Content & Creative',
        summary: 'Creative direction, scripts and graphic design that make your brand clear, consistent and memorable.',
        description:
          'Strong marketing needs strong creative. We develop the ideas, scripts and visual identity behind your content, so every post, ad and asset looks and sounds like your brand.',
        icon: 'palette',
        features: [
          {
            title: 'Creative direction & scripts',
            description: 'Concepts and scripts for video and social content, with direction that keeps production on-brand.',
            items: ['Scripts', 'Video direction'],
          },
          {
            title: 'Graphic Design',
            description: 'Visual design for your brand and marketing across every channel.',
            items: ['Brand identity', 'Social creative', 'Collateral'],
          },
        ],
        outcomes: [
          'A recognizable, consistent visual identity',
          'Creative made for each platform',
          'Clear briefs and direction that speed up production',
        ],
        process: [
          { title: 'Brief', description: 'Agree on goals, audience, channels and brand guidelines.' },
          { title: 'Concept', description: 'Develop ideas, scripts and visual directions to choose from.' },
          { title: 'Produce', description: 'Design, write and direct the assets.' },
          { title: 'Refine', description: 'Review together and polish based on your feedback.' },
          { title: 'Deliver', description: 'Hand over final files, sized and formatted for every channel.' },
        ],
      },
      {
        slug: 'pr-brand-visibility',
        title: 'PR & Brand Visibility',
        summary: 'Media outreach, press releases and reputation management that grow awareness and trust.',
        description:
          'We help your brand get noticed and trusted, from sharing your news with the right journalists to protecting how your brand is seen online.',
        icon: 'award',
        features: [
          { title: 'Media outreach', description: 'Pitching your story to relevant journalists, publications and platforms.' },
          { title: 'Press releases', description: 'Writing and distributing announcements for launches, milestones and partnerships.' },
          { title: 'Reputation management', description: 'Monitoring reviews and mentions, and responding in a way that builds trust.' },
        ],
        outcomes: [
          'Your story in front of the right audiences',
          'Announcements that are clear and newsworthy',
          'A stronger, well-managed online reputation',
        ],
        process: [
          { title: 'Position', description: 'Define your story, key messages and the audiences that matter.' },
          { title: 'Prepare', description: 'Write press releases, pitches and media materials.' },
          { title: 'Outreach', description: 'Pitch relevant journalists, publications and platforms.' },
          { title: 'Amplify', description: 'Share coverage across your website, social channels and campaigns.' },
          { title: 'Evaluate', description: 'Review coverage, mentions and reputation, and plan next steps.' },
        ],
      },
    ],
  },
  {
    id: 'technology',
    title: 'Designing & Development',
    tagline: 'Build smarter. Automate work. Scale confidently.',
    description:
      'Websites, apps and software engineered for performance, security and scale, designed to support growth rather than hold it back.',
    icon: 'code',
    ctaLabel: 'Explore Designing & Development Services',
    services: [
      {
        slug: 'web-development',
        title: 'Web Development',
        summary: 'Fast, responsive websites and web applications built to turn visitors into customers.',
        description:
          'We design and build modern websites and web applications that load quickly, work on every device and make it easy for visitors to take the next step, with search-friendliness and accessibility built in from the start.',
        icon: 'monitor',
        features: [
          { title: 'Business websites', description: 'Professional, conversion-focused websites that clearly explain what you do.' },
          { title: 'Interactive websites', description: 'Engaging experiences with thoughtful animation and interactivity.' },
          { title: 'Landing pages', description: 'Focused pages built for campaigns, launches and lead generation.' },
          { title: 'Custom web applications', description: 'Tailored web apps and portals that power your processes and customer experiences.' },
          { title: 'Responsive development', description: 'Layouts that work well on phones, tablets and desktops.' },
          { title: 'Performance optimization', description: 'Faster load times and smoother experiences that help search visibility and conversions.' },
        ],
        outcomes: [
          'A fast, modern website you’re proud to share',
          'A clear path from visit to enquiry',
          'A solid foundation for SEO and future growth',
        ],
        process: [
          { title: 'Discover', description: 'Clarify goals, audience, content and features.' },
          { title: 'Design', description: 'Plan the structure and design responsive page layouts.' },
          { title: 'Develop', description: 'Build fast, accessible, search-friendly pages and features.' },
          { title: 'Test', description: 'Check devices, browsers, speed, forms and accessibility.' },
          { title: 'Deploy', description: 'Launch, set up analytics and hand over with support.' },
        ],
      },
      {
        slug: 'app-development',
        title: 'App Development',
        summary: 'Mobile and business applications with polished, intuitive experiences.',
        description:
          'We turn ideas into reliable mobile and business applications, from planning and design through development, integration and launch, so customers and teams genuinely enjoy using them.',
        icon: 'smartphone',
        features: [
          { title: 'Mobile applications', description: 'iOS and Android apps designed for smooth performance and ease of use.' },
          { title: 'Business apps', description: 'Apps that help your team work faster, from field tools to internal workflows.' },
          { title: 'Custom application development', description: 'Applications built around your exact requirements and users.' },
          { title: 'API/backend integration', description: 'Secure connections to your existing systems, databases and third-party services.' },
        ],
        outcomes: [
          'An app built around real user needs',
          'Less manual work for your team',
          'Secure, scalable technology that grows with you',
        ],
        process: [
          { title: 'Scope', description: 'Define users, core features and technical requirements.' },
          { title: 'Prototype', description: 'Create clickable designs to test the flow before development.' },
          { title: 'Build', description: 'Develop the app and connect it to your backend and services.' },
          { title: 'Validate', description: 'Test on real devices and with real users, then fix what they find.' },
          { title: 'Release', description: 'Publish to the app stores and plan the next updates.' },
        ],
      },
      {
        slug: 'saas-dashboards',
        title: 'SaaS & Dashboards',
        summary: 'SaaS products, dashboards and internal tools that turn data into decisions.',
        description:
          'Whether you’re launching a software product or need clearer visibility into your business, we design and build platforms and dashboards that are fast, secure and easy to use.',
        icon: 'dashboard',
        features: [
          { title: 'SaaS products', description: 'Subscription software taken from idea and MVP through to launch.' },
          { title: 'Admin dashboards', description: 'Back-office panels to manage users, content, orders and operations.' },
          { title: 'Business dashboards', description: 'Live views of the metrics that matter, in one place.' },
          { title: 'Analytics dashboards', description: 'Clear charts and reports that make trends easy to act on.' },
          { title: 'Custom internal tools', description: 'Purpose-built tools that replace spreadsheets and manual processes.' },
        ],
        outcomes: [
          'One reliable place for your data',
          'Faster, better-informed decisions',
          'Less time spent on manual reporting',
        ],
        process: [
          { title: 'Map', description: 'Map the users, workflows and decisions the product must support.' },
          { title: 'Model', description: 'Design the data structure, metrics and permissions.' },
          { title: 'Build', description: 'Develop the interface, integrations and reporting.' },
          { title: 'Verify', description: 'Check data accuracy, security and performance.' },
          { title: 'Iterate', description: 'Release improvements based on usage and feedback.' },
        ],
      },
      {
        slug: 'software-development',
        title: 'Software Development',
        summary: 'Custom software, automation and integrations that remove bottlenecks.',
        description:
          'We build custom software, automations and integrations around how your business actually works, so your team spends less time on repetitive tasks and more on growth.',
        icon: 'cpu',
        features: [
          { title: 'Custom software', description: 'Software designed around your specific processes and goals.' },
          { title: 'Business automation', description: 'Automating repetitive tasks and workflows to save time and reduce errors.' },
          { title: 'API integrations', description: 'Connecting your tools so data flows automatically between them.' },
          { title: 'Internal systems', description: 'Reliable internal platforms for operations, inventory, HR, finance and more.' },
          { title: 'Tailored software solutions', description: 'Flexible solutions that adapt as your requirements evolve.' },
        ],
        outcomes: [
          'Fewer manual steps and errors',
          'Systems that fit how your team works',
          'Technology that scales with your business',
        ],
        process: [
          { title: 'Analyze', description: 'Study current processes, systems and bottlenecks.' },
          { title: 'Architect', description: 'Design a secure, maintainable solution that fits your existing stack.' },
          { title: 'Implement', description: 'Build the software in stages, with regular reviews.' },
          { title: 'Integrate', description: 'Connect it to your existing tools and migrate data.' },
          { title: 'Maintain', description: 'Monitor, support and improve the system after launch.' },
        ],
      },
    ],
  },
];

/** All services with their category, e.g. for detail pages. */
export const allServices = serviceCategories.flatMap((category) =>
  category.services.map((service) => ({ service, category })),
);

/** Copy for the Services page and the service detail template. */
export const servicesPageCopy = {
  cardLinkLabel: 'Learn more',
  categoryNavLabel: 'Service categories',
  orbit: {
    hint: 'Select a service to see what’s included and how it runs.',
    servicesLabel: 'Services in',
    includedLabel: 'What’s included',
    processLabel: 'How it runs',
    selectLabel: 'Choose a service',
    exploreLabel: 'Explore',
    hubLabel: 'Digital X services',
  },
  detail: {
    /** Appended to each service summary for the meta description */
    metaSuffix: 'Book a free strategy call with Digital X.',
    primaryCtaLabel: 'Book a Free Strategy Call',
    primaryCtaHref: '/book',
    secondaryCtaLabel: 'All services',
    overviewEyebrow: 'Overview',
    outcomesTitle: 'What you can expect',
    includedEyebrow: 'What’s included',
    includedTitle: 'Everything you need, handled by one team',
    processEyebrow: 'How we deliver',
    processTitle: 'How this service runs',
    /** Shown before the service name, e.g. "Five clear stages for SEO & Search Visibility, …" */
    processDescriptionPrefix: 'Five clear stages for',
    processDescriptionSuffix: 'so you always know what comes next.',
    relatedEyebrow: 'Related services',
    relatedTitlePrefix: 'More from',
    otherCategoryPrefix: 'Also explore',
  },
};
