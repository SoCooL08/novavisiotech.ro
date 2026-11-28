/**
 * Articolele de pe blog: câte un folder în src/content/blog/<adresa>/, cu index.mdx, cover.jpg și
 * graficele (fig-N.svg). Numele folderului e adresa articolului, la rădăcină, ca pe WordPress
 * (/cat-costa-un-site-in-romania/). Schema oprește build-ul dacă lipsește un câmp sau o categorie.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { BLOG_CATEGORY_IDS } from './i18n/blog';

const blog = defineCollection({
  loader: glob({
    pattern: '*/index.mdx',
    base: './src/content/blog',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: ({ image }) =>
    z.object({
      /** H1-ul articolului. */
      title: z.string(),
      /** Bucata din titlu scrisă în mentă (trebuie să existe exact așa în `title`). */
      highlight: z.string().optional(),
      /** Titlul din Google: sub 60 de caractere (fără „| Nova Visio Tech”, se adaugă singur). */
      seoTitle: z.string().max(60),
      /** Meta-descrierea: 110–160 de caractere. */
      description: z.string().min(100).max(160),
      /** Rezumatul de pe cardurile din /blog/. */
      excerpt: z.string(),
      /** Primul paragraf, mare, din antetul articolului. */
      lede: z.string(),
      /** Eticheta de deasupra titlului (ex. „Ghid de prețuri”). */
      kicker: z.string(),
      category: z.enum(BLOG_CATEGORY_IDS),
      publishedAt: z.coerce.date(),
      updatedAt: z.coerce.date(),
      cover: image(),
      coverAlt: z.string(),
      /** Serviciile din „Te putem ajuta” (id-uri din i18n/servicii). Lipsă = cele ale categoriei. */
      services: z.array(z.string()).optional(),
      draft: z.boolean().default(false),
    }),
});

/**
 * Traducerile articolelor: index.en.mdx / index.de.mdx, lângă original, în același folder (id-ul =
 * folderul = adresa românească). Au doar textele; tema, datele, coperta și serviciile vin din
 * original. Adresa tradusă: BLOG_SLUGS din i18n/config.ts.
 */
const translated = (locale: 'en' | 'de') =>
  defineCollection({
    loader: glob({
      pattern: `*/index.${locale}.mdx`,
      base: './src/content/blog',
      generateId: ({ entry }) => entry.split('/')[0],
    }),
    schema: z.object({
      title: z.string(),
      highlight: z.string().optional(),
      seoTitle: z.string().max(60),
      description: z.string().min(100).max(160),
      excerpt: z.string(),
      lede: z.string(),
      kicker: z.string(),
      coverAlt: z.string(),
    }),
  });

export const collections = { blog, blog_en: translated('en'), blog_de: translated('de') };
