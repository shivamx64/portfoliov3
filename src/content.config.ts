import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(),
    year: z.string(),
    role: z.string(),
    timeline: z.string(),
    status: z.string(),
    stack: z.array(z.string()),
    links: z
      .array(
        z.object({
          label: z.string(),
          href: z.string(),
          external: z.boolean().optional(),
        }),
      )
      .default([]),
    visual: z.enum(['streamix', 'secure', 'open-source']),
    order: z.number(),
  }),
});

export const collections = { projects };
