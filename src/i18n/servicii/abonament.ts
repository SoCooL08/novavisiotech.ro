/**
 * /site-web-abonament-lunar/: pagină nouă (oct 2026), cuvântul „site abonament lunar” (+ „site plată lunară”).
 * Vinde grupa „pachet-complet” din pricing.ts (Lansare, Creștere, Scalare). Articolul /site-web-in-rate/
 * rămâne pe „site în rate” (plata unui site în tranșe); aici e abonamentul cu site, mentenanță și reclame.
 * Toate sumele sunt calculate din pricing.ts, ca să nu rămână în urmă la o scumpire.
 */
import type { BlockPage } from '../types';
import { monthlyPlans, quoteCta } from '../domenii/shared';
import { footnoteOf, planByName } from './shared';

const MESSAGE = 'Salut! Mă interesează site-ul cu abonament lunar. Am o firmă de ';

/** „1.100 €” / „de la 449 €” → 1100 / 449 */
const eur = (text: string) => Number(text.replace(/[^\d]/g, ''));
const fmt = (n: number) => `${n.toLocaleString('ro-RO')} €`;

const lansare = planByName('Lansare');
const crestere = planByName('Creștere');
const start = planByName('Start');
/** Setup-ul e în nota pachetului: „390 € setup · contract 12 luni · …” */
const setup = eur(lansare.note?.split('·')[0] ?? '');
if (!setup) throw new Error('Setup-ul pachetului Lansare lipsește din nota lui (pricing.ts)');
const year = setup + 12 * eur(lansare.price);

