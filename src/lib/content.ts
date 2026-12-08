import { getCollection, type CollectionEntry } from 'astro:content';
import categories from '../data/categories.json';
import tags from '../data/tags.json';

export type Article = CollectionEntry<'articles'>;
export async function allArticles(): Promise<Article[]> {
  const a = await getCollection('articles', (e) => !e.data.draft);
  return a.sort((x, y) => y.data.date.getTime() - x.data.date.getTime());
}
export const catName = (s: string) => categories.find((c) => c.slug === s)?.name ?? s;
export const tagName = (s: string) => tags.find((t) => t.slug === s)?.name ?? s;
export const fmtDate = (d: Date) => d.toLocaleDateString('en-CA', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const url = (a: Article) => `/${a.id}/`;
export const firstCat = (a: Article) => a.data.categories.find((c) => c !== 'uncategorized') ?? a.data.categories[0];
export async function authorName(slug: string) {
  const all = await getCollection('authors');
  return all.find((a) => a.id === slug)?.data.name ?? slug;
}
export async function authorMap() {
  const all = await getCollection('authors');
  return Object.fromEntries(all.map((a) => [a.id, a.data.name]));
}
