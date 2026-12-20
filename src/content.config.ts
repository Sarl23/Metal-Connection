import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    summary: z.string(),
    audience: z.string(),
    format: z.string(),
    includes: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { services };
