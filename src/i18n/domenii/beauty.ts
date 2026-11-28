/**
 * /creare-site-salon-beauty/: pagină nouă (oct 2026), pe baza proiectelor reale AruLash Academy
 * (Mangalia, programări prin mesajele de Instagram) și Maison Ducil (Bangkok, site în TH și EN).
 */
import { plansOf, PRICES_LINK } from '../servicii/shared';
import type { BlockPage } from '../types';
import { quoteCta } from './shared';

const MESSAGE = 'Salut! Am un salon beauty și aș vrea un site.';

export const beauty: BlockPage = {
  meta: {
    title: 'Creare site salon beauty și academie | Nova Visio Tech',
    description:
      'Site pentru salon de înfrumusețare sau academie beauty: lucrările în galerie, cursuri, recenzii și programare dintr-un click. Exemple reale: AruLash, Maison Ducil.',
  },
  crumbs: [
    { label: 'Servicii', href: '/servicii-web-design/' },
    { label: 'Site pentru salon beauty', href: '/creare-site-salon-beauty/' },
  ],
  service: { name: 'Creare site pentru salon beauty', type: 'Web design beauty' },
  hero: {
    eyebrow: 'Site pentru saloane și academii beauty',
    title: 'Site pentru salon beauty,',
    accent: 'cu lucrările în față.',
    lead: 'În beauty, clientele aleg cu ochii: vor să vadă lucrările, stilurile și cine le face. Un site bun le arată exact asta și le duce dintr-un click la programare, pe WhatsApp sau pe Instagram.',
    facts: [
      { value: 'Instagram', label: 'programările AruLash vin direct în mesaje' },
      { value: 'TH · EN', label: 'site bilingv pentru Maison Ducil' },
      { value: '3 tranșe', label: 'fără dobândă și fără bancă' },
    ],
    visual: 'reels',
    primary: { label: 'Cere o ofertă gratuită', message: MESSAGE },
    secondary: { label: 'Vezi exemplele reale', href: '#exemple' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Ce vrea să vadă o clientă',
      title: { main: 'Ce vrea să vadă', accent: 'o clientă nouă.' },
      items: [
        {
          title: 'Lucrările, în galerie',
          text: 'Înainte și după, pe stiluri, cu poze de la tine. E argumentul care vinde cel mai bine.',
        },
        {
          title: 'Serviciile și stilurile',
          text: 'Ce faci, cum se numește fiecare stil și cât durează, explicat pentru cine nu știe termenii.',
        },
        {
          title: 'Cursurile, pe larg',
          text: 'Pentru academii: ce se învață, câte zile, câte cursante în grupă, suportul de după curs.',
        },
        {
          title: 'Recenziile',
          text: 'Ce spun clientele și cursantele, aduse pe site din Google sau Instagram.',
        },
        {
          tag: 'Esențial',
          title: 'Programare dintr-un click',
          text: 'Butoanele duc direct în WhatsApp sau în mesajele de Instagram, acolo unde ți-e mai ușor să răspunzi.',
        },
        {
          title: 'Instagram, legat de site',
          text: 'Site-ul te aduce în Google pe „extensii gene + oraș”, Instagram arată ultimele lucrări. Unul îl completează pe celălalt.',
        },
      ],
    },
    {
      type: 'proof',
      id: 'exemple',
      eyebrow: 'Exemple reale',
      title: { main: 'Două academii,', accent: 'două țări.' },
      text: 'AruLash Academy din Mangalia (cursuri, portofoliu, programări prin Instagram) și Maison Ducil din Bangkok (site în thailandeză și engleză, cursuri online și produse).',
      clients: ['arulash', 'maisonducil'],
      internal: true,
      link: { label: 'Vezi tot portofoliul', href: '/portofoliu/' },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Prețuri',
      title: { main: 'Site-uri', accent: 'codate de la zero.' },
      text: 'Un landing page ajunge pentru un salon la început de drum. O academie cu mai multe cursuri are nevoie de Start sau Business.',
      plans: plansOf('site-uri', ['Landing', 'Start', 'Business']),
      split: true,
      link: PRICES_LINK,
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Ce ne întreabă', accent: 'saloanele.' },
      items: [
        {
          q: 'Am deja Instagram. De ce aș avea site?',
          a: 'Instagram arată lucrările celor care te urmăresc deja. Site-ul te aduce în Google când cineva caută serviciul tău în oraș și pune într-un singur loc prețurile, cursurile și programarea.',
        },
        {
          q: 'Programările pot rămâne pe Instagram?',
          a: 'Da. La AruLash, butoanele de programare duc direct în mesajele de Instagram, unde se fac programările. Se poate la fel și pe WhatsApp.',
        },
        {
          q: 'Pot vinde și produse?',
          a: 'Da, cu un magazin online. Sau, ca la Maison Ducil, site-ul poate trimite spre magazinul pe care îl folosești deja.',
        },
        {
          q: 'Pot avea site-ul și în engleză?',
          a: 'Da. Pachetul Premium include site-ul în mai multe limbi.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'Mai multe clientele,', accent: 'din mai multe locuri.' },
      services: ['social-media', 'meta-ads', 'vizibil-local'],
      niches: ['fitness', 'fotograf', 'stomatologic', 'brasov', 'romania'],
      guidesTitle: 'Ghiduri utile',
      guides: [
        {
          label: 'Reclame pe Facebook și Instagram pentru afaceri locale',
          href: '/reclame-facebook-instagram-afaceri-locale/',
        },
        { label: 'Recenziile Google: cum le ceri', href: '/recenzii-google-cum-le-ceri-sibiu/' },
        {
          label: 'Landing page sau site de prezentare?',
          href: '/landing-page-sau-site-de-prezentare/',
        },
      ],
    },
  ],
  cta: quoteCta(MESSAGE),
};
