// @ts-check
import { defineConfig, envField } from 'astro/config';
import vercel from '@astrojs/vercel';

// Deployed on Vercel. Pages are static; only /api/subscribe runs as a Vercel function.
export default defineConfig({
  site: 'https://natekennedy.com',
  // Old WordPress archive URLs.
  redirects: {
    '/category/podcast': '/podcast',
    '/category/dailydose': '/articles',
    '/category/articles': '/articles',
  },
  adapter: vercel(),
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
