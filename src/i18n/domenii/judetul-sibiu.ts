/**
 * /creare-site-judetul-sibiu/: pagină nouă (oct 2026), cuvintele „creare site Mediaș / Cisnădie / Avrig…”,
 * adunate într-O SINGURĂ pagină (nu câte o pagină clonată pe oraș: „doorway pages”). Prima pagină rămâne
 * pe „web design Sibiu”; aici sunt firmele din restul județului.
 * Structura județului (2 municipii, 9 orașe, 53 de comune): ADR Centru. Dovada: Sonnenhaus, Marpod.
 */
import { planByName, plansOf, PRICES_LINK } from '../servicii/shared';
import type { BlockPage } from '../types';
import { localPlan, quoteCta } from './shared';

const MESSAGE = 'Salut! Am o firmă în județul Sibiu, în localitatea ';

export const judetulSibiu: BlockPage = {
  meta: {
    title: 'Creare site Mediaș, Cisnădie, județ Sibiu | Nova Visio Tech',
    description:
      'Site-uri pentru firme din Mediaș, Cisnădie, Avrig, Agnita, Săliște, Tălmaciu și restul județului Sibiu: aceleași prețuri ca în Sibiu, plata în 3 tranșe.',
  },
  crumbs: [
    { label: 'Servicii', href: '/servicii-web-design/' },
    { label: 'Site în județul Sibiu', href: '/creare-site-judetul-sibiu/' },
  ],
  service: { name: 'Creare site web pentru firme din județul Sibiu', type: 'Web design' },
  hero: {
    eyebrow: 'Web design · județul Sibiu',
    title: 'Creare site în județul Sibiu,',
    accent: 'de la Mediaș la Săliște.',
    lead: 'Județul Sibiu are 2 municipii, 9 orașe și 53 de comune. Clienții tăi din Mediaș, Avrig sau Agnita te caută pe Google cu numele localității lor, nu doar cu „Sibiu”. Facem site-uri pentru firmele din tot județul, la aceleași prețuri ca în oraș, cu paginile și profilul de Google gândite pentru zona în care lucrezi.',
    facts: [
      { value: planByName('Start').price, label: 'site de prezentare, pachetul Start' },
      { value: '3 tranșe', label: 'fără dobândă și fără bancă' },
      { value: localPlan.price, label: 'profilul de Google, cu Vizibil Local' },
    ],
    visual: 'local',
    primary: { label: 'Cere o ofertă gratuită', message: MESSAGE },
    secondary: { label: 'Vezi prețurile', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Zonele județului',
      title: { main: 'Fiecare zonă', accent: 'are alți clienți.' },
      text: 'Nu facem câte o pagină identică pe fiecare oraș. Facem un site care spune clar unde lucrezi și ce caută oamenii de acolo.',
      items: [
        {
          tag: 'Mediaș',
          title: 'Mediaș și Valea Târnavei',
          text: 'Al doilea municipiu al județului, cu multă industrie și firme B2B. Pentru un furnizor, site-ul e verificarea pe care o face cumpărătorul înainte să ceară o ofertă. La fel la Copșa Mică și Dumbrăveni.',
        },
        {
          tag: 'Lângă Sibiu',
          title: 'Cisnădie, Șelimbăr, Cristian',
          text: 'Cartiere noi și familii tinere, care caută servicii aproape de casă: grădiniță, stomatolog, sală de sport, service auto. Contează harta, programul și telefonul la un click.',
        },
        {
          tag: 'Turism',
          title: 'Mărginimea Sibiului și Ocna Sibiului',
          text: 'Săliște, Rășinari, Gura Râului, lacurile sărate de la Ocna Sibiului: pensiuni, agroturism, produse locale. Aici contează pozele, rezervarea directă și o versiune în engleză sau germană.',
        },
        {
          tag: 'Valea Oltului',
          title: 'Avrig și Tălmaciu',
          text: 'Pe drumurile spre Făgăraș și spre Valea Oltului: meșteșugari, construcții, transport, servicii pentru cei care trec pe acolo.',
        },
        {
          tag: 'Hârtibaciu',
          title: 'Agnita și Valea Hârtibaciului',
          text: 'Sate săsești, natură, turism liniștit. Sonnenhaus, pensiunea din Marpod pentru care am făcut site-ul, e chiar aici.',
        },
        {
          tag: 'Miercurea',
          title: 'Miercurea Sibiului și spre Sebeș',
          text: 'Firmele de pe drumul spre Alba, care lucrează și cu clienți din județul vecin. O pagină de servicii poate numi ambele zone.',
        },
      ],
    },
    {
      type: 'story',
      eyebrow: 'Google în orașele mici',
      title: { main: 'Cum apari la', accent: '„serviciu + localitate”.' },
      items: [
        {
          tag: 'Profil',
          title: 'Profilul de Google, pe zona ta',
          text: 'Adresa sau zona deservită, categoriile, programul și pozele. La căutările „lângă mine”, harta apare deasupra site-urilor.',
        },
        {
          tag: 'Pagini',
          title: 'Localitățile, scrise pe site',
          text: 'O secțiune „unde lucrăm” cu localitățile reale, nu o listă de 50 de sate copiată în subsol. Dacă faci și deplasări, spui până unde și cu ce cost.',
        },
        {
          tag: 'Dovezi',
          title: 'Lucrări și recenzii din zonă',
          text: 'Poze de la lucrări din Mediaș sau Avrig și recenzii de la clienți de acolo. Pentru Google și pentru oameni, sunt dovada că lucrezi chiar acolo.',
        },
        {
          tag: 'Concurență',
          title: 'Concurezi cu firmele din localitatea ta',
          text: 'La „instalator Cisnădie”, nu te compari cu toate firmele din Sibiu, ci cu cele care spun clar că lucrează în Cisnădie.',
        },
      ],
    },
    {
      type: 'proof',
      eyebrow: 'Exemplu din județ',
      title: { main: 'Sonnenhaus,', accent: 'pensiune în Marpod.' },
      text: 'Site cu camere, tarife, galerie și hartă a Văii Hârtibaciului, cu rezervările direct pe WhatsApp.',
      clients: ['sonnenhaus'],
      internal: true,
      link: { label: 'Vezi tot portofoliul', href: '/portofoliu/' },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Prețuri',
      title: { main: 'Aceleași prețuri', accent: 'ca în Sibiu.' },
      text: 'Prețul nu depinde de localitate: tot proiectul poate merge pe WhatsApp, telefon și email.',
      plans: [
        ...plansOf('site-uri', ['Landing', 'Start', 'Business']),
        ...plansOf('magazine', ['Shop Mini']),
      ],
      split: true,
      footnote:
        'Pentru filmări și poze (pachetele de social media), venim în Sibiu și împrejurimi. Pentru site-uri mai mari sau pachete lunare cu site inclus, vezi toate prețurile.',
      link: PRICES_LINK,
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Ce ne întreabă', accent: 'firmele din județ.' },
      items: [
        {
          q: 'Trebuie să vin la Sibiu?',
          a: 'Nu. Discutăm pe WhatsApp sau la telefon, iar textele și pozele ni le trimiți pe WhatsApp sau email, ca firmele din Brașov sau din restul țării.',
        },
        {
          q: 'Pot apărea în Google și în Sibiu, nu doar în orașul meu?',
          a: 'Da, dacă lucrezi și acolo. Site-ul spune clar zonele în care lucrezi, iar profilul de Google poate avea o zonă deservită care le cuprinde.',
        },
        {
          q: 'Faceți câte o pagină pentru fiecare localitate?',
          a: 'Doar dacă ai ceva diferit de spus despre fiecare: lucrări, prețuri de deplasare, o echipă acolo. Paginile identice cu alt nume de oraș sunt tratate de Google ca spam și pot trage în jos tot site-ul.',
        },
        {
          q: 'Am doar o pagină de Facebook. Am nevoie de site?',
          a: `Pentru început, profilul de Google contează mai mult decât site-ul la căutările locale. Vizibil Local (${localPlan.price}) e primul pas; site-ul vine când vrei să apari și la căutările pe servicii.`,
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'Mai mulți clienți', accent: 'din zona ta.' },
      services: ['web-design', 'vizibil-local', 'google-ads'],
      niches: ['pensiune', 'productie', 'brasov'],
      guidesTitle: 'Ghiduri utile',
      guides: [
        {
          label: 'Google Business Profile: 3 setări',
          href: '/google-business-profile-sibiu-3-setari/',
        },
        { label: 'Recenziile Google: cum le ceri', href: '/recenzii-google-cum-le-ceri-sibiu/' },
        { label: 'Cum alegi o firmă de web design', href: '/cum-alegi-firma-web-design-sibiu/' },
      ],
    },
  ],
  cta: quoteCta(MESSAGE),
};
