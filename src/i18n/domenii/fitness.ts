/**
 * /creare-site-sala-fitness/: pagină nouă (oct 2026), cuvântul „site sală de fitness” (+ „site antrenor
 * personal”, „site studio pilates / yoga”). Fără sală de fitness în portofoliu.
 */
import { planByName, plansOf, PRICES_LINK } from '../servicii/shared';
import type { BlockPage } from '../types';
import { quoteCta } from './shared';

const MESSAGE = 'Salut! Am o sală de fitness / un studio și aș vrea un site.';

export const fitness: BlockPage = {
  meta: {
    title: 'Creare site sală de fitness sau studio | Nova Visio Tech',
    description:
      'Site pentru sală de fitness, studio de pilates sau antrenor personal: abonamente cu prețuri, orarul claselor, antrenorii și ședința de probă la un click.',
  },
  crumbs: [
    { label: 'Site-uri pe domenii', href: '/site-uri-pe-domenii/' },
    { label: 'Site pentru săli de fitness', href: '/creare-site-sala-fitness/' },
  ],
  service: { name: 'Creare site pentru sală de fitness', type: 'Web design' },
  hero: {
    eyebrow: 'Site pentru săli de fitness, studiouri și antrenori',
    title: 'Site pentru sală de fitness,',
    accent: 'de la căutare la prima ședință.',
    lead: 'Cine caută o sală nouă vrea să afle trei lucruri înainte să vină: cât costă abonamentul, când sunt clasele care îl interesează și cum arată sala. Dacă le găsește în 30 de secunde, rezervă o ședință de probă. Dacă nu, trece la sala de lângă.',
    facts: [
      { value: planByName('Start').price, label: 'site de prezentare, pachetul Start' },
      { value: '1 click', label: 'până la ședința de probă' },
      { value: '3 tranșe', label: 'fără dobândă și fără bancă' },
    ],
    visual: 'reels',
    primary: { label: 'Cere o ofertă gratuită', message: MESSAGE },
    secondary: { label: 'Vezi prețurile', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Ce conține',
      title: { main: 'Ce caută cineva', accent: 'care schimbă sala.' },
      items: [
        {
          tag: 'Abonamente',
          title: 'Prețurile, la vedere',
          text: 'Abonament lunar, ședințe, pachete pentru studenți. Prețul ascuns e primul motiv pentru care omul nu mai sună.',
        },
        {
          tag: 'Orar',
          title: 'Orarul claselor, pe zile',
          text: 'Pilates, spinning, funcțional, cu antrenorul și nivelul. Se schimbă din CMS, nu dintr-o poză postată pe Facebook.',
        },
        {
          tag: 'Probă',
          title: 'Ședința de probă la un click',
          text: 'Butonul deschide WhatsApp cu clasa și ziua deja scrise. Dacă folosești deja o aplicație de rezervări, o legăm de site.',
        },
        {
          title: 'Antrenorii',
          text: 'Cine sunt, ce certificări au, pe ce se concentrează. Mulți aleg sala după antrenor.',
        },
        {
          title: 'Sala, filmată',
          text: 'Aparatele, vestiarele, parcarea. Un clip scurt făcut la tine spune mai mult decât zece poze de stoc.',
        },
      ],
    },
    {
      type: 'compare',
      eyebrow: 'Cum scriem',
      title: { main: 'Fără promisiuni', accent: 'pe care nu le poți ține.' },
      bad: {
        title: 'Ce nu scriem',
        items: [
          '„Slăbești 10 kg în 30 de zile”',
          'Poze de stoc cu modele care nu sunt la tine',
          'Prețuri „la recepție”',
          'Orar vechi de un sezon',
        ],
      },
      good: {
        title: 'Ce scriem',
        items: [
          'Ce face fiecare clasă și pentru cine e potrivită',
          'Poze și clipuri din sala ta, cu oamenii tăi',
          'Prețuri pentru fiecare tip de abonament',
          'Orarul la zi, schimbat de tine',
        ],
      },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Prețuri',
      title: { main: 'Site-uri', accent: 'codate de la zero.' },
      text: 'Start pentru un antrenor sau un studio mic, Business pentru o sală cu orar de clase, mai mulți antrenori și blog.',
      plans: plansOf('site-uri', ['Start', 'Business', 'Premium']),
      split: true,
      link: PRICES_LINK,
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Ce ne întreabă', accent: 'sălile și antrenorii.' },
      items: [
        {
          q: 'Pot vinde abonamente online?',
          a: 'Da, cu plată cu cardul. Se poate face ca magazin mic (Shop Mini) sau legat de aplicația de gestiune a sălii, dacă are plăți online.',
        },
        {
          q: 'Folosesc deja o aplicație pentru rezervări. O pierd?',
          a: 'Nu. Site-ul trimite spre ea sau o include în pagină, după cum permite aplicația. Verificăm înainte de ofertă.',
        },
        {
          q: 'Ce aduce mai mulți membri: site sau Instagram?',
          a: 'Instagramul te face cunoscut, site-ul te face ales: acolo omul verifică prețul și orarul. Merg cel mai bine împreună, de aceea facem și reel-uri.',
        },
        {
          q: 'Pot schimba singur orarul?',
          a: 'Da. La pachetul Business primești un CMS cu instruire video.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'Mai mulți membri,', accent: 'din cartier și din oraș.' },
      services: ['social-media', 'meta-ads', 'vizibil-local'],
      niches: ['beauty', 'landing-page', 'judetul-sibiu'],
      guidesTitle: 'Ghiduri utile',
      guides: [
        {
          label: 'Reclame Facebook și Instagram pentru afaceri locale',
          href: '/reclame-facebook-instagram-afaceri-locale/',
        },
        { label: 'Recenziile Google: cum le ceri', href: '/recenzii-google-cum-le-ceri-sibiu/' },
      ],
    },
  ],
  cta: quoteCta(MESSAGE),
};
