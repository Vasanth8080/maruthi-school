import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import baseline from './astro.config';
import { fileURLToPath } from 'node:url';

// Separate Cloudflare staging build; the existing Vercel config is untouched.
export default defineConfig({
  ...baseline,
  session: false,
  vite: {
    resolve: {
      alias: [
        { find: /^\.\/public-transport$/, replacement: fileURLToPath(new URL('./src/content/public-transport.cloudflare.mjs', import.meta.url)) },
      ],
    },
  },
  adapter: cloudflare({
    imageService: 'compile',
    configPath: './wrangler.preview.jsonc',
    prerenderEnvironment: 'node',
  }),
});
