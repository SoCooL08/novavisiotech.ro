/**
 * Indexul căutării rapide (Ctrl+K) într-o limbă. Se face la build din aceleași date ca site-ul
 * (catalogul de servicii, unelte și domenii, pachetele de pe pagina de prețuri, studiile de caz,
 * blogul), deci nu rămâne în urmă. Rutele: src/pages/cautare.json.ts, en/cautare.json.ts,
 * de/cautare.json.ts. În EN/DE intră doar paginile traduse (au adresă în ROUTES / BLOG_SLUGS).
 */
import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';
import { APPS } from '../data/aplicatii';
import { ALL_CLIENTS } from '../data/clients';
import { appsIn } from '../i18n/aplicatii.limbi';
import { categoryLabel } from '../i18n/blog';
import { SEARCH_KINDS, type SearchEntry, type SearchIndex, type SearchKind } from '../i18n/cautare';
import { indexTexts } from '../i18n/cautare-index';
import { articlePaths, pathIn, type Locale } from '../i18n/config';
import { hubLinkIn, pagesIn } from '../i18n/domenii/catalog-limbi';
import { casesIn, tagLabelsIn } from '../i18n/portofoliu.limbi';
import { pricing } from '../i18n/pricing';
import { catalogUi, nichesIn, servicesIn, toolsIn } from '../i18n/servicii/catalog-limbi';
import { articlesIn, newestFirst } from './articole';

const group = (kind: SearchKind) => SEARCH_KINDS.indexOf(kind);

/** Miniatura din rândul unui rezultat: pătrat de 44 px (x2), tăiat de sus, ~2–4 KB în WebP. */
const thumb = async (src: ImageMetadata) =>
  (await getImage({ src, width: 88, height: 88, fit: 'cover', position: 'top', format: 'webp' }))
    .src;

/** „Site-uri pentru” + numele domeniului; germana își păstrează majuscula substantivelor. */
const lowerFirst = (s: string, locale: Locale) =>
  locale === 'de' ? s : s.charAt(0).toLocaleLowerCase(locale) + s.slice(1);

export async function searchIndex(locale: Locale): Promise<SearchIndex> {
  const tx = indexTexts(locale);
  const items: SearchEntry[] = [];
  const need = (key: Parameters<typeof pathIn>[0]) => {
    const href = pathIn(key, locale);
    if (!href) throw new Error(`Căutare (${locale}): pagina „${key}” nu are adresă în ROUTES`);
    return href;
  };

  for (const x of toolsIn(locale))
    items.push({ g: group('tool'), t: x.name, d: x.short, u: x.href, m: tx.free });

  for (const s of servicesIn(locale))
    items.push({ g: group('service'), t: s.name, d: s.short, u: s.href, m: s.from });

  // fiecare pachet duce la grupa lui de pe pagina de prețuri; caracteristicile ajută la căutare
  const pricingHref = need('pricing');
  for (const g of pricing(locale).groups)
    for (const p of g.plans)
      items.push({
        g: group('plan'),
        t: p.name,
        d: `${g.eyebrow} · ${p.features.slice(0, 2).join(', ')}`,
        u: `${pricingHref}#${g.id}`,
        m: p.per ? `${p.price} ${p.per}` : p.price,
        k: [g.eyebrow, p.tech, p.note, ...p.features].filter(Boolean).join(' '),
      });

  const nichesTitle = catalogUi(locale).nichesTitle;
  for (const n of nichesIn(locale))
    items.push({
      g: group('niche'),
      t: n.name,
      d: `${nichesTitle} ${lowerFirst(n.name, locale)}`,
      u: n.href,
      k: `${tx.nicheBase} ${tx.nicheWords[n.id] ?? ''}`,
    });

  // paginile din domenii/catalog.ts: serviciile mai precise lângă servicii, restul lângă domenii
  for (const p of pagesIn(locale))
    items.push({
      g: group(p.kind === 'service' ? 'service' : 'niche'),
      t: p.name,
      d: p.short,
      u: p.href,
      k: `${tx.nicheBase} ${locale === 'ro' ? (p.words ?? '') : ''}`,
    });

  const hub = hubLinkIn(locale);
  if (hub) items.push({ g: group('niche'), t: hub.label, d: tx.hub.d, u: hub.href, k: tx.hub.k });

  const portfolio = need('portfolio');
  const cases = casesIn(locale);
  const tags = tagLabelsIn(locale);
  for (const c of ALL_CLIENTS) {
    const cs = cases[c.id];
    if (!cs) continue;
    items.push({
      g: group('case'),
      t: c.name,
      d: `${cs.industry} · ${cs.location}`,
      u: `${portfolio}${c.id}/`,
      m: c.metric,
      // tipul proiectului din clients.ts e doar în română
      k: [locale === 'ro' ? c.type : '', c.domain, ...c.tags.map((tag) => tags[tag] ?? tag)].join(
        ' ',
      ),
      i: await thumb(c.desktop),
      c: c.accent,
    });
  }

  // aplicațiile proprii, în același grup cu proiectele (aceleași adrese: /portofoliu/<id>/)
  const apps = appsIn(locale);
  for (const a of APPS)
    items.push({
      g: group('case'),
      t: a.name,
      d: `${apps[a.id].tagline} · ${apps[a.id].status}`,
      u: `${portfolio}${a.id}/`,
      k: [a.domain, apps[a.id].pitch].join(' '),
      i: await thumb(a.screens[0]),
      c: a.accent,
    });

  for (const p of newestFirst(await articlesIn(locale))) {
    const u = articlePaths(p.id)[locale];
    if (!u) continue;
    items.push({
      g: group('post'),
      t: p.data.title,
      d: p.data.excerpt,
      u,
      m: categoryLabel(p.data.category, locale),
      // adresa are des cuvântul căutat („…-este-lent”), titlul nu
      k: [u.split('/').at(-2)?.replace(/-/g, ' '), p.data.kicker, p.data.description].join(' '),
      i: await thumb(p.data.cover),
    });
  }

  for (const { key, ...p } of tx.pages) items.push({ g: group('page'), u: need(key), ...p });

  const suggestions = tx.suggestions.map(need);
  for (const u of suggestions)
    if (!items.some((i) => i.u === u))
      throw new Error(`Căutare (${locale}): sugestia ${u} nu e în index`);

  return {
    groups: SEARCH_KINDS.map((k) => tx.groups[k]),
    kinds: SEARCH_KINDS,
    suggestions,
    items,
  };
}

export const searchResponse = async (locale: Locale) =>
  new Response(JSON.stringify(await searchIndex(locale)), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
