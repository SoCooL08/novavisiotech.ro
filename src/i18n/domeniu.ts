/**
 * /verificare-domeniu-ro/: verificarea gratuită de domeniu (.ro, plus .com și .eu). Domeniile ies din
 * numele scris de om (src/lib/domenii.ts), verificarea o face /api/domeniu/. În 3 limbi; paritatea
 * (aceleași liste, aceleași cifre) e verificată la build. `client` ajunge în scriptul paginii ca
 * JSON; în `waMessage`, {d} e domeniul liber.
 */
import type { Locale } from './config';
import { assertParity } from './parity';

const RO = {
  meta: {
    title: 'Verificare domeniu .ro liber, gratuit | Nova Visio Tech',
    description:
      'Verifică gratuit dacă domeniul .ro al firmei tale e liber, plus variantele .com și .eu. Rezultatul vine în câteva secunde, fără cont și fără email.',
  },
  crumb: { label: 'Verificare domeniu', href: '/verificare-domeniu-ro/' },
  schema: {
    name: 'Verificare domeniu .ro',
    description: 'Verifică dacă un domeniu .ro, .com sau .eu e liber, pornind de la numele firmei.',
  },
  hero: {
    eyebrow: 'Unealtă gratuită · Domenii',
    title: 'Verifică dacă domeniul .ro',
    accent: 'al firmei tale e liber.',
    lead: 'Scrii numele firmei sau domeniul dorit, iar noi întrebăm registrele .ro, .com și .eu. Afli în câteva secunde ce e liber și, la ce e ocupat, din ce an.',
  },
  form: {
    label: 'Numele firmei sau domeniul',
    placeholder: 'ex. Cafeneaua din Piața Mică sau cafenea.ro',
    submit: 'Verifică',
    hint: 'Diacriticele și spațiile le scoatem noi. Nu salvăm ce cauți.',
  },
  result: { eyebrow: 'Rezultatul', title: 'Ce am găsit' },
  faq: {
    eyebrow: '[01] · Întrebări',
    title: { main: 'Ce trebuie să știi', accent: 'despre domeniu.' },
    items: [
      {
        q: 'Cât costă un domeniu .ro?',
        a: 'De obicei sub 15 € pe an, la orice registrar acreditat de RoTLD. Atenție la ofertele „gratuite în primul an”, care se scumpesc la reînnoire.',
      },
      {
        q: 'Pe numele cui îl înregistrez?',
        a: 'Pe numele firmei tale, mereu. Dacă agenția îl înregistrează pe numele ei, site-ul tău depinde de ea. La noi, domeniul e al tău de la început.',
      },
      {
        q: '.ro sau .com?',
        a: 'Pentru clienți din România, .ro: oamenii îl recunosc, iar Google îl leagă de țară. Un .com are sens dacă vinzi și în afara țării. Dacă le poți lua pe amândouă, ia-le.',
      },
      {
        q: 'Ce fac dacă numele e ocupat?',
        a: 'Încearcă varianta cu cratimă sau adaugă orașul ori domeniul de activitate (ex. cafenea-sibiu.ro). Evită cifrele și prescurtările greu de dictat la telefon.',
      },
    ],
  },
  cta: {
    eyebrow: 'Ai găsit domeniul?',
    title: 'Îți facem site-ul pe el.',
    text: 'Landing de la 260 €, site de prezentare de la 550 €, în 3 tranșe fără dobândă. Domeniul rămâne pe numele tău.',
    message: 'Salut! Am verificat domeniul pe site-ul vostru și aș vrea o ofertă pentru un site.',
  },
  client: {
    checking: 'verificăm…',
    free: 'Liber',
    taken: 'Ocupat',
    unknown: 'Fără răspuns',
    since: 'înregistrat în',
    freeNote: 'E liber! Înregistrează-l pe numele firmei tale, nu al agenției.',
    takenNote: 'Ocupat? Încearcă varianta cu cratimă sau cu orașul (ex. numele-sibiu.ro).',
    waLabel: 'Vreau site pe acest domeniu',
    waMessage: 'Salut! Domeniul {d} e liber și aș vrea un site pe el.',
    invalid: 'Scrie un nume de firmă sau un domeniu (ex. firma.ro).',
    limit: 'Ai făcut multe verificări într-un timp scurt. Mai încearcă peste câteva minute.',
    failed: 'Nu am putut verifica acum. Mai încearcă o dată.',
  },
};

