import type { IconName } from '@/lib/icons';

export interface ServiceFeature {
  /** Sub-service name */
  title: string;
  /** Short explanation */
  description: string;
  /** Optional detail list, e.g. Graphic Design → brand identity, social creative, collateral */
  items?: string[];
  /** Shown on the service hub and the "What's included" cards */
  icon?: IconName;
}

export interface Service {
  slug: string;
  title: string;
  /** Short qualifier shown next to the title, e.g. "GEO / AEO" */
  badge?: string;
  /** One-line summary for cards, the orbit panel and meta descriptions */
  summary: string;
  /** Short line in the centre card of the service hub */
  tagline: string;
  /** Detail page h1. Wrap the words to highlight in [brackets]. */
  headline: string;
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

/** Category ids. Kept stable so /services#<id> links keep working after renames. */
export type CategoryId = 'marketing' | 'technology' | 'creative';

export interface ServiceCategory {
  /** Ids are kept stable for links (/services#technology is the Development category) */
  id: CategoryId;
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
 * Three categories (Digital Marketing, Development, Creative & Content) follow the client's
 * service map. Removed slugs redirect in astro.config.mjs.
 * Adding a service here creates its /services/<slug> page and updates the nav,
 * footer, home overview, contact form and sitemap automatically.
 */
export const serviceCategories: ServiceCategory[] = [
  {
    id: 'marketing',
    title: 'Digital Marketing',
    tagline: 'Get discovered. Build trust. Generate demand.',
    description:
      'Paid media, social, influencer partnerships, search and AI visibility planned together and measured against the numbers that matter to your business.',
    icon: 'trendingUp',
    ctaLabel: 'Explore Digital Marketing',
    services: [
      {
        slug: 'paid-media-social',
        title: 'Paid Media & Social',
        summary: 'Paid campaigns and managed social channels across Meta, Google, TikTok, LinkedIn and Snapchat, planned to generate leads and sales.',
        tagline: 'Reach the right audience and turn attention into growth.',
        headline: 'Ads and Social That [Turn Attention Into Growth]',
        description:
          'We plan and run paid campaigns on the platforms where your customers spend their time, and keep your social channels active and consistent between campaigns. Accurate tracking and clear goals come first, followed by ongoing testing of audiences, creative and budgets.',
        icon: 'megaphone',
        features: [
          { title: 'Meta Ads', description: 'Facebook and Instagram campaigns built for leads and sales.', icon: 'facebook' },
          { title: 'Google Ads', description: 'Search, Shopping and Display that capture high-intent demand.', icon: 'search' },
          { title: 'TikTok Ads', description: 'Short-form video campaigns for reach and conversions.', icon: 'video' },
          { title: 'LinkedIn Ads', description: 'B2B lead generation and account-based targeting.', icon: 'linkedin' },
          { title: 'Snapchat Ads', description: 'Younger-audience reach and app-install campaigns.', icon: 'smartphone' },
          { title: 'Social Media Management', description: 'Content, community and consistent posting.', icon: 'users' },
        ],
        outcomes: [
          'Campaigns tied to clear, measurable goals',
          'A consistent, professional presence on social',
          'Transparent reporting on spend and results',
        ],
        process: [
          { title: 'Audit', description: 'Review your ad accounts, social channels, tracking and past results to see what works.' },
          { title: 'Target', description: 'Define audiences, offers, budgets and content themes for each platform.' },
          { title: 'Launch', description: 'Set up conversion tracking and go live with campaigns and content built for each placement.' },
          { title: 'Test', description: 'Run structured tests on audiences, creative and landing pages.' },
          { title: 'Optimize', description: 'Move budget toward what performs and report clearly on spend and results.' },
        ],
      },
      {
        slug: 'influencer-marketing',
        title: 'Influencer Marketing',
        summary: 'Partnerships with creators who reach your audience, from finding the right fit to briefs, agreements and reporting.',
        tagline: 'Turn creator trust into awareness and sales.',
        headline: 'Creator Partnerships That [Build Trust] and Sales',
        description:
          'Creators can introduce your brand to the right people in a voice they already trust. We find creators who genuinely fit your audience and values, manage briefs, agreements and approvals, and track what each partnership delivers.',
        icon: 'star',
        features: [
          { title: 'Influencer Sourcing', description: 'Find and vet creators who fit your brand and audience.', icon: 'search' },
          { title: 'Campaign Strategy', description: 'Plan goals, platforms and creator partnerships.', icon: 'target' },
          { title: 'Content Collaboration', description: 'Creator-made content and UGC that feels authentic.', icon: 'video' },
          { title: 'Performance Reporting', description: 'Track reach, engagement and return on spend.', icon: 'barChart' },
        ],
        outcomes: [
          'Creators who genuinely fit your brand',
          'Campaigns that feel authentic to their audiences',
          'Clear reporting on what each partnership delivers',
        ],
        process: [
          { title: 'Discover', description: 'Define goals and audience, and shortlist creators who reach them.' },
          { title: 'Vet', description: 'Review each creator’s audience, engagement and past brand work.' },
          { title: 'Brief', description: 'Agree on deliverables, messages, timelines and terms.' },
          { title: 'Launch', description: 'Coordinate content approvals and publishing.' },
          { title: 'Measure', description: 'Track reach, engagement and conversions, and keep the partnerships that work.' },
        ],
      },
      {
        slug: 'seo',
        title: 'Search Engine Optimization',
        summary: 'Technical, on-page and local SEO that helps the right customers find you in search.',
        tagline: 'Improve visibility and grow organic traffic.',
        headline: 'Search Visibility That [Drives Growth] for Your Business',
        description:
          'We make your website easy for search engines to crawl and understand, and genuinely useful for the people searching. The result is organic visibility that keeps working without paying for every click.',
        icon: 'search',
        features: [
          { title: 'Technical SEO', description: 'Improve speed, structure and crawlability.', icon: 'sliders' },
          { title: 'On-Page SEO', description: 'Strengthen content, relevance and search intent.', icon: 'fileText' },
          { title: 'Off-Page SEO', description: 'Build authority through credible external signals.', icon: 'link' },
          { title: 'Local SEO', description: 'Improve visibility across local search results.', icon: 'mapPin' },
          { title: 'SEO Audit', description: 'Find issues and uncover growth opportunities.', icon: 'clipboardCheck' },
          { title: 'E-commerce SEO', description: 'Improve product visibility and organic sales.', icon: 'shoppingCart' },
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
        tagline: 'Get found and cited in AI-generated answers.',
        headline: 'Get Found and Cited in [AI-Generated Answers]',
        description:
          'More people now ask AI assistants instead of scrolling search results. Generative and answer engine optimization (GEO and AEO) structures your content and brand information so AI tools can understand it, trust it and reference it when it’s relevant.',
        icon: 'sparkles',
        features: [
          { title: 'ChatGPT, Gemini & Perplexity', description: 'Show up when people ask AI assistants about your business.', icon: 'sparkles' },
          { title: 'Google AI Overviews', description: 'Optimize content to appear in AI summaries on Google.', icon: 'search' },
          { title: 'Structured Data & Entities', description: 'Help AI systems understand who you are and what you offer.', icon: 'code' },
          { title: 'Citation Tracking', description: 'Monitor where and how AI platforms mention your brand.', icon: 'quote' },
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
    ],
  },
  {
    id: 'technology',
    title: 'Development',
    tagline: 'Build smarter. Automate work. Scale confidently.',
    description:
      'Websites, apps and software engineered for performance, security and scale, designed to support growth rather than hold it back.',
    icon: 'code',
    ctaLabel: 'Explore Development',
    services: [
      {
        slug: 'web-development',
        title: 'Web Development',
        summary: 'Fast, responsive websites and web applications built to turn visitors into customers.',
        tagline: 'Fast, responsive websites built to turn visitors into customers.',
        headline: 'Websites Built to [Turn Visitors Into Customers]',
        description:
          'We design and build modern websites and web applications that load quickly, work on every device and make it easy for visitors to take the next step, with search-friendliness and accessibility built in from the start.',
        icon: 'monitor',
        features: [
          { title: 'Business Websites', description: 'Responsive sites that build trust and generate leads.', icon: 'monitor' },
          { title: 'Landing Pages', description: 'Focused pages built to convert ad and SEO traffic.', icon: 'layout' },
          { title: 'WordPress Development', description: 'Flexible, easy-to-manage WordPress sites.', icon: 'globe' },
          { title: 'Shopify Development', description: 'Streamlined online stores designed for growth.', icon: 'shoppingCart' },
          { title: 'Custom Web Applications', description: 'Interactive web apps built around your needs.', icon: 'code' },
          { title: 'Performance Optimization', description: 'Faster load times, stability and user experience.', icon: 'zap' },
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
        tagline: 'Polished mobile and business apps people enjoy using.',
        headline: 'Mobile and Business Apps People [Enjoy Using]',
        description:
          'We turn ideas into reliable mobile and business applications, from planning and design through development, integration and launch, so customers and teams genuinely enjoy using them.',
        icon: 'smartphone',
        features: [
          { title: 'iOS & Android Apps', description: 'Native apps built with Swift and Kotlin.', icon: 'smartphone' },
          { title: 'Cross-Platform Apps', description: 'One codebase for both stores, using Flutter or React Native.', icon: 'layers' },
          { title: 'Business Apps', description: 'Apps that streamline your team’s daily work.', icon: 'briefcase' },
          { title: 'MVP Development', description: 'Launch a first version fast and test your idea.', icon: 'rocket' },
          { title: 'API & Backend Integration', description: 'Connect your app to servers, data and services.', icon: 'server' },
          { title: 'Maintenance & Support', description: 'Updates, fixes and store releases after launch.', icon: 'wrench' },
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
        slug: 'software-development',
        title: 'Software Development',
        summary: 'Custom software, automation and integrations that remove bottlenecks.',
        tagline: 'Custom software that removes bottlenecks.',
        headline: 'Custom Software That [Removes Bottlenecks]',
        description:
          'We build custom software, automations and integrations around how your business actually works, so your team spends less time on repetitive tasks and more on growth.',
        icon: 'cpu',
        features: [
          { title: 'Custom Software', description: 'Tailored software built around your workflows.', icon: 'cpu' },
          { title: 'API Integrations', description: 'Connect the tools and systems you already use.', icon: 'link' },
          { title: 'Business Automation', description: 'Automate repetitive tasks and approvals.', icon: 'zap' },
          { title: 'ERP & CRM Systems', description: 'Internal systems to manage operations and customers.', icon: 'database' },
          { title: 'Legacy Modernization', description: 'Upgrade outdated systems without losing data.', icon: 'refresh' },
          { title: 'Cloud Deployment', description: 'Secure hosting and releases on AWS or similar.', icon: 'cloud' },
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
      {
        slug: 'saas-dashboards',
        title: 'SaaS & Dashboards',
        summary: 'SaaS products, dashboards and internal tools that turn data into decisions.',
        tagline: 'Products and dashboards that turn data into decisions.',
        headline: 'Products and Dashboards That Turn [Data Into Decisions]',
        description:
          'Whether you’re launching a software product or need clearer visibility into your business, we design and build platforms and dashboards that are fast, secure and easy to use.',
        icon: 'dashboard',
        features: [
          { title: 'SaaS Product Development', description: 'Build your software product from idea to launch.', icon: 'rocket' },
          { title: 'Admin Dashboards', description: 'Control users, content and settings in one place.', icon: 'dashboard' },
          { title: 'Business & Analytics Dashboards', description: 'Live charts and reports for better decisions.', icon: 'barChart' },
          { title: 'Custom Internal Tools', description: 'Tools that save your team time.', icon: 'wrench' },
          { title: 'Subscriptions & Payments', description: 'Plans, billing and checkout with Stripe.', icon: 'creditCard' },
          { title: 'Data Integrations & Reporting', description: 'Pull data from your sources into clear reports.', icon: 'database' },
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
    ],
  },
  {
    id: 'creative',
    title: 'Creative & Content',
    tagline: 'Look distinctive. Speak clearly. Stay memorable.',
    description:
      'Logos, brand identities, content plans and interface design that make your brand clear, consistent and easy to use.',
    icon: 'layers',
    ctaLabel: 'Explore Creative & Content',
    services: [
      {
        slug: 'logo-design',
        title: 'Logo Design',
        summary: 'Distinctive, versatile logos designed to work everywhere your brand appears.',
        tagline: 'Unique, memorable logos that represent your brand.',
        headline: 'Memorable Logos That [Represent Your Brand]',
        description:
          'A good logo is simple, memorable and works at every size, from a social avatar to a storefront sign. We explore several directions, refine the strongest one with you and deliver a complete set of files ready for print and digital use.',
        icon: 'penTool',
        features: [
          { title: 'Logo Concepts', description: 'Original design directions to choose from.', icon: 'penTool' },
          { title: 'Wordmark & Symbol Logos', description: 'Type-based and icon-based marks for any brand.', icon: 'type' },
          { title: 'Logo Redesign', description: 'Refresh an existing logo while keeping its recognition.', icon: 'refresh' },
          { title: 'Logo Variations', description: 'Horizontal, stacked and icon-only versions.', icon: 'layers' },
        ],
        outcomes: [
          'A distinctive mark that represents your brand',
          'Versions that work at every size and on any background',
          'Ready-to-use files for print and digital',
        ],
        process: [
          { title: 'Brief', description: 'Learn about your business, audience, competitors and preferences.' },
          { title: 'Explore', description: 'Research references and sketch possible directions.' },
          { title: 'Design', description: 'Present the strongest concepts, shown in real-world settings.' },
          { title: 'Refine', description: 'Develop the chosen concept based on your feedback.' },
          { title: 'Deliver', description: 'Hand over final files with simple usage notes.' },
        ],
      },
      {
        slug: 'brand-identity',
        title: 'Brand Identity',
        summary: 'A complete visual identity, from color and typography to guidelines, so your brand looks consistent everywhere.',
        tagline: 'A cohesive look that makes your brand instantly recognizable.',
        headline: 'A Brand Identity People [Recognize Instantly]',
        description:
          'Your brand identity is the system behind every touchpoint. We define the colors, typography, imagery and graphic elements that express who you are, and document them in clear guidelines your team and partners can follow.',
        icon: 'palette',
        features: [
          { title: 'Brand Strategy', description: 'Define your mission, values and positioning.', icon: 'target' },
          { title: 'Visual Identity System', description: 'Colors, typography, patterns and brand assets.', icon: 'palette' },
          { title: 'Brand Guidelines', description: 'Keep your brand consistent across every platform.', icon: 'book' },
          { title: 'Social Media Branding', description: 'Profile designs and templates for social platforms.', icon: 'instagram' },
        ],
        outcomes: [
          'A consistent look across every channel',
          'Guidelines that make on-brand work easier',
          'Templates that save your team time',
        ],
        process: [
          { title: 'Discover', description: 'Understand your story, audience, competitors and goals.' },
          { title: 'Define', description: 'Agree on your brand personality and positioning.' },
          { title: 'Design', description: 'Create the color palette, typography and visual elements.' },
          { title: 'Apply', description: 'Bring the identity to life on real assets and templates.' },
          { title: 'Guide', description: 'Document everything in clear brand guidelines.' },
        ],
      },
      {
        slug: 'content-strategy',
        title: 'Content Strategy',
        summary: 'A clear plan for what to publish, where and why, so every piece of content supports your goals.',
        tagline: 'A clear plan for content that attracts and converts.',
        headline: 'A Content Plan That [Attracts and Converts]',
        description:
          'Good content starts with a plan. We define the topics, formats and channels that matter to your audience, set a realistic publishing rhythm and create the scripts and creative direction behind it.',
        icon: 'fileText',
        features: [
          { title: 'Content Audit', description: 'Review what works and what to fix or retire.', icon: 'clipboardCheck' },
          { title: 'Audience & Competitor Research', description: 'Know who you are talking to and who else is.', icon: 'users' },
          { title: 'Content Calendar', description: 'A publishing schedule across channels.', icon: 'calendar' },
          { title: 'Performance Tracking', description: 'Measure results and refine the plan.', icon: 'barChart' },
        ],
        outcomes: [
          'A focused plan instead of ad-hoc posting',
          'Content that supports clear business goals',
          'A realistic rhythm your team can keep',
        ],
        process: [
          { title: 'Audit', description: 'Review your existing content, channels and competitors.' },
          { title: 'Define', description: 'Set goals, audiences, topics and key messages.' },
          { title: 'Plan', description: 'Build an editorial calendar across your channels.' },
          { title: 'Create', description: 'Write, script and direct the content.' },
          { title: 'Review', description: 'Check what resonates and adjust the plan.' },
        ],
      },
      {
        slug: 'ui-ux-design',
        title: 'UI/UX Design',
        summary: 'User research, wireframes and interface design for websites, apps and dashboards that are easy to use.',
        tagline: 'Interfaces designed around how people really use them.',
        headline: 'Interfaces Designed Around [How People Really Use Them]',
        description:
          'Great products are easy to understand and pleasant to use. We learn how your users think, map clear journeys and design interfaces that look polished and work smoothly, ready for development.',
        icon: 'layout',
        features: [
          { title: 'User Research', description: 'Understand your users’ goals and pain points.', icon: 'users' },
          { title: 'Wireframes & Prototypes', description: 'Clickable prototypes in Figma before development.', icon: 'layout' },
          { title: 'Website UI Design', description: 'Clean, conversion-focused website layouts.', icon: 'monitor' },
          { title: 'Mobile App UI Design', description: 'Intuitive screens for iOS and Android apps.', icon: 'smartphone' },
          { title: 'Design Systems', description: 'Reusable components for a consistent product.', icon: 'layers' },
          { title: 'Usability Testing', description: 'Test with real users and improve before launch.', icon: 'clipboardCheck' },
        ],
        outcomes: [
          'Products that are easier to use',
          'Fewer surprises during development',
          'A consistent design system that scales',
        ],
        process: [
          { title: 'Research', description: 'Learn about your users, goals and existing product.' },
          { title: 'Map', description: 'Plan user journeys and the information structure.' },
          { title: 'Wireframe', description: 'Sketch layouts and flows to agree on structure.' },
          { title: 'Design', description: 'Create polished, accessible interfaces.' },
          { title: 'Test', description: 'Test prototypes with users and refine before handoff.' },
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
