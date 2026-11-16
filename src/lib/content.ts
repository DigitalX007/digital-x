import { getCollection, type CollectionEntry } from 'astro:content';
import { allServices, serviceCategories } from '@/data/services';
import { testimonials } from '@/data/testimonials';
import { headerNav, mainNav, navMenus, type ContentSection, type NavLink, type NavMenuItem } from '@/data/navigation';

export type PortfolioEntry = CollectionEntry<'portfolio'>;
export type CaseStudyEntry = CollectionEntry<'caseStudies'>;
export type PostEntry = CollectionEntry<'blog'>;

const byOrder = (a: { data: { order: number } }, b: { data: { order: number } }) => a.data.order - b.data.order;

/** Published portfolio items (drafts are never shown, not even in dev). */
export async function getPortfolio() {
  return (await getCollection('portfolio', ({ data }) => !data.draft)).sort(byOrder);
}

/** Published case studies (drafts are never shown, not even in dev). */
export async function getCaseStudies() {
  return (await getCollection('caseStudies', ({ data }) => !data.draft)).sort(byOrder);
}

/** Whether a proof section (portfolio, case studies, testimonials) has published content yet. */
export async function hasContent(section: ContentSection): Promise<boolean> {
  if (section === 'testimonials') return testimonials.length > 0;
  return (section === 'portfolio' ? await getPortfolio() : await getCaseStudies()).length > 0;
}

/** Main navigation without links to sections that have nothing published yet. */
export async function getMainNav(): Promise<NavLink[]> {
  const visible = await Promise.all(mainNav.map((link) => (link.requires ? hasContent(link.requires) : true)));
  return mainNav.filter((_, i) => visible[i]);
}

/** Header navigation with each dropdown's items filtered to sections that have content. */
export async function getHeaderNav() {
  const keep = async (items: NavMenuItem[]) => {
    const visible = await Promise.all(items.map((i) => (i.requires ? hasContent(i.requires) : true)));
    return items.filter((_, i) => visible[i]);
  };
  const menus = { work: await keep(navMenus.work.items), company: await keep(navMenus.company.items) };
  // A group whose dropdown would be empty is dropped.
  const items = headerNav.filter((item) => item.menu !== 'work' || menus.work.length > 0);
  return { items, menus };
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

export function categoryTitle(id: string): string {
  return serviceCategories.find((c) => c.id === id)?.title ?? id;
}
