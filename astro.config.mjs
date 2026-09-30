// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://digitalx-ai.com/', // TODO: replace with the real domain
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
