/**
 * /creare-site-meseriasi/: pagină nouă (oct 2026), cuvintele „site instalator”, „site electrician” și „site
 * pentru meseriași” (intervenții la domiciliu, nu proiecte: acelea sunt pe /creare-site-firma-constructii/).
 * Autorizările ANRE (electricieni, instalatori de gaze) sunt pomenite ca dovadă de încredere, fără detalii
 * de lege. Fără meseriaș în portofoliu.
 */
import { planByName, plansOf, PRICES_LINK } from '../servicii/shared';
import type { BlockPage } from '../types';
import { localPlan, quoteCta } from './shared';

const MESSAGE = 'Salut! Sunt meseriaș (instalator / electrician / …) și aș vrea un site.';

export const meseriasi: BlockPage = {
  meta: {
    title: 'Site instalatori, electricieni, meseriași | Nova Visio Tech',
    description: `Site pentru instalator, electrician sau alt meseriaș: telefon mare pe ecran, zona și timpul de intervenție, prețuri orientative. Landing de la ${planByName('Landing').price.replace('de la ', '')}.`,
  },
  crumbs: [
    { label: 'Site-uri pe domenii', href: '/site-uri-pe-domenii/' },
    { label: 'Site pentru meseriași', href: '/creare-site-meseriasi/' },
  ],
  service: { name: 'Creare site pentru instalatori și electricieni', type: 'Web design local' },
  hero: {
    eyebrow: 'Site pentru instalatori, electricieni și alți meseriași',
    title: 'Site pentru meseriași,',
    accent: 'făcut pentru omul cu țeava spartă.',
    lead: 'Cine caută un instalator la 10 seara nu citește. Vrea să vadă un număr de telefon mare, să afle că ajungi în cartierul lui și cam cât costă deplasarea. Un site simplu, rapid pe telefon, plus un profil de Google pus la punct, îți aduc exact apelurile astea.',
    facts: [
      {
        value: planByName('Landing').price.replace('de la ', ''),
        label: 'o pagină, pachetul Landing',
      },
      { value: localPlan.price, label: 'profilul de Google, cu Vizibil Local' },
      { value: '1 click', label: 'de la Google la apel' },
    ],
    visual: 'local',
    primary: { label: 'Cere o ofertă gratuită', message: MESSAGE },
    secondary: { label: 'Vezi Vizibil Local', href: '/vizibil-local-google-chatgpt/' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Ce conține',
      title: { main: 'Ce vrea să afle', accent: 'cine te sună.' },
      items: [
        {
          tag: 'Telefon',
          title: 'Numărul, mare și fix pe ecran',
          text: 'Butonul de apel și WhatsApp-ul stau jos pe ecran, pe tot site-ul. Clientul nu caută, apasă.',
        },
        {
          tag: 'Zona',
          title: 'Unde ajungi și în cât timp',
          text: 'Cartierele și localitățile reale, plus timpul obișnuit de intervenție. „Ajungem în Cisnădie în 30 de minute” convinge mai mult decât „toată zona”.',
        },
        {
          tag: 'Prețuri',
          title: 'Prețuri orientative',
          text: 'Deplasarea, ora de manoperă, lucrările obișnuite (schimbat baterie, desfundat scurgere). Prețul final rămâne la fața locului.',
        },
        {
          title: 'Autorizațiile',
          text: 'Pentru electricieni și instalatori de gaze, autorizația ANRE cu numărul ei. Pentru client, e diferența dintre meseriaș și „un om”.',
        },
        {
          title: 'Lucrări și recenzii',
          text: 'Câteva poze înainte și după și recenziile tale de pe Google, pe site.',
        },
      ],
    },
    {
      type: 'story',
      eyebrow: 'Google',
      title: { main: 'Cum apari la', accent: '„instalator + cartier”.' },
      items: [
        {
          tag: 'Hartă',
          title: 'Profilul de Google, primul',
          text: 'La „electrician lângă mine”, harta apare deasupra site-urilor. Categoria corectă, zona deservită, programul și pozele contează cel mai mult.',
        },
        {
          tag: 'Recenzii',
          title: 'Recenziile, cerute după fiecare lucrare',
          text: 'Un link scurt pe WhatsApp, trimis când clientul e mulțumit. Câteva recenzii noi pe lună cântăresc mai mult decât oricare text.',
        },
        {
          tag: 'Site',
          title: 'O pagină pe fiecare serviciu',
          text: 'Desfundări, centrale, instalații electrice: fiecare cu pagina ei, ca să apari și la căutările precise.',
        },
      ],
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Prețuri',
      title: { main: 'Mic și rapid,', accent: 'sau complet.' },
      text: 'Landing dacă faci un singur tip de lucrare, Start dacă vrei o pagină pe fiecare serviciu. Vizibil Local pune la punct profilul de Google.',
      plans: [localPlan, ...plansOf('site-uri', ['Landing', 'Start'])],
      link: PRICES_LINK,
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Ce ne întreabă', accent: 'meseriașii.' },
      items: [
        {
          q: 'Am destul de lucru din recomandări. De ce site?',
          a: 'Pentru că cel care primește recomandarea te caută pe Google înainte să sune. Dacă nu găsește nimic, sună la următorul din listă.',
        },
        {
          q: 'Cu ce încep dacă am buget mic?',
          a: `Cu profilul de Google (Vizibil Local, ${localPlan.price}). La urgențe, harta aduce cele mai multe apeluri. Site-ul vine după.`,
        },
        {
          q: 'Pot pune prețuri dacă fiecare lucrare e altfel?',
          a: 'Da, ca prețuri „de la” pentru lucrările obișnuite și deplasare. Clientul înțelege că prețul final se stabilește la fața locului.',
        },
        {
          q: 'Merită Google Ads?',
          a: 'La urgențe (țeavă spartă, pană de curent), da: omul sună la primul rezultat. Bugetul minim recomandat și onorariul sunt pe pagina de Google Ads.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'Mai multe apeluri,', accent: 'din zona ta.' },
      services: ['vizibil-local', 'google-ads', 'web-design'],
      niches: ['constructii', 'service-auto', 'judetul-sibiu'],
      guidesTitle: 'Ghiduri utile',
      guides: [
        { label: 'SEO local: cum apari în Google Maps', href: '/seo-local-google-maps/' },
        { label: 'Recenziile Google: cum le ceri', href: '/recenzii-google-cum-le-ceri-sibiu/' },
        {
          label: 'Google Business Profile: 3 setări',
          href: '/google-business-profile-sibiu-3-setari/',
        },
      ],
    },
  ],
  cta: quoteCta(MESSAGE),
};
