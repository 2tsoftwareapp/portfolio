import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { seo } from '../lib/config';
import { getLangFromId, stripLangFromId } from '../lib/i18n';

export async function GET(context) {
  const posts = await getCollection('blog', ({ data, id }) => {
    return data.published === true && getLangFromId(id) === 'en';
  });

  return rss({
    title: seo.title,
    description: seo.description,
    site: context.site,
    items: posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf()).map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.description,
      link: `/blog/${stripLangFromId(post.id)}/`,
    })),
    customData: `<language>en-us</language>`,
  });
}
