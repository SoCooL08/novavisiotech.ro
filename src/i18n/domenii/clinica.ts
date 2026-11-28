/**
 * /creare-site-clinica-medicala/: pagină nouă (oct 2026), cuvântul „site clinică medicală” (+ „site clinică
 * privată”, „site cabinet medical”). /creare-site-cabinet-stomatologic/ rămâne pe stomatologie.
 * Regulile citate: Codul de deontologie medicală al CMR, actualizat aprilie 2026, cap. IX, art. 42–49
 * (verificat pe PDF-ul oficial, 19 oct 2026); GDPR art. 9 (datele despre sănătate, categorie specială).
 */
import { planByName, plansOf, PRICES_LINK } from '../servicii/shared';
import type { BlockPage } from '../types';
import { quoteCta } from './shared';

const MESSAGE = 'Salut! Am o clinică medicală și aș vrea un site.';
const CMR =
  'https://www.cmr.ro/wp-content/uploads/2026/04/codul-de-deontologie-medicala-al-colegiului-medicilor-din-romania-actualizat-aprilie-2026.pdf';

export const clinica: BlockPage = {
  meta: {
    title: 'Site clinică medicală, după codul CMR | Nova Visio Tech',
    description:
      'Site pentru clinică sau cabinet medical: specialități, medici, tarife și programări, după codul CMR 2026, cu datele pacienților protejate.',
  },
  crumbs: [
    { label: 'Site-uri pe domenii', href: '/site-uri-pe-domenii/' },
    { label: 'Site pentru clinici medicale', href: '/creare-site-clinica-medicala/' },
  ],
  service: { name: 'Creare site pentru clinică medicală', type: 'Web design medical' },
  hero: {
    eyebrow: 'Site pentru clinici și cabinete medicale',
    title: 'Site pentru clinică medicală,',
    accent: 'informativ, cum cere codul CMR.',
    lead: 'Publicitatea medicală are rol exclusiv informativ: ce servicii oferi, cine sunt medicii, unde și când lucrați. Un site bun pentru o clinică face exact asta, foarte clar, și duce pacientul la o programare fără să-i ceară date despre sănătate într-un formular.',
    facts: [
      {
        value: planByName('Business').price,
        label: 'site complet de 5–8 pagini, pachetul Business',
      },
      { value: '0', label: 'superlative, comparații sau garanții de rezultat' },
      { value: '3 tranșe', label: 'fără dobândă și fără bancă' },
    ],
    visual: 'build',
    primary: { label: 'Cere o ofertă gratuită', message: MESSAGE },
    secondary: { label: 'Vezi prețurile', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Ce conține',
      title: { main: 'Tot ce are voie', accent: 'să spună un site medical.' },
      text: 'Lista de mai jos urmează conținutul permis de art. 42 din codul CMR.',
      items: [
        {
          tag: 'Specialități',
          title: 'O pagină pe fiecare specialitate',
          text: 'Cardiologie, pediatrie, ginecologie, analize: ce servicii autorizate oferă clinica în fiecare. Așa apari la „cardiolog Sibiu”, nu doar la numele clinicii.',
        },
        {
          tag: 'Medici',
          title: 'Medicii, cu fapte verificabile',
          text: 'Specializarea, competențele, gradul profesional, titlurile și CV-ul. Fără „cel mai bun”, fără „lider”.',
        },
        {
          title: 'Tarife și CAS',
          text: 'Lista de tarife pentru consultații și investigații și ce se face în contract cu Casa de Asigurări.',
        },
        {
          title: 'Pregătirea pentru investigații',
          text: 'Ce face pacientul înainte de o analiză sau o ecografie. Informații de educație sanitară, permise de cod și căutate pe Google.',
        },
        {
          title: 'Program, adresă, parcare',
          text: 'Orarul pe fiecare specialitate, harta, cum ajungi și toate canalele de contact.',
        },
        {
          tag: 'Programare',
          title: 'Programarea la un click',
          text: 'Telefon și WhatsApp pe fiecare pagină. Un sistem de programări cu calendar se leagă de ce folosește deja clinica și se cotează separat.',
        },
      ],
    },
    {
      type: 'callout',
      eyebrow: 'Codul CMR',
      title: { main: 'Ce nu apare', accent: 'pe site-ul unei clinici.' },
      paragraphs: [
        'Codul de deontologie medicală (art. 42) interzice în publicitatea medicală mențiunile comparative, denigratoare sau superlative și promisiunile de rezultat; garanțiile privind rezultatul actului medical sunt abatere disciplinară (art. 49). Medicul nu își asociază imaginea cu reduceri de prețuri sau alte avantaje materiale.',
        'Site-ul nu poate face reclamă la medicamente, dispozitive medicale, suplimente sau cosmetice și nici avea linkuri publicitare spre ele (art. 45). Pozele și clipurile cu pacienți apar doar din cazuistica proprie, cu acordul lor.',
      ],
      link: { label: 'Codul de deontologie medicală CMR, aprilie 2026 (PDF)', href: CMR },
    },
    {
      type: 'compare',
      eyebrow: 'Datele pacienților',
      title: { main: 'Date despre sănătate:', accent: 'cât mai puține, cât mai protejate.' },
      text: 'Datele privind sănătatea sunt o categorie specială în GDPR (art. 9). Cel mai sigur e să nu le aduni prin site.',
      bad: {
        title: 'Ce vedem des',
        items: [
          'Formular cu „descrieți simptomele” trimis pe un email oarecare',
          'Pixelul de reclame pe pagina de programare',
          'Pozele pacienților fără acord scris',
          'Politică de confidențialitate copiată de la altă firmă',
        ],
      },
      good: {
        title: 'Cum facem noi',
        items: [
          'Formularul cere doar nume, telefon și specialitatea',
          'Fără pixeli de reclame pe paginile de programare',
          'Imagini doar din cazuistica proprie, cu acordul pacientului',
          'Politica de confidențialitate scrisă pe ce colectează site-ul',
        ],
      },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Prețuri',
      title: { main: 'Site-uri', accent: 'codate de la zero.' },
      text: 'Business pentru o clinică cu câteva specialități și o pagină pentru fiecare, Premium pentru multe specialități, mai multe sedii sau o versiune în engleză.',
      plans: plansOf('site-uri', ['Start', 'Business', 'Premium']),
      split: true,
      link: PRICES_LINK,
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Ce ne întreabă', accent: 'clinicile.' },
      items: [
        {
          q: 'Putem face reclame online?',
          a: 'Codul CMR permite reclamele online (art. 43 și 48), cu informații precise, ușor de verificat și fără inducerea în eroare a pacienților. Le scriem pe aceleași reguli ca site-ul și le verifici înainte de pornire.',
        },
        {
          q: 'Putem pune recenziile pacienților?',
          a: 'Recenziile reale de pe Google pot fi afișate, fără să alegem doar fragmentele laudative și fără date despre sănătate. Nu scriem și nu cumpărăm recenzii.',
        },
        {
          q: 'Putem oferi consultații online prin site?',
          a: 'Codul CMR interzice consultațiile prin internet, cu excepția celor reglementate legal (art. 42). Site-ul poate programa o consultație, dar nu o înlocuiește.',
        },
        {
          q: 'Avem deja un site. Merită refăcut?',
          a: 'Îl verificăm gratuit: viteza pe telefon, structura pe specialități și dacă textele respectă codul. Uneori ajung câteva pagini noi, alteori merită refăcut.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'Mai mulți pacienți,', accent: 'din căutările locale.' },
      services: ['web-design', 'vizibil-local', 'mentenanta'],
      niches: ['stomatologic', 'multilingv', 'refacere-site'],
      guidesTitle: 'Ghiduri utile',
      guides: [
        {
          label: 'GDPR pe un site mic: ce ești obligat să ai',
          href: '/gdpr-site-mic-ce-esti-obligat-sa-ai/',
        },
        { label: 'Recenziile Google: cum le ceri', href: '/recenzii-google-cum-le-ceri-sibiu/' },
      ],
    },
  ],
  cta: quoteCta(MESSAGE),
};
