/**
 * /legal/: confidențialitate (GDPR), termeni și cookie-uri, într-o singură pagină (ca pe WordPress).
 * Rescrise pentru site-ul codat (oct 2026): fără Formspree, Google Analytics sau Meta Pixel; formularul
 * trece prin Cloudflare Turnstile și ajunge în CRM-ul propriu. De confirmat cu Serban: perioada de
 * păstrare a cererilor fără urmare (12 luni, valoarea propusă și pe WordPress).
 */
import { SITE } from '../config/site';
import type { Locale } from './config';
import { LEGAL_DE } from './legal.de';
import { LEGAL_EN } from './legal.en';
import { assertParity } from './parity';

export interface LegalArticle {
  title: string;
  paragraphs?: string[];
  list?: string[];
  /** Paragrafe după listă. */
  after?: string[];
  links?: { label: string; href: string }[];
}

export interface LegalSection {
  id: string;
  label: string;
  title: string;
  intro?: string;
  articles: LegalArticle[];
}

const { company, cui, regCom, address } = SITE.legal;

export const LEGAL = {
  meta: {
    title: 'Informații legale: GDPR și termeni | Nova Visio Tech',
    description:
      'Politica de confidențialitate, termenii și condițiile și politica de cookie-uri Nova Visio Tech, agenție de web design și marketing digital din Sibiu.',
  },
  crumb: { label: 'Informații legale', href: '/legal/' },
  hero: {
    eyebrow: 'Informații legale',
    title: 'Termeni,',
    accent: 'confidențialitate și cookie-uri.',
    lead: 'Pe scurt: folosim datele tale doar ca să-ți răspundem și să lucrăm împreună, nu le vindem nimănui și nu te urmărim pe site cu instrumente de analiză sau de reclame.',
  },
  updated: 'Ultima actualizare: 22 octombrie 2026',
  navAria: 'Secțiunile paginii',
  company: {
    title: 'Datele firmei',
    rows: [
      { label: 'Denumire', value: company },
      { label: 'CUI', value: cui },
      { label: 'Nr. Registrul Comerțului', value: regCom },
      { label: 'Sediu', value: address },
      { label: 'Email', value: SITE.email },
      { label: 'Telefon', value: SITE.phoneDisplay },
    ],
  },
  sections: [
    {
      id: 'confidentialitate',
      label: 'Confidențialitate',
      title: 'Politica de confidențialitate',
      intro: `Cum colectează, folosește și protejează ${company} („Nova Visio Tech”, „noi”) datele tale cu caracter personal, conform Regulamentului (UE) 2016/679 (GDPR).`,
      articles: [
        {
          title: '1. Operatorul de date',
          paragraphs: [
            `${company}, CUI ${cui}, ${regCom}, cu sediul în ${address}, România. Pentru orice întrebare despre datele tale: ${SITE.email}.`,
          ],
        },
        {
          title: '2. Ce date colectăm',
          list: [
            'Prin formularul de contact: numele, emailul, telefonul (opțional), serviciul de interes și mesajul tău.',
            'Când ne scrii pe WhatsApp, pe email sau ne suni: datele pe care ni le trimiți tu (nume, număr de telefon, mesaj).',
            'Date tehnice: adresa IP și tipul browserului, folosite de Cloudflare pentru găzduire și protecția site-ului, iar la trimiterea formularului de Cloudflare Turnstile, pentru verificarea anti-spam.',
            'Preferința de limbă (română, engleză sau germană), salvată doar în browserul tău, nu pe serverele noastre.',
            'Prin testul de viteză (/test-viteza-site/): doar adresa site-ului testat. O trimitem către Google PageSpeed Insights, care face testul, iar rezultatul stă maximum 30 de minute în memoria Cloudflare. Nu o salvăm într-o bază de date și nu-ți cerem date de contact.',
            'Prin abonarea la articole: adresa de email. O adăugăm în lista de abonați (Resend) doar după ce confirmi din emailul primit; fiecare email are link de dezabonare, iar după dezabonare nu-ți mai scriem.',
            'Prin verificarea de domeniu (/verificare-domeniu-ro/): doar numele căutat. Îl trimitem registrelor de domenii (RoTLD pentru .ro, EURid pentru .eu, Verisign pentru .com), iar rezultatul stă maximum 10 minute în memoria Cloudflare. Nu îl salvăm.',
            'Prin auditul SEO (/audit-seo-gratuit/): doar adresa site-ului verificat. Îi deschidem prima pagină, robots.txt și sitemap-ul o singură dată, ca un vizitator, iar rezultatul stă maximum 10 minute în memoria Cloudflare. Nu salvăm adresa.',
            'Prin programarea unui apel (/programare-apel/): numele, telefonul sau emailul și nota ta, plus ora aleasă. Le păstrăm în Cloudflare (Durable Objects) și se șterg automat la 30 de zile după apel; confirmarea pleacă prin Resend.',
            'Prin asistentul AI de pe site: mesajele pe care i le scrii. Ajung la Anthropic (modelul Claude), care formulează răspunsul; noi nu le salvăm, iar Anthropic le poate păstra cel mult 30 de zile, conform politicii sale. Nu scrie în chat date personale sensibile.',
            'Prin portalul clienților (/portal/), doar pentru clienții noștri: adresa de email cu care lucrăm, ca să-ți trimitem linkul de intrare (prin Resend). Proiectul, fișierele și tranșele afișate acolo sunt cele din contractul nostru.',
            'Măsurători anonime de viteză: cât de repede a apărut pagina și cât de repede a răspuns la atingeri (indicatorii Google LCP, INP, CLS), împreună cu adresa paginii, tipul de dispozitiv (telefon sau calculator), tipul conexiunii și țara. Fără cookie-uri, fără adresa IP și fără vreun identificator care să te deosebească de alți vizitatori; le folosim doar ca site-ul să rămână rapid. Le păstrează Cloudflare (Workers Analytics Engine).',
            'Numărarea conversațiilor: când apeși pe WhatsApp, pe numărul de telefon sau pe adresa de email ori trimiți formularul, notăm că s-a întâmplat, împreună cu pagina, locul butonului în pagină, începutul mesajului WhatsApp precompletat de noi (de exemplu pachetul ales) sau serviciul ales în formular, tipul de dispozitiv și țara. Nu notăm ce ne scrii, numărul tău, adresa IP, cookie-uri sau vreun identificator; ne ajută să vedem ce pagini aduc cereri. Le păstrează tot Cloudflare (Workers Analytics Engine).',
          ],
          after: [
            'Nu folosim pe acest site Google Analytics, Meta Pixel sau alte instrumente de urmărire și nu facem profilare.',
          ],
        },
        {
          title: '3. De ce le folosim și în ce temei',
          list: [
            'Ca să-ți răspundem și să-ți trimitem oferta cerută: pași făcuți la cererea ta înainte de un contract (art. 6 alin. 1 lit. b GDPR) și consimțământul pe care ni-l dai în formular (lit. a).',
            'Ca să lucrăm împreună, dacă devii client: executarea contractului (lit. b).',
            'Ca să protejăm site-ul și formularul de spam și de atacuri: interesul nostru legitim (lit. f).',
            'Ca să știm cât de rapid e site-ul și ce pagini aduc cereri (măsurătorile anonime de mai sus): interesul nostru legitim (lit. f).',
            'Ca să respectăm obligațiile legale, de exemplu facturarea și contabilitatea: obligație legală (lit. c).',
          ],
        },
        {
          title: '4. Cât timp le păstrăm',
          paragraphs: [
            'Cererile care nu devin proiecte le ștergem la 12 luni după ultimul mesaj. Dacă devii client, păstrăm datele pe durata colaborării și apoi atât cât impune legea pentru documentele financiar-contabile.',
          ],
        },
        {
          title: '5. Cui le transmitem',
          paragraphs: [
            'Nu vindem și nu închiriem datele tale. Le pot accesa doar furnizorii care ne ajută să funcționăm, în numele nostru și conform GDPR:',
          ],
          list: [
            'Cloudflare: găzduirea site-ului, protecția lui și verificarea anti-spam (Turnstile);',
            'furnizorul de email prin care primim notificarea despre o cerere nouă și aplicația noastră internă de gestionare a cererilor (CRM);',
            'Google (PageSpeed Insights), doar adresa site-ului pe care o testezi cu testul de viteză;',
            'RoTLD, EURid și Verisign (registrele .ro, .eu și .com), doar numele de domeniu pe care îl verifici;',
            'Anthropic (Claude), doar mesajele scrise în asistentul AI de pe site;',
            'WhatsApp (Meta), doar dacă alegi tu să ne scrii acolo.',
          ],
        },
        {
          title: '6. Transferuri în afara UE',
          paragraphs: [
            'Unii furnizori pot procesa date și în afara Uniunii Europene. În aceste cazuri, transferul se face pe baza garanțiilor prevăzute de GDPR, de exemplu clauzele contractuale standard sau Cadrul UE–SUA privind protecția datelor.',
          ],
        },
        {
          title: '7. Drepturile tale',
          paragraphs: [
            `Ai dreptul de acces, rectificare, ștergere, restricționare, portabilitate și opoziție, iar consimțământul îl poți retrage oricând, fără să afecteze ce s-a făcut înainte. Scrie-ne la ${SITE.email}; răspundem în cel mult o lună. Poți depune și plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP).`,
          ],
          links: [{ label: 'ANSPDCP: dataprotection.ro', href: 'https://www.dataprotection.ro/' }],
        },
        {
          title: '8. Securitatea datelor',
          paragraphs: [
            'Site-ul folosește doar conexiuni criptate (HTTPS), iar accesul la cereri îl au doar oamenii din echipă care lucrează la ele.',
          ],
        },
      ],
    },
    {
      id: 'termeni',
      label: 'Termeni',
      title: 'Termeni și condiții',
      intro: `Folosind site-ul ${SITE.url.replace('https://', '')} și serviciile ${company}, ești de acord cu termenii de mai jos.`,
      articles: [
        {
          title: '1. Serviciile noastre',
          paragraphs: [
            'Oferim dezvoltare de site-uri și magazine online, mentenanță, administrare de campanii Google Ads și Meta Ads, social media și optimizarea profilului de Google (Vizibil Local). Detaliile, prețul și termenele fiecărui proiect se stabilesc printr-o ofertă scrisă, acceptată de ambele părți.',
          ],
        },
        {
          title: '2. Prețuri și plăți',
          paragraphs: [
            'Prețurile de pe site sunt orientative; oferta finală se confirmă în scris. Nova Visio Tech nu este plătitoare de TVA, deci la prețurile afișate nu se adaugă TVA.',
            'Pachetele pe proiect se plătesc integral sau în 3 tranșe, fără dobândă: avans la semnare, a doua tranșă la lansare, a treia la 30 de zile. Abonamentele (mentenanță, reclame, social media, pachetele cu site inclus) se facturează lunar.',
          ],
        },
        {
          title: '3. Bugetul de publicitate',
          paragraphs: [
            'La Google Ads și Meta Ads, onorariul nostru e separat de bugetul de reclamă. Bugetul se plătește direct către Google sau Meta și rămâne integral al clientului.',
          ],
        },
        {
          title: '4. Proprietate și drepturi',
          paragraphs: [
            'După plata integrală, site-ul livrat e al clientului. La pachetele lunare cu site inclus, site-ul rămâne al clientului la finalul contractului. Domeniul, găzduirea și conturile de reclame se înregistrează pe numele clientului.',
            'Putem prezenta lucrarea în portofoliu, dacă nu convenim altfel în scris.',
          ],
        },
        {
          title: '5. Responsabilități',
          paragraphs: [
            'Ne angajăm să livrăm profesionist și la termen. Nu răspundem pentru întârzieri cauzate de lipsa materialelor sau a feedbackului din partea clientului ori de servicii terțe (găzduire, platforme de reclame). Nu garantăm poziții în Google sau un anumit număr de clienți: rezultatele depind și de piață, buget și platforme.',
          ],
        },
        {
          title: '6. Litigii',
          paragraphs: [
            'Orice neînțelegere încercăm întâi să o rezolvăm amiabil. Dacă nu reușim, competente sunt instanțele din România. Consumatorii pot apela și la soluționarea alternativă a litigiilor (SAL), prin ANPC.',
          ],
          links: [
            {
              label: 'ANPC: soluționarea alternativă a litigiilor',
              href: 'https://anpc.ro/ce-este-sal/',
            },
          ],
        },
        {
          title: '7. Modificări',
          paragraphs: [
            'Putem actualiza acești termeni. Versiunea în vigoare e mereu pe această pagină, cu data ultimei actualizări.',
          ],
        },
      ],
    },
    {
      id: 'cookie-uri',
      label: 'Cookie-uri',
      title: 'Politica de cookie-uri',
      intro:
        'Cookie-urile sunt fișiere mici pe care un site le salvează în browserul tău. Site-ul nostru folosește cât mai puține.',
      articles: [
        {
          title: '1. Ce folosim',
          list: [
            'Nu folosim cookie-uri de analiză sau de marketing (Google Analytics, Meta Pixel, Google Ads).',
            'Preferința de limbă o ținem în memoria locală a browserului tău (localStorage, cheia „nvt-lang”), doar ca să nu-ți mai propunem altă limbă la fiecare vizită.',
            'Cloudflare, care găzduiește site-ul, poate folosi cookie-uri strict necesare pentru securitate și pentru deosebirea oamenilor de roboți, de exemplu la verificarea Turnstile din formular.',
            'Portalul clienților folosește un singur cookie, strict necesar: „nvt_portal”, care te ține conectat 30 de zile după ce intri cu linkul din email. Îl șterge butonul „Ieși din portal”.',
          ],
        },
        {
          title: '2. De ce nu vezi un banner de cookie-uri',
          paragraphs: [
            'Pentru că folosim doar ce e strict necesar ca site-ul să funcționeze și să fie protejat, nu avem nevoie de acordul tău printr-un banner. Dacă vom adăuga vreodată instrumente de analiză sau de marketing, îți vom cere acordul înainte și vom actualiza pagina asta.',
          ],
        },
        {
          title: '3. Cum le ștergi',
          paragraphs: [
            'Poți șterge oricând cookie-urile și memoria locală din setările browserului (Chrome, Safari, Firefox, Edge). Site-ul va funcționa în continuare; doar preferința de limbă se pierde.',
          ],
        },
        {
          title: '4. Site-uri externe',
          paragraphs: [
            'Linkurile spre WhatsApp, Facebook, Instagram sau spre site-urile clienților din portofoliu duc pe site-uri care au propriile politici de confidențialitate și de cookie-uri.',
          ],
        },
      ],
    },
  ] as LegalSection[],
};

/** Textele paginii legale în limba cerută (EN/DE: legal.en.ts, legal.de.ts). */
export const legalIn = (locale: Locale): typeof LEGAL =>
  locale === 'en' ? LEGAL_EN : locale === 'de' ? LEGAL_DE : LEGAL;
// cifrele și structura traducerilor, față de română (i18n/parity.ts)
for (const l of ['en', 'de'] as const) assertParity(LEGAL, legalIn(l), l, 'legal');
