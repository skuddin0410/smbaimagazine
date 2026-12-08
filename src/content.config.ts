import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: z.string(),
    categories: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    image: z.string().optional().default(''),
    imageAlt: z.string().optional().default(''),
    excerpt: z.string().optional().default(''),
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
    podcast: z.string().optional(),
    youtube: z.array(z.string()).optional(),
    draft: z.boolean().optional().default(false),
    legacyId: z.number().optional(),
  }),
});
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({ title: z.string(), heading: z.string().optional(), issuu: z.string().optional(), youtube: z.array(z.string()).optional(), seoDescription: z.string().optional() }),
});
const authors = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/authors' }),
  schema: z.object({ name: z.string(), role: z.string().optional(), photo: z.string().optional() }),
});
const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: z.object({ title: z.string(), date: z.coerce.date(), endDate: z.coerce.date().optional(), location: z.string(), link: z.string().optional(), image: z.string().optional() }),
});
export const collections = { articles, pages, authors, events };
