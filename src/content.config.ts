import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const docs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/docs', retainBody: true }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    status: z.enum(['Implemented', 'Proposal', 'Planned', 'Experimental']),
    section: z.string(),
  }),
});
export const collections = { docs };
