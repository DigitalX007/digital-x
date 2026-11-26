/*
 * Tools & platforms shown on the Home page ("Tools & platforms we work with").
 *
 * To add a tool: find its icon on https://simpleicons.org, then add
 * { name: 'Display name', icon: 'si' + the slug with a capital first letter } to a group,
 * e.g. slug "shopify" → icon: 'siShopify'. Unknown icon names fail the build, so a
 * typo can't ship. Tools without an official icon in simple-icons are intentionally left out
 * (LinkedIn, Ahrefs, Looker Studio, ChatGPT, Canva, Adobe and Slack aren't in the set).
 *
 * Logos are trademarks of their respective owners. They indicate tools we work with,
 * not partnerships or certifications.
 */

export interface Tool {
  name: string;
  /** simple-icons export name, e.g. 'siShopify' */
  icon: string;
}

export interface ToolGroup {
  id: string;
  title: string;
  tools: Tool[];
}

export const toolsSection = {
  title: 'Tools & platforms we work with',
  disclaimer: 'Logos are trademarks of their respective owners and shown only to indicate tools we work with.',
  listLabel: 'Tools by service',
  /** The two marquee rows on the home page: marketing tools on top, development tools below (group ids). */
  rows: [
    { label: 'Marketing', groups: ['advertising', 'seo-analytics', 'ai-search', 'social-content'] },
    { label: 'Development', groups: ['cms-ecommerce', 'crm-automation', 'dev-cloud'] },
  ],
};

export const toolGroups: ToolGroup[] = [
  {
    id: 'advertising',
    title: 'Advertising',
    tools: [
      { name: 'Meta Ads', icon: 'siMeta' },
      { name: 'Google Ads', icon: 'siGoogleads' },
      { name: 'TikTok', icon: 'siTiktok' },
      { name: 'Snapchat', icon: 'siSnapchat' },
    ],
  },
  {
    id: 'seo-analytics',
    title: 'SEO & analytics',
    tools: [
      { name: 'Google Analytics', icon: 'siGoogleanalytics' },
      { name: 'Google Search Console', icon: 'siGooglesearchconsole' },
      { name: 'Google Tag Manager', icon: 'siGoogletagmanager' },
      { name: 'Semrush', icon: 'siSemrush' },
    ],
  },
  {
    id: 'ai-search',
    title: 'AI search',
    tools: [
      { name: 'Gemini', icon: 'siGooglegemini' },
      { name: 'Perplexity', icon: 'siPerplexity' },
    ],
  },
  {
    id: 'social-content',
    title: 'Social & content',
    tools: [
      { name: 'Instagram', icon: 'siInstagram' },
      { name: 'Facebook', icon: 'siFacebook' },
      { name: 'Figma', icon: 'siFigma' },
      { name: 'Mailchimp', icon: 'siMailchimp' },
    ],
  },
  {
    id: 'cms-ecommerce',
    title: 'CMS & e-commerce',
    tools: [
      { name: 'WordPress', icon: 'siWordpress' },
      { name: 'Shopify', icon: 'siShopify' },
      { name: 'WooCommerce', icon: 'siWoocommerce' },
      { name: 'Wix', icon: 'siWix' },
      { name: 'Squarespace', icon: 'siSquarespace' },
      { name: 'Webflow', icon: 'siWebflow' },
    ],
  },
  {
    id: 'crm-automation',
    title: 'CRM, automation & business',
    tools: [
      { name: 'HubSpot', icon: 'siHubspot' },
      { name: 'Zapier', icon: 'siZapier' },
      { name: 'Stripe', icon: 'siStripe' },
      { name: 'Xero', icon: 'siXero' },
    ],
  },
  {
    id: 'dev-cloud',
    title: 'Dev & cloud',
    tools: [
      { name: 'React', icon: 'siReact' },
      { name: 'Next.js', icon: 'siNextdotjs' },
      { name: 'Node.js', icon: 'siNodedotjs' },
      { name: 'TypeScript', icon: 'siTypescript' },
      { name: 'Supabase', icon: 'siSupabase' },
      { name: 'Firebase', icon: 'siFirebase' },
      { name: 'Cloudflare', icon: 'siCloudflare' },
      { name: 'Google Cloud', icon: 'siGooglecloud' },
      { name: 'GitHub', icon: 'siGithub' },
    ],
  },
];
