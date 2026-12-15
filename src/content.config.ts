import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const node = z.object({
  label: z.string(),
  detail: z.string().optional(),
  mine: z.boolean().default(false),
  pause: z.boolean().default(false),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      order: z.number(),
      name: z.string(),
      subtitle: z.string(),
      context: z.string(),
      teamSize: z.number(),
      summary: z.string(),
      myPart: z.string(),
      focus: z.array(z.string()),
      cardTags: z.array(z.string()),
      stack: z.array(z.string()),
      problem: z.string(),
      solution: z.string(),
      teamScope: z.string(),
      contributions: z.array(z.string()).min(1),
      diagram: z.object({
        caption: z.string(),
        // Each step is a single node, or several shown side by side.
        steps: z.array(z.union([node, z.object({ branches: z.array(node).min(2) })])),
      }),
      decisions: z.array(z.object({ title: z.string(), detail: z.string() })),
      outcomes: z.array(z.string()),
      note: z.string().optional(),
      links: z.array(z.object({ label: z.string(), url: z.url() })),
      screenshots: z.array(z.object({ src: image(), alt: z.string(), caption: z.string() })).default([]),
    }),
});

export const collections = { projects };
