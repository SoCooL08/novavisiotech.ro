/**
 * Registrul paginilor traduse: din el se fac rutele /en/… și /de/… (src/pages/{en,de}/[...slug].astro).
 *
 * O pagină există într-o limbă când are adresă în ROUTES (i18n/config.ts). Paginile din blocuri
 * (servicii, domenii, „Despre”, contact, portofoliu) au aici textele pe limbă; restul au componenta
 * lor, care își ia singură textele după limbă (ex. prețurile din i18n/pricing.ts). Build-ul se oprește
 * dacă o pagină are adresă fără texte, texte fără adresă sau o traducere cu altă structură ori alte
 * cifre decât originalul (i18n/parity.ts).
 *
 * Pagină nouă în 3 limbi: AGENTS.md → „Limbi (i18n)”.
 */
import { BLOG_SLUGS, ROUTES, type Locale, type OtherLocale, type RouteKey } from './config';
import { assertParity } from './parity';
import type { BlockPage } from './types';
import { serviceAuto } from './domenii/service-auto';
import { serviceAutoDe } from './domenii/service-auto.de';
import { serviceAutoEn } from './domenii/service-auto.en';
import { pensiune } from './domenii/pensiune';
import { pensiuneDe } from './domenii/pensiune.de';
import { pensiuneEn } from './domenii/pensiune.en';
import { restaurant } from './domenii/restaurant';
import { restaurantDe } from './domenii/restaurant.de';
import { restaurantEn } from './domenii/restaurant.en';
import { beauty } from './domenii/beauty';
import { beautyDe } from './domenii/beauty.de';
import { beautyEn } from './domenii/beauty.en';
import { stomatologic } from './domenii/stomatologic';
import { stomatologicDe } from './domenii/stomatologic.de';
import { stomatologicEn } from './domenii/stomatologic.en';
import { productie } from './domenii/productie';
import { productieDe } from './domenii/productie.de';
import { productieEn } from './domenii/productie.en';
import { brasov } from './domenii/brasov';
import { brasovDe } from './domenii/brasov.de';
import { brasovEn } from './domenii/brasov.en';
import { romania } from './domenii/romania';
import { romaniaDe } from './domenii/romania.de';
import { romaniaEn } from './domenii/romania.en';
import { contact } from './servicii/contact';
import { contactDe } from './servicii/contact.de';
import { contactEn } from './servicii/contact.en';
import { despre } from './servicii/despre';
import { despreDe } from './servicii/despre.de';
import { despreEn } from './servicii/despre.en';
import { aplicatiiServiciu } from './servicii/aplicatii';
import { aplicatiiServiciuDe } from './servicii/aplicatii.de';
import { aplicatiiServiciuEn } from './servicii/aplicatii.en';
import { vizibilLocal } from './servicii/vizibil-local';
import { vizibilLocalDe } from './servicii/vizibil-local.de';
import { vizibilLocalEn } from './servicii/vizibil-local.en';
import { mentenanta } from './servicii/mentenanta';
import { mentenantaDe } from './servicii/mentenanta.de';
import { mentenantaEn } from './servicii/mentenanta.en';
import { socialMedia } from './servicii/social-media';
import { socialMediaDe } from './servicii/social-media.de';
import { socialMediaEn } from './servicii/social-media.en';
import { metaAds } from './servicii/meta-ads';
import { metaAdsDe } from './servicii/meta-ads.de';
import { metaAdsEn } from './servicii/meta-ads.en';
import { googleAds } from './servicii/google-ads';
import { googleAdsDe } from './servicii/google-ads.de';
import { googleAdsEn } from './servicii/google-ads.en';
import { magazin } from './servicii/magazin';
import { magazinDe } from './servicii/magazin.de';
import { magazinEn } from './servicii/magazin.en';
import { portofoliu } from './portofoliu';
import { portofoliuDe } from './portofoliu.de';
import { portofoliuEn } from './portofoliu.en';
import { CASE_IDS } from './portofoliu.limbi';
import { APP_IDS } from '../data/aplicatii';
import { optimizareSeo } from './servicii/optimizare-seo';
import { optimizareSeoDe } from './servicii/optimizare-seo.de';
import { optimizareSeoEn } from './servicii/optimizare-seo.en';
import { refacereSite } from './servicii/refacere-site';
import { refacereSiteDe } from './servicii/refacere-site.de';
import { refacereSiteEn } from './servicii/refacere-site.en';
import { landingPage } from './servicii/landing-page';
import { landingPageDe } from './servicii/landing-page.de';
import { landingPageEn } from './servicii/landing-page.en';
import { shopify } from './servicii/shopify';
import { shopifyDe } from './servicii/shopify.de';
import { shopifyEn } from './servicii/shopify.en';
import { woocommerce } from './servicii/woocommerce';
import { woocommerceDe } from './servicii/woocommerce.de';
import { woocommerceEn } from './servicii/woocommerce.en';
import { abonament } from './servicii/abonament';
import { abonamentDe } from './servicii/abonament.de';
import { abonamentEn } from './servicii/abonament.en';
import { multilingv } from './servicii/multilingv';
import { multilingvDe } from './servicii/multilingv.de';
import { multilingvEn } from './servicii/multilingv.en';
import { judetulSibiu } from './domenii/judetul-sibiu';
import { judetulSibiuDe } from './domenii/judetul-sibiu.de';
import { judetulSibiuEn } from './domenii/judetul-sibiu.en';
import { avocati } from './domenii/avocati';
import { avocatiDe } from './domenii/avocati.de';
import { avocatiEn } from './domenii/avocati.en';
import { clinica } from './domenii/clinica';
import { clinicaDe } from './domenii/clinica.de';
import { clinicaEn } from './domenii/clinica.en';
import { imobiliare } from './domenii/imobiliare';
import { imobiliareDe } from './domenii/imobiliare.de';
import { imobiliareEn } from './domenii/imobiliare.en';
import { constructii } from './domenii/constructii';
import { constructiiDe } from './domenii/constructii.de';
import { constructiiEn } from './domenii/constructii.en';
import { arhitect } from './domenii/arhitect';
import { arhitectDe } from './domenii/arhitect.de';
import { arhitectEn } from './domenii/arhitect.en';
import { contabilitate } from './domenii/contabilitate';
import { contabilitateDe } from './domenii/contabilitate.de';
import { contabilitateEn } from './domenii/contabilitate.en';
import { hotel } from './domenii/hotel';
import { hotelDe } from './domenii/hotel.de';
import { hotelEn } from './domenii/hotel.en';
import { cofetarie } from './domenii/cofetarie';
import { cofetarieDe } from './domenii/cofetarie.de';
import { cofetarieEn } from './domenii/cofetarie.en';
import { fitness } from './domenii/fitness';
import { fitnessDe } from './domenii/fitness.de';
import { fitnessEn } from './domenii/fitness.en';
import { startup } from './domenii/startup';
import { startupDe } from './domenii/startup.de';
import { startupEn } from './domenii/startup.en';
import { transport } from './domenii/transport';
import { transportDe } from './domenii/transport.de';
import { transportEn } from './domenii/transport.en';
import { gradinita } from './domenii/gradinita';
import { gradinitaDe } from './domenii/gradinita.de';
import { gradinitaEn } from './domenii/gradinita.en';
import { fotograf } from './domenii/fotograf';
import { fotografDe } from './domenii/fotograf.de';
import { fotografEn } from './domenii/fotograf.en';
import { meseriasi } from './domenii/meseriasi';
import { meseriasiDe } from './domenii/meseriasi.de';
import { meseriasiEn } from './domenii/meseriasi.en';
import { hub, hubDe, hubEn } from './domenii/hub';
import { webDesign } from './servicii/web-design';
import { webDesignDe } from './servicii/web-design.de';
import { webDesignEn } from './servicii/web-design.en';

