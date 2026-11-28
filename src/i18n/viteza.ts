/**
 * /test-viteza-site/: testul de viteză gratuit (PageSpeed Insights prin /api/viteza/).
 * În 3 limbi (EN/DE: viteza.en.ts, viteza.de.ts, aceleași câmpuri; paritatea e verificată la build).
 *
 * `client` ajunge în scriptul paginii ca JSON (textele rezultatului se completează în browser);
 * acolo, {url}, {score}, {device}, {lcp}, {s} se înlocuiesc la rulare.
 * Cifrele de pe pagină sunt reale: pragurile Google (web.dev), scorul nostru din Lighthouse CI
 * (lighthouserc.cjs), studiul Deloitte citat cu sursa.
 */
import type { Locale } from './config';
import { assertParity } from './parity';
import { vitezaDe } from './viteza.de';
import { vitezaEn } from './viteza.en';
import { planByName } from './servicii/shared';

const landing = planByName('Landing').price.replace(/^de la /, '');
const care = planByName('Esențial').price;

const RO = {
  meta: {
    title: 'Test viteză site gratuit: scorul tău Google PageSpeed',
    description:
      'Află în mai puțin de un minut cât de repede se încarcă site-ul tău pe telefon: scorul Google PageSpeed, LCP, CLS și ce îl încetinește. Gratuit, fără cont.',
  },
  crumb: { label: 'Test viteză site', href: '/test-viteza-site/' },
  hero: {
    eyebrow: 'Test viteză site · gratuit',
    title: 'Cât de repede se încarcă',
    accent: 'site‑ul tău?',
    lead: 'Scrie adresa și primești scorul oficial Google PageSpeed, cât așteaptă un om pe telefon până vede pagina și ce anume o încetinește. Fără cont, fără email.',
  },
  form: {
    label: 'Adresa site-ului',
    placeholder: 'firma-ta.ro',
    device: 'Testează pe',
    mobile: 'Telefon',
    desktop: 'Calculator',
    submit: 'Testează',
    note: 'Testul îl face Google (PageSpeed Insights), la fel ca pe pagespeed.web.dev. Durează 20–40 de secunde.',
    noscript: 'Testul are nevoie de JavaScript. Îl poți rula direct pe',
  },
  run: {
    eyebrow: 'Testul rulează',
    title: 'Google îți deschide site-ul acum',
    progress: 'Progresul testului',
    elapsed: 'secunde',
  },
  result: {
    eyebrow: 'Rezultat',
    titlePrefix: 'Rezultat pentru',
    again: 'Testează alt site',
    copy: 'Copiază linkul',
    copied: 'Link copiat',
    report: 'Raportul complet pe PageSpeed',
    scoresTitle: 'Scorurile Google',
    compare: {
      title: 'Lângă scorul nostru',
      yours: 'Site-ul tău',
      ours: 'Acest site',
      // Lighthouse mobil în CI (lighthouserc.cjs), mediana a 3 rulări, la fiecare modificare
      oursScore: 99,
      note: 'Același test Lighthouse pe telefon, rulat automat la fiecare modificare a site-ului nostru.',
    },
    metricsTitle: 'Cât așteaptă un om',
    metricsLead:
      'Testul de laborator: un telefon de gamă medie, pe 4G lent, cum îl simulează Google.',
    metricsLeadDesktop:
      'Testul de laborator: un calculator pe o conexiune prin cablu, cum îl simulează Google.',
    filmTitle: 'Cum se încarcă, cadru cu cadru',
    filmLcp: 'apare conținutul principal',
    race: {
      title: 'Cursa: site-ul tău lângă al nostru',
      lead: 'Cadrele reale din testul Google, puse una lângă alta, în timp real.',
      again: 'Pornește din nou',
    },
    issuesTitle: 'Ce îl încetinește cel mai mult',
    issuesLead: 'Din raportul Google, ordonate după cât timp ar câștiga pagina.',
    fieldTitle: 'Ce simt vizitatorii reali',
    fieldLead: 'Date Chrome (CrUX) din ultimele 28 de zile, pentru 75% dintre vizite.',
    money: {
      text: 'Un studiu Deloitte pentru Google pe 37 de branduri: 0,1 s mai repede pe telefon a adus +8,4% conversii în retail și +10,1% în turism.',
      source: 'Sursa: Milliseconds Make Millions (2020)',
      href: 'https://www.deloitte.com/ie/en/services/consulting/research/milliseconds-make-millions.html',
    },
    cta: {
      // U+2011: titlul mare nu se rupe la cratimă („SĂ- / L”)
      title: 'Vrei să‑l reparăm?',
      whatsapp: 'Vreau să-l facem mai rapid',
      prices: 'Vezi prețurile',
    },
  },
  explain: {
    eyebrow: 'Ce măsoară testul',
    title: { main: 'Patru cifre', accent: 'care contează.' },
    lead: 'Google măsoară ce simte omul, nu cât de „frumos” e codul. Pragurile de mai jos sunt cele publicate de Google pentru Core Web Vitals.',
    items: [
      {
        abbr: 'Scor',
        name: 'Performanța (0–100)',
        text: 'Nota Lighthouse pe telefon, calculată din cifrele de mai jos. 90–100 e verde, 50–89 portocaliu, sub 50 roșu.',
        target: 'Ținta noastră: peste 95',
      },
      {
        abbr: 'LCP',
        name: 'Conținutul principal',
        text: 'Când apare pe ecran cel mai mare element: imaginea de sus sau titlul. E momentul în care omul simte că pagina „s-a deschis”.',
        target: 'Bun: sub 2,5 s',
      },
      {
        abbr: 'INP / TBT',
        name: 'Reacția la atingeri',
        text: 'Cât durează până când pagina răspunde la un tap. În test se vede ca TBT: cât timp e blocat telefonul de scripturi.',
        target: 'Bun: INP sub 200 ms',
      },
      {
        abbr: 'CLS',
        name: 'Stabilitatea',
        text: 'Cât „sare” pagina în timp ce se încarcă: butoane care fug de sub deget, text împins de o imagine care apare târziu.',
        target: 'Bun: sub 0,1',
      },
    ],
  },
  proof: {
    eyebrow: 'Cum lucrăm noi',
    title: { main: 'Site-urile noastre', accent: 'trec testul ăsta la fiecare modificare.' },
    lead: 'Orice schimbare pe un site codat de noi trece întâi printr-un test Lighthouse automat. Dacă performanța scade sub 95 sau LCP-ul trece de 2 secunde, modificarea nu ajunge online.',
    points: [
      { value: '99', label: 'performanță pe telefon, pe acest site' },
      { value: '< 2 s', label: 'până apare conținutul principal' },
      { value: '0', label: 'pluginuri de actualizat' },
    ],
    links: [
      { label: 'Site-uri codate de la zero', href: '/servicii-web-design/' },
      { label: 'Mentenanță care le ține rapide', href: '/mentenanta-site/' },
      { label: 'Proiecte livrate', href: '/portofoliu/' },
    ],
  },
  faq: {
    eyebrow: 'Întrebări',
    title: { main: 'Despre', accent: 'testul de viteză.' },
    items: [
      {
        q: 'De ce iese alt scor de la un test la altul?',
        a: 'Testul rulează de fiecare dată pe un server Google, iar site-ul tău răspunde puțin diferit: serverul e mai ocupat, o reclamă sau un script extern se încarcă mai greu. Diferențe de câteva puncte sunt normale. Rulează testul de 2–3 ori și uită-te la valoarea din mijloc.',
      },
      {
        q: 'Ce scor e bun?',
        a: 'Google colorează 90–100 cu verde, 50–89 cu portocaliu și sub 50 cu roșu. Pe telefon, peste 90 e foarte bine pentru un site de prezentare sau un magazin. Mai importante decât scorul sunt cifrele reale: conținutul principal sub 2,5 s și o pagină care nu sare.',
      },
      {
        q: 'De ce pe telefon iese mai prost decât pe calculator?',
        a: 'Pe telefon, Google simulează un telefon de gamă medie pe o conexiune 4G lentă, adică un client real în mașină sau în parcare. E testul greu, dar e cel care contează: majoritatea vizitelor pe site-urile firmelor locale vin de pe telefon.',
      },
      {
        q: 'Contează viteza pentru poziția în Google?',
        a: 'Da, dar nu singură. Core Web Vitals (LCP, INP, CLS) fac parte din semnalele de „experiență pe pagină” pe care Google le folosește, alături de conținut și relevanță. Un site rapid nu urcă doar din viteză, dar un site lent pierde oameni înainte să-i vadă oferta.',
      },
      {
        q: 'Cât costă să-mi faceți site-ul mai rapid?',
        a: `Depinde de ce arată raportul. Uneori ajung câteva optimizări (imagini, cache, scripturi), alteori site-ul stă pe o temă grea și merită refăcut. Îți spunem gratuit ce se poate face, după ce ne uităm pe rezultat. Un site nou, codat de noi, pornește de la ${landing} (landing page), iar mentenanța care îl ține rapid de la ${care} pe lună.`,
      },
      {
        q: 'Salvați adresa pe care o testez?',
        a: 'Nu o punem într-o bază de date și nu-ți cerem email. Adresa ajunge la Google, care face testul, iar rezultatul stă 30 de minute în memoria Cloudflare, ca un test repetat să vină instant. Apoi dispare.',
      },
    ],
  },
  cta: {
    eyebrow: 'Vrei un site care trece testul?',
    title: 'Hai să vorbim',
    text: 'Ne trimiți rezultatul pe WhatsApp și îți spunem sincer dacă merită reparat sau refăcut.',
    message:
      'Salut! Am făcut testul de viteză pe site-ul vostru și aș vrea părerea voastră despre site-ul meu.',
  },
  /** Textele completate în browser, după rezultat. */
  client: {
    stages: {
      mobile: [
        'Deschidem site-ul pe un telefon de test, pe 4G lent',
        'Așteptăm primul text pe ecran',
        'Măsurăm când apare conținutul principal',
        'Verificăm dacă pagina sare în timp ce se încarcă',
        'Numărăm scripturile care blochează telefonul',
        'Verificăm accesibilitatea și SEO-ul de bază',
        'Calculăm scorul final',
      ],
      desktop: [
        'Deschidem site-ul pe un calculator de test',
        'Așteptăm primul text pe ecran',
        'Măsurăm când apare conținutul principal',
        'Verificăm dacă pagina sare în timp ce se încarcă',
        'Numărăm scripturile care blochează pagina',
        'Verificăm accesibilitatea și SEO-ul de bază',
        'Calculăm scorul final',
      ],
    },
    device: { mobile: 'pe telefon', desktop: 'pe calculator' },
    verdict: { good: 'Rapid', average: 'Se poate mai bine', poor: 'Lent' },
    chip: { good: 'Bun', average: 'Mediu', poor: 'Slab' },
    scores: {
      performance: 'Performanță',
      accessibility: 'Accesibilitate',
      bestPractices: 'Bune practici',
      seo: 'SEO',
    },
    outOf: 'din 100',
    metrics: {
      lcp: {
        name: 'Conținutul principal',
        hint: 'când apare imaginea sau titlul de sus',
        target: 'bun: sub 2,5 s',
      },
      fcp: {
        name: 'Primul text',
        hint: 'când vede omul primul lucru pe ecran',
        target: 'bun: sub 1,8 s',
      },
      tbt: {
        name: 'Blocaj',
        hint: 'cât nu răspunde pagina la atingeri',
        target: 'bun: sub 200 ms',
      },
      cls: { name: 'Stabilitate', hint: 'cât sare pagina când se încarcă', target: 'bun: sub 0,1' },
      si: {
        name: 'Viteza vizuală',
        hint: 'cât de repede se umple ecranul',
        target: 'bun: sub 3,4 s',
      },
    },
    field: {
      lcp: 'Conținutul principal (LCP)',
      inp: 'Reacția la atingeri (INP)',
      cls: 'Stabilitatea (CLS)',
      pass: 'Trece testul Core Web Vitals',
      fail: 'Nu trece testul Core Web Vitals',
      origin: 'Date pentru tot domeniul (pagina asta nu are destule vizite separat).',
      none: 'Google nu are încă destule vizite reale din Chrome pe site-ul ăsta ca să le arate. Rămâne testul de laborator de mai sus.',
    },
    race: {
      done: 'gata în {s}',
      win: 'Acest site a fost gata de {x} ori mai repede.',
      close: 'Site-ul tău e cam la fel de rapid ca al nostru. Foarte bine!',
      note: 'Același test Google, în aceleași condiții: site-ul tău acum, al nostru pe {date}.',
    },
    issues: {
      none: 'Nimic serios de reparat. Site-ul e deja în zona verde.',
      savings: '~{s} mai repede',
    },
    cta: {
      poor: 'Un site lent pierde oameni înainte să vadă oferta. Ne trimiți rezultatul și îți spunem gratuit ce se poate repara și cât costă.',
      average:
        'Mai sunt câteva secunde de câștigat. Ne trimiți rezultatul și îți spunem gratuit ce ai de reparat întâi.',
      good: 'Site-ul tău e rapid. Dacă vrei să rămână așa după fiecare actualizare, uită-te la mentenanță.',
      message:
        'Salut! Am făcut testul de viteză de pe site-ul vostru pentru {url}: {score}/100 {device}, conținutul principal apare în {lcp}. Mă puteți ajuta să-l fac mai rapid?',
    },
    errors: {
      invalid: 'Adresa nu pare corectă. Scrie-o așa: firma-ta.ro',
      limit: 'Ai făcut multe teste în ultimele minute. Mai încearcă peste câteva minute.',
      unreachable:
        'Google nu a putut deschide site-ul: poate e oprit, adresa e greșită sau blochează roboții. Verifică adresa și încearcă din nou.',
      quota:
        'Testul nu merge chiar acum (limita Google). Îl poți rula direct pe PageSpeed, cu adresa deja completată.',
      timeout: 'Testul a durat prea mult. Încearcă din nou sau rulează-l direct pe PageSpeed.',
      failed: 'Ceva n-a mers la Google. Încearcă din nou sau rulează-l direct pe PageSpeed.',
      network: 'Nu ne-am putut conecta. Verifică internetul și încearcă din nou.',
      retry: 'Încearcă din nou',
      direct: 'Deschide în PageSpeed',
    },
  },
  schema: {
    name: 'Test viteză site',
    description:
      'Test gratuit al vitezei unui site, cu scorul Google PageSpeed Insights pe telefon și calculator, Core Web Vitals și recomandări.',
  },
};

export type VitezaContent = typeof RO;
export type VitezaClient = VitezaContent['client'];

const VITEZA: Record<Locale, VitezaContent> = { ro: RO, en: vitezaEn, de: vitezaDe };

for (const l of ['en', 'de'] as const) assertParity(RO, VITEZA[l], l, 'viteza');

export const viteza = (locale: Locale): VitezaContent => VITEZA[locale];
