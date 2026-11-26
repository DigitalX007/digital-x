import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { allServices, serviceCategories } from '@/data/services';
import { icons, type IconName } from '@/lib/icons';
import { accentNames } from '@/lib/accents';

const serviceSlug = z.enum(allServices.map(({ service }) => service.slug) as [string, ...string[]]);
const categoryId = z.enum(serviceCategories.map((c) => c.id) as [string, ...string[]]);
const iconName = z.enum(Object.keys(icons) as [IconName, ...IconName[]]);
const accent = z.enum(accentNames);

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      publishDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      author: z.string().default('Digital X Team'),
      tags: z.array(z.string()).default([]),
      icon: iconName.default('quote'),
      accent: accent.default('blue'),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/case-studies' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Short title for the <title> tag (≤ 60 chars); the long `title` stays the H1. */
      seoTitle: z.string().max(60).optional(),
      client: z.string(),
      industry: z.string(),
      category: categoryId,
      services: z.array(serviceSlug).min(1),
      summary: z.string(),
      duration: z.string(),
      /** Team size shown on cards, e.g. "6 specialists" */
      team: z.string().optional(),
      results: z.array(z.object({ value: z.string(), label: z.string() })).min(1).max(4),
      publishDate: z.coerce.date(),
      icon: iconName,
      accent,
      cover: image().optional(),
      coverAlt: z.string().optional(),
      featured: z.boolean().default(false),
      order: z.number().default(0),
      /** Drafts are never published. Placeholder/example entries stay drafts until confirmed. */
      draft: z.boolean().default(false),
    }),
});

const portfolio = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/portfolio' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      client: z.string(),
      industry: z.string(),
      category: categoryId,
      services: z.array(serviceSlug).min(1),
      summary: z.string(),
      /** Headline result shown on cards, e.g. "+180% online revenue" */
      result: z.string(),
      year: z.number(),
      icon: iconName,
      accent,
      cover: image().optional(),
      coverAlt: z.string().optional(),
      caseStudy: reference('caseStudies').optional(),
      url: z.url().optional(),
      featured: z.boolean().default(false),
      order: z.number().default(0),
      /** Drafts are never published. Placeholder/example entries stay drafts until confirmed. */
      draft: z.boolean().default(false),
    }),
});

const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({
    title: z.string(),
    updatedDate: z.coerce.date(),
  }),
});

export const collections = { blog, caseStudies, portfolio, legal };
