import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const externalToolSchema = z.object({
  name: z.string(),
  url: z.string().url(),
  tag: z.string(),
  desc: z.string(),
  accent: z.enum(['cyan', 'emerald', 'amber', 'red', 'gold']).optional(),
});

const docs = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/docs' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    seoTitle: z.string().optional(),
    datePublished: z.string().optional(),
    section: z.string().optional(),
    theme: z.enum(['cyan', 'emerald', 'amber', 'red', 'gold']).default('cyan'),
    order: z.number().optional(),
    status: z.enum(['complete', 'draft', 'styleguide']).default('draft'),
    banner: z.string().optional(),
    bannerAlt: z.string().optional(),
    readingTime: z.string().optional(),
    difficulty: z.string().optional(),
    tldr: z
      .object({
        goal: z.string(),
        keyAction: z.string(),
        avoid: z.string(),
      })
      .optional(),
    externalTools: z.array(externalToolSchema).optional(),
  }),
});

export const collections = { docs };
