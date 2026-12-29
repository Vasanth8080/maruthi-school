import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import responsiveImages from './src/integrations/responsive-images';

export default defineConfig({
  site: 'https://maruthischool.org',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    responsiveImages(),
    sitemap(),
  ],
});
