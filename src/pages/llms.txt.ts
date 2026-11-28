/**
 * /llms.txt: rezumatul site-ului pentru asistenții AI (ChatGPT, Claude, Perplexity), după
 * propunerea de pe llmstxt.org. Se generează la build din aceleași date ca site-ul:
 * firma (config/site.ts), catalogul de servicii (i18n/servicii) și articolele de pe blog, deci nu
 * rămâne în urmă.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../config/site';
import { APPS } from '../data/aplicatii';
import { APPS_TEXT } from '../i18n/aplicatii';
import { PAGES } from '../i18n/domenii/catalog';
import { NICHES, NICHES_UI, SERVICES } from '../i18n/servicii';

export const prerender = true;

export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog', (p) => !p.data.draft)).sort(
    (a, b) => b.data.updatedAt.valueOf() - a.data.updatedAt.valueOf(),
  );
  const url = (path: string) => new URL(path, SITE.url).href;
  // „Firme din Brașov” → „firme din Brașov” (doar prima literă, ca numele proprii să rămână mari)
  const lcFirst = (s: string) => s.charAt(0).toLocaleLowerCase('ro') + s.slice(1);
  const pagesOf = (kinds: string[]) =>
    PAGES.filter((p) => kinds.includes(p.kind)).map(
      (p) => `- [${p.name}](${url(p.href)}): ${p.short}`,
    );
  const body = [
    `# ${SITE.name}`,
    '',
    `> Agenție de web design și marketing digital din ${SITE.city}, România. Site-uri de prezentare codate de la zero, magazine online pe Shopify sau WooCommerce, Google Ads, Facebook și Instagram Ads, social media, mentenanță și vizibilitate locală (Google Business Profile și ChatGPT). Lucrăm cu firme din toată țara.`,
    '',
    `Firma: ${SITE.legal.company}, CUI ${SITE.legal.cui}, ${SITE.legal.regCom}, ${SITE.legal.address}.`,
    `Contact: telefon ${SITE.phoneDisplay}, WhatsApp ${SITE.whatsapp}, email ${SITE.email}.`,
    'Plata: integral sau în 3 tranșe fără dobândă (avans, lansare, la 30 de zile). Bugetul de reclamă se plătește separat, direct în Google sau Meta.',
    '',
    '## Servicii',
    '',
    ...SERVICES.map((s) => `- [${s.name}](${url(s.href)}): ${s.short} Preț: ${s.from}.`),
    ...pagesOf(['service']),
    '',
    '## Aplicațiile noastre (în dezvoltare)',
    '',
    ...APPS.map(
      (a) =>
        `- [${a.name}](${url(`/portofoliu/${a.id}/`)}): ${APPS_TEXT[a.id].summary} Site: ${a.url}`,
    ),
    '',
    '## Site-uri pe domenii și orașe',
    '',
    ...NICHES.map((x) => `- [Site pentru ${lcFirst(x.name)}](${url(x.href)})`),
    ...pagesOf(['industry', 'place']),
    `- [${NICHES_UI.all.label}](${url(NICHES_UI.all.href)}): lista tuturor paginilor pe domenii și zone.`,
    '',
    '## Pagini utile',
    '',
    `- [Prețuri](${url('/preturi/')}): toate pachetele, cu prețuri publice.`,
    `- [Calculator de preț](${url('/calculator-pret-site/')}): alegi site-ul sau magazinul și serviciile lunare și vezi prețul, integral sau în 3 tranșe.`,
    `- [Despre noi](${url('/agentie-marketing-digital-sibiu/')}): cine suntem și cum lucrăm.`,
    `- [Portofoliu](${url('/portofoliu/')}): site-uri și magazine livrate, cu rezultatele raportate de clienți, plus aplicațiile noastre.`,
    `- [Contact](${url('/contact-agentie-web-design/')}): WhatsApp, telefon, email, adresă.`,
    `- [Blog](${url('/blog/')}): ghiduri practice, cu prețuri și pași concreți.`,
    `- [Test viteză site](${url('/test-viteza-site/')}): test gratuit, fără cont, cu scorul Google PageSpeed pe telefon sau calculator, Core Web Vitals și ce încetinește site-ul.`,
    '',
    '## Ghiduri de pe blog',
    '',
    ...posts.map((p) => `- [${p.data.title}](${url(`/${p.id}/`)}): ${p.data.excerpt}`),
    '',
    '## Optional',
    '',
    `- [Site în engleză](${url('/en/')})`,
    `- [Site în germană](${url('/de/')})`,
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
