import rss from '@astrojs/rss';
import { allArticles } from '../lib/content';
import site from '../data/site.json';
export async function GET(context: any) {
  const items = (await allArticles()).slice(0, 30).map((a) => ({ title: a.data.title, pubDate: a.data.date, description: a.data.excerpt, link: `/${a.id}/` }));
  return rss({ title: site.name, description: site.tagline, site: context.site, items, trailingSlash: true });
}
