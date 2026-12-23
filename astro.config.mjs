// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { SITE_URL } from './src/data/site.ts';

// Static output for a cPanel/Apache host (no Node on the server).
export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  integrations: [
    sitemap({
      // The 404 page is never indexed.
      filter: (page) => !new URL(page).pathname.startsWith('/404'),
    }),
  ],
});
