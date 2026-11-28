/**
 * /site-uri-pe-domenii/: hub-ul paginilor pe domenii și zone (oct 2026), în cele trei limbi. E singurul
 * link nou din meniu (NICHES_UI.all / hubLinkIn), ca mega-meniul să nu crească; de aici pleacă
 * linkurile spre toate paginile din NICHES și din catalog.ts. Cardurile vin din `nichesIn` și `pagesIn`,
 * deci în EN/DE apar doar paginile cu adresă în limba respectivă. Un id care nu există oprește build-ul.
 */
import { pageHref, type Locale } from '../config';
import { nichesIn } from '../servicii/catalog-limbi';
import { planByName } from '../servicii/shared';
import type { BentoBlock, BlockPage } from '../types';
import type { HubGroup } from './catalog';
import { pagesIn } from './catalog-limbi';
import { pricesLink, quoteCta } from './shared';

type Title = BentoBlock['title'];
type Faq = { q: string; a: string };

/** Textele hub-ului într-o limbă; structura și cifrele sunt aceleași în toate trei. */
type HubTexts = {
  message: string;
  /** Textele scurte ale paginilor din meniu (NICHES nu are descriere). */
  niches: Record<string, string>;
  sibiu: { title: string; text: string };
  groups: Record<HubGroup | 'services', { eyebrow: string; title: Title }>;
  meta: BlockPage['meta'];
  crumbs: [string, string];
  hero: {
    eyebrow: string;
    title: string;
    accent: string;
    lead: string;
    facts: [string, string, string, string];
    primary: string;
  };
  faq: { eyebrow: string; title: Title; items: Faq[] };
};

