import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import site from '../../data/site.json';

export async function GET(context: any) {
  const posts = (await getCollection('news')).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
  return rss({
    title: `${site.name} — News & offers`,
    description: 'New domain names, price drops and offers.',
    site: context.site,
    items: posts.map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: `/news/${p.id}/` })),
  });
}