export const abonament: BlockPage = {
  meta: {
    title: `Site cu abonament lunar, de la ${lansare.price} | Nova Visio Tech`,
    description: `Site, mentenanță și reclame într-un abonament lunar: ${fmt(setup)} setup, apoi de la ${lansare.price}/lună, contract de 12 luni. Site-ul rămâne al tău la final.`,
  },
  crumbs: [
    { label: 'Prețuri', href: '/preturi/' },
    { label: 'Site cu abonament lunar', href: '/site-web-abonament-lunar/' },
  ],
  service: { name: 'Site web cu abonament lunar', type: 'Web design și marketing' },
  hero: {
    eyebrow: 'Abonament lunar · site inclus',
    title: 'Site cu abonament lunar:',
    accent: 'fără costul de dezvoltare la început.',
    lead: `În loc să plătești ${start.price} pe un site și apoi separat mentenanța și reclamele, plătești ${fmt(setup)} la început și o sumă fixă pe lună. Intră site-ul, găzduirea, mentenanța, modificările lunare și administrarea reclamelor. Contractul e pe 12 luni, iar site-ul rămâne al tău.`,
    facts: [
      { value: fmt(setup), label: 'setup, o singură dată' },
      { value: lansare.price, label: 'pe lună, pachetul Lansare' },
      { value: '12 luni', label: 'contract, apoi site-ul e al tău' },
    ],
    visual: 'build',
    primary: { label: 'Cere o ofertă gratuită', message: MESSAGE },
    secondary: { label: 'Vezi pachetele', href: '#preturi' },
  },
  blocks: [
    {
      type: 'breakdown',
      eyebrow: 'Calculul pe un an',
      title: { main: 'Cât plătești', accent: 'în primul an.' },
      text: 'Pachetul Lansare, fără nimic ascuns. Bugetul de reclamă (banii care ajung la Google sau Meta) se plătește separat, direct de pe cardul tău.',
      caption: 'Lansare · 12 luni',
      rows: [
        { label: 'Setup', hint: 'o singură dată, la semnare', value: fmt(setup) },
        {
          label: `12 × ${lansare.price}`,
          hint: 'site, găzduire, mentenanță, reclame, 2 ore de modificări',
          value: fmt(12 * eur(lansare.price)),
        },
        { label: 'Total în primul an', value: fmt(year), accent: true },
      ],
      note: `Același site (${start.name}, 1–3 pagini) costă ${start.price} plătit separat, la care se adaugă mentenanța și onorariul pentru reclame. Abonamentul are sens dacă vrei și reclamele, nu doar site-ul.`,
    },
    {
      type: 'compare',
      eyebrow: 'Pentru cine',
      title: { main: 'Abonament sau plată unică?', accent: 'Depinde de ce vrei de la site.' },
      bad: {
        title: 'Plata unică e mai bună dacă',
        items: [
          'Vrei doar site-ul, fără reclame',
          'Ai deja pe cineva pentru mentenanță',
          'Nu vrei un contract de 12 luni',
          'Poți plăti site-ul în 3 tranșe',
        ],
      },
      good: {
        title: 'Abonamentul e mai bun dacă',
        items: [
          'Pornești o firmă și nu vrei o sumă mare la început',
          'Vrei site și reclame de la aceeași echipă',
          'Vrei modificări lunare fără să ceri ofertă de fiecare dată',
          'Vrei raport și discuție de strategie în fiecare lună',
        ],
      },
    },
    monthlyPlans(
      `Lansare pentru un site de 1–3 pagini și o platformă de reclame, ${crestere.name} pentru un site de 5–8 pagini cu Google și Meta, Scalare pentru magazine și firme cu mai multe campanii.`,
    ),
    {
      type: 'steps',
      eyebrow: 'Cum începe',
      title: { main: 'De la semnare', accent: 'la prima campanie.' },
      steps: [
        {
          title: 'Discuția',
          text: 'Ce vinzi, cui, ce buget de reclamă ai. Primești recomandarea de pachet, de obicei în cel mult 2 ore.',
        },
        {
          title: 'Contract și setup',
          text: `Plătești ${fmt(setup)} și semnăm contractul pe 12 luni. Garanție 30 de zile: dacă te răzgândești, îți returnăm setup-ul.`,
        },
        {
          title: 'Site-ul',
          text: 'Construim site-ul cu textele și pozele tale.',
        },
        {
          title: 'Reclamele și raportul',
          text: 'Pornim campaniile, le optimizăm și primești raportul lunar, cu un apel de strategie.',
        },
      ],
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Ce ne întreabă', accent: 'despre abonament.' },
      items: [
        {
          q: 'Ce se întâmplă după 12 luni?',
          a: 'Site-ul rămâne al tău. Îl poți lăsa la noi doar pe mentenanță sau îl poți muta la altă firmă, cu tot cu domeniu.',
        },
        {
          q: 'E inclus și bugetul de reclamă?',
          a: 'Nu. Abonamentul acoperă munca noastră. Bugetul de reclamă îl plătești direct către Google sau Meta, de pe cardul tău, și vezi fiecare leu cheltuit.',
        },
        {
          q: 'Ce intră în orele de modificări?',
          a: footnoteOf('mentenanta')?.replace('* ', '') ?? '',
        },
        {
          q: 'E la fel cu un site în rate?',
          a: `Nu. În rate plătești doar site-ul, în 3 tranșe fără dobândă (la ${start.name}: ${start.deposit} avans + ${start.installments}). Abonamentul include și mentenanța, modificările și reclamele, pe 12 luni.`,
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'Alte feluri', accent: 'de a începe.' },
      services: ['web-design', 'google-ads', 'mentenanta'],
      niches: ['landing-page', 'judetul-sibiu', 'romania'],
      guidesTitle: 'Ghiduri utile',
      guides: [
        { label: 'Site web în rate: cum funcționează', href: '/site-web-in-rate/' },
        { label: 'Site sau Google Ads: cu ce începi', href: '/site-sau-google-ads-cu-ce-incepi/' },
        { label: 'Cât costă un site în România', href: '/cat-costa-un-site-in-romania/' },
      ],
    },
  ],
  cta: quoteCta(MESSAGE),
};
