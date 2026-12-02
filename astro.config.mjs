// @ts-check
import { defineConfig, envField } from 'astro/config';
import node from '@astrojs/node';

// Pages are static; only /api/subscribe runs on the server.
// Swap the adapter (@astrojs/vercel, @astrojs/netlify, @astrojs/cloudflare) to match the host.
export default defineConfig({
  site: 'https://natekennedy.com',
  // Old WordPress archive URLs.
  redirects: {
    '/category/podcast': '/podcast',
    '/category/dailydose': '/articles',
    '/category/articles': '/articles',
  },
  adapter: node({ mode: 'standalone' }),
  env: {
    schema: {
      BEEHIIV_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      BEEHIIV_PUBLICATION_ID: envField.string({
        context: 'server',
        access: 'secret',
        default: 'pub_55827bfa-bea5-4428-b113-b55230a4e7b9',
      }),
    },
  },
});
