import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import responsiveImages from './src/integrations/responsive-images';

export default defineConfig({
  site: 'https://maruthischool.org',
  trailingSlash: 'always',
  adapter: vercel({ isr: false }),
  build: { format: 'directory' },
  integrations: [
    responsiveImages(),
    sitemap({
      customSitemaps: ['https://maruthischool.org/sitemap-content.xml'],
      // News/notices are discoverable only when published content exists.
      filter: page => !['/news/', '/notices/'].includes(new URL(page).pathname),
    }),
  ],
});
