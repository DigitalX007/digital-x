import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL('sitemap-index.xml', site).href;
  const llms = new URL('llms.txt', site).href;
  return new Response(`User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${sitemap}\n# AI assistants: site overview at ${llms}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
