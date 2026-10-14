// @ts-check
import { defineConfig, envField } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://digitalx-ai.com/',
  // URLs have no trailing slash (/contact). Output contact.html instead of contact/index.html
  // so Cloudflare serves /contact directly instead of redirecting to /contact/.
  trailingSlash: 'never',
  // Old service URL kept working after the rename to Content & Design.
  redirects: {
    '/services/content-creative': '/services/content-design',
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
    // Internal/utility pages stay out of the sitemap (they're also noindex).
    sitemap({ filter: (page) => !/\/(design-system|404)$/.test(page.replace(/\/$/, '')) }),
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
