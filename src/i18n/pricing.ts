/**
 * Pagina /preturi/ (/en/pricing/, /de/preise/) și sursa tuturor prețurilor de pe site.
 * Prețurile sunt cele de pe WordPress (oct 2026), cu deciziile lui Serban din 18 oct:
 * Landing de la 260 €, site-urile de prezentare codate, magazinele pe Shopify sau WooCommerce.
 *
 * Cifrele se scriu doar în română. Pachetele EN/DE au doar textele lor (`groupsIn`): prețul, avansul,
 * tranșele și unitatea vin din pachetul românesc de pe aceeași poziție, formatate pe limbă, iar
 * `assertParity` oprește build-ul dacă o notă sau o întrebare tradusă are alte cifre.
 */
import { pageHref, pathIn, type Locale, type OtherLocale } from './config';
import { localizePrice, PER_MONTH } from './format';
import { assertParity } from './parity';
import type { Link, Plan } from './types';

type Group = {
  id: string;
  eyebrow: string;
  title: { main: string; accent: string };
  text: string;
  /** Pachete pe proiect, cu comutatorul „Integral / În 3 tranșe”. */
  split: boolean;
  plans: Plan[];
  footnote?: string;
};

const RO = {
  meta: {
    title: 'Prețuri site web și magazin online | Nova Visio Tech',
    description:
      'Prețuri pentru site web, magazin online, mentenanță și reclame, fără costuri ascunse. Landing de la 260 €, site de la 550 €, plata și în 3 tranșe.',
  },
  crumb: { label: 'Prețuri', href: '/preturi/' },
  hero: {
    eyebrow: 'Prețuri și pachete',
    title: 'Prețuri creare site web,',
    accent: 'fără costuri ascunse.',
    lead: 'Cât costă un site de prezentare sau un magazin online? Aici găsești prețurile pentru site-uri, magazine, mentenanță, reclame Google și Meta și social media, pentru afaceri din Sibiu și din toată țara.',
    facts: [
      { value: '260 €', label: 'cel mai mic preț: un landing page' },
      { value: '3 tranșe', label: 'fără dobândă și fără bancă' },
      { value: '~2 ore', label: 'până primești oferta' },
    ],
    calc: { label: 'Calculează-ți prețul', href: '/calculator-pret-site/' },
    note: 'Prețurile sunt orientative; oferta finală o stabilim după o scurtă discuție.',
    local: {
      text: 'Vrei doar să apari mai bine pe Google Maps și în ChatGPT?',
      link: 'Vizibil Local, 149 €',
      href: '/vizibil-local-google-chatgpt/',
    },
  },
  navAria: 'Categorii de prețuri',
  labels: {
    perProject: '/ proiect',
    deposit: 'avans +',
    onRequest: 'tranșe la cerere',
    chipCoded: 'Codat de la zero',
    chipShop: 'Platformă de magazin',
    choose: 'Alege',
  },
  pay: {
    note: 'Plătești integral sau în 3 tranșe, fără dobândă:',
    payAria: 'Mod de plată',
    full: 'Integral',
    split: 'În 3 tranșe',
  },
  groups: [
    {
      id: 'site-uri',
      eyebrow: 'Site-uri de prezentare',
      title: { main: 'Site-uri', accent: 'codate de la zero.' },
      text: 'Fără WordPress, fără teme și fără pluginuri de actualizat. Site-ul e scris direct în cod, de aceea se încarcă repede și are mult mai puține puncte prin care poate fi atacat.',
      split: true,
      plans: [
        {
          name: 'Landing',
          price: 'de la 260 €',
          coded: true,
          tech: 'Astro + Tailwind CSS · găzduire Cloudflare',
          features: [
            'O pagină de prezentare, pe designul NVT',
            'Responsive și optimizată pentru viteză',
            'Formular de contact + WhatsApp',
            'SEO de bază: titlu, descriere, Google',
            'Gata în 5 zile lucrătoare',
            'Textele și pozele le trimiți tu',
            'Prima lună de mentenanță inclusă',
          ],
        },
        {
          name: 'Start',
          price: '550 €',
          deposit: '250 €',
          installments: '2 × 150 €',
          coded: true,
          tech: 'Astro + Tailwind CSS · găzduire Cloudflare',
          features: [
            'Site de 1–3 pagini',
            'Design personalizat, responsive',
            'Optimizare de viteză și mobil',
            'SEO on-page de bază',
            'Formular de contact + social media',
            'Primele 2 luni de mentenanță incluse',
          ],
        },
        {
          name: 'Business',
          badge: 'Cel mai ales',
          price: '1.100 €',
          deposit: '300 €',
          installments: '2 × 400 €',
          coded: true,
          tech: 'Astro + CMS Keystatic (editezi singur) · Cloudflare',
          features: [
            'Site complet de 5–8 pagini',
            'Design custom premium',
            'SEO on-page avansat',
            'Blog / secțiune de articole',
            'Analytics și pixeli integrați',
            'Instruire video pentru administrare',
            'Primele 2 luni de mentenanță incluse',
          ],
        },
        {
          name: 'Premium',
          price: 'de la 1.900 €',
          coded: true,
          tech: 'Astro + CMS · funcții la comandă · Cloudflare',
          features: [
            'Site complex, pagini nelimitate',
            'Funcționalități la comandă',
            'Animații și interactivitate avansată',
            'Multilingv (RO / EN / DE)',
            'SEO tehnic complet',
            'Primele 3 luni de mentenanță incluse',
          ],
          cta: 'Cere ofertă',
        },
      ],
    },
    {
      id: 'magazine',
      eyebrow: 'Magazine online',
      title: { main: 'Magazine online', accent: 'pe Shopify sau WooCommerce.' },
      text: 'Pentru magazine folosim platforme dovedite: plățile, curierii, facturile și stocurile merg din prima, iar tu adaugi singur produse și vezi comenzile.',
      split: true,
      plans: [
        {
          name: 'Shop Mini',
          price: '790 €',
          deposit: '190 €',
          installments: '2 × 300 €',
          coded: false,
          tech: 'Shopify sau WooCommerce · plăți și AWB integrate',
          note: 'Ideal pentru primul magazin online.',
          features: [
            'Magazin online, până la 30 de produse',
            'O metodă de plată: card sau ramburs',
            'Un curier, cu AWB',
            'Pagini legale: termeni, GDPR, ANPC',
            'Instruire video: adaugi singur produse',
            'Prima lună de mentenanță inclusă',
          ],
        },
        {
          name: 'Shop Start',
          price: '1.400 €',
          deposit: '400 €',
          installments: '2 × 500 €',
          coded: false,
          tech: 'Shopify sau WooCommerce · Stripe / Netopia',
          features: [
            'Magazin până la 50 de produse',
            'Plăți online (Stripe sau Netopia)',
            'Curieri și AWB integrate',
            'Optimizare de viteză și mobil',
            'Instruire pentru administrarea comenzilor',
          ],
        },
        {
          name: 'Shop Pro',
          badge: 'Recomandat',
          price: 'de la 2.290 €',
          coded: false,
          tech: 'Shopify sau WooCommerce · facturare automată',
          features: [
            'Produse nelimitate, cu variante',
            'Platformă optimizată pentru viteză',
            'Plăți multiple + facturare automată',
            'SEO pentru magazine + feed de produse',
            'Cont de client, wishlist, cupoane',
            'Conformitate TVA și GDPR',
            'Primele 2 luni de mentenanță incluse',
          ],
        },
      ],
    },
    {
      id: 'mentenanta',
      eyebrow: 'Mentenanță',
      title: { main: 'Mentenanță,', accent: 'ca site-ul să meargă mereu.' },
      text: 'Backup, securitate și monitorizare în fundal, plus ore de modificări la pachetele mari. Tu te ocupi de afacere.',
      split: false,
      plans: [
        {
          name: 'Esențial',
          price: '49 €',
          per: '/ lună',
          features: [
            'Monitorizare 24/7',
            'Backup automat zilnic',
            'Actualizări de securitate săptămânale',
            'Certificat SSL și protecție de bază',
            'Suport pe email',
          ],
        },
        {
          name: 'Parteneriat',
          badge: 'Cel mai ales',
          price: '129 €',
          per: '/ lună',
          features: [
            'Tot din Esențial, plus:',
            'Până la 2 ore de modificări pe lună*',
            'Optimizare periodică a vitezei',
            'Raport lunar',
            'Suport prioritar pe WhatsApp',
          ],
          cta: 'Devino partener',
        },
        {
          name: 'Business+',
          price: '249 €',
          per: '/ lună',
          features: [
            'Tot din Parteneriat, plus:',
            'Până la 5 ore de modificări pe lună*',
            'Modificări de design lunare',
            'Monitorizare avansată de securitate',
            'Optimizare SEO continuă',
            'Manager de cont dedicat',
          ],
        },
      ],
      footnote:
        '* Orele se referă la conținut existent (texte, imagini, prețuri) și se pot cumula pe maximum 3 luni. Funcționalitățile noi se cotează separat.',
    },
    {
      id: 'reclame',
      eyebrow: 'Google Ads și Meta Ads',
      title: { main: 'Reclame Google și Meta,', accent: 'cu bugetul sub control.' },
      text: 'Prețul e onorariul nostru: strategie, configurare, optimizare. Bugetul de reclamă îl plătești direct către Google sau Meta și rămâne al tău.',
      split: false,
      plans: [
        {
          name: 'Google Ads',
          price: '290 €',
          per: '/ lună',
          note: 'sau 15% din buget, se aplică valoarea mai mare',
          features: [
            'Cuvinte cheie și analiza concurenței',
            'Campanii Search / Performance Max',
            'Urmărirea conversiilor',
            'Optimizare săptămânală',
            'Raport lunar + apel de discuție',
          ],
          cta: 'Discută o campanie',
        },
        {
          name: 'Google + Meta',
          badge: 'Pachet complet',
          price: '490 €',
          per: '/ lună',
          note: 'sau 15% din buget, se aplică valoarea mai mare',
          features: [
            'Tot din Google Ads, plus:',
            'Campanii Facebook și Instagram',
            'Creative care opresc scroll-ul',
            'Public țintit + retargeting',
            'Testare A/B continuă',
            'Raport lunar unificat',
          ],
          cta: 'Discută pachetul',
        },
        {
          name: 'Meta Ads',
          price: '250 €',
          per: '/ lună',
          note: 'sau 15% din buget, se aplică valoarea mai mare',
          features: [
            'Strategie Facebook și Instagram',
            'Creative și texte de reclamă',
            'Public țintit pe interese',
            'Optimizare și testare A/B',
            'Raport lunar clar',
          ],
          cta: 'Discută o campanie',
        },
      ],
      footnote:
        'Bugetul minim recomandat e 800 €/lună, plătit direct în Google sau Meta. Sub acest prag nu se adună destule date pentru optimizare, așa că preferăm să nu pornim o campanie decât să pornim una care nu poate funcționa.',
    },
    {
      id: 'social-media',
      eyebrow: 'Social media',
      title: { main: 'Social media:', accent: 'reel-uri care aduc mesaje.' },
      text: 'Plan de conținut, scripturi, filmare, montaj și publicare pe Instagram și Facebook. Tu aprobi, noi facem restul.',
      split: false,
      plans: [
        {
          name: 'Social Light',
          price: '320 €',
          per: '/ lună',
          note: 'Filmezi tu cu telefonul, după scripturile noastre.',
          features: [
            'Plan lunar de conținut, trimis spre aprobare',
            'Scripturi pentru 4 reel-uri',
            'Montaj cu subtitrări, copertă și text',
            '8 postări (carusele și grafice) în culorile firmei',
            'Publicare programată pe Instagram și Facebook',
            'Raport lunar scurt',
          ],
        },
        {
          name: 'Social',
          badge: 'Cel mai ales',
          price: '390 €',
          per: '/ lună',
          note: 'Venim la tine o dată pe lună și filmăm noi.',
          features: [
            'Tot din Social Light, plus:',
            'O sesiune de filmare pe lună, la tine (până la 1,5 ore)',
            '4 reel-uri: idee, script, filmare, montaj',
            'O rundă de modificări pentru fiecare material',
            'Raport: vizualizări, urmăritori noi, mesaje',
          ],
        },
        {
          name: 'Social + Comunitate',
          price: '480 €',
          per: '/ lună',
          note: 'Social + răspunsuri la comentarii și mesaje.',
          features: [
            'Tot din Social, plus:',
            'Răspundem la comentarii, luni–vineri',
            'Răspundem la mesajele din DM, luni–vineri',
            'Cererile de ofertă ajung direct la tine',
          ],
          cta: 'Discută pachetul',
        },
      ],
      footnote:
        'Contract minim 3 luni (conținutul are nevoie de timp ca să crească), plata lunar, în avans. Filmăm în Sibiu și împrejurimi. Bugetul de reclame plătite nu e inclus. Răspunsurile la comentarii și mesaje se pot adăuga și la Social Light, cu +90 €/lună.',
    },
    {
      id: 'pachet-complet',
      eyebrow: 'Pachet complet',
      title: { main: 'Site inclus,', accent: 'plătești lunar.' },
      text: 'Plătești doar setup-ul, fără costul de dezvoltare al site-ului, în schimbul unui contract de 12 luni. Bugetul de reclamă se plătește separat. La finalul contractului, site-ul rămâne al tău.',
      split: false,
      plans: [
        {
          name: 'Lansare',
          price: '129 €',
          per: '/ lună',
          note: '390 € setup · contract 12 luni · site în valoare de 550 €',
          features: [
            'Site de prezentare de 1–3 pagini',
            'Mentenanță și găzduire incluse',
            'O platformă de reclame (Google sau Meta)',
            'Până la 2 ore de modificări pe lună',
            'Raport lunar + apel de strategie',
          ],
        },
        {
          name: 'Creștere',
          badge: 'Cel mai bun raport',
          price: '249 €',
          per: '/ lună',
          note: '390 € setup · contract 12 luni · site în valoare de 1.100 €',
          features: [
            'Site complet de 5–8 pagini',
            'Mentenanță și găzduire incluse',
            'Reclame Google + Meta',
            'Optimizare lunară a conversiilor',
            'Rapoarte + apel la două luni',
            'Suport prioritar pe WhatsApp',
          ],
        },
        {
          name: 'Scalare',
          price: 'de la 449 €',
          per: '/ lună',
          note: '390 € setup · contract 12 luni',
          features: [
            'Site sau magazin dedicat',
            'Mentenanță Business+ inclusă',
            'Reclame pe mai multe platforme + retargeting',
            'Manager de cont dedicat',
            'Strategie și testare A/B continuă',
          ],
          cta: 'Cere ofertă',
        },
      ],
    },
  ] as Group[],
  installments: {
    eyebrow: 'Plata în tranșe',
    title: { main: '3 tranșe,', accent: 'fără dobândă.' },
    text: 'Fără bancă și fără acte în plus. Tranșele sunt scrise în contract.',
    steps: [
      { title: 'Avans la semnare', text: 'Începem lucrul imediat.' },
      { title: 'Tranșa 2 la lansare', text: 'Site-ul e online și îl vezi cum lucrează.' },
      { title: 'Tranșa 3 la 30 de zile', text: 'După ultima tranșă, site-ul e integral al tău.' },
    ],
    example:
      'Exemplu: site-ul Start de 550 € = 250 € avans + 150 € la lansare + 150 € după 30 de zile.',
  },
  apps: {
    badge: 'În curând',
    title: 'Aplicații web',
    text: 'Construim deja aplicații pentru clienți: portaluri, programări, integrări și rapoarte automate. Pachetele standard vin în curând; până atunci, îți facem o ofertă pe măsura proiectului.',
    cta: 'Discută un proiect',
  },
  faq: {
    eyebrow: 'Întrebări despre prețuri',
    title: { main: 'Ce plătești,', accent: 'pe înțeles.' },
    items: [
      {
        q: 'Ce înseamnă „codat de la zero”?',
        a: 'Site-ul e scris direct în cod (Astro), nu construit pe WordPress cu o temă și zeci de pluginuri. Se încarcă mai repede, nu are pluginuri care trebuie actualizate și are mult mai puține puncte prin care poate fi atacat. La pachetul Business îți editezi singur textele, dintr-un panou simplu.',
      },
      {
        q: 'De ce magazinele nu sunt codate de la zero?',
        a: 'Un magazin are nevoie de plăți, stocuri, facturi, curieri și un panou de comenzi. Shopify și WooCommerce le au deja, testate pe milioane de magazine, așa că primești un magazin sigur mai repede și mai ieftin decât unul scris de la zero.',
      },
      {
        q: 'Se poate plăti în rate?',
        a: 'Da, în 3 tranșe, fără dobândă și fără bancă: avans la semnare, a doua tranșă la lansare și ultima la 30 de zile după lansare. De exemplu, site-ul Start de 550 € înseamnă 250 € avans + 2 × 150 €. Tranșele sunt trecute în contract.',
      },
      {
        q: 'Ce include mentenanța lunară?',
        a: 'De la 49 €/lună: backup zilnic, actualizări de securitate, monitorizare 24/7 și certificat SSL. Pachetele Parteneriat (129 €) și Business+ (249 €) adaugă 2, respectiv 5 ore de modificări pe lună și raport lunar.',
      },
      {
        q: 'Bugetul de reclamă e inclus în prețul campaniilor?',
        a: 'Nu. Prețul afișat la Google/Meta Ads este onorariul nostru de administrare (strategie, configurare, optimizare). Bugetul de reclamă se plătește separat, direct în Google sau Meta, și rămâne integral al tău. Recomandăm minimum 800 €/lună.',
      },
      {
        q: 'Există costuri ascunse?',
        a: 'Nu. Oferta scrisă conține tot: pachetul, tranșele și ce e inclus. Singurele costuri separate sunt cele pe care le plătești direct altora și rămân pe numele tău: domeniul (de obicei sub 15 €/an), bugetul de reclamă și, la magazine, abonamentul Shopify, dacă alegi Shopify.',
      },
    ],
  },
};

