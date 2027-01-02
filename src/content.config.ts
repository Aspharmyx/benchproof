import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const cases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cases' }),
  schema: z.object({
    title: z.string(),
    shortTitle: z.string(),
    subtitle: z.string(),
    journal: z.string(),
    year: z.number(),
    retractionDate: z.string(),
    citations: z.string(),
    doi: z.string(),
    retractionDoi: z.string().optional(),
    category: z.enum(['Figure Forensics', 'Citation Integrity', 'Statistical Audit', 'AI & Peer Review']),
    defectType: z.string(),
    keyMetric: z.string(),
    videoNumber: z.string(),
    toolSlug: z.string(),
    toolLabel: z.string(),
    summary: z.string(),
    featured: z.boolean().default(true),
    publishDate: z.string(),
    inlineWidget: z.enum(['blot-splice-scanner']).optional(),
    ogImage: z.string().optional(),
  }),
});

export const collections = { cases };
