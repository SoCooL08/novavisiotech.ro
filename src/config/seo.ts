/** Date structurate (JSON-LD) folosite de mai multe pagini. */
import type { Crumb, Plan } from '../i18n/types';
import { SITE } from './site';

/** Firma, definită o singură dată în Base.astro; celelalte scheme trimit la ea prin @id. */
export const ORG_ID = `${SITE.url}/#organization`;

/** „de la 1.900 €” → 1900; „129 €” → 129. Fără cifră → undefined. */
const priceOf = (text: string) => {
  const m = text.replace(/\./g, '').match(/\d+/);
  return m ? Number(m[0]) : undefined;
};

/**
 * Un serviciu, cu pachetele lui ca oferte (aceleași prețuri ca pe /preturi/).
 * Abonamentele lunare primesc unitatea „MON”, ca Google să nu le citească drept preț pe proiect.
 */
export const serviceSchema = (s: {
  name: string;
  type: string;
  description: string;
  url: string;
  plans?: Plan[];
}) => {
  const offers = (s.plans ?? [])
    .map((p) => ({ plan: p, price: priceOf(p.price) }))
    .filter((o) => o.price !== undefined)
    .map(({ plan, price }) => ({
      '@type': 'Offer',
      name: plan.name,
      priceCurrency: 'EUR',
      price,
      ...(plan.per && {
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price,
          priceCurrency: 'EUR',
          unitCode: 'MON',
        },
      }),
    }));
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.name,
    serviceType: s.type,
    description: s.description,
    url: new URL(s.url, SITE.url).href,
    provider: { '@id': ORG_ID },
    areaServed: [
      { '@type': 'City', name: 'Sibiu' },
      { '@type': 'Country', name: 'România' },
    ],
    ...(offers.length > 0 && { offers }),
  };
};

export const breadcrumbSchema = (crumbs: Crumb[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.label,
    item: new URL(c.href, SITE.url).href,
  })),
});

export const faqSchema = (items: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});
