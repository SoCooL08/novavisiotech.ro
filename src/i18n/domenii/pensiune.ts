/**
 * /creare-site-pensiune/: pagină nouă (oct 2026), pe baza proiectului real Sonnenhaus (Marpod).
 * Exemplul Sonnenhaus: rezervările pe WhatsApp (cifra „x2” de pe vechiul site a fost scoasă pe 27 nov 2026).
 */
import { plansOf, PRICES_LINK } from '../servicii/shared';
import type { BlockPage } from '../types';
import { quoteCta } from './shared';

const MESSAGE = 'Salut! Am o pensiune și aș vrea un site cu rezervări directe.';

export const pensiune: BlockPage = {
  meta: {
    title: 'Creare site pentru pensiune, cu rezervări | Nova Visio Tech',
    description:
      'Site pentru pensiune sau casă de vacanță: camere și tarife, galerie, hartă, recenzii și rezervări directe pe WhatsApp. Exemplu real: Sonnenhaus, lângă Sibiu.',
  },
  crumbs: [
    { label: 'Servicii', href: '/servicii-web-design/' },
    { label: 'Site pentru pensiune', href: '/creare-site-pensiune/' },
  ],
  service: { name: 'Creare site pentru pensiune', type: 'Web design pentru turism' },
  hero: {
    eyebrow: 'Site pentru pensiuni și case de vacanță',
    title: 'Site pentru pensiune,',
    accent: 'cu rezervări directe.',
    lead: 'Platformele de rezervări aduc oaspeți, dar iau comision la fiecare rezervare. Un site al tău, cu camerele, prețurile și un buton de WhatsApp, îi lasă pe oaspeții care te-au găsit deja să rezerve direct la tine.',
    facts: [
      { value: 'WhatsApp', label: 'rezervări direct pe WhatsApp la Sonnenhaus' },
      { value: 'RO · EN · DE', label: 'site în mai multe limbi, la Premium' },
      { value: '3 tranșe', label: 'fără dobândă și fără bancă' },
    ],
    visual: 'build',
    primary: { label: 'Cere o ofertă gratuită', message: MESSAGE },
    secondary: { label: 'Vezi exemplul real', href: '/portofoliu/sonnenhaus/' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Ce caută un oaspete',
      title: { main: 'Ce caută un oaspete', accent: 'înainte să rezerve.' },
      text: 'Dacă nu găsește repede răspunsurile, se întoarce pe platformă și rezervă de acolo, cu comision.',
      items: [
        {
          title: 'Camerele, cu poze reale',
          text: 'Fiecare cameră cu pozele ei, capacitatea și ce include. Fără poze de catalog.',
        },
        {
          title: 'Prețul, fără să întrebe',
          text: 'Tarife pe sezon, mic dejun, copii, închirierea întregii case. Cine vede prețul rezervă mai ușor.',
        },
        {
          title: 'Unde ești și ce e în jur',
          text: 'Hartă, drumul de acces și atracțiile din zonă, după timpul de mers cu mașina.',
        },
        {
          title: 'Recenziile',
          text: 'Recenziile de pe Google, Booking sau TripAdvisor, aduse pe site, ca oaspetele să nu mai plece să le caute.',
        },
        {
          title: 'Regulile casei',
          text: 'Check-in, anulare, animale, avans. Întrebările frecvente puse o dată, nu la fiecare telefon.',
        },
        {
          tag: 'Esențial',
          title: 'Rezervare la un click',
          text: 'Un buton de WhatsApp sau de telefon vizibil pe mobil, pe fiecare pagină.',
        },
      ],
    },
    {
      type: 'proof',
      eyebrow: 'Exemplu real',
      title: { main: 'Sonnenhaus:', accent: 'rezervări direct pe WhatsApp.' },
      text: 'Pensiunea Sonnenhaus din Marpod are pe site camerele, tarifele, galeria, harta zonei și rezervarea pe WhatsApp, confirmată cu un avans de 50%.',
      clients: ['sonnenhaus'],
      internal: true,
      link: { label: 'Vezi tot portofoliul', href: '/portofoliu/' },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Prețuri',
      title: { main: 'Site-uri', accent: 'codate de la zero.' },
      text: 'Pentru o pensiune, Business e de obicei suficient. Premium adaugă site-ul în mai multe limbi (română, engleză, germană), pentru turiștii străini.',
      plans: plansOf('site-uri', ['Start', 'Business', 'Premium']),
      split: true,
      link: PRICES_LINK,
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Ce ne întreabă', accent: 'proprietarii de pensiuni.' },
      items: [
        {
          q: 'Sunt deja pe Booking. Mai am nevoie de site?',
          a: 'Da, dacă vrei rezervări directe. Oaspeții care te găsesc pe Google sau au mai stat la tine pot rezerva direct, fără comisionul platformei, iar pe site prezinți pensiunea cum vrei tu.',
        },
        {
          q: 'Pot avea site-ul și în engleză sau germană?',
          a: 'Da. Pachetul Premium include site-ul în mai multe limbi (română, engleză, germană).',
        },
        {
          q: 'Pot schimba singur prețurile și pozele?',
          a: 'Da. La pachetul Business primești un CMS în care schimbi texte, prețuri și poze, plus instruire video.',
        },
        {
          q: 'Cine face pozele?',
          a: 'Folosim pozele tale. Dacă nu ai poze bune, îți spunem ce să fotografiezi și cum, ca să arate camerele cât mai bine.',
        },
        {
          q: 'Cât durează?',
          a: 'Termenul îl stabilim la ofertă, în funcție de numărul de pagini și de limbi, și îl scriem în contract. Ideal e să fie gata înainte de sezon.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'Mai multe rezervări,', accent: 'din mai multe locuri.' },
      services: ['vizibil-local', 'meta-ads', 'mentenanta'],
      niches: ['hotel', 'judetul-sibiu', 'restaurant', 'brasov', 'romania'],
      guidesTitle: 'Ghiduri utile',
      guides: [
        { label: 'Recenziile Google: cum le ceri', href: '/recenzii-google-cum-le-ceri-sibiu/' },
        {
          label: 'Google Business Profile: 3 setări care contează',
          href: '/google-business-profile-sibiu-3-setari/',
        },
        { label: 'Cât costă un site în România', href: '/cat-costa-un-site-in-romania/' },
      ],
    },
  ],
  cta: quoteCta(MESSAGE),
};