const TEXTS: Record<Locale, HubTexts> = {
  ro: {
    message: 'Salut! Vreau un site pentru firma mea. Domeniul: ',
    niches: {
      'service-auto':
        'O pagină pe fiecare serviciu (distribuție, frâne, ITP), telefon și WhatsApp la un click.',
      productie: 'Pentru cumpărătorii B2B: capacități, certificări, cerere de ofertă.',
      pensiune: 'Camere, tarife, galerie și rezervări directe, fără comisionul platformelor.',
      restaurant: 'Meniul pe telefon, comenzi online și alergenii la fiecare fel.',
      stomatologic: 'Medicul, cabinetul, tratamentele explicate și decontarea CAS.',
      beauty: 'Servicii, galerie de lucrări și programare la un click.',
      brasov: 'Site-uri pentru firme din Brașov, de la distanță, la aceleași prețuri.',
      romania: 'Site-uri pentru firme din toată țara, cu prețuri publice și tranșe.',
    },
    sibiu: {
      title: 'Web design Sibiu',
      text: 'Agenția e în Sibiu: site-uri codate, magazine online și reclame pentru firmele din oraș.',
    },
    groups: {
      zone: { eyebrow: 'Sibiu și restul țării', title: { main: 'Unde', accent: 'lucrăm.' } },
      profesii: {
        eyebrow: 'Sănătate și servicii profesionale',
        title: { main: 'Unde încrederea', accent: 'vine înaintea prețului.' },
      },
      turism: {
        eyebrow: 'Turism și mâncare',
        title: { main: 'Unde oamenii', accent: 'rezervă și comandă.' },
      },
      meserii: {
        eyebrow: 'Construcții, producție și meserii',
        title: { main: 'Unde clientul', accent: 'cere o ofertă.' },
      },
      oameni: {
        eyebrow: 'Frumusețe, educație și sport',
        title: { main: 'Unde oamenii', accent: 'se programează.' },
      },
      services: {
        eyebrow: 'Servicii mai precise',
        title: { main: 'Ce construim,', accent: 'pe bucăți.' },
      },
    },
    meta: {
      title: 'Site-uri pe domenii de activitate | Nova Visio Tech',
      description:
        'Ce trebuie să conțină site-ul firmei tale, pe domeniu: sănătate, avocați, imobiliare, construcții, pensiuni, cafenele și altele. Cu prețuri și exemple.',
    },
    crumbs: ['Servicii', 'Site-uri pe domenii'],
    hero: {
      eyebrow: 'Site-uri pe domenii',
      title: 'Un site pentru domeniul tău,',
      accent: 'nu un șablon cu alt nume.',
      lead: 'Un pacient caută altceva decât un turist, iar un cumpărător B2B altceva decât un client de salon. Pe fiecare pagină de mai jos găsești ce caută clienții din domeniul respectiv, regulile de publicitate care se aplică, prețul potrivit și, unde avem, un proiect real.',
      facts: [
        'domenii și zone, fiecare cu pagina ei',
        'site de prezentare, pachetul Start',
        '3 tranșe',
        'fără dobândă și fără bancă',
      ],
      primary: 'Cere o ofertă gratuită',
    },
    faq: {
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Nu îți găsești', accent: 'domeniul?' },
      items: [
        {
          q: 'Domeniul meu nu e în listă. Faceți și pentru mine?',
          a: 'Da. Paginile de aici sunt domeniile despre care avem cele mai multe întrebări, nu singurele în care lucrăm. Scrie-ne ce faci și primești o recomandare.',
        },
        {
          q: 'Prețul e diferit în funcție de domeniu?',
          a: 'Nu. Prețul depinde de câte pagini și funcții are site-ul, nu de domeniu. Pachetele sunt aceleași pentru toți, pe pagina de prețuri.',
        },
        {
          q: 'Aveți șabloane gata făcute pe domenii?',
          a: 'Nu. Fiecare site e desenat și scris pentru firma ta. Ce refolosim e experiența: știm ce întrebări are un pacient sau un turist înainte să sune.',
        },
      ],
    },
  },
  en: {
    message: 'Hi! I’d like a website for my business. My industry: ',
    niches: {
      'service-auto':
        'One page for every service (timing belt, brakes, MOT), phone and WhatsApp one tap away.',
      productie: 'For B2B buyers: capacities, certifications, quote requests.',
      pensiune: 'Rooms, rates, a gallery and direct bookings, without the platforms’ commission.',
      restaurant: 'The menu on your phone, online orders and the allergens for every dish.',
      stomatologic: 'The dentist, the practice, treatments explained and the CAS reimbursement.',
      beauty: 'Services, a gallery of your work and booking in one tap.',
      brasov: 'Websites for businesses in Brașov, done remotely, at the same prices.',
      romania: 'Websites for businesses across Romania, with public prices and installments.',
    },
    sibiu: {
      title: 'Web design in Sibiu',
      text: 'The agency is in Sibiu: coded websites, online stores and ads for the city’s businesses.',
    },
    groups: {
      zone: {
        eyebrow: 'Sibiu and the rest of Romania',
        title: { main: 'Where', accent: 'we work.' },
      },
      profesii: {
        eyebrow: 'Health and professional services',
        title: { main: 'Where trust', accent: 'comes before price.' },
      },
      turism: {
        eyebrow: 'Tourism and food',
        title: { main: 'Where people', accent: 'book and order.' },
      },
      meserii: {
        eyebrow: 'Construction, manufacturing and trades',
        title: { main: 'Where the client', accent: 'asks for a quote.' },
      },
      oameni: {
        eyebrow: 'Beauty, education and sport',
        title: { main: 'Where people', accent: 'book an appointment.' },
      },
      services: {
        eyebrow: 'More specific services',
        title: { main: 'What we build,', accent: 'piece by piece.' },
      },
    },
    meta: {
      title: 'Websites by industry | Nova Visio Tech',
      description:
        'What your business website needs, by industry: health, lawyers, real estate, construction, guesthouses, cafés and more. With prices and examples.',
    },
    crumbs: ['Services', 'Websites by industry'],
    hero: {
      eyebrow: 'Websites by industry',
      title: 'A website for your industry,',
      accent: 'not a template with a different name.',
      lead: 'A patient looks for something different from a tourist, and a B2B buyer for something different from a salon client. On each page below you’ll find what clients in that industry look for, the advertising rules that apply, the right price and, where we have one, a real project.',
      facts: [
        'industries and areas, each with its own page',
        'business website, the Start package',
        '3 installments',
        'no interest and no bank',
      ],
      primary: 'Get a free quote',
    },
    faq: {
      eyebrow: 'Frequently asked questions',
      title: { main: 'Can’t find', accent: 'your industry?' },
      items: [
        {
          q: 'My industry isn’t on the list. Can you build one for me too?',
          a: 'Yes. The pages here are the industries we get the most questions about, not the only ones we work in. Tell us what you do and you’ll get a recommendation.',
        },
        {
          q: 'Is the price different depending on the industry?',
          a: 'No. The price depends on how many pages and features the website has, not on the industry. The packages are the same for everyone, on the pricing page.',
        },
        {
          q: 'Do you have ready-made templates by industry?',
          a: 'No. Every website is designed and written for your business. What we reuse is experience: we know what questions a patient or a tourist has before they call.',
        },
      ],
    },
  },
  de: {
    message: 'Hallo! Ich möchte eine Website für meine Firma. Meine Branche: ',
    niches: {
      'service-auto':
        'Eine Seite für jede Leistung (Zahnriemen, Bremsen, TÜV), Telefon und WhatsApp mit einem Tipp.',
      productie: 'Für B2B-Einkäufer: Kapazitäten, Zertifikate, Angebotsanfrage.',
      pensiune: 'Zimmer, Preise, Galerie und Direktbuchungen, ohne die Provision der Plattformen.',
      restaurant:
        'Die Speisekarte auf dem Handy, Online-Bestellungen und die Allergene bei jedem Gericht.',
      stomatologic:
        'Der Zahnarzt, die Praxis, verständlich erklärte Behandlungen und die CAS-Erstattung.',
      beauty: 'Leistungen, eine Galerie Ihrer Arbeiten und Terminbuchung mit einem Tipp.',
      brasov: 'Websites für Firmen in Kronstadt (Brașov), aus der Ferne, zu denselben Preisen.',
      romania: 'Websites für Firmen in ganz Rumänien, mit öffentlichen Preisen und Raten.',
    },
    sibiu: {
      title: 'Webdesign in Hermannstadt',
      text: 'Die Agentur sitzt in Hermannstadt (Sibiu): programmierte Websites, Onlineshops und Werbung für die Firmen der Stadt.',
    },
    groups: {
      zone: {
        eyebrow: 'Hermannstadt und das übrige Rumänien',
        title: { main: 'Wo', accent: 'wir arbeiten.' },
      },
      profesii: {
        eyebrow: 'Gesundheit und freie Berufe',
        title: { main: 'Wo Vertrauen', accent: 'vor dem Preis kommt.' },
      },
      turism: {
        eyebrow: 'Tourismus und Gastronomie',
        title: { main: 'Wo Menschen', accent: 'buchen und bestellen.' },
      },
      meserii: {
        eyebrow: 'Bau, Produktion und Handwerk',
        title: { main: 'Wo der Kunde', accent: 'ein Angebot anfragt.' },
      },
      oameni: {
        eyebrow: 'Beauty, Bildung und Sport',
        title: { main: 'Wo Menschen', accent: 'einen Termin buchen.' },
      },
      services: {
        eyebrow: 'Genauere Leistungen',
        title: { main: 'Was wir bauen,', accent: 'Stück für Stück.' },
      },
    },
    meta: {
      title: 'Websites nach Branche | Nova Visio Tech',
      description:
        'Was die Website Ihrer Firma braucht, nach Branche: Gesundheit, Anwälte, Immobilien, Bau, Pensionen, Cafés und mehr. Mit Preisen und Beispielen.',
    },
    crumbs: ['Leistungen', 'Websites nach Branche'],
    hero: {
      eyebrow: 'Websites nach Branche',
      title: 'Eine Website für Ihre Branche,',
      accent: 'keine Vorlage mit anderem Namen.',
      lead: 'Ein Patient sucht etwas anderes als ein Tourist, ein B2B-Einkäufer etwas anderes als eine Salonkundin. Auf jeder Seite unten finden Sie, was Kunden in der jeweiligen Branche suchen, welche Werberegeln gelten, den passenden Preis und, wo wir eines haben, ein echtes Projekt.',
      facts: [
        'Branchen und Regionen, jede mit eigener Seite',
        'Firmenwebsite, das Paket Start',
        '3 Raten',
        'ohne Zinsen und ohne Bank',
      ],
      primary: 'Kostenloses Angebot anfragen',
    },
    faq: {
      eyebrow: 'Häufige Fragen',
      title: { main: 'Ihre Branche', accent: 'ist nicht dabei?' },
      items: [
        {
          q: 'Meine Branche steht nicht in der Liste. Machen Sie das auch für mich?',
          a: 'Ja. Die Seiten hier sind die Branchen, zu denen wir die meisten Fragen bekommen, nicht die einzigen, in denen wir arbeiten. Schreiben Sie uns, was Sie machen, und Sie bekommen eine Empfehlung.',
        },
        {
          q: 'Ist der Preis je nach Branche unterschiedlich?',
          a: 'Nein. Der Preis hängt davon ab, wie viele Seiten und Funktionen die Website hat, nicht von der Branche. Die Pakete sind für alle gleich, auf der Preisseite.',
        },
        {
          q: 'Haben Sie fertige Vorlagen nach Branche?',
          a: 'Nein. Jede Website wird für Ihre Firma gestaltet und geschrieben. Was wir wiederverwenden, ist Erfahrung: Wir wissen, welche Fragen ein Patient oder ein Tourist hat, bevor er anruft.',
        },
      ],
    },
  },
};

