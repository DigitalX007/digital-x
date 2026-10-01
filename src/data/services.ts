import type { IconName } from '@/lib/icons';

export interface ServiceFeature {
  /** Client-provided item name */
  title: string;
  /** Short explanation (draft copy) */
  description: string;
}

export interface Service {
  slug: string;
  title: string;
  /** One-line summary for cards and the detail page header */
  summary: string;
  /** Longer overview paragraph for the detail page */
  description: string;
  icon: IconName;
  /** What's included, shown on Services page cards and the detail page */
  features: ServiceFeature[];
  /** What the client can expect, shown on the detail page */
  outcomes: string[];
}

export interface ServiceCategory {
  id: 'marketing' | 'technology';
  title: string;
  tagline: string;
  description: string;
  icon: IconName;
  services: Service[];
}

/*
 * Service names, categories and feature titles come from the client's service list.
 * Summaries, descriptions, feature descriptions and outcomes are DRAFT copy to be
 * reviewed and replaced with the client's final wording.
 */
export const serviceCategories: ServiceCategory[] = [
  {
    id: 'marketing',
    title: 'Marketing & Growth',
    tagline: 'Reach the right people. Turn attention into revenue.',
    description:
      'Data-driven campaigns, search visibility and creative that compound over time, all measured against the numbers that matter to your business.',
    icon: 'trendingUp',
    services: [
      {
        slug: 'performance-marketing',
        title: 'Performance Marketing',
        summary: 'Meta, TikTok and Google Ads campaigns built to generate leads and sales at a profitable cost.',
        description:
          'We plan, launch and manage paid campaigns across Meta, TikTok and Google with one goal: measurable growth. Every campaign is built on accurate tracking, sharp targeting and constant creative testing, so your budget goes to what actually converts.',
        icon: 'megaphone',
        features: [
          { title: 'Meta Ads', description: 'Facebook and Instagram campaigns that reach high-intent audiences with thumb-stopping creative.' },
          { title: 'TikTok Ads', description: 'Native, short-form ad campaigns that capture attention and drive action on the fastest-growing platform.' },
          { title: 'Google Ads', description: 'Search, Shopping, Display and YouTube campaigns that capture customers already looking for what you offer.' },
          { title: 'Audience targeting & retargeting', description: 'Precise audiences and retargeting sequences that bring warm prospects back to convert.' },
          { title: 'Budget optimization', description: 'Continuous reallocation of spend toward the campaigns, audiences and ads delivering the best return.' },
          { title: 'Conversion tracking', description: 'Pixel, Conversions API and analytics set-up so every lead and sale is measured accurately.' },
          { title: 'Creative testing', description: 'Structured tests of hooks, formats and messages to find winning ads and scale them.' },
          { title: 'Lead & sales campaigns', description: 'Campaigns built around your real goal, whether that is qualified leads, bookings or online sales.' },
        ],
        outcomes: [
          'Lower cost per lead and cost per acquisition',
          'Clear reporting on what every dollar returns',
          'A repeatable system for scaling winning campaigns',
        ],
      },
      {
        slug: 'seo',
        title: 'SEO',
        summary: 'Strategic, technical and content SEO that earns sustainable organic traffic and leads.',
        description:
          'We help your business get found by the people searching for it. From technical foundations to content and local visibility, our SEO work builds long-term organic growth that keeps paying off, without paying for every click.',
        icon: 'search',
        features: [
          { title: 'SEO strategy', description: 'A clear roadmap based on your goals, competitors and the biggest opportunities for growth.' },
          { title: 'Keyword research', description: 'Finding the search terms your customers actually use, prioritised by intent and value.' },
          { title: 'On-page SEO', description: 'Optimizing titles, headings, content and internal links so every page ranks for the right terms.' },
          { title: 'Technical SEO', description: 'Fixing crawl, indexing, speed and structured data issues that hold your site back.' },
          { title: 'Content optimization', description: 'Improving existing content and planning new pages that answer searchers’ questions better than competitors.' },
          { title: 'Local SEO', description: 'Google Business Profile, local pages and citations that put you on the map in your area.' },
          { title: 'Performance tracking', description: 'Rankings, traffic and conversions reported in plain language, tied to business results.' },
        ],
        outcomes: [
          'More qualified organic traffic month over month',
          'Higher rankings for high-intent keywords',
          'A healthier, faster, search-friendly website',
        ],
      },
      {
        slug: 'social-media-management',
        title: 'Social Media Management',
        summary: 'Consistent, on-brand social channels that build community and drive action.',
        description:
          'We take the day-to-day work of social media off your plate, from strategy and content to community and reporting. Your brand shows up consistently, engages the right audience and turns followers into customers.',
        icon: 'users',
        features: [
          { title: 'Social media strategy', description: 'Defining your audience, channels, voice and goals so every post has a purpose.' },
          { title: 'Content planning', description: 'Monthly content calendars aligned with your campaigns, launches and key dates.' },
          { title: 'Social content', description: 'Posts, carousels, stories and reels designed and written to stop the scroll.' },
          { title: 'Community management', description: 'Timely, on-brand replies to comments and messages that build trust and loyalty.' },
          { title: 'Platform management', description: 'Profile optimization, scheduling and day-to-day management across your channels.' },
          { title: 'Audience growth', description: 'Organic tactics, collaborations and campaigns that grow a relevant, engaged following.' },
          { title: 'Social media reporting', description: 'Monthly insights on reach, engagement and growth, with clear next steps.' },
        ],
        outcomes: [
          'A consistent, professional brand presence',
          'Growing engagement and a loyal community',
          'More enquiries and sales from social channels',
        ],
      },
      {
        slug: 'content-creative',
        title: 'Content & Creative',
        summary: 'Ideas, scripts and creative direction that make your brand impossible to scroll past.',
        description:
          'Great marketing starts with great creative. We develop the concepts, scripts and creative direction behind scroll-stopping videos, ads and social content, so your campaigns look sharp, sound like you and perform.',
        icon: 'palette',
        features: [
          { title: 'Short-form video ideas', description: 'Trend-aware video concepts for Reels, TikTok and Shorts tailored to your brand.' },
          { title: 'Ad creative direction', description: 'Clear creative direction for ads that grab attention in the first seconds and drive action.' },
          { title: 'Video ad scripts', description: 'Persuasive scripts with strong hooks, clear messaging and a compelling call to action.' },
          { title: 'Creative briefs', description: 'Detailed briefs that keep designers, editors and creators aligned and on-brand.' },
          { title: 'Social content planning', description: 'Content themes and formats mapped out so your channels always have something worth posting.' },
          { title: 'Marketing creatives', description: 'Ad visuals, social graphics and campaign assets designed to perform across platforms.' },
        ],
        outcomes: [
          'Creative that stands out and converts',
          'A steady pipeline of on-brand content ideas',
          'Faster production with clear briefs and direction',
        ],
      },
      {
        slug: 'pr-brand-visibility',
        title: 'PR & Brand Visibility',
        summary: 'Announcements, outreach and social proof that grow awareness, trust and authority.',
        description:
          'We help your brand get noticed and trusted. From launch announcements to influencer and media outreach, we build the visibility and credibility that make every other marketing channel work harder.',
        icon: 'award',
        features: [
          { title: 'Brand announcements', description: 'Crafting and distributing news about launches, milestones and partnerships.' },
          { title: 'Influencer outreach', description: 'Finding and partnering with creators whose audiences match your ideal customers.' },
          { title: 'Media outreach', description: 'Pitching your story to relevant journalists, publications and platforms.' },
          { title: 'Social proof building', description: 'Gathering reviews, testimonials and success stories that reassure new customers.' },
          { title: 'Launch visibility', description: 'Coordinated campaigns that make new products and openings impossible to miss.' },
          { title: 'Reputation growth', description: 'Strengthening how your brand is perceived online through consistent, positive visibility.' },
        ],
        outcomes: [
          'Greater brand awareness in your market',
          'Stronger trust and credibility with customers',
          'More impact from every launch and announcement',
        ],
      },
    ],
  },
  {
    id: 'technology',
    title: 'Technology & Development',
    tagline: 'Build fast, reliable products your customers love.',
    description:
      'Modern websites, apps and software engineered for performance, security and scale, designed to support growth rather than hold it back.',
    icon: 'code',
    services: [
      {
        slug: 'web-development',
        title: 'Web Development',
        summary: 'Fast, responsive websites and web applications that turn visitors into customers.',
        description:
          'Your website is often your hardest-working salesperson. We design and build fast, modern websites and web applications that look great on every device, load in a blink and are built to convert.',
        icon: 'monitor',
        features: [
          { title: 'Business websites', description: 'Professional, conversion-focused websites that clearly explain what you do and why it matters.' },
          { title: 'Interactive websites', description: 'Engaging experiences with animation and interactivity that make your brand memorable.' },
          { title: 'Landing pages', description: 'High-converting pages built for campaigns, launches and lead generation.' },
          { title: 'Custom web applications', description: 'Tailored web apps and portals that power your business processes and customer experiences.' },
          { title: 'Responsive development', description: 'Pixel-perfect layouts that work beautifully on phones, tablets and desktops.' },
          { title: 'Performance optimization', description: 'Faster load times, better Core Web Vitals and smoother experiences that help SEO and conversions.' },
        ],
        outcomes: [
          'A fast, modern website you’re proud to share',
          'More enquiries and conversions from your traffic',
          'A solid foundation for SEO and future growth',
        ],
      },
      {
        slug: 'app-development',
        title: 'App Development',
        summary: 'Mobile and business applications with polished, intuitive user experiences.',
        description:
          'We turn ideas into reliable mobile and business applications. From planning and design to development and integration, we build apps that your customers and teams genuinely enjoy using.',
        icon: 'smartphone',
        features: [
          { title: 'Mobile applications', description: 'iOS and Android apps designed for smooth performance and great user experience.' },
          { title: 'Business apps', description: 'Apps that help your team work faster, from field tools to internal workflows.' },
          { title: 'Custom application development', description: 'Tailored applications built around your exact requirements and users.' },
          { title: 'API/backend integration', description: 'Secure connections to your existing systems, databases and third-party services.' },
        ],
        outcomes: [
          'An app your users enjoy and keep coming back to',
          'Streamlined processes and less manual work',
          'Secure, scalable technology that grows with you',
        ],
      },
      {
        slug: 'saas-dashboards',
        title: 'SaaS & Dashboards',
        summary: 'SaaS products, dashboards and internal tools that turn data into decisions.',
        description:
          'Whether you’re launching a SaaS product or need clearer visibility into your business, we design and build platforms and dashboards that are fast, secure and easy to use, turning complex data into clear decisions.',
        icon: 'dashboard',
        features: [
          { title: 'SaaS products', description: 'Subscription software products taken from idea and MVP through to launch and scale.' },
          { title: 'Admin dashboards', description: 'Powerful back-office panels to manage users, content, orders and operations.' },
          { title: 'Business dashboards', description: 'Live views of the metrics that matter, all in one place for your team.' },
          { title: 'Analytics dashboards', description: 'Clear charts and reports that make trends and insights easy to act on.' },
          { title: 'Custom internal tools', description: 'Purpose-built tools that replace spreadsheets and manual processes.' },
        ],
        outcomes: [
          'One reliable source of truth for your data',
          'Faster, better-informed decisions',
          'Hours saved every week on manual reporting',
        ],
      },
      {
        slug: 'software-development',
        title: 'Software Development',
        summary: 'Custom software, automation and integrations that remove bottlenecks.',
        description:
          'Off-the-shelf software rarely fits perfectly. We build custom software, automations and integrations tailored to how your business actually works, so your team spends less time on repetitive tasks and more on growth.',
        icon: 'cpu',
        features: [
          { title: 'Custom software', description: 'Software designed and built around your specific processes and goals.' },
          { title: 'Business automation', description: 'Automating repetitive tasks and workflows to save time and reduce errors.' },
          { title: 'API integrations', description: 'Connecting your tools and platforms so data flows automatically between them.' },
          { title: 'Internal systems', description: 'Reliable internal platforms for operations, inventory, HR, finance and more.' },
          { title: 'Tailored software solutions', description: 'Flexible solutions that adapt as your business and requirements evolve.' },
        ],
        outcomes: [
          'Less manual work and fewer errors',
          'Systems that fit how your team works',
          'Technology that scales with your business',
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
  detail: {
    /** Appended to each service summary for the meta description */
    metaSuffix: 'Get a free consultation with Digital X.',
    primaryCtaLabel: 'Get a Free Consultation',
    primaryCtaHref: '/contact',
    secondaryCtaLabel: 'All services',
    overviewEyebrow: 'Overview',
    outcomesTitle: 'What you can expect',
    includedEyebrow: 'What’s included',
    includedTitle: 'Everything you need, handled by one team',
    processEyebrow: 'How we deliver',
    processTitle: 'A clear process from day one',
    processDescription: 'Every engagement follows the same proven five-stage process, so you always know what comes next.',
    relatedEyebrow: 'Related services',
    relatedTitlePrefix: 'More from',
    otherCategoryPrefix: 'Also explore',
  },
};
