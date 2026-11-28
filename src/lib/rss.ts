/**
 * Fluxul RSS al blogului într-o limbă, pentru cititoare RSS și agregatoare: /rss.xml (română; vechea
 * adresă /feed/ de pe WordPress are 301 spre el, în public/_redirects), /en/rss.xml, /de/rss.xml.
 * În EN/DE intră doar articolele traduse.
 */
import rss from '@astrojs/rss';
import { SITE } from '../config/site';
import { blogIn, categoryLabel } from '../i18n/blog';
import { articlePaths, LOCALE_META, type Locale } from '../i18n/config';
import { articlesIn } from './articole';

export async function blogRss(locale: Locale) {
  const BLOG = blogIn(locale);
  const posts = (await articlesIn(locale)).sort(
    (a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf(),
  );
  return rss({
    title: BLOG.rssTitle,
    description: BLOG.rssDescription,
    site: SITE.url,
    trailingSlash: true,
    customData: `<language>${LOCALE_META[locale].html}</language>`,
    items: posts.flatMap((p) => {
      const link = articlePaths(p.id)[locale];
      if (!link) return [];
      return [
        {
          title: p.data.title,
          link,
          description: p.data.excerpt,
          pubDate: p.data.publishedAt,
          categories: [categoryLabel(p.data.category, locale)],
          author: `${SITE.email} (${BLOG.article.author.name})`,
        },
      ];
    }),
  });
}
