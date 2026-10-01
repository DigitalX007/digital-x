import { getCollection, type CollectionEntry } from 'astro:content';
import { allServices, serviceCategories } from '@/data/services';

export type PortfolioEntry = CollectionEntry<'portfolio'>;
export type CaseStudyEntry = CollectionEntry<'caseStudies'>;
export type PostEntry = CollectionEntry<'blog'>;

const byOrder = (a: { data: { order: number } }, b: { data: { order: number } }) => a.data.order - b.data.order;

export async function getPortfolio() {
  return (await getCollection('portfolio')).sort(byOrder);
}

export async function getCaseStudies() {
  return (await getCollection('caseStudies')).sort(byOrder);
}

/** Published posts, newest first. Drafts are only shown in dev. */
export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf());
}

export function readingTime(body = ''): number {
  const words = body.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 220));
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

export function serviceTitle(slug: string): string {
  return allServices.find(({ service }) => service.slug === slug)?.service.title ?? slug;
}

export function categoryTitle(id: 'marketing' | 'technology'): string {
  return serviceCategories.find((c) => c.id === id)?.title ?? id;
}
