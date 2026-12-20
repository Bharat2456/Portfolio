import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Files that start with "_" (the templates) are ignored.
const projects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    summary: z.string(),
    status: z.enum(['live', 'beta', 'soon', 'localhost']),
    tech: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    thumbnail: image(),
    thumbnailAlt: z.string(),
    youtubeId: z.string().regex(/^([\w-]{11})?$/, 'Use only the 11-character video ID, not the full link').default(''),
    demoVideo: z.string().regex(/^(\/[\w./-]+\.(mp4|webm))?$/, 'Use a path like /projects/name/demo.mp4').default(''),
    demoPoster: image().optional(),
    ogImage: image().optional(),
    sampleNotice: z.string().default(''),
    disclaimer: z.string().default(''),
    credits: z.array(z.object({ name: z.string(), licence: z.string(), note: z.string() })).default([]),
    customPage: z.boolean().default(false), // true = the page is hand-made in public/projects/<name>/
    meta: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
    stats: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    demoNote: z.string().default(''),
    tourLead: z.string().default(''),
    tour: z.array(z.object({
      name: z.string(), title: z.string(), lead: z.string(),
      screens: z.array(z.object({
        file: image(), alt: z.string(), caption: z.string(), title: z.string(),
        why: z.string().default(''), what: z.string().default(''), chips: z.array(z.string()).default([]),
      })),
    })).default([]),
    architecture: z.array(z.object({ name: z.string(), note: z.string() })).default([]),
    architectureNote: z.string().default(''),
    decisions: z.array(z.object({ title: z.string(), text: z.string() })).default([]),
    nextSteps: z.array(z.string()).default([]),
    copyright: z.string().default(''),
    screenshots: z.array(z.object({ file: image(), alt: z.string(), caption: z.string() })).default([]),
    financeRelated: z.boolean().default(false),
    problem: z.string().default(''),
    audience: z.string().default(''),
    features: z.array(z.string()).default([]),
    howBuilt: z.string().default(''),
    learned: z.string().default(''),
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/posts' }),
  schema: z.object({ title: z.string(), date: z.coerce.date(), summary: z.string() }),
});

const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({ title: z.string(), updated: z.string() }),
});

export const collections = { projects, posts, legal };