/** Paginile cu layout propriu, desenate de o componentă care citește limba din adresă. */
export const CUSTOM_PAGES = [
  'pricing',
  'legal',
  'calculator',
  'viteza',
  'qr',
  'domeniu',
  'audit',
  'buget',
  'programare',
  'status',
  'laborator',
  'fondator',
  'portal',
  'blog',
] as const satisfies readonly RouteKey[];
type CustomKey = (typeof CUSTOM_PAGES)[number];

type Translations = { ro: BlockPage } & Partial<Record<OtherLocale, BlockPage>>;

/**
 * Paginile din blocuri, cu originalul român și traducerile. Câmpurile care pot lipsi intenționat
 * dintr-o traducere (ex. un link spre o pagină încă netradusă) se trec în `ignore`, ca la parity.
 */
const BLOCK_PAGES: Partial<Record<RouteKey, Translations & { ignore?: string[] }>> = {
  contact: { ro: contact, en: contactEn, de: contactDe },
  about: { ro: despre, en: despreEn, de: despreDe },
  'vizibil-local': { ro: vizibilLocal, en: vizibilLocalEn, de: vizibilLocalDe },
  aplicatii: { ro: aplicatiiServiciu, en: aplicatiiServiciuEn, de: aplicatiiServiciuDe },
  mentenanta: { ro: mentenanta, en: mentenantaEn, de: mentenantaDe },
  'social-media': { ro: socialMedia, en: socialMediaEn, de: socialMediaDe },
  'meta-ads': { ro: metaAds, en: metaAdsEn, de: metaAdsDe },
  'google-ads': { ro: googleAds, en: googleAdsEn, de: googleAdsDe },
  magazin: { ro: magazin, en: magazinEn, de: magazinDe },
  'web-design': { ro: webDesign, en: webDesignEn, de: webDesignDe },
  'service-auto': { ro: serviceAuto, en: serviceAutoEn, de: serviceAutoDe },
  pensiune: { ro: pensiune, en: pensiuneEn, de: pensiuneDe },
  restaurant: { ro: restaurant, en: restaurantEn, de: restaurantDe },
  beauty: { ro: beauty, en: beautyEn, de: beautyDe },
  stomatologic: { ro: stomatologic, en: stomatologicEn, de: stomatologicDe },
  productie: { ro: productie, en: productieEn, de: productieDe },
  brasov: { ro: brasov, en: brasovEn, de: brasovDe },
  romania: { ro: romania, en: romaniaEn, de: romaniaDe },
  portfolio: { ro: portofoliu, en: portofoliuEn, de: portofoliuDe },
  'optimizare-seo': { ro: optimizareSeo, en: optimizareSeoEn, de: optimizareSeoDe },
  'refacere-site': { ro: refacereSite, en: refacereSiteEn, de: refacereSiteDe },
  'landing-page': { ro: landingPage, en: landingPageEn, de: landingPageDe },
  shopify: { ro: shopify, en: shopifyEn, de: shopifyDe },
  woocommerce: { ro: woocommerce, en: woocommerceEn, de: woocommerceDe },
  abonament: { ro: abonament, en: abonamentEn, de: abonamentDe },
  multilingv: { ro: multilingv, en: multilingvEn, de: multilingvDe },
  'judetul-sibiu': { ro: judetulSibiu, en: judetulSibiuEn, de: judetulSibiuDe },
  avocati: { ro: avocati, en: avocatiEn, de: avocatiDe },
  clinica: { ro: clinica, en: clinicaEn, de: clinicaDe },
  imobiliare: { ro: imobiliare, en: imobiliareEn, de: imobiliareDe },
  constructii: { ro: constructii, en: constructiiEn, de: constructiiDe },
  arhitect: { ro: arhitect, en: arhitectEn, de: arhitectDe },
  contabilitate: { ro: contabilitate, en: contabilitateEn, de: contabilitateDe },
  hotel: { ro: hotel, en: hotelEn, de: hotelDe },
  cofetarie: { ro: cofetarie, en: cofetarieEn, de: cofetarieDe },
  fitness: { ro: fitness, en: fitnessEn, de: fitnessDe },
  startup: { ro: startup, en: startupEn, de: startupDe },
  transport: { ro: transport, en: transportEn, de: transportDe },
  gradinita: { ro: gradinita, en: gradinitaEn, de: gradinitaDe },
  fotograf: { ro: fotograf, en: fotografEn, de: fotografDe },
  meseriasi: { ro: meseriasi, en: meseriasiEn, de: meseriasiDe },
  hub: { ro: hub, en: hubEn, de: hubDe },
};

