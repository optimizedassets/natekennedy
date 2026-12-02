import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const podcast = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/podcast' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      excerpt: z.string().optional(),
      image: image().optional(),
      buzzsprout: z.object({ show: z.string(), episode: z.string() }).optional(),
    }),
});

const articles = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/articles' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      excerpt: z.string().optional(),
      image: image().optional(),
      // First URL segment, kept from the old site: /dailydose/<slug>, /marketing/<slug>, ...
      section: z.string(),
      category: z.string().optional(),
    }),
});

const legal = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/legal' }),
  schema: z.object({
    title: z.string(),
    updated: z.coerce.date().optional(),
  }),
});

export const collections = { podcast, articles, legal };