type Hero = Omit<typeof RO.hero, 'calc' | 'local'> & {
  /** Linkurile spre calculator și Vizibil Local apar doar când paginile există în limba paginii. */
  calc?: Link;
  local?: { text: string; link: string; href: string };
};
export type PricingContent = Omit<typeof RO, 'hero'> & { hero: Hero };

/** Textele unui pachet tradus, fără cifre: ele vin din pachetul românesc. */
type PlanText = Omit<Plan, 'price' | 'per' | 'deposit' | 'installments' | 'coded' | 'key'>;
type GroupText = Omit<Group, 'id' | 'split' | 'plans'> & { plans: PlanText[] };

/** Grupele traduse: textele din `texts`, cifrele din grupa românească de pe aceeași poziție. */
const groupsIn = (locale: OtherLocale, texts: GroupText[]): Group[] =>
  RO.groups.map((g, i) => {
    const t = texts[i];
    if (t?.plans.length !== g.plans.length)
      throw new Error(
        `Prețuri ${locale}: grupa „${g.id}” are alt număr de pachete decât în română`,
      );
    return {
      ...t,
      id: g.id,
      split: g.split,
      plans: g.plans.map((p, j) => {
        if (p.per && p.per !== PER_MONTH.ro)
          throw new Error(`Prețuri: unitatea „${p.per}” nu are traducere (i18n/format.ts)`);
        return {
          ...t.plans[j],
          key: p.name,
          price: localizePrice(p.price, locale),
          ...(p.per && { per: PER_MONTH[locale] }),
          ...(p.deposit && { deposit: localizePrice(p.deposit, locale) }),
          ...(p.installments && { installments: localizePrice(p.installments, locale) }),
          ...(p.coded !== undefined && { coded: p.coded }),
        };
      }),
    };
  });

