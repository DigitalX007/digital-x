import type { APIRoute } from 'astro';
import { site } from '@/data/site';
import { serviceCategories } from '@/data/services';
import { pages } from '@/data/pages';

/** /llms.txt (llmstxt.org): a short Markdown map of the site for AI assistants and agents. */
export const GET: APIRoute = ({ site: siteUrl }) => {
  const abs = (path: string) => new URL(path, siteUrl).href;
  const lines = [
    `# ${site.name}`,
    '',
    `> ${pages.home.description}`,
    '',
    `${site.name} is a digital technology and growth agency with three service lines: Digital Marketing, Development, and Creative & Content. Clients across e-commerce, real estate, construction and home services, beauty, food, transportation, healthcare, education, SaaS and D2C brands.`,
    '',
    '## Services',
    '',
    ...serviceCategories.flatMap((category) => [
      `### ${category.title}`,
      '',
      ...category.services.map((s) => `- [${s.title}](${abs(`/services/${s.slug}`)}): ${s.summary}`),
      '',
    ]),
    '## Company',
    '',
    `- [About](${abs('/about')}): who we are, how we work, industries and FAQs`,
    `- [Portfolio](${abs('/portfolio')}): selected work`,
    `- [Case studies](${abs('/case-studies')}): detailed project write-ups`,
    `- [Testimonials](${abs('/testimonials')}): client reviews`,
    `- [Blog](${abs('/blog')}): guides on marketing, SEO, AI search and development`,
    `- [Contact](${abs('/contact')}): email ${site.contact.email}, phone ${site.contact.phone}`,
    `- [Book a call](${abs('/book')}): free strategy call`,
    '',
    '## Optional',
    '',
    `- [Privacy policy](${abs('/privacy')})`,
    `- [Sitemap](${abs('/sitemap-index.xml')})`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
