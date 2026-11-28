/**
 * Articolele blogului în limba cerută. Româna: colecția `blog`. Engleza și germana: textele din
 * `blog_en` / `blog_de` (index.en.mdx, index.de.mdx), peste datele originalului (tema, datele,
 * coperta, serviciile). Un articol apare într-o limbă doar dacă are și fișierul, și adresa în
 * `BLOG_SLUGS` (i18n/config.ts); build-ul se oprește dacă are doar una dintre ele.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { BLOG_SLUGS, type Locale, type OtherLocale } from '../i18n/config';

export type Article = CollectionEntry<'blog'> & {
  /** Intrarea de randat: traducerea (EN/DE) sau originalul. */
  source: CollectionEntry<'blog'> | CollectionEntry<'blog_en'> | CollectionEntry<'blog_de'>;
};

const collection = (locale: OtherLocale) => (locale === 'en' ? 'blog_en' : 'blog_de');

export async function articlesIn(locale: Locale): Promise<Article[]> {
  const originals = await getCollection('blog', (p) => !p.data.draft);
  if (locale === 'ro') return originals.map((post) => ({ ...post, source: post }));
  const translations = await getCollection(collection(locale));
  for (const t of translations) {
    if (!originals.some((p) => p.id === t.id))
      throw new Error(
        `Traducerea ${locale} a articolului „${t.id}” nu are original în src/content/blog`,
      );
    if (!BLOG_SLUGS[t.id]?.[locale])
      throw new Error(`Articolul „${t.id}” are text în ${locale}, dar nu are adresă în BLOG_SLUGS`);
  }
  for (const [id, slugs] of Object.entries(BLOG_SLUGS)) {
    if (slugs[locale] && !translations.some((t) => t.id === id))
      throw new Error(
        `BLOG_SLUGS dă adresa ${locale} pentru „${id}”, dar lipsește index.${locale}.mdx`,
      );
  }
  return originals.flatMap((post) => {
    const tr = translations.find((t) => t.id === post.id);
    if (!tr) return [];
    return [{ ...post, data: { ...post.data, ...tr.data }, body: tr.body, source: tr }];
  });
}

/** Cele mai noi primele (data actualizării, apoi a publicării). */
export const newestFirst = <T extends { data: { updatedAt: Date; publishedAt: Date } }>(
  posts: T[],
) =>
  [...posts].sort(
    (a, b) =>
      b.data.updatedAt.valueOf() - a.data.updatedAt.valueOf() ||
      b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf(),
  );