/** Un link doar dacă pagina există în limba respectivă (până se traduce, nu apare). */
const linkIn = (key: 'calculator' | 'vizibil-local', locale: OtherLocale, label: string) => {
  const href = pathIn(key, locale);
  return href ? { label, href } : undefined;
};

const EN: PricingContent = {
  meta: {
    title: 'Website and online store pricing | Nova Visio Tech',
    description:
      'Pricing for websites, online stores, maintenance and ads, with no hidden costs. Landing page from €260, website from €550, also in 3 installments.',
  },
  crumb: { label: 'Pricing', href: pageHref('pricing', 'en') },
  hero: {
    eyebrow: 'Pricing and packages',
    title: 'Website pricing,',
    accent: 'no hidden costs.',
    lead: 'How much does a business website or an online store cost? Here are our prices for websites, online stores, maintenance, Google and Meta ads and social media, for businesses in Sibiu and all over Romania.',
    facts: [
      { value: '€260', label: 'lowest price: a landing page' },
      { value: '3 installments', label: 'no interest, no bank' },
      { value: '~2 hours', label: 'until you get your quote' },
    ],
    calc: linkIn('calculator', 'en', 'Calculate your price'),
    note: 'Prices are indicative; we set the final quote after a short conversation.',
    local: (() => {
      const link = linkIn('vizibil-local', 'en', 'Local Visibility, €149');
      return (
        link && {
          text: 'Just want to show up better on Google Maps and in ChatGPT?',
          link: link.label,
          href: link.href,
        }
      );
    })(),
  },
  navAria: 'Pricing categories',
  labels: {
    perProject: '/ project',
    deposit: 'deposit +',
    onRequest: 'installments on request',
    chipCoded: 'Coded from scratch',
    chipShop: 'Store platform',
    choose: 'Choose',
  },
  pay: {
    note: 'Pay in full or in 3 installments, interest-free:',
    payAria: 'Payment method',
    full: 'In full',
    split: 'In 3 installments',
  },
  groups: groupsIn('en', [
    {
      eyebrow: 'Business websites',
      title: { main: 'Websites', accent: 'coded from scratch.' },
      text: 'No WordPress, no themes, no plugins to keep updating. Your site is written directly in code, so it loads fast and has far fewer weak spots an attacker could use.',
      plans: [
        {
          name: 'Landing',
          tech: 'Astro + Tailwind CSS · Cloudflare hosting',
          features: [
            'A one-page website in the NVT design',
            'Responsive and optimized for speed',
            'Contact form + WhatsApp',
            'Basic SEO: title, description, Google',
            'Ready in 5 working days',
            'You send the texts and photos',
            'First month of maintenance included',
          ],
        },
        {
          name: 'Start',
          tech: 'Astro + Tailwind CSS · Cloudflare hosting',
          features: [
            'Website with 1–3 pages',
            'Custom design, responsive',
            'Speed and mobile optimization',
            'Basic on-page SEO',
            'Contact form + social media',
            'First 2 months of maintenance included',
          ],
        },
        {
          name: 'Business',
          badge: 'Most popular',
          tech: 'Astro + Keystatic CMS (edit it yourself) · Cloudflare',
          features: [
            'Complete website with 5–8 pages',
            'Premium custom design',
            'Advanced on-page SEO',
            'Blog / articles section',
            'Analytics and tracking pixels set up',
            'Video training to manage it yourself',
            'First 2 months of maintenance included',
          ],
        },
        {
          name: 'Premium',
          tech: 'Astro + CMS · custom features · Cloudflare',
          features: [
            'Complex website, unlimited pages',
            'Custom features',
            'Advanced animation and interactivity',
            'Multilingual (RO / EN / DE)',
            'Full technical SEO',
            'First 3 months of maintenance included',
          ],
          cta: 'Get a quote',
        },
      ],
    },
    {
      eyebrow: 'Online stores',
      title: { main: 'Online stores', accent: 'on Shopify or WooCommerce.' },
      text: 'For online stores we use proven platforms: payments, couriers, invoices and stock work from day one, and you add products and see orders yourself.',
      plans: [
        {
          name: 'Shop Mini',
          tech: 'Shopify or WooCommerce · payments and shipping labels built in',
          note: 'Ideal for your first online store.',
          features: [
            'Online store with up to 30 products',
            'One payment method: card or cash on delivery',
            'One courier, with shipping labels',
            'Legal pages: terms, GDPR, consumer protection',
            'Video training: add products yourself',
            'First month of maintenance included',
          ],
        },
        {
          name: 'Shop Start',
          tech: 'Shopify or WooCommerce · Stripe / Netopia',
          features: [
            'Store with up to 50 products',
            'Online payments (Stripe or Netopia)',
            'Couriers and shipping labels built in',
            'Speed and mobile optimization',
            'Training to manage orders',
          ],
        },
        {
          name: 'Shop Pro',
          badge: 'Recommended',
          tech: 'Shopify or WooCommerce · automatic invoicing',
          features: [
            'Unlimited products, with variants',
            'Platform optimized for speed',
            'Multiple payment methods + automatic invoicing',
            'Store SEO + product feed',
            'Customer accounts, wishlist, coupons',
            'VAT and GDPR compliance',
            'First 2 months of maintenance included',
          ],
        },
      ],
    },
    {
      eyebrow: 'Maintenance',
      title: { main: 'Maintenance,', accent: 'so your site always works.' },
      text: 'Backups, security and monitoring in the background, plus hours for changes on the bigger plans. You run your business.',
      plans: [
        {
          name: 'Essential',
          features: [
            '24/7 monitoring',
            'Automatic daily backup',
            'Weekly security updates',
            'SSL certificate and basic protection',
            'Email support',
          ],
        },
        {
          name: 'Partnership',
          badge: 'Most popular',
          features: [
            'Everything in Essential, plus:',
            'Up to 2 hours of changes per month*',
            'Regular speed optimization',
            'Monthly report',
            'Priority support on WhatsApp',
          ],
          cta: 'Become a partner',
        },
        {
          name: 'Business+',
          features: [
            'Everything in Partnership, plus:',
            'Up to 5 hours of changes per month*',
            'Monthly design changes',
            'Advanced security monitoring',
            'Ongoing SEO optimization',
            'Dedicated account manager',
          ],
        },
      ],
      footnote:
        '* Hours cover existing content (texts, images, prices) and can be carried over for up to 3 months. New features are quoted separately.',
    },
    {
      eyebrow: 'Google Ads and Meta Ads',
      title: { main: 'Google and Meta ads,', accent: 'with your budget under control.' },
      text: 'The price is our management fee: strategy, setup, optimization. You pay the ad budget directly to Google or Meta, and it stays yours.',
      plans: [
        {
          name: 'Google Ads',
          note: 'or 15% of ad spend, whichever is higher',
          features: [
            'Keywords and competitor analysis',
            'Search / Performance Max campaigns',
            'Conversion tracking',
            'Weekly optimization',
            'Monthly report + review call',
          ],
          cta: 'Discuss a campaign',
        },
        {
          name: 'Google + Meta',
          badge: 'Full package',
          note: 'or 15% of ad spend, whichever is higher',
          features: [
            'Everything in Google Ads, plus:',
            'Facebook and Instagram campaigns',
            'Creatives that stop the scroll',
            'Targeted audiences + retargeting',
            'Ongoing A/B testing',
            'One combined monthly report',
          ],
          cta: 'Discuss the package',
        },
        {
          name: 'Meta Ads',
          note: 'or 15% of ad spend, whichever is higher',
          features: [
            'Facebook and Instagram strategy',
            'Ad creatives and copy',
            'Interest-based targeting',
            'Optimization and A/B testing',
            'Clear monthly report',
          ],
          cta: 'Discuss a campaign',
        },
      ],
      footnote:
        'We recommend an ad budget of at least €800/month, paid directly to Google or Meta. Below that there isn’t enough data to optimize, so we’d rather not start a campaign than start one that can’t work.',
    },
    {
      eyebrow: 'Social media',
      title: { main: 'Social media:', accent: 'reels that bring in messages.' },
      text: 'Content plan, scripts, filming, editing and publishing on Instagram and Facebook. You approve, we do the rest.',
      plans: [
        {
          name: 'Social Light',
          note: 'You film on your phone, following our scripts.',
          features: [
            'Monthly content plan, sent for your approval',
            'Scripts for 4 reels',
            'Editing with subtitles, cover and text',
            '8 posts (carousels and graphics) in your brand colors',
            'Scheduled publishing on Instagram and Facebook',
            'Short monthly report',
          ],
        },
        {
          name: 'Social',
          badge: 'Most popular',
          note: 'We come to you once a month and do the filming.',
          features: [
            'Everything in Social Light, plus:',
            'One filming session per month at your place (up to 1.5 hours)',
            '4 reels: idea, script, filming, editing',
            'One round of changes for each piece',
            'Report: views, new followers, messages',
          ],
        },
        {
          name: 'Social + Community',
          note: 'Social + replies to comments and messages.',
          features: [
            'Everything in Social, plus:',
            'We reply to comments, Monday to Friday',
            'We reply to DMs, Monday to Friday',
            'Quote requests go straight to you',
          ],
          cta: 'Discuss the package',
        },
      ],
      footnote:
        'Minimum contract of 3 months (content needs time to grow), paid monthly in advance. We film in and around Sibiu. Paid ad budget is not included. Replies to comments and messages can also be added to Social Light for +€90/month.',
    },
    {
      eyebrow: 'All-in-one package',
      title: { main: 'Website included,', accent: 'pay monthly.' },
      text: 'You only pay the setup fee, not the cost of building the website, in exchange for a 12-month contract. The ad budget is paid separately. When the contract ends, the website is yours.',
      plans: [
        {
          name: 'Launch',
          note: '€390 setup · 12-month contract · €550 website included',
          features: [
            'Business website with 1–3 pages',
            'Maintenance and hosting included',
            'One ad platform (Google or Meta)',
            'Up to 2 hours of changes per month',
            'Monthly report + strategy call',
          ],
        },
        {
          name: 'Growth',
          badge: 'Best value',
          note: '€390 setup · 12-month contract · €1,100 website included',
          features: [
            'Complete website with 5–8 pages',
            'Maintenance and hosting included',
            'Google + Meta ads',
            'Monthly conversion optimization',
            'Reports + a call every two months',
            'Priority support on WhatsApp',
          ],
        },
        {
          name: 'Scale',
          note: '€390 setup · 12-month contract',
          features: [
            'Dedicated website or online store',
            'Business+ maintenance included',
            'Ads on several platforms + retargeting',
            'Dedicated account manager',
            'Strategy and ongoing A/B testing',
          ],
          cta: 'Get a quote',
        },
      ],
    },
  ]),
  installments: {
    eyebrow: 'Paying in installments',
    title: { main: '3 installments,', accent: 'no interest.' },
    text: 'No bank, no extra paperwork. The installments are written into the contract.',
    steps: [
      { title: 'Deposit when you sign', text: 'We start work right away.' },
      { title: 'Installment 2 at launch', text: 'The site is live and you can see it working.' },
      {
        title: 'Installment 3 after 30 days',
        text: 'After the last installment, the site is fully yours.',
      },
    ],
    example:
      'Example: the €550 Start website = €250 deposit + €150 at launch + €150 after 30 days.',
  },
  apps: {
    badge: 'Coming soon',
    title: 'Web apps',
    text: 'We already build apps for clients: portals, bookings, integrations and automated reports. Standard packages are coming soon; until then, we quote each project on its own.',
    cta: 'Discuss a project',
  },
  faq: {
    eyebrow: 'Pricing questions',
    title: { main: 'What you pay,', accent: 'in plain words.' },
    items: [
      {
        q: 'What does “coded from scratch” mean?',
        a: 'Your site is written directly in code (Astro), not built on WordPress with a theme and dozens of plugins. It loads faster, has no plugins to update and far fewer weak spots for attackers. With the Business package, you edit your texts yourself from a simple panel.',
      },
      {
        q: 'Why aren’t online stores coded from scratch?',
        a: 'A store needs payments, stock, invoices, couriers and an order dashboard. Shopify and WooCommerce already have all of that, tested on millions of stores, so you get a secure store faster and for less than one written from scratch.',
      },
      {
        q: 'Can I pay in installments?',
        a: 'Yes, in 3 installments, with no interest and no bank: a deposit when you sign, the second installment at launch and the last one 30 days after launch. For example, the €550 Start website means a €250 deposit + 2 × €150. The installments are written into the contract.',
      },
      {
        q: 'What does monthly maintenance include?',
        a: 'From €49/month: daily backups, security updates, 24/7 monitoring and an SSL certificate. The Partnership (€129) and Business+ (€249) plans add 2 and 5 hours of changes per month respectively, plus a monthly report.',
      },
      {
        q: 'Is the ad budget included in the campaign price?',
        a: 'No. The price shown for Google/Meta Ads is our management fee (strategy, setup, optimization). The ad budget is paid separately, directly to Google or Meta, and stays entirely yours. We recommend at least €800/month.',
      },
      {
        q: 'Are there hidden costs?',
        a: 'No. The written quote covers everything: the package, the installments and what’s included. The only separate costs are the ones you pay directly to others, in your own name: the domain (usually under €15/year), the ad budget and, for online stores, the Shopify subscription if you choose Shopify.',
      },
    ],
  },
};

