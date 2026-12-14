import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The deploy workflow sets SITE_URL. Change it there if you buy a domain.
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  integrations: [sitemap()],
  // Old pages that are now part of the home page.
  redirects: { '/about': '/', '/research': '/' },
});
