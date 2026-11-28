/**
 * /optimizare-seo-sibiu/: pagină nouă (oct 2026), cuvântul „optimizare SEO Sibiu” (+ „agenție SEO”, „audit SEO”).
 * Nu există un pachet „SEO” separat în pricing.ts, deci pagina vinde doar ce oferim deja: SEO-ul din
 * site-uri (Start → Premium, Shop Pro), Vizibil Local (profilul de Google) și mentenanța Business+
 * („Optimizare SEO continuă”). Fără garanții de poziție și fără cifre inventate.
 */
import type { BlockPage } from '../types';
import { auditCta, localPlan } from '../domenii/shared';
import { planByName, plansOf } from './shared';

const MESSAGE = 'Salut! Vreau o analiză SEO pentru site-ul meu: ';

const care = planByName('Business+');

export const optimizareSeo: BlockPage = {
  meta: {
    title: 'Optimizare SEO Sibiu și analiză gratuită | Nova Visio Tech',
    description: `Optimizare SEO în Sibiu: viteză, structură, texte și profilul de Google, măsurate în Search Console. Fără locul 1 garantat. Vizibil Local de la ${localPlan.price}.`,
  },
  crumbs: [
    { label: 'Servicii', href: '/servicii-web-design/' },
    { label: 'Optimizare SEO', href: '/optimizare-seo-sibiu/' },
  ],
  service: { name: 'Optimizare SEO', type: 'SEO' },
  hero: {
    eyebrow: 'Optimizare SEO · Sibiu',
    title: 'Optimizare SEO în Sibiu,',
    accent: 'construită în site, nu lipită după.',
    lead: 'Cele mai multe probleme de SEO pe care le vedem nu țin de cuvinte-cheie, ci de fundație: site lent pe telefon, pagini fără titlu propriu, o singură pagină pentru zece servicii. Le rezolvăm în cod, apoi lucrăm la ce caută clienții tăi din Sibiu și din țară.',
    facts: [
      { value: '100', label: 'scorul SEO Lighthouse al site-ului nostru' },
      { value: localPlan.price, label: 'profilul de Google pus la punct' },
      { value: `${care.price}`, label: `pe lună, SEO continuu în ${care.name}` },
    ],
    visual: 'search',
    primary: { label: 'Cere analiza gratuită', message: MESSAGE },
    secondary: { label: 'Testează viteza site-ului', href: '/test-viteza-site/' },
  },
  blocks: [
    {
      type: 'story',
      eyebrow: 'Ce facem concret',
      title: { main: 'SEO pe straturi,', accent: 'de jos în sus.' },
      text: 'Ordinea contează: un text bun pe o pagină care se încarcă în 8 secunde nu urcă.',
      items: [
        {
          tag: 'Fundația',
          title: 'Google poate citi tot site-ul',
          text: 'Viteză pe telefon (Core Web Vitals), pagini indexabile, sitemap, adrese curate, un singur titlu H1 pe pagină, date structurate (schema.org) pentru firmă, servicii și întrebări.',
        },
        {
          tag: 'Structura',
          title: 'O pagină pentru fiecare lucru pe care îl vinzi',
          text: 'Un serviciu, o pagină, cu titlul și descrierea ei. Așa poate Google să te arate și la „montaj parchet Sibiu”, nu doar la numele firmei.',
        },
        {
          tag: 'Textele',
          title: 'Răspunsuri la ce caută omul',
          text: 'Prețuri, termene, zona în care lucrezi, întrebările pe care ți le pun clienții la telefon. Scrise pentru oameni, fără cuvinte-cheie înghesuite.',
        },
        {
          tag: 'Local',
          title: 'Profilul de Google, complet',
          text: 'La căutările „lângă mine”, harta apare deasupra site-urilor. Categoriile, serviciile, pozele și răspunsurile la recenzii le punem la punct cu Vizibil Local.',
        },
        {
          tag: 'Măsurare',
          title: 'Search Console, lună de lună',
          text: 'Afișări, click-uri și poziția medie pe fiecare căutare. Vedem ce urcă, ce stagnează și unde merită o pagină nouă.',
        },
      ],
    },
    {
      type: 'compare',
      eyebrow: 'Ce nu facem',
      title: { main: 'Promisiunile care costă', accent: 'și ce facem în loc.' },
      bad: {
        title: 'Ce se vinde des',
        items: [
          'Locul 1 garantat în 30 de zile',
          'Pachete de sute de linkuri cumpărate',
          'Rapoarte de 40 de pagini, fără nicio cerere în ele',
          'Cuvinte-cheie repetate până textul nu se mai poate citi',
          'Abonament fără să știi ce s-a lucrat',
        ],
      },
      good: {
        title: 'Ce facem noi',
        items: [
          'Fără garanții de poziție: „nimeni nu poate garanta locul 1 în Google” (Google Search Central)',
          'Nu cumpărăm linkuri: politicile Google le tratează ca spam',
          'Raportăm afișări, click-uri și cereri, nu doar poziții',
          'Texte scrise pentru om, care răspund la ce caută',
          'Lista lucrărilor din fiecare lună, pe înțeles',
        ],
      },
    },
    {
      type: 'callout',
      eyebrow: 'Am început cu noi',
      title: { main: 'Site-ul nostru,', accent: 'mutat fără să pierdem Google.' },
      paragraphs: [
        'Pe 19 octombrie 2026 am mutat novavisiotech.ro de pe WordPress pe un site codat. Toate cele 37 de adrese vechi au rămas la fel, sitemap-ul a fost trimis în Search Console în aceeași seară, iar scorul PageSpeed pe telefon a urcat de la 83 la 99.',
        'Fiecare pagină de serviciu și fiecare domeniu are acum adresa, titlul și datele structurate ale lui. E aceeași rețetă pe care o aplicăm pe site-urile clienților.',
      ],
      link: { label: 'Vezi cum mutăm un site', href: '/refacere-site/' },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Prețuri',
      title: { main: 'Trei feluri', accent: 'de a plăti SEO.' },
      text: 'O dată, pentru profilul de Google; lunar, în mentenanță; sau inclus într-un site nou, unde SEO-ul tehnic e scris din prima zi.',
      plans: [localPlan, care, ...plansOf('site-uri', ['Business'])],
      footnote:
        'La site-urile noi, SEO-ul crește cu pachetul: de bază la Landing și Start, on-page avansat la Business, tehnic complet la Premium. La magazine, Shop Pro are SEO pentru produse și feed de produse.',
      link: { label: 'Vezi toate prețurile', href: '/preturi/' },
    },
    {
      type: 'steps',
      eyebrow: 'Cum începem',
      title: { main: 'De la analiză', accent: 'la primele lucrări.' },
      steps: [
        {
          title: 'Analiza gratuită',
          text: 'Viteza pe telefon, ce pagini vede Google, titlurile și descrierile, profilul de Google. Primești concluzia pe scurt, gratuit.',
        },
        {
          title: 'Lista, în ordinea efectului',
          text: 'Ce repari întâi ca să conteze cel mai mult. Uneori e o setare de 10 minute, alteori e un site refăcut.',
        },
        {
          title: 'Fundația, apoi textele',
          text: 'Întâi viteza, indexarea și structura, apoi paginile noi și textele pentru căutările care aduc clienți.',
        },
        {
          title: 'Măsurăm',
          text: 'În Search Console, pe căutări reale. Ce nu aduce afișări după câteva luni se rescrie sau se renunță la el.',
        },
      ],
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Ce ne întreabă', accent: 'despre SEO.' },
      items: [
        {
          q: 'Garantați prima pagină în Google?',
          a: 'Nu. Chiar Google spune că nimeni nu poate garanta locul 1. Putem garanta ce facem: un site rapid, pe care Google îl poate citi, cu o pagină pentru fiecare serviciu și cu progresul măsurat lună de lună.',
        },
        {
          q: 'Cât durează până se vede ceva?',
          a: 'Reparațiile tehnice se văd în Search Console în câteva săptămâni, după ce Google recitește paginile. Pozițiile pe căutări cu concurență se mișcă în luni, nu în zile. Dacă ai nevoie de clienți luna asta, Google Ads aduce trafic din prima zi.',
        },
        {
          q: 'Faceți SEO și pe un site WordPress existent?',
          a: 'Da, prin mentenanța Business+ sau după analiză. Dacă problema e chiar fundația (temă grea, zeci de pluginuri, scor slab pe telefon), îți spunem cinstit dacă merită reparat sau refăcut.',
        },
        {
          q: 'Ce e SEO-ul local?',
          a: 'Partea care te aduce în hartă la „electrician Sibiu” sau „lângă mine”. Acolo contează mai mult profilul de Google și recenziile decât site-ul. De aceea Vizibil Local e cel mai ieftin prim pas.',
        },
        {
          q: 'Ajută și la ChatGPT?',
          a: 'Asistenții AI se uită la aceleași lucruri: informații clare și la fel peste tot, recenzii, pagini care spun exact ce faci și unde. În Vizibil Local facem testul ChatGPT înainte și după.',
        },
        {
          q: 'Trebuie să scriu articole pe blog?',
          a: 'Nu e obligatoriu. Articolele ajută la căutările de tip „cât costă” sau „cum aleg”, unde oamenii încă se informează. Pentru căutările „serviciu + oraș” contează mai mult paginile de servicii.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'Mai mulți clienți', accent: 'din căutări.' },
      services: ['vizibil-local', 'google-ads', 'mentenanta'],
      niches: ['refacere-site', 'landing-page', 'judetul-sibiu'],
      guidesTitle: 'Ghiduri utile',
      guides: [
        { label: 'SEO local: cum apari în Google Maps', href: '/seo-local-google-maps/' },
        {
          label: 'De ce nu apari pe prima pagină Google',
          href: '/de-ce-nu-apari-pe-prima-pagina-google-sibiu/',
        },
        {
          label: 'Google Business Profile: 3 setări',
          href: '/google-business-profile-sibiu-3-setari/',
        },
        { label: 'De ce site-ul tău e lent', href: '/de-ce-site-ul-tau-este-lent/' },
      ],
    },
  ],
  cta: auditCta(MESSAGE),
};