const DE: PricingContent = {
  meta: {
    title: 'Preise für Website und Onlineshop | Nova Visio Tech',
    description:
      'Preise für Website, Onlineshop, Wartung und Werbung, ohne versteckte Kosten. Landingpage ab 260 €, Website ab 550 €, auch in 3 Raten zahlbar.',
  },
  crumb: { label: 'Preise', href: pageHref('pricing', 'de') },
  hero: {
    eyebrow: 'Preise und Pakete',
    title: 'Website-Preise,',
    accent: 'ohne versteckte Kosten.',
    lead: 'Was kostet eine Firmen-Website oder ein Onlineshop? Hier finden Sie unsere Preise für Websites, Onlineshops, Wartung, Google- und Meta-Werbung und Social Media, für Unternehmen in Hermannstadt (Sibiu) und ganz Rumänien.',
    facts: [
      { value: '260 €', label: 'niedrigster Preis: eine Landingpage' },
      { value: '3 Raten', label: 'ohne Zinsen, ohne Bank' },
      { value: '~2 Std.', label: 'bis zu Ihrem Angebot' },
    ],
    calc: linkIn('calculator', 'de', 'Preis berechnen'),
    note: 'Die Preise sind Richtwerte; das endgültige Angebot machen wir nach einem kurzen Gespräch.',
    local: (() => {
      const link = linkIn('vizibil-local', 'de', 'Lokale Sichtbarkeit, 149 €');
      return (
        link && {
          text: 'Sie möchten nur besser auf Google Maps und in ChatGPT auftauchen?',
          link: link.label,
          href: link.href,
        }
      );
    })(),
  },
  navAria: 'Preiskategorien',
  labels: {
    perProject: '/ Projekt',
    deposit: 'Anzahlung +',
    onRequest: 'Raten auf Anfrage',
    chipCoded: 'Individuell programmiert',
    chipShop: 'Shop-Plattform',
    choose: 'Wählen:',
  },
  pay: {
    note: 'Zahlen Sie komplett oder in 3 Raten, ohne Zinsen:',
    payAria: 'Zahlungsweise',
    full: 'Komplett',
    split: 'In 3 Raten',
  },
  groups: groupsIn('de', [
    {
      eyebrow: 'Firmen-Websites',
      title: { main: 'Websites,', accent: 'von Grund auf programmiert.' },
      text: 'Kein WordPress, keine Themes, keine Plugins, die ständig aktualisiert werden müssen. Ihre Website wird direkt in Code geschrieben: Sie lädt schnell und bietet Angreifern viel weniger Angriffsfläche.',
      plans: [
        {
          name: 'Landing',
          tech: 'Astro + Tailwind CSS · Hosting bei Cloudflare',
          features: [
            'Eine Seite im NVT-Design',
            'Responsiv und auf Tempo optimiert',
            'Kontaktformular + WhatsApp',
            'Basis-SEO: Titel, Beschreibung, Google',
            'Fertig in 5 Arbeitstagen',
            'Texte und Fotos liefern Sie',
            'Erster Monat Wartung inklusive',
          ],
        },
        {
          name: 'Start',
          tech: 'Astro + Tailwind CSS · Hosting bei Cloudflare',
          features: [
            'Website mit 1–3 Seiten',
            'Individuelles Design, responsiv',
            'Optimiert für Tempo und Smartphone',
            'Basis-On-Page-SEO',
            'Kontaktformular + Social Media',
            'Die ersten 2 Monate Wartung inklusive',
          ],
        },
        {
          name: 'Business',
          badge: 'Am beliebtesten',
          tech: 'Astro + Keystatic-CMS (selbst bearbeiten) · Cloudflare',
          features: [
            'Komplette Website mit 5–8 Seiten',
            'Individuelles Premium-Design',
            'Erweitertes On-Page-SEO',
            'Blog / Artikelbereich',
            'Analytics und Tracking-Pixel eingerichtet',
            'Video-Schulung zur Verwaltung',
            'Die ersten 2 Monate Wartung inklusive',
          ],
        },
        {
          name: 'Premium',
          tech: 'Astro + CMS · Funktionen nach Maß · Cloudflare',
          features: [
            'Umfangreiche Website, beliebig viele Seiten',
            'Funktionen nach Maß',
            'Animationen und erweiterte Interaktivität',
            'Mehrsprachig (RO / EN / DE)',
            'Komplettes technisches SEO',
            'Die ersten 3 Monate Wartung inklusive',
          ],
          cta: 'Angebot anfragen',
        },
      ],
    },
    {
      eyebrow: 'Onlineshops',
      title: { main: 'Onlineshops', accent: 'mit Shopify oder WooCommerce.' },
      text: 'Für Onlineshops setzen wir auf bewährte Plattformen: Zahlungen, Versand, Rechnungen und Lagerbestand funktionieren vom ersten Tag an, und Sie pflegen Produkte und Bestellungen selbst.',
      plans: [
        {
          name: 'Shop Mini',
          tech: 'Shopify oder WooCommerce · Zahlungen und Versandetiketten integriert',
          note: 'Ideal für Ihren ersten Onlineshop.',
          features: [
            'Onlineshop mit bis zu 30 Produkten',
            'Eine Zahlungsart: Karte oder Nachnahme',
            'Ein Versanddienst, mit Versandetiketten',
            'Rechtstexte: AGB, DSGVO, Verbraucherschutz',
            'Video-Schulung: Produkte selbst anlegen',
            'Erster Monat Wartung inklusive',
          ],
        },
        {
          name: 'Shop Start',
          tech: 'Shopify oder WooCommerce · Stripe / Netopia',
          features: [
            'Shop mit bis zu 50 Produkten',
            'Online-Zahlungen (Stripe oder Netopia)',
            'Versanddienste und Etiketten integriert',
            'Optimiert für Tempo und Smartphone',
            'Schulung für die Bestellverwaltung',
          ],
        },
        {
          name: 'Shop Pro',
          badge: 'Empfohlen',
          tech: 'Shopify oder WooCommerce · automatische Rechnungen',
          features: [
            'Beliebig viele Produkte, mit Varianten',
            'Auf Tempo optimierte Plattform',
            'Mehrere Zahlungsarten + automatische Rechnungen',
            'Shop-SEO + Produkt-Feed',
            'Kundenkonto, Wunschliste, Gutscheine',
            'MwSt.- und DSGVO-konform',
            'Die ersten 2 Monate Wartung inklusive',
          ],
        },
      ],
    },
    {
      eyebrow: 'Wartung',
      title: { main: 'Wartung,', accent: 'damit Ihre Website immer läuft.' },
      text: 'Backups, Sicherheit und Überwachung im Hintergrund, dazu Stunden für Änderungen in den größeren Paketen. Sie kümmern sich um Ihr Geschäft.',
      plans: [
        {
          name: 'Essenziell',
          features: [
            'Überwachung 24/7',
            'Automatisches tägliches Backup',
            'Wöchentliche Sicherheitsupdates',
            'SSL-Zertifikat und Basisschutz',
            'Support per E-Mail',
          ],
        },
        {
          name: 'Partnerschaft',
          badge: 'Am beliebtesten',
          features: [
            'Alles aus Essenziell, plus:',
            'Bis zu 2 Stunden Änderungen pro Monat*',
            'Regelmäßige Tempo-Optimierung',
            'Monatlicher Bericht',
            'Bevorzugter Support per WhatsApp',
          ],
          cta: 'Partner werden',
        },
        {
          name: 'Business+',
          features: [
            'Alles aus Partnerschaft, plus:',
            'Bis zu 5 Stunden Änderungen pro Monat*',
            'Monatliche Design-Anpassungen',
            'Erweiterte Sicherheitsüberwachung',
            'Laufende SEO-Optimierung',
            'Fester Ansprechpartner',
          ],
        },
      ],
      footnote:
        '* Die Stunden gelten für bestehende Inhalte (Texte, Bilder, Preise) und lassen sich bis zu 3 Monate ansammeln. Neue Funktionen bieten wir separat an.',
    },
    {
      eyebrow: 'Google Ads und Meta Ads',
      title: { main: 'Google- und Meta-Werbung,', accent: 'mit dem Budget im Griff.' },
      text: 'Der Preis ist unser Honorar: Strategie, Einrichtung, Optimierung. Das Werbebudget zahlen Sie direkt an Google oder Meta, es gehört Ihnen.',
      plans: [
        {
          name: 'Google Ads',
          note: 'oder 15 % des Budgets, je nachdem, was höher ist',
          features: [
            'Keywords und Wettbewerbsanalyse',
            'Search- / Performance-Max-Kampagnen',
            'Conversion-Tracking',
            'Wöchentliche Optimierung',
            'Monatsbericht + Gespräch',
          ],
          cta: 'Kampagne besprechen',
        },
        {
          name: 'Google + Meta',
          badge: 'Komplettpaket',
          note: 'oder 15 % des Budgets, je nachdem, was höher ist',
          features: [
            'Alles aus Google Ads, plus:',
            'Facebook- und Instagram-Kampagnen',
            'Creatives, die beim Scrollen auffallen',
            'Zielgruppen + Retargeting',
            'Laufende A/B-Tests',
            'Ein gemeinsamer Monatsbericht',
          ],
          cta: 'Paket besprechen',
        },
        {
          name: 'Meta Ads',
          note: 'oder 15 % des Budgets, je nachdem, was höher ist',
          features: [
            'Strategie für Facebook und Instagram',
            'Creatives und Anzeigentexte',
            'Zielgruppen nach Interessen',
            'Optimierung und A/B-Tests',
            'Klarer Monatsbericht',
          ],
          cta: 'Kampagne besprechen',
        },
      ],
      footnote:
        'Wir empfehlen ein Werbebudget von mindestens 800 €/Monat, direkt an Google oder Meta gezahlt. Darunter kommen nicht genug Daten für die Optimierung zusammen, deshalb starten wir lieber keine Kampagne als eine, die nicht funktionieren kann.',
    },
    {
      eyebrow: 'Social Media',
      title: { main: 'Social Media:', accent: 'Reels, die Anfragen bringen.' },
      text: 'Content-Plan, Skripte, Dreh, Schnitt und Veröffentlichung auf Instagram und Facebook. Sie geben frei, wir machen den Rest.',
      plans: [
        {
          name: 'Social Light',
          note: 'Sie filmen mit dem Handy, nach unseren Skripten.',
          features: [
            'Monatlicher Content-Plan zur Freigabe',
            'Skripte für 4 Reels',
            'Schnitt mit Untertiteln, Cover und Text',
            '8 Posts (Karussells und Grafiken) in Ihren Firmenfarben',
            'Geplante Veröffentlichung auf Instagram und Facebook',
            'Kurzer Monatsbericht',
          ],
        },
        {
          name: 'Social',
          badge: 'Am beliebtesten',
          note: 'Wir kommen einmal im Monat zu Ihnen und drehen selbst.',
          features: [
            'Alles aus Social Light, plus:',
            'Ein Drehtermin pro Monat bei Ihnen (bis zu 1,5 Stunden)',
            '4 Reels: Idee, Skript, Dreh, Schnitt',
            'Eine Korrekturrunde pro Beitrag',
            'Bericht: Aufrufe, neue Follower, Nachrichten',
          ],
        },
        {
          name: 'Social + Community',
          note: 'Social + Antworten auf Kommentare und Nachrichten.',
          features: [
            'Alles aus Social, plus:',
            'Wir beantworten Kommentare, Montag bis Freitag',
            'Wir beantworten Direktnachrichten, Montag bis Freitag',
            'Angebotsanfragen landen direkt bei Ihnen',
          ],
          cta: 'Paket besprechen',
        },
      ],
      footnote:
        'Mindestlaufzeit 3 Monate (Inhalte brauchen Zeit, um zu wachsen), monatliche Zahlung im Voraus. Wir drehen in Hermannstadt (Sibiu) und Umgebung. Das Budget für bezahlte Werbung ist nicht enthalten. Antworten auf Kommentare und Nachrichten lassen sich auch zu Social Light dazubuchen, für +90 €/Monat.',
    },
    {
      eyebrow: 'Komplettpaket',
      title: { main: 'Website inklusive,', accent: 'monatlich zahlen.' },
      text: 'Sie zahlen nur die Einrichtung, nicht die Entwicklung der Website, und schließen dafür einen Vertrag über 12 Monate ab. Das Werbebudget zahlen Sie separat. Nach Vertragsende gehört die Website Ihnen.',
      plans: [
        {
          name: 'Einstieg',
          note: '390 € Einrichtung · Vertrag über 12 Monate · Website im Wert von 550 €',
          features: [
            'Firmen-Website mit 1–3 Seiten',
            'Wartung und Hosting inklusive',
            'Eine Werbeplattform (Google oder Meta)',
            'Bis zu 2 Stunden Änderungen pro Monat',
            'Monatsbericht + Strategiegespräch',
          ],
        },
        {
          name: 'Wachstum',
          badge: 'Preis-Leistungs-Tipp',
          note: '390 € Einrichtung · Vertrag über 12 Monate · Website im Wert von 1.100 €',
          features: [
            'Komplette Website mit 5–8 Seiten',
            'Wartung und Hosting inklusive',
            'Google- + Meta-Werbung',
            'Monatliche Conversion-Optimierung',
            'Berichte + Gespräch alle zwei Monate',
            'Bevorzugter Support per WhatsApp',
          ],
        },
        {
          name: 'Skalierung',
          note: '390 € Einrichtung · Vertrag über 12 Monate',
          features: [
            'Eigene Website oder eigener Onlineshop',
            'Wartung Business+ inklusive',
            'Werbung auf mehreren Plattformen + Retargeting',
            'Fester Ansprechpartner',
            'Strategie und laufende A/B-Tests',
          ],
          cta: 'Angebot anfragen',
        },
      ],
    },
  ]),
  installments: {
    eyebrow: 'Ratenzahlung',
    title: { main: '3 Raten,', accent: 'ohne Zinsen.' },
    text: 'Ohne Bank und ohne zusätzlichen Papierkram. Die Raten stehen im Vertrag.',
    steps: [
      { title: 'Anzahlung bei Unterschrift', text: 'Wir legen sofort los.' },
      {
        title: 'Rate 2 zum Launch',
        text: 'Die Website ist online und Sie sehen, wie sie arbeitet.',
      },
      {
        title: 'Rate 3 nach 30 Tagen',
        text: 'Nach der letzten Rate gehört die Website ganz Ihnen.',
      },
    ],
    example:
      'Beispiel: Paket Start (550 €) = 250 € Anzahlung + 150 € zum Launch + 150 € nach 30 Tagen.',
  },
  apps: {
    badge: 'Demnächst',
    title: 'Web-Apps',
    text: 'Wir bauen bereits Apps für Kunden: Portale, Terminbuchung, Integrationen und automatische Berichte. Standardpakete folgen bald; bis dahin bekommen Sie ein Angebot passend zu Ihrem Projekt.',
    cta: 'Projekt besprechen',
  },
  faq: {
    eyebrow: 'Fragen zu den Preisen',
    title: { main: 'Was Sie zahlen,', accent: 'klar erklärt.' },
    items: [
      {
        q: 'Was heißt „von Grund auf programmiert“?',
        a: 'Die Website wird direkt in Code geschrieben (Astro), nicht mit WordPress, einem Theme und Dutzenden Plugins gebaut. Sie lädt schneller, hat keine Plugins, die aktualisiert werden müssen, und bietet viel weniger Angriffsfläche. Im Paket Business bearbeiten Sie Ihre Texte selbst, in einem einfachen Panel.',
      },
      {
        q: 'Warum werden Onlineshops nicht von Grund auf programmiert?',
        a: 'Ein Shop braucht Zahlungen, Lagerbestand, Rechnungen, Versand und eine Bestellübersicht. Shopify und WooCommerce bringen das alles mit, erprobt in Millionen von Shops. So bekommen Sie einen sicheren Shop schneller und günstiger als einen, der von Grund auf programmiert wird.',
      },
      {
        q: 'Kann ich in Raten zahlen?',
        a: 'Ja, in 3 Raten, ohne Zinsen und ohne Bank: Anzahlung bei Unterschrift, die zweite Rate zum Launch und die letzte 30 Tage danach. Beim Paket Start (550 €) sind das zum Beispiel 250 € Anzahlung + 2 × 150 €. Die Raten stehen im Vertrag.',
      },
      {
        q: 'Was ist in der monatlichen Wartung enthalten?',
        a: 'Ab 49 €/Monat: tägliche Backups, Sicherheitsupdates, Überwachung 24/7 und SSL-Zertifikat. Die Pakete Partnerschaft (129 €) und Business+ (249 €) bringen 2 bzw. 5 Stunden Änderungen pro Monat und einen Monatsbericht dazu.',
      },
      {
        q: 'Ist das Werbebudget im Kampagnenpreis enthalten?',
        a: 'Nein. Der Preis bei Google/Meta Ads ist unser Betreuungshonorar (Strategie, Einrichtung, Optimierung). Das Werbebudget zahlen Sie separat, direkt an Google oder Meta, und es gehört komplett Ihnen. Wir empfehlen mindestens 800 €/Monat.',
      },
      {
        q: 'Gibt es versteckte Kosten?',
        a: 'Nein. Das schriftliche Angebot enthält alles: das Paket, die Raten und den Leistungsumfang. Separat zahlen Sie nur, was direkt an andere geht und auf Ihren Namen läuft: die Domain (meist unter 15 €/Jahr), das Werbebudget und bei Onlineshops das Shopify-Abo, falls Sie Shopify wählen.',
      },
    ],
  },
};

const PRICING: Record<Locale, PricingContent> = { ro: RO, en: EN, de: DE };
// cifrele, structura și linkurile traducerilor, față de română (i18n/parity.ts)
for (const l of ['en', 'de'] as const)
  assertParity(RO, PRICING[l], l, 'preturi', ['hero.calc', 'hero.local']);

export const pricing = (locale: Locale): PricingContent => PRICING[locale];
