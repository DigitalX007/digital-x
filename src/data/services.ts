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
  /** Keyword-led <title> for the detail page (≤ 48 chars so the " | Digital X" suffix fits in 60) */
  seoTitle: string;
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
  /** Questions and answers shown on the detail page and as FAQPage schema */
  faqs: ServiceFaq[];
}

export interface ServiceFaq {
  question: string;
  answer: string;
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
        seoTitle: 'Paid Media & Social Media Advertising Agency',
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
        faqs: [
          {
            question: 'Which advertising platforms do you manage?',
            answer:
              'We plan and run campaigns on Meta (Facebook and Instagram), Google Ads (Search, Shopping and Display), TikTok, LinkedIn and Snapchat. We recommend platforms based on where your customers actually spend time and what you want to achieve, so you might start with one or two channels and add more once the first ones are profitable.',
          },
          {
            question: 'How much should I spend on ads each month?',
            answer:
              'It depends on your market, your goals and how competitive your keywords or audiences are. During the audit we look at your margins, past results and targets, then suggest a test budget that is large enough to learn from. Once we can see which campaigns bring leads or sales at a good cost, we scale the budget gradually rather than all at once.',
          },
          {
            question: 'How soon will I see results from paid campaigns?',
            answer:
              'Ads start showing as soon as campaigns go live, so you will see traffic and early data within days. The first few weeks are a learning phase where we test audiences, creative and landing pages. Steadier, more predictable results usually follow once the platforms have enough conversion data and we have moved budget toward what works.',
          },
          {
            question: 'Do you also manage our organic social media?',
            answer:
              'Yes. Social Media Management is part of this service. We plan a content calendar, design posts, reels and stories, publish consistently and look after comments and messages, so your channels stay active and professional between campaigns. Paid and organic content are planned together so they support each other.',
          },
          {
            question: 'What do your reports include?',
            answer:
              'You get clear reports on spend, reach, clicks, leads or sales and cost per result for each platform, along with what we tested, what we learned and what we will change next. We set up conversion tracking before launch, so the numbers reflect real business actions, not just likes and impressions.',
          },
          {
            question: 'Do you create the ad creative as well?',
            answer:
              'Yes. Our creative team designs static ads, carousels and short videos sized for each platform and placement, and writes the ad copy. We prepare several versions of each idea so we can test which images, hooks and messages work best, then produce new creative as winning ads start to tire.',
          },
          {
            question: 'Do we keep ownership of our ad accounts?',
            answer:
              'Yes. Campaigns run in ad accounts that belong to your business, and we work in them with partner or manager access. Your data, audiences and campaign history stay with you, so you keep everything if you ever decide to manage ads yourself or move to another team.',
          },
        ],
      },
      {
        slug: 'influencer-marketing',
        title: 'Influencer Marketing',
        seoTitle: 'Influencer Marketing Agency & Creator Campaigns',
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
        faqs: [
          {
            question: 'How do you find the right influencers for my brand?',
            answer:
              'We search for creators whose audience matches your customers by location, age and interests, then check their engagement, content quality and past brand work. We look for signs of fake followers and make sure their tone and values fit your brand before suggesting anyone. You approve every creator before we reach out.',
          },
          {
            question: 'Do you work with micro-influencers or only big creators?',
            answer:
              'Both. Smaller creators often have closer, more engaged communities and are more affordable, which makes them a good fit for testing and for local or niche audiences. Larger creators bring reach and awareness. Many campaigns use a mix, and we recommend the balance based on your goals and budget.',
          },
          {
            question: 'Who creates the content, and can we use it in our ads?',
            answer:
              'Creators produce the content in their own style, guided by a clear brief we prepare with you. Usage rights are agreed in advance, so if you want to reuse creator videos or photos in your ads, website or social channels, we include that in the agreement from the start.',
          },
          {
            question: 'How do you measure influencer campaign results?',
            answer:
              'We track reach, views, engagement and clicks for every creator, and use unique links or discount codes where possible so sales and sign-ups can be tied back to each partnership. After each campaign you get a summary showing which creators performed best and what we would change next time.',
          },
          {
            question: 'Can you run influencer campaigns alongside our paid ads?',
            answer:
              'Yes, and they work well together. Strong creator content can be turned into paid ads that reach a wider audience, and ads can retarget people who engaged with creators. Because both services are run by the same team, the messaging, timing and tracking stay consistent.',
          },
          {
            question: 'Which platforms do your influencer campaigns cover?',
            answer:
              'Most campaigns run on Instagram, TikTok and YouTube, with LinkedIn for B2B brands and Snapchat for younger audiences. We choose platforms based on where your customers follow creators and what kind of content suits your product, such as reviews, tutorials, unboxings or day-in-the-life videos.',
          },
          {
            question: 'How do you make sure sponsored content is disclosed properly?',
            answer:
              'Every brief requires creators to label paid partnerships clearly, using the platform’s paid-partnership tools and tags such as #ad. Proper disclosure protects your brand and the creator, and audiences tend to trust honest, clearly labelled recommendations more than hidden ones.',
          },
        ],
      },
      {
        slug: 'seo',
        title: 'Search Engine Optimization',
        seoTitle: 'SEO Services: Technical, On-Page & Local SEO',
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
        faqs: [
          {
            question: 'How long does SEO take to work?',
            answer:
              'SEO builds over time. Technical fixes and on-page improvements can lift existing pages within weeks, while ranking for competitive terms usually takes several months of steady work on content, links and site quality. We focus on the quickest wins first, then on the work that keeps traffic growing, and report progress monthly so you can see the trend.',
          },
          {
            question: 'What does an SEO audit include?',
            answer:
              'Our audit reviews how search engines crawl and index your site, page speed and Core Web Vitals, mobile usability, structured data, titles and descriptions, content quality, internal links and your backlink profile. You get a prioritised list of issues with a clear explanation of what each one affects and how we will fix it.',
          },
          {
            question: 'Do you offer local SEO for businesses with a physical location?',
            answer:
              'Yes. Local SEO covers your Google Business Profile, consistent business details across directories, local landing pages, reviews and location-based keywords. It helps you show up in map results and "near me" searches, which matter most for clinics, restaurants, shops and service businesses.',
          },
          {
            question: 'Can you guarantee first-page rankings?',
            answer:
              'No honest agency can guarantee rankings, because search engines decide them and change their systems often. What we do commit to is a clear plan, best-practice work and transparent reporting on rankings, traffic and enquiries, so you can see exactly what the work is achieving.',
          },
          {
            question: 'Do you also write content for SEO?',
            answer:
              'Yes. Keyword research shows what your customers search for, and we turn that into service pages, blog posts and guides that answer those questions well. Content is written for people first and optimised for search, and it ties in with our Content Strategy service if you want a full editorial plan.',
          },
          {
            question: 'What is the difference between on-page and off-page SEO?',
            answer:
              'On-page SEO is everything on your own website: content, titles, headings, internal links, images and structured data. Off-page SEO is about your reputation elsewhere, mainly links and mentions from other trustworthy websites. Both matter, and technical SEO underpins them by making sure search engines can crawl and understand your pages.',
          },
          {
            question: 'Do you offer SEO for online stores?',
            answer:
              'Yes. E-commerce SEO focuses on category and product pages, product schema, faceted navigation, duplicate content from filters and variants, and site speed on large catalogues. We work with Shopify, WooCommerce and custom stores, and coordinate with paid shopping campaigns where you run them.',
          },
        ],
      },
      {
        slug: 'ai-search-visibility',
        title: 'AI Search Visibility',
        seoTitle: 'AI Search Visibility (GEO & AEO) Services',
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
        faqs: [
          {
            question: 'What is AI search visibility?',
            answer:
              'More people now ask ChatGPT, Gemini, Perplexity or Google’s AI Overviews for recommendations instead of scrolling through search results. AI search visibility, also called GEO or AEO, is the work of making your brand easy for these tools to understand, trust and mention when someone asks about your products or services.',
          },
          {
            question: 'How is it different from traditional SEO?',
            answer:
              'SEO aims to rank pages in a list of links. AI search tools write an answer and cite a few sources. To be included, your content needs clear, well-structured facts, consistent information about your business across the web, and structured data that explains who you are. Good SEO is still the foundation, so the two services work together.',
          },
          {
            question: 'Can you get my brand mentioned in ChatGPT?',
            answer:
              'Nobody can control what an AI tool says, and anyone promising a guaranteed mention is overselling. What we can do is improve the signals these tools rely on: clear answers on your site, accurate entity and schema data, and credible mentions elsewhere. We then track how often and how accurately your brand appears over time.',
          },
          {
            question: 'How do you track AI citations?',
            answer:
              'We run a regular set of questions your customers are likely to ask across the main AI tools and record whether your brand is mentioned, how it is described and which sources are cited. That gives you a baseline and shows whether visibility is improving as we make changes.',
          },
          {
            question: 'Who is this service for?',
            answer:
              'It suits any business whose customers research before buying: software companies, professional services, clinics, e-commerce brands and agencies. If people already ask AI tools questions about your category, it is worth making sure the answers include you and describe you correctly.',
          },
          {
            question: 'What is structured data and why does it matter for AI search?',
            answer:
              'Structured data is code on your pages, usually in a format called JSON-LD, that describes facts such as your business name, services, locations, products and FAQs in a way machines can read reliably. It helps search engines and AI tools connect your content to the right entity, which makes accurate mentions more likely.',
          },
          {
            question: 'Do I need to change my website for AI search?',
            answer:
              'Usually some changes help: clearer answers to common questions, well-organised headings, up-to-date facts, author and company information, and complete structured data. We review your site first and recommend focused improvements rather than a rebuild, so your existing SEO work keeps paying off.',
          },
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
        seoTitle: 'Web Development Services & Custom Websites',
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
        faqs: [
          {
            question: 'How long does it take to build a website?',
            answer:
              'It depends on the size and features. A focused landing page can be ready fairly quickly, while a multi-page business website or a custom web application needs more time for design, content and testing. After the discovery call we give you a timeline for your project with clear milestones, so you always know what happens next.',
          },
          {
            question: 'Should my website be on WordPress, Shopify or custom-built?',
            answer:
              'We recommend the platform that fits how you will use the site. WordPress is great when your team wants to edit content easily, Shopify is the natural choice for online stores, and a custom build makes sense for complex features, integrations or top performance. We explain the trade-offs before you decide.',
          },
          {
            question: 'Will my website work well on mobile and load fast?',
            answer:
              'Yes. Every site is designed mobile-first and tested on different screen sizes and browsers. We optimise images, code and hosting so pages load quickly, which helps both your visitors and your search rankings. Accessibility basics such as readable contrast and keyboard navigation are part of the standard build.',
          },
          {
            question: 'Is SEO included in web development?',
            answer:
              'The technical foundations are included: clean page structure, fast loading, proper titles and descriptions, structured data, a sitemap and redirects from old URLs. Ongoing keyword research, content and link building are part of our SEO service if you want help growing traffic after launch.',
          },
          {
            question: 'What happens after the website goes live?',
            answer:
              'We monitor the launch, fix anything that comes up and show your team how to update content. You can then choose ongoing support for updates, security, backups and new features, so the site keeps running smoothly and improves over time rather than going stale.',
          },
          {
            question: 'Can I update the website content myself?',
            answer:
              'Yes. We set up an easy-to-use editor, usually WordPress or Shopify’s admin, so your team can change text, images, products and blog posts without touching code. We also provide a short walkthrough and written notes so new team members can pick it up quickly.',
          },
          {
            question: 'Can you redesign our existing website without losing our Google rankings?',
            answer:
              'Yes. Before launch we map every old page to its new address, set up permanent redirects, keep or improve important content and check titles, descriptions and structured data. After going live we monitor search traffic and crawl errors so any issue is caught and fixed early.',
          },
        ],
      },
      {
        slug: 'app-development',
        title: 'App Development',
        seoTitle: 'Mobile App Development for iOS & Android',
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
        faqs: [
          {
            question: 'Do you build native or cross-platform apps?',
            answer:
              'Both. Cross-platform frameworks let one codebase run on iOS and Android, which saves time and budget for most business apps. Native development makes sense when you need the best possible performance or deep access to device features. We recommend the approach after understanding your app’s requirements.',
          },
          {
            question: 'What is an MVP and do I need one?',
            answer:
              'An MVP, or minimum viable product, is a first version with only the core features your users need. It lets you launch sooner, learn from real users and invest in the features that matter most. If you are testing a new idea, starting with an MVP is usually the smartest way to reduce risk.',
          },
          {
            question: 'Can my app connect to our existing systems?',
            answer:
              'Yes. We build APIs and backend integrations that connect your app to systems such as your website, CRM, ERP, payment provider or booking platform, so data stays in sync and your team does not have to enter it twice.',
          },
          {
            question: 'Do you handle App Store and Google Play publishing?',
            answer:
              'Yes. We prepare the store listings, screenshots, privacy details and builds, and guide the app through Apple and Google’s review processes. We publish under your developer accounts so you keep full ownership of the app and its listings.',
          },
          {
            question: 'How do you support the app after launch?',
            answer:
              'Apps need regular updates for new operating system versions, security patches and user feedback. Our maintenance and support plans cover bug fixes, monitoring, updates and new features, so your app keeps working well as phones and platforms change.',
          },
          {
            question: 'How do you keep app development on budget?',
            answer:
              'We agree the scope, features and milestones before development starts, and build in short cycles so you can see progress and give feedback regularly. If priorities change, we discuss the impact on time and budget before making changes, so there are no surprises at the end.',
          },
          {
            question: 'Will we own the app’s source code?',
            answer:
              'Yes. When the project is complete, the source code, designs and documentation belong to your business. The app is published under your own developer accounts, which means you can continue working with us or bring the work in-house later without starting over.',
          },
        ],
      },
      {
        slug: 'software-development',
        title: 'Software Development',
        seoTitle: 'Custom Software Development Services',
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
        faqs: [
          {
            question: 'When does custom software make more sense than off-the-shelf tools?',
            answer:
              'Off-the-shelf tools are fine when your processes are standard. Custom software makes sense when you are paying for several tools that do not talk to each other, relying on spreadsheets and manual work, or when your way of working is part of your competitive advantage. We help you weigh both options honestly.',
          },
          {
            question: 'Can you integrate our existing systems instead of replacing them?',
            answer:
              'Often, yes. Many projects start with API integrations that connect the tools you already use, such as accounting, CRM, inventory or HR systems, so data flows automatically. We only recommend replacing a system when connecting it would cost more or hold you back.',
          },
          {
            question: 'Do you build ERP and CRM systems?',
            answer:
              'Yes. We build custom ERP and CRM systems around how your business actually runs, and we also extend or integrate existing platforms. The goal is one reliable source of data for sales, operations and finance, with the reports your team needs.',
          },
          {
            question: 'How do you keep our data secure?',
            answer:
              'Security is planned from the start: role-based access, encrypted connections, secure authentication, regular backups and careful handling of sensitive data. We follow established security practices in development and deployment, and document how the system is protected.',
          },
          {
            question: 'What does maintenance look like after delivery?',
            answer:
              'After launch we monitor the system, fix issues and keep dependencies and servers up to date. Maintenance plans can also include new features and improvements as your business grows. You own the code and documentation, so you are never locked in.',
          },
          {
            question: 'Can you modernise our old legacy system?',
            answer:
              'Yes. Legacy modernisation can mean moving an old system to the cloud, rebuilding it step by step on modern technology or wrapping it with APIs so newer tools can use its data. We plan the move so your team can keep working throughout, with data migrated and checked carefully.',
          },
          {
            question: 'What kind of tasks can business automation handle?',
            answer:
              'Automation suits repetitive work such as copying data between systems, creating invoices and reports, sending reminders, approving requests and updating stock. Removing these manual steps saves time, reduces errors and lets your team focus on work that needs human judgement.',
          },
        ],
      },
      {
        slug: 'saas-dashboards',
        title: 'SaaS & Dashboards',
        seoTitle: 'SaaS Development & Custom Dashboard Design',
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
        faqs: [
          {
            question: 'Can you build a SaaS product from scratch?',
            answer:
              'Yes. We cover the full journey: shaping the product idea, designing the user experience, building the application, setting up subscriptions and payments, and deploying it on scalable cloud infrastructure. We usually start with the core features, launch, and then build on real user feedback.',
          },
          {
            question: 'What kind of dashboards do you build?',
            answer:
              'We build admin dashboards for managing users and content, business and analytics dashboards that turn data into clear charts and KPIs, and internal tools that replace spreadsheets and manual reporting. Each dashboard is designed around the decisions its users need to make.',
          },
          {
            question: 'Can a dashboard pull data from our existing tools?',
            answer:
              'Yes. We connect dashboards to databases, spreadsheets, CRMs, payment providers, ad platforms and other APIs, so data updates automatically instead of being copied by hand. Where needed, we also clean and combine data from different sources so the numbers agree.',
          },
          {
            question: 'How do you handle subscriptions and payments?',
            answer:
              'We integrate trusted payment providers to handle plans, trials, upgrades, invoices and failed payments. Card details are processed by the provider, not stored on your servers, which keeps things secure and simpler to manage.',
          },
          {
            question: 'Will the platform scale as we grow?',
            answer:
              'We design the architecture and database with growth in mind, use cloud hosting that can scale with demand, and monitor performance after launch. That way the product keeps running smoothly as your number of users, customers and data increases.',
          },
          {
            question: 'Can different users see different data in the dashboard?',
            answer:
              'Yes. We build role-based access so each user only sees and edits what they are allowed to, whether that is by role, department, branch or customer account. For SaaS products, each customer’s data is kept separate from every other customer’s.',
          },
          {
            question: 'Can we start with an internal tool and turn it into a product later?',
            answer:
              'Yes. Many SaaS products begin as internal tools that solve a real problem well. If that is your plan, we structure the system from the start so it can later support multiple customers, subscriptions and self-service sign-up without a complete rebuild.',
          },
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
        seoTitle: 'Custom Logo Design Services',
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
        faqs: [
          {
            question: 'How many logo concepts will I see?',
            answer:
              'We start with a set of distinct concepts based on your brief, each exploring a different direction. You choose the one that fits best, and we refine it together through rounds of feedback until it feels right. The exact number of concepts and revisions is agreed before we begin.',
          },
          {
            question: 'What files will I receive?',
            answer:
              'You receive your logo in all the formats you need: vector files for print and signage, plus PNG and SVG files for websites and social media, in full colour, black and white versions. Variations such as a horizontal layout, a stacked layout and an icon-only mark are included so the logo works everywhere.',
          },
          {
            question: 'Do I own the rights to my logo?',
            answer:
              'Yes. Once the project is complete, full ownership of the final logo is transferred to you. Every design is created from scratch for your brand, never from templates or stock icons.',
          },
          {
            question: 'Can you redesign or refresh our existing logo?',
            answer:
              'Yes. Logo redesign can range from a light refresh that modernises your current mark while keeping its recognition, to a complete rethink. We start by understanding what your current logo does well and what holds it back.',
          },
          {
            question: 'Do you also create a full brand identity?',
            answer:
              'If you need more than a logo, our Brand Identity service builds a complete visual system around it: colours, typography, imagery, social templates and brand guidelines. Many clients start with the logo and expand into a full identity later.',
          },
          {
            question: 'What makes a good logo?',
            answer:
              'A good logo is simple, memorable and works at every size, from a favicon in a browser tab to a sign on a building. It should suit your industry and audience, look good in one colour and avoid trends that will date quickly. We test each design across real uses before you approve it.',
          },
          {
            question: 'What do you need from me to start?',
            answer:
              'A short brief is enough to begin: what your business does, who your customers are, your competitors, the impression you want to give and any colours or styles you like or dislike. We go through this together in a kick-off call, so you do not need to prepare a design brief on your own.',
          },
        ],
      },
      {
        slug: 'brand-identity',
        title: 'Brand Identity',
        seoTitle: 'Brand Identity Design & Brand Guidelines',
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
        faqs: [
          {
            question: 'What is included in a brand identity?',
            answer:
              'A brand identity is the complete system that makes your business recognisable: your positioning and personality, logo, colour palette, typography, imagery style and how they work together. We also apply it to the touchpoints you use most, such as social media, stationery, packaging or your website.',
          },
          {
            question: 'What are brand guidelines and why do I need them?',
            answer:
              'Brand guidelines are a practical manual that explains how to use your logo, colours, fonts and tone of voice correctly. They keep your brand consistent when different people, designers or agencies create content for you, which is what builds recognition and trust over time.',
          },
          {
            question: 'Do you help with brand strategy, or only visuals?',
            answer:
              'Both. Brand Strategy comes first: we look at your audience, competitors and goals to define how you want to be seen and what makes you different. The visual identity is then designed to express that strategy, so every decision has a reason behind it.',
          },
          {
            question: 'Can you rebrand an established business?',
            answer:
              'Yes. A rebrand needs care so you keep the recognition you have built while fixing what no longer fits. We review your current brand, plan what should change and what should stay, and help you roll out the new identity smoothly across your channels.',
          },
          {
            question: 'How do you apply the brand to social media?',
            answer:
              'Social Media Branding covers profile images, cover designs, post and story templates and highlight covers, all built from your new identity. Your team can then create on-brand posts quickly without starting from a blank canvas each time.',
          },
          {
            question: 'How do I know if my business needs a new brand identity?',
            answer:
              'Common signs are a look that feels outdated, inconsistent materials across channels, a brand that no longer matches your services or prices, or trouble standing out from competitors. If customers misunderstand what you do or who you are for, a clearer identity can make a real difference.',
          },
          {
            question: 'Will the new identity work on our website and packaging?',
            answer:
              'Yes. We design the identity as a system and test it on the places it will actually appear, such as your website, social media, packaging, signage and documents. The guidelines then show how to apply it in each context so everything looks consistent.',
          },
        ],
      },
      {
        slug: 'content-strategy',
        title: 'Content Strategy',
        seoTitle: 'Content Strategy & Content Marketing Services',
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
        faqs: [
          {
            question: 'What is a content strategy?',
            answer:
              'A content strategy is a plan for what you publish, who it is for, where it goes and how it supports your business goals. Instead of posting whenever there is time, you know which topics matter to your customers, which formats to use and how each piece moves people closer to buying.',
          },
          {
            question: 'What does a content audit cover?',
            answer:
              'We review your existing website pages, blog posts and social content to see what performs, what is outdated and where the gaps are. The result is a clear list of content to keep, improve, combine or remove, plus new topics your audience is looking for.',
          },
          {
            question: 'Do you create the content or only plan it?',
            answer:
              'We do both. After defining the strategy and calendar, our team can write, design and produce the content, or support your in-house team with briefs and reviews. The plan is built so it works with whatever resources you have.',
          },
          {
            question: 'How do you decide which topics to cover?',
            answer:
              'We combine audience and competitor research with keyword data and the questions your sales team hears most often. Topics are prioritised by how much they matter to your customers and how closely they connect to your services.',
          },
          {
            question: 'How do you measure content performance?',
            answer:
              'We track traffic, engagement, search rankings and the enquiries or sign-ups that content brings in, then review the calendar regularly. Content that works gets expanded and repurposed, and content that does not gets improved or replaced.',
          },
          {
            question: 'Which content formats do you plan for?',
            answer:
              'We plan the formats that suit your audience and channels: website pages, blog articles, guides, case studies, newsletters, social posts, reels and short videos. One strong idea is often turned into several pieces, so each topic reaches people wherever they are.',
          },
          {
            question: 'How does content strategy support SEO and paid campaigns?',
            answer:
              'Content strategy decides what to publish, SEO makes sure it can be found, and paid campaigns can promote the best pieces to the right audience. Planning them together means your blog, social media and ads tell one consistent story instead of competing with each other.',
          },
        ],
      },
      {
        slug: 'ui-ux-design',
        title: 'UI/UX Design',
        seoTitle: 'UI/UX Design Services for Websites & Apps',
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
        faqs: [
          {
            question: 'What is the difference between UI and UX design?',
            answer:
              'UX (user experience) design is about how a product works: the structure, user flows and how easily people can complete tasks. UI (user interface) design is how it looks: layout, colours, typography and visual details. We handle both, so the product is easy to use and looks polished.',
          },
          {
            question: 'Why is user research important?',
            answer:
              'User research shows how your customers actually think and behave, instead of relying on assumptions. Interviews, analytics and competitor reviews help us find the problems worth solving, which leads to designs that people understand quickly and are more likely to use.',
          },
          {
            question: 'Will I see the design before development starts?',
            answer:
              'Yes. We create wireframes and clickable prototypes so you can try the main flows and give feedback before any code is written. Changing a design at this stage is far quicker and cheaper than changing a finished product.',
          },
          {
            question: 'What is a design system?',
            answer:
              'A design system is a shared library of components, colours, typography and rules that keeps every screen consistent. It speeds up future design and development work and makes it easier for your team to add new features without the product feeling patched together.',
          },
          {
            question: 'Can you hand designs over to our own developers?',
            answer:
              'Yes. We deliver organised design files with specifications, spacing, assets and component states, and can stay involved during development to answer questions. If you prefer, our own development team can build the designs for you.',
          },
          {
            question: 'How do you test whether a design works?',
            answer:
              'We run usability tests where real users try to complete key tasks with a prototype while we watch where they hesitate or get stuck. Combined with analytics after launch, this shows what to improve, so design decisions are based on evidence rather than opinion.',
          },
          {
            question: 'Can you improve an existing website or app instead of starting over?',
            answer:
              'Yes. We often start with a UX review of your current product to find the biggest problems, such as confusing navigation, long forms or unclear calls to action. Fixing these step by step can improve the experience quickly without the cost of a full redesign.',
          },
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
    faqEyebrow: 'FAQ',
    /** Followed by the service name, e.g. "Questions about SEO" */
    faqTitlePrefix: 'Common questions about',
    relatedEyebrow: 'Related services',
    relatedTitlePrefix: 'More from',
    otherCategoryPrefix: 'Also explore',
  },
};