export type DomeniuContent = typeof RO;

const EN: DomeniuContent = {
  meta: {
    title: 'Free .ro domain availability check | Nova Visio Tech',
    description:
      'Check for free whether your business’s .ro domain is available, plus the .com and .eu versions. Results in a few seconds, no account and no email.',
  },
  crumb: { label: 'Domain check', href: '/en/ro-domain-checker/' },
  schema: {
    name: '.ro domain checker',
    description:
      'Checks whether a .ro, .com or .eu domain is available, starting from the business name.',
  },
  hero: {
    eyebrow: 'Free tool · Domains',
    title: 'Check whether your business’s',
    accent: '.ro domain is available.',
    lead: 'Type the business name or the domain you want and we ask the .ro, .com and .eu registries. In a few seconds you know what’s free and, for what’s taken, since when.',
  },
  form: {
    label: 'Business name or domain',
    placeholder: 'e.g. The Little Square Café or cafe.ro',
    submit: 'Check',
    hint: 'We remove diacritics and spaces for you. We don’t save what you search for.',
  },
  result: { eyebrow: 'The result', title: 'What we found' },
  faq: {
    eyebrow: '[01] · Questions',
    title: { main: 'What to know', accent: 'about your domain.' },
    items: [
      {
        q: 'How much does a .ro domain cost?',
        a: 'Usually under €15 a year, from any RoTLD-accredited registrar. Watch out for “free for the first year” offers that get more expensive on renewal.',
      },
      {
        q: 'In whose name should I register it?',
        a: 'Your business’s, always. If the agency registers it in its own name, your website depends on them. With us, the domain is yours from day one.',
      },
      {
        q: '.ro or .com?',
        a: 'For customers in Romania, .ro: people recognise it and Google ties it to the country. A .com makes sense if you also sell abroad. If you can get both, take both.',
      },
      {
        q: 'What if the name is taken?',
        a: 'Try the hyphenated version or add the city or your line of business (e.g. cafe-sibiu.ro). Avoid numbers and abbreviations that are hard to spell out on the phone.',
      },
    ],
  },
  cta: {
    eyebrow: 'Found your domain?',
    title: 'We’ll build your website on it.',
    text: 'A landing page from €260, a business website from €550, in 3 interest-free installments. The domain stays in your name.',
    message: 'Hi! I checked a domain on your website and I’d like a quote for a website.',
  },
  client: {
    checking: 'checking…',
    free: 'Available',
    taken: 'Taken',
    unknown: 'No answer',
    since: 'registered in',
    freeNote: 'It’s available! Register it in your business’s name, not the agency’s.',
    takenNote: 'Taken? Try the hyphenated version or add the city (e.g. name-sibiu.ro).',
    waLabel: 'I want a website on this domain',
    waMessage: 'Hi! The domain {d} is available and I’d like a website on it.',
    invalid: 'Type a business name or a domain (e.g. business.ro).',
    limit: 'You ran a lot of checks in a short time. Please try again in a few minutes.',
    failed: 'We couldn’t check right now. Please try again.',
  },
};

