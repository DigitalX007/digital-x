// @ts-check
import { defineConfig, envField } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { readdirSync, readFileSync } from 'node:fs';
import { testimonials } from './src/data/testimonials.ts';

/** True if a content folder has at least one entry that isn't `draft: true`. */
const hasPublished = (/** @type {string} */ dir) =>
  readdirSync(new URL(dir, import.meta.url)).some(
    (f) => f.endsWith('.md') && !/^draft:\s*true\s*$/m.test(readFileSync(new URL(dir + f, import.meta.url), 'utf8')),
  );

// Proof sections with nothing published yet are noindex and stay out of the sitemap.
const emptySections = [
  !hasPublished('./src/content/portfolio/') && 'portfolio',
  !hasPublished('./src/content/case-studies/') && 'case-studies',
  testimonials.length === 0 && 'testimonials',
].filter(Boolean);
const unlisted = new RegExp(`/(${['design-system', '404', ...emptySections].join('|')})$`);

export default defineConfig({
  site: 'https://digitalx-ai.com/',
  // URLs have no trailing slash (/contact). Output contact.html instead of contact/index.html
  // so Cloudflare serves /contact directly instead of redirecting to /contact/.
  trailingSlash: 'never',
  // Retired service URLs point to their closest current service.
  redirects: {
    '/services/performance-marketing': '/services/paid-media-social',
    '/services/social-media-management': '/services/paid-media-social',
    '/services/content-design': '/services/content-strategy',
    '/services/content-creative': '/services/content-strategy',
    '/services/pr-brand-visibility': '/services',
  },
  build: { format: 'file' },
  // Pages are prerendered (static) by default. Only routes with `export const prerender = false`
  // (the contact form API) run on demand in the Cloudflare Worker.
  adapter: cloudflare({
    // Optimize images at build time; the default ('cloudflare-binding') needs a paid Images binding.
    imageService: 'compile',
  }),
  // No sessions needed, so the adapter doesn't provision a KV namespace.
  session: false,
  integrations: [
    react(),
    // Internal/utility pages and empty proof sections stay out of the sitemap (they're also noindex).
    sitemap({ filter: (page) => !unlisted.test(page.replace(/\/$/, '')) }),
  ],
  env: {
    schema: {
      // Public Turnstile site key, inlined into the contact form at build time.
      PUBLIC_TURNSTILE_SITE_KEY: envField.string({ context: 'client', access: 'public' }),
    },
  },
  vite: {
    plugins: [tailwindcss()],
    // Separate dependency cache for the dev server, so running `astro build`/`astro check`
    // while it's running can't swap in production React (the "_jsxDEV is not a function" bug).
    cacheDir: process.argv.includes('dev') ? 'node_modules/.vite-dev' : 'node_modules/.vite',
  },
});