/** Paginile din meniu (NICHES) numite în fiecare grupă; restul vin din catalog.ts, după `hub`. */
const GROUP_NICHES: Record<HubGroup, string[]> = {
  zone: ['brasov', 'romania'],
  profesii: ['stomatologic'],
  turism: ['pensiune', 'restaurant'],
  meserii: ['productie', 'service-auto'],
  oameni: ['beauty'],
};
const GROUP_ORDER: HubGroup[] = ['zone', 'profesii', 'turism', 'meserii', 'oameni'];

export const hubIn = (locale: Locale): BlockPage => {
  const t = TEXTS[locale];
  const niches = nichesIn(locale);
  const pages = pagesIn(locale);

  /** Un card spre o pagină: din NICHES (meniu) sau din catalog.ts (paginile noi). */
  const card = (id: string): BentoBlock['items'][number] => {
    const niche = niches.find((x) => x.id === id);
    if (niche) return { title: niche.name, text: t.niches[id] ?? '', href: niche.href };
    const page = pages.find((x) => x.id === id);
    if (!page)
      throw new Error(`Hub (${locale}): pagina „${id}” nu e în NICHES sau în domenii/catalog.ts`);
    return { title: page.name, text: page.short, href: page.href };
  };

  /** O grupă din hub: paginile din meniu numite aici + paginile din catalog cu `hub` pe grupa ei. */
  const group = (key: HubGroup, extra: BentoBlock['items'] = []): BentoBlock => ({
    type: 'bento',
    ...t.groups[key],
    items: [
      ...extra,
      ...GROUP_NICHES[key].map(card),
      ...pages.filter((p) => p.hub === key).map((p) => card(p.id)),
    ],
  });

  const groups: BentoBlock[] = [
    ...GROUP_ORDER.map((key) =>
      key === 'zone' ? group(key, [{ ...t.sibiu, href: pageHref('home', locale) }]) : group(key),
    ),
    {
      type: 'bento',
      ...t.groups.services,
      items: pages.filter((p) => p.kind === 'service').map((p) => card(p.id)),
    },
  ];

  /** Câte pagini pe domenii și zone leagă hub-ul (fără serviciile mai precise). */
  const domains = groups.slice(0, -1).reduce((n, g) => n + g.items.length, 0);
  const [domainsLabel, startLabel, installments, installmentsLabel] = t.hero.facts;

  return {
    meta: t.meta,
    crumbs: [
      { label: t.crumbs[0], href: pageHref('web-design', locale) },
      { label: t.crumbs[1], href: pageHref('hub', locale) },
    ],
    hero: {
      eyebrow: t.hero.eyebrow,
      title: t.hero.title,
      accent: t.hero.accent,
      lead: t.hero.lead,
      facts: [
        { value: String(domains), label: domainsLabel },
        { value: planByName('Start', locale).price, label: startLabel },
        { value: installments, label: installmentsLabel },
      ],
      visual: 'build',
      primary: { label: t.hero.primary, message: t.message },
      secondary: pricesLink(locale),
    },
    blocks: [...groups, { type: 'faq', ...t.faq }],
    cta: quoteCta(t.message, undefined, locale),
  };
};

export const hub = hubIn('ro');
export const hubEn = hubIn('en');
export const hubDe = hubIn('de');
