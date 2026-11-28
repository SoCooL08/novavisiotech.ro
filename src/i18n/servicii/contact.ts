/** /contact-agentie-web-design/: canalele directe și formularul. Textele pornesc de la pagina WordPress. */
import { SITE } from '../../config/site';
import type { BlockPage } from '../types';
import { SERVICES } from './index';

const MESSAGE = 'Salut! Aș vrea o ofertă pentru un proiect.';

export const contact: BlockPage = {
  meta: {
    title: 'Contact agenție web design Sibiu | Nova Visio Tech',
    description:
      'Scrie-ne pe WhatsApp, sună-ne sau lasă-ne un mesaj: site, magazin online, reclame sau mentenanță. Primești o ofertă orientativă în aproximativ două ore.',
  },
  crumbs: [{ label: 'Contact', href: '/contact-agentie-web-design/' }],
  hero: {
    eyebrow: 'Contact agenție web design · Sibiu',
    title: 'Hai să construim',
    accent: 'ceva care contează.',
    lead: 'Spune-ne ce ai nevoie (site, magazin online, reclame sau mentenanță) și primești o ofertă orientativă în câteva ore. Prima discuție e gratuită și fără obligații.',
    facts: [
      { value: 'Sibiu', label: 'sediul; lucrăm în toată țara' },
      { value: '< 1 oră', label: 'de obicei, pe WhatsApp' },
      { value: '~2 ore', label: 'până primești oferta' },
    ],
    primary: { label: 'Scrie-ne pe WhatsApp', message: MESSAGE },
    secondary: { label: 'Programează un apel', href: '/programare-apel/' },
  },
  blocks: [
    {
      type: 'contact',
      id: 'formular',
      eyebrow: 'Scrie-ne',
      title: { main: 'Alege cum', accent: 'îți e mai ușor.' },
      text: 'WhatsApp e cel mai rapid. Dacă preferi să ne scrii pe larg, formularul durează mai puțin de un minut.',
      channels: [
        {
          label: 'WhatsApp',
          value: SITE.phoneDisplay,
          href: `${SITE.whatsapp}?text=${encodeURIComponent(MESSAGE)}`,
          note: 'Cel mai rapid: de obicei în mai puțin de o oră.',
          primary: true,
        },
        {
          label: 'Telefon',
          value: SITE.phoneDisplay,
          href: `tel:${SITE.phone}`,
          note: 'Luni–vineri, 09:00–17:00.',
        },
        {
          label: 'Email',
          value: SITE.email,
          href: `mailto:${SITE.email}`,
          note: 'Pentru detalii lungi sau fișiere.',
        },
      ],
      address: {
        label: 'Sediul',
        value: SITE.legal.address,
        href: 'https://www.google.com/maps/search/?api=1&query=Str.+Gutuilor+23+Sibiu',
        hours: 'Luni–vineri, 09:00–17:00',
      },
      form: {
        title: 'Scrie-ne câteva detalii',
        text: 'Completează ce poți; restul stabilim împreună.',
        fields: {
          name: 'Nume',
          email: 'Email',
          phone: 'Telefon',
          service: 'Serviciul de interes',
          servicePlaceholder: 'Alege…',
          message: 'Mesaj',
          messagePlaceholder: 'Ce faci, ce ai nevoie și, dacă știi, până când.',
        },
        optional: 'opțional',
        services: [...SERVICES.map((s) => s.name), 'Altceva / nu sunt sigur(ă)'],
        consent: {
          before: 'Sunt de acord ca datele mele să fie folosite ca să fiu contactat(ă), conform',
          link: { label: 'politicii de confidențialitate', href: '/legal/#confidentialitate' },
          after: '.',
        },
        submit: 'Trimite mesajul',
        sending: 'Se trimite…',
        success: {
          title: 'Mesaj trimis!',
          text: 'Mulțumim. Îți răspundem în cel mai scurt timp, de obicei în aproximativ două ore, în timpul programului.',
        },
        errors: {
          required: 'Completează câmpul ăsta.',
          email: 'Adresa de email nu pare corectă.',
          tooLong: 'Textul e prea lung.',
          consent: 'Bifează acordul, ca să-ți putem răspunde.',
          captcha: 'Verificarea anti-spam n-a mers. Încearcă din nou sau scrie-ne pe WhatsApp.',
          rate: 'Ai trimis mai multe mesaje în ultimele minute. Încearcă puțin mai târziu.',
          config: 'Formularul nu e încă activ. Scrie-ne pe WhatsApp, răspundem repede.',
          server: 'Mesajul nu s-a putut trimite. Încearcă din nou sau scrie-ne pe WhatsApp.',
        },
        fallback: {
          text: 'Preferi mai rapid?',
          label: 'Scrie-ne pe WhatsApp',
          message: MESSAGE,
        },
      },
    },
    {
      type: 'steps',
      eyebrow: 'Ce urmează',
      title: { main: 'După ce ne scrii,', accent: 'patru pași simpli.' },
      steps: [
        {
          title: 'Îți răspundem',
          text: 'Pe WhatsApp de obicei în mai puțin de o oră, pe email în aproximativ două ore, în timpul programului.',
        },
        {
          title: 'Discutăm 20 de minute',
          text: 'Ce vinzi, cui și ce vrei să obții. Îți spunem sincer ce are sens și ce nu.',
        },
        {
          title: 'Primești oferta scrisă',
          text: 'Preț clar, termen și exact ce conține proiectul. Fără costuri ascunse.',
        },
        {
          title: 'Începem',
          text: 'Cu avans sau în 3 tranșe fără dobândă. Vezi progresul pe parcurs.',
        },
      ],
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Înainte', accent: 'să ne scrii.' },
      items: [
        {
          q: 'Costă ceva prima discuție?',
          a: 'Nu. Discuția și oferta orientativă sunt gratuite și fără obligații.',
        },
        {
          q: 'Trebuie să ne vedem în persoană?',
          a: 'Nu e nevoie. Lucrăm cu firme din toată țara pe WhatsApp, telefon și apel video. Dacă ești în Sibiu și preferi să ne vedem, stabilim o întâlnire.',
        },
        {
          q: 'Ce să pregătesc înainte?',
          a: 'Ajută să știi ce vrei să obții (mai multe cereri, vânzări online, programări) și, dacă ai, un site care îți place ca exemplu. Restul îl clarificăm împreună.',
        },
        {
          q: 'Ce se întâmplă cu datele din formular?',
          a: 'Le folosim doar ca să-ți răspundem și nu le dăm nimănui. Detaliile sunt în politica de confidențialitate.',
        },
      ],
    },
  ],
};