// fiecare traducere are aceeași structură și aceleași cifre ca originalul
for (const [key, page] of Object.entries(BLOCK_PAGES)) {
  for (const l of ['en', 'de'] as const) {
    const tr = page?.[l];
    if (page && tr) assertParity(page.ro, tr, l, key, page.ignore);
  }
}

const isCustom = (key: RouteKey): key is CustomKey =>
  (CUSTOM_PAGES as readonly string[]).includes(key);

/** Textele unei pagini din blocuri, în limba cerută. */
export const blockPage = (key: RouteKey, locale: Locale): BlockPage | undefined =>
  BLOCK_PAGES[key]?.[locale];

/**
 * `caseId`: studiul de caz de sub pagina `portfolio` (/en/portfolio/<id>/); `articleId`: articolul de
 * sub `blog` (/en/blog/<adresa-tradusă>/), după adresa românească.
 */
export type LocalizedProps = { key: RouteKey; caseId?: string; articleId?: string };

/** Rutele unei limbi: fiecare pagină din ROUTES cu adresă în limba asta (fără prima pagină). */
export function localizedPaths(locale: OtherLocale) {
  const prefix = `/${locale}/`;
  return (Object.keys(ROUTES) as RouteKey[]).flatMap((key) => {
    const path = ROUTES[key][locale];
    const has = isCustom(key) || blockPage(key, locale) !== undefined;
    if (key === 'home') return [];
    if (!path) {
      if (BLOCK_PAGES[key]?.[locale])
        throw new Error(`Pagina „${key}” are text în ${locale}, dar nu are adresă în ROUTES`);
      return [];
    }
    if (!has)
      throw new Error(`Pagina „${key}” are adresă în ${locale} (${path}), dar nu are texte`);
    if (!path.startsWith(prefix) || !path.endsWith('/'))
      throw new Error(`Adresa ${path} trebuie să înceapă cu ${prefix} și să se termine cu /`);
    const slug = path.slice(prefix.length, -1);
    const pages: { params: { slug: string }; props: LocalizedProps }[] = [
      { params: { slug }, props: { key } },
    ];
    // studiile de caz stau sub pagina-mamă: /en/portfolio/<id>/
    if (key === 'portfolio')
      for (const id of [...CASE_IDS, ...APP_IDS])
        pages.push({ params: { slug: `${slug}/${id}` }, props: { key, caseId: id } });
    if (key === 'blog')
      for (const [id, slugs] of Object.entries(BLOG_SLUGS)) {
        const article = slugs[locale];
        if (article)
          pages.push({ params: { slug: `${slug}/${article}` }, props: { key, articleId: id } });
      }
    return pages;
  });
}

/**
 * Grupul de rută al unei pagini traduse. Fiecare componentă de pagină are fișierul ei de rută în
 * src/pages/en/ și src/pages/de/ ([...slug].astro = paginile din blocuri, [...laborator].astro etc.):
 * cu `inlineStylesheets: 'always'`, CSS-ul unei rute intră în fiecare pagină a ei, iar când o singură
 * rută importa toate componentele, fiecare pagină EN/DE purta ~237 KB de CSS (RO: ~58 KB; 27 nov 2026).
 */
export type LocalizedGroup = CustomKey | 'block' | 'case';

const groupOf = ({ key, caseId }: LocalizedProps): LocalizedGroup =>
  caseId ? 'case' : isCustom(key) ? key : 'block';

/** Rutele unei limbi dintr-un singur grup, cu parametrul numit ca în numele fișierului de rută. */
export function localizedPathsIn(locale: OtherLocale, group: LocalizedGroup, param: string) {
  return localizedPaths(locale)
    .filter((p) => groupOf(p.props) === group)
    .map((p) => ({ params: { [param]: p.params.slug }, props: p.props }));
}