const DE: DomeniuContent = {
  meta: {
    title: '.ro-Domain prüfen, kostenlos | Nova Visio Tech',
    description:
      'Prüfen Sie kostenlos, ob die .ro-Domain Ihrer Firma frei ist, dazu die .com- und .eu-Variante. Ergebnis in wenigen Sekunden, ohne Konto und ohne E-Mail.',
  },
  crumb: { label: 'Domain-Check', href: '/de/ro-domain-check/' },
  schema: {
    name: '.ro-Domain-Check',
    description: 'Prüft, ob eine .ro-, .com- oder .eu-Domain frei ist, ausgehend vom Firmennamen.',
  },
  hero: {
    eyebrow: 'Kostenloses Tool · Domains',
    title: 'Prüfen Sie, ob die .ro-Domain',
    accent: 'Ihrer Firma frei ist.',
    lead: 'Geben Sie den Firmennamen oder die gewünschte Domain ein, und wir fragen die Register für .ro, .com und .eu. In wenigen Sekunden wissen Sie, was frei ist und seit wann vergebene Domains registriert sind.',
  },
  form: {
    label: 'Firmenname oder Domain',
    placeholder: 'z. B. Café am Kleinen Ring oder cafe.ro',
    submit: 'Prüfen',
    hint: 'Sonderzeichen und Leerzeichen entfernen wir. Wir speichern Ihre Suche nicht.',
  },
  result: { eyebrow: 'Das Ergebnis', title: 'Was wir gefunden haben' },
  faq: {
    eyebrow: '[01] · Fragen',
    title: { main: 'Was Sie über', accent: 'Ihre Domain wissen sollten.' },
    items: [
      {
        q: 'Was kostet eine .ro-Domain?',
        a: 'Meist unter 15 € pro Jahr, bei jedem von RoTLD akkreditierten Registrar. Vorsicht bei Angeboten „im ersten Jahr gratis“, die bei der Verlängerung teurer werden.',
      },
      {
        q: 'Auf wessen Namen registriere ich sie?',
        a: 'Immer auf den Namen Ihrer Firma. Registriert die Agentur sie auf ihren eigenen Namen, hängt Ihre Website von ihr ab. Bei uns gehört die Domain von Anfang an Ihnen.',
      },
      {
        q: '.ro oder .com?',
        a: 'Für Kunden in Rumänien .ro: Die Leute erkennen sie, und Google ordnet sie dem Land zu. Eine .com lohnt sich, wenn Sie auch ins Ausland verkaufen. Wenn Sie beide bekommen können, nehmen Sie beide.',
      },
      {
        q: 'Was, wenn der Name vergeben ist?',
        a: 'Versuchen Sie die Variante mit Bindestrich oder ergänzen Sie die Stadt oder Ihre Branche (z. B. cafe-sibiu.ro). Vermeiden Sie Ziffern und Abkürzungen, die man am Telefon schwer buchstabiert.',
      },
    ],
  },
  cta: {
    eyebrow: 'Domain gefunden?',
    title: 'Wir bauen Ihre Website darauf.',
    text: 'Landingpage ab 260 €, Firmen-Website ab 550 €, in 3 Raten ohne Zinsen. Die Domain bleibt auf Ihren Namen.',
    message:
      'Hallo! Ich habe auf Ihrer Website eine Domain geprüft und hätte gern ein Angebot für eine Website.',
  },
  client: {
    checking: 'wird geprüft…',
    free: 'Frei',
    taken: 'Vergeben',
    unknown: 'Keine Antwort',
    since: 'registriert',
    freeNote: 'Sie ist frei! Registrieren Sie sie auf den Namen Ihrer Firma, nicht der Agentur.',
    takenNote:
      'Vergeben? Versuchen Sie die Variante mit Bindestrich oder mit der Stadt (z. B. name-sibiu.ro).',
    waLabel: 'Ich möchte eine Website auf dieser Domain',
    waMessage: 'Hallo! Die Domain {d} ist frei und ich hätte gern eine Website darauf.',
    invalid: 'Geben Sie einen Firmennamen oder eine Domain ein (z. B. firma.ro).',
    limit:
      'Sie haben in kurzer Zeit viele Prüfungen gemacht. Bitte versuchen Sie es in ein paar Minuten erneut.',
    failed: 'Wir konnten gerade nicht prüfen. Bitte versuchen Sie es noch einmal.',
  },
};

const DOMENIU: Record<Locale, DomeniuContent> = { ro: RO, en: EN, de: DE };
for (const l of ['en', 'de'] as const) assertParity(RO, DOMENIU[l], l, 'domeniu');

export const domeniu = (locale: Locale): DomeniuContent => DOMENIU[locale];
export type DomeniuClient = DomeniuContent['client'] & { wa: string };
