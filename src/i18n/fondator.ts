/**
 * /serban-hila/ (+ /en/serban-hila/, /de/serban-hila/): pagina lui Serban, pentru recrutori și
 * colaborări (27 nov 2026: „vreau ori în decembrie ori în ianuarie să mă și angajez… site-ul să fie
 * cea mai bună versiune ca portofoliu”; rolul: „și pe frontend și pe backend”). Nu stă în meniul
 * principal (clienții agenției nu trebuie s-o vadă primii), doar în footer, pe LinkedIn și în CV.
 *
 * Cifrele sunt citite din cod pe 27 nov 2026: 291 de adrese în sitemap, 14 fișiere în src/pages/api,
 * Mai e loc? 36 de migrații Supabase, Azi Pot 36 de migrații, 32 de fișiere pgTAP și 51 de fișiere de
 * teste Jest, pluginul nvt-claude 7 skill-uri + 4 agenți + 1 hook, ~700 de commit-uri pe cele 3
 * repo-uri din 18 oct (163 pe site, 561 pe aplicații, ca în Laborator). Fără fotografie (decizia lui).
 * Când se schimbă, se schimbă în toate limbile (parity verifică cifrele).
 */
import type { Locale } from './config';
import { assertParity } from './parity';

export interface FounderProject {
  /** `site` sau id-ul aplicației din data/aplicatii.ts (pentru linkul spre pagina ei). */
  id: string;
  name: string;
  status: string;
  summary: string;
  points: string[];
  stack: string[];
  /** Cifrele-cheie, mari, deasupra detaliilor (aceleași cifre în toate limbile). */
  metrics: { value: string; label: string }[];
}

export type ArchNode =
  | 'visitor'
  | 'cron'
  | 'dev'
  | 'static'
  | 'worker'
  | 'deploy'
  | 'limit'
  | 'turnstile'
  | 'api'
  | 'calendar'
  | 'monitor'
  | 'analytics'
  | 'claude'
  | 'resend'
  | 'web'
  | 'ci';
export type ArchScenario = 'page' | 'audit' | 'ai' | 'booking' | 'monitor' | 'vitals' | 'pr';

/** Formele de plural ale unui text cu număr (cheile din Intl.PluralRules; „few” e doar în română). */
export type Plural = { one: string; few: string; other: string };

/** Fragmentele din „Cod din producție” (CodeShowcase.astro). */
export type CodeSnippet = 'book' | 'limit' | 'monitor' | 'parity';

export interface FounderTexts {
  meta: { title: string; description: string };
  crumb: string;
  hero: { eyebrow: string; title: string; accent: string; lead: string };
  /** Ce caută acum (rolul); o singură frază, ușor de scos. */
  open: string;
  /** Varianta scurtă, pe imaginea de distribuire a paginii (og-images.mjs). */
  openShort: string;
  facts: { value: string; label: string }[];
  links: { linkedin: string; github: string; email: string; newTab: string };
  /** Cartea de vizită 3D (BusinessCard.astro): fața, spatele cu QR și contactul .vcf. */
  card: {
    eyebrow: string;
    title: string;
    accent: string;
    text: string;
    save: string;
    flip: string;
    role: string;
    tagline: string;
    scan: string;
    qr: string;
    city: string;
  };
  /** Graficul cu commit-urile pe zile (ActivityChart.astro, date din src/data/activitate.json). */
  activity: {
    eyebrow: string;
    title: string;
    accent: string;
    /** `{to}` = ultima zi din date, formatată în limba paginii. */
    text: string;
    stats: { total: string; active: string; peak: string; avg: string };
    /** Momentele marcate pe grafic (zi în format AAAA-LL-ZZ). */
    marks: { date: string; label: string }[];
    legend: string;
    table: { caption: string; week: string; total: string };
    source: string;
  };
  /** Terminalul de pe pagină (Terminal.astro): comenzile rămân în engleză, explicațiile se traduc. */
  term: {
    eyebrow: string;
    title: string;
    accent: string;
    text: string;
    label: string;
    hint: string;
    welcome: string;
    notFound: string;
    tryHelp: string;
    commands: string;
    chips: string;
    desc: {
      help: string;
      whoami: string;
      projects: string;
      stack: string;
      activity: string;
      contact: string;
      hire: string;
      clear: string;
    };
    chart: string;
    hire: string;
    hireLink: string;
    hireSubject: string;
    /** Butonul de lângă adresă (dacă emailul nu se deschide singur) și confirmarea lui. */
    hireCopy: string;
    hireCopied: string;
    /** Răspunsul la „rm -rf /” (comandă ascunsă, nu apare în help). */
    nope: string;
  };
  /** Panoul live (LiveStatus.astro): monitorul site-ului și viteza paginii la vizitator. */
  live: {
    eyebrow: string;
    title: string;
    accent: string;
    text: string;
    online: string;
    down: string;
    /** {ago} = „acum 2 minute”, din Intl.RelativeTimeFormat. */
    lastCheck: string;
    uptime: string;
    /** Forme de plural după Intl.PluralRules ({n} = numărul formatat). */
    checks: Plural;
    incidents: Plural;
    days: Plural;
    avg: string;
    streak: string;
    ssl: string;
    chart: string;
    noData: string;
    yours: string;
    yoursText: string;
    ttfb: string;
    lcp: string;
    load: string;
    /** {city} = orașul centrului Cloudflare care a servit pagina. */
    served: string;
    error: string;
    full: string;
  };
  /** „Cod din producție” (CodeShowcase.astro): fragmentele se extrag la build din fișiere. */
  code: {
    eyebrow: string;
    title: string;
    accent: string;
    text: string;
    pick: string;
    /** {a}–{b} = liniile fragmentului în fișier. */
    lines: string;
    why: string;
    items: Record<CodeSnippet, { title: string; sub: string; why: string }>;
  };
  /** Diagrama arhitecturii (Architecture.astro): nodurile și drumurile stau în componentă. */
  arch: {
    eyebrow: string;
    title: string;
    accent: string;
    text: string;
    pick: string;
    replay: string;
    rows: { start: string; edge: string; worker: string; state: string; outside: string };
    nodes: Record<ArchNode, { label: string; sub: string }>;
    scenarios: Record<ArchScenario, { label: string; steps: string[] }>;
  };
  projects: {
    eyebrow: string;
    title: string;
    text: string;
    items: FounderProject[];
    stack: string;
    page: string;
    note: string;
    /** Textul linkului spre codul public al site-ului (SITE.founder.repo), pus după `note`. */
    code: string;
    /** Vizualul cardului „site”: pragurile Lighthouse din lighthouserc.cjs. */
    gauges: { title: string; note: string; min: string; items: { label: string; value: string }[] };
  };
  skills: { eyebrow: string; title: string; groups: { name: string; items: string[] }[] };
  ai: { eyebrow: string; title: string; text: string; points: string[] };
  how: { eyebrow: string; title: string; items: { title: string; text: string }[] };
  clients: { title: string; text: string; portfolio: string; lab: string };
  cta: { title: string; text: string };
}

const RO: FounderTexts = {
  meta: {
    title: 'Șerban Hila, full-stack developer | Nova Visio Tech',
    description:
      'Șerban Hila, fondatorul Nova Visio Tech: construiesc aplicații mobile și web de la cap la coadă, cu TypeScript, React Native, Next.js, Astro, Supabase și Cloudflare.',
  },
  crumb: 'Șerban Hila',
  hero: {
    eyebrow: 'Fondator Nova Visio Tech · full-stack developer · Sibiu',
    title: 'Șerban Hila.',
    accent: 'De la ecran la baza de date.',
    lead: 'Construiesc produse întregi și scriu și frontend, și backend: interfețe rapide și accesibile, API-uri, baze de date cu reguli de acces și tot ce le leagă. Mai jos sunt proiectele mele, cu detaliile tehnice, nu doar capturi de ecran.',
  },
  open: 'Caut un rol full-stack, pe frontend sau pe backend, din decembrie 2026 sau ianuarie 2027.',
  openShort: 'Disponibil din decembrie 2026',
  facts: [
    { value: '3', label: 'produse scrise singur, cap-coadă' },
    { value: '700+', label: 'commit-uri din 18 octombrie încoace' },
    { value: '14', label: 'API-uri proprii pe site-ul ăsta' },
  ],
  links: {
    linkedin: 'LinkedIn',
    github: 'GitHub',
    email: 'Scrie-mi pe email',
    newTab: '(se deschide într-un tab nou)',
  },
  card: {
    eyebrow: 'Carte de vizită',
    title: 'Păstrează-mă',
    accent: 'în telefon.',
    text: 'Scanează codul de pe spatele cărții sau salvează contactul direct în agendă: nume, email, telefon și LinkedIn, într-un singur fișier.',
    save: 'Salvează contactul',
    flip: 'Întoarce cartea',
    role: 'Full-stack developer',
    tagline: 'Fondator · Nova Visio Tech',
    scan: 'Scanează și ajungi pe pagina mea',
    qr: 'Cod QR spre pagina mea:',
    city: 'Sibiu · România',
  },
  activity: {
    eyebrow: 'Activitate',
    title: 'Cum arată munca,',
    accent: 'zi de zi.',
    text: 'Fiecare bară e o zi, din 18 octombrie până pe {to}, numărată direct din git pe cele trei repo-uri: site-ul și cele două aplicații. Repo-urile aplicațiilor sunt private, așa că aici apar doar numerele.',
    stats: {
      total: 'commit-uri, fără merge-uri și fără boți',
      active: 'zile cu cel puțin un commit',
      peak: 'commit-uri în cea mai plină zi',
      avg: 'commit-uri pe zi activă, în medie',
    },
    marks: [
      { date: '2026-10-18', label: 'Încep site-ul nou, în Astro' },
      { date: '2026-11-09', label: 'Primul commit în Mai e loc?' },
      { date: '2026-11-14', label: 'Primul commit în Azi Pot' },
    ],
    legend: 'Commit-uri pe repo',
    table: { caption: 'Commit-uri pe săptămână', week: 'Săptămâna care începe pe', total: 'Total' },
    source: 'Numărate cu scripts/activitate.mjs din git log --all, ultima actualizare pe {to}.',
  },
  term: {
    eyebrow: 'Terminal',
    title: 'Sau întreabă',
    accent: 'terminalul.',
    text: 'Pentru cine preferă linia de comandă: scrie o comandă sau apasă una dintre cele de mai jos.',
    label: 'Comandă pentru terminal',
    hint: 'scrie help',
    welcome: 'Salut! Scrie help și apasă Enter ca să vezi ce știu.',
    notFound: 'comandă negăsită:',
    tryHelp: 'Scrie help pentru lista de comenzi.',
    commands: 'Comenzi:',
    chips: 'Comenzi rapide',
    desc: {
      help: 'lista asta',
      whoami: 'cine sunt și ce caut',
      projects: 'ce am construit',
      stack: 'uneltele cu care lucrez',
      activity: 'ritmul meu, în commit-uri',
      contact: 'cum dai de mine',
      hire: 'încearcă și vezi',
      clear: 'golește ecranul',
    },
    chart: 'Vezi graficul',
    hire: 'Permisiune acordată. Nu e nevoie de parolă, doar de un email.',
    hireLink: 'Deschide emailul',
    hireSubject: 'Un rol full-stack pentru tine',
    hireCopy: 'Copiază adresa',
    hireCopied: 'Copiat',
    nope: 'Frumoasă încercare. Site-ul ăsta trece prin CI la fiecare schimbare, nu se șterge chiar așa.',
  },
  live: {
    eyebrow: 'În producție',
    title: 'Nu e o machetă.',
    accent: 'Rulează acum.',
    text: 'Monitorul din diagrama de mai sus verifică site-ul la fiecare 5 minute. Cifrele de mai jos vin live din Durable Object-ul lui, prin /api/status/, de fiecare dată când se deschide pagina.',
    online: 'Online',
    down: 'Nu răspunde',
    lastCheck: 'ultima verificare {ago}',
    uptime: 'disponibil în ultimele 30 de zile',
    checks: { one: '{n} verificare', few: '{n} verificări', other: '{n} de verificări' },
    incidents: { one: '{n} întrerupere', few: '{n} întreruperi', other: '{n} de întreruperi' },
    days: { one: '{n} zi', few: '{n} zile', other: '{n} de zile' },
    avg: 'timp mediu de răspuns la verificări',
    streak: 'la rând, fără nicio verificare picată',
    ssl: 'până expiră certificatul SSL',
    chart: 'Disponibilitatea pe zile, în ultimele 30 de zile',
    noData: 'fără date',
    yours: 'Pagina asta, la tine',
    yoursText: 'Măsurat chiar acum, în browserul tău.',
    ttfb: 'primul byte (TTFB)',
    lcp: 'cel mai mare element (LCP)',
    load: 'pagina completă',
    served: 'servită din centrul Cloudflare {city}',
    error: 'Datele live nu s-au putut încărca acum.',
    full: 'Pagina completă de status',
  },
  code: {
    eyebrow: 'Cod din producție',
    title: 'Patru fragmente',
    accent: 'din codul care rulează acum.',
    text: 'Patru fragmente copiate la build direct din fișierele care rulează site-ul, deci nu pot rămâne în urmă: dacă fișierul se schimbă, se schimbă și aici, iar dacă fragmentul dispare, build-ul se oprește.',
    pick: 'Alege un fragment',
    lines: 'liniile {a}–{b}',
    why: 'De ce așa',
    items: {
      book: {
        title: 'Două cereri, o singură oră',
        sub: 'Programările, într-un Durable Object',
        why: 'Toate programările trec prin același Durable Object, deci cererile se execută una după alta. Ora e cheie primară, iar ON CONFLICT DO NOTHING plus rowsWritten spun dacă ai prins ora. Fără lock-uri și fără tranzacții scrise de mână; datele vechi se șterg la următoarea programare.',
      },
      limit: {
        title: 'O limită care se curăță singură',
        sub: 'Fereastra glisantă din memorie',
        why: 'Peste limita Cloudflare pe 60 de secunde stă o fereastră lungă în memoria instanței. Harta se curăță singură când trece de 2000 de chei, deci nu crește la nesfârșit cu fiecare IP nou.',
      },
      monitor: {
        title: 'Uptime fără server de baze de date',
        sub: 'Monitorul: un upsert pe zi',
        why: 'La fiecare 5 minute, verificarea adaugă sau actualizează un singur rând pe zi (INSERT … ON CONFLICT DO UPDATE). Așa, 30 de zile înseamnă 30 de rânduri, în loc de peste 8.000. Din aceleași câmpuri iese și de când merge site-ul fără nicio verificare picată.',
      },
      parity: {
        title: 'Traduceri care nu greșesc cifrele',
        sub: 'Verificarea de paritate, la build',
        why: 'Fiecare text tradus trebuie să aibă exact cifrele din română, scrise în felul limbii lui: „1.100 €” în română trece ca „€1,100” în engleză. Un preț schimbat doar într-o limbă oprește build-ul.',
      },
    },
  },
  arch: {
    eyebrow: 'Arhitectură',
    title: 'Site-ul ăsta,',
    accent: 'pe dinăuntru.',
    text: 'Alege un drum și urmărește cererea prin sistem: ce rămâne static, ce rulează în Worker și ce servicii sunt chemate. Totul stă pe Cloudflare, fără server de administrat.',
    pick: 'Alege un drum',
    replay: 'Rulează din nou',
    rows: {
      start: 'Pornește',
      edge: 'Cloudflare',
      worker: 'În Worker',
      state: 'Stare și date',
      outside: 'Servicii externe',
    },
    nodes: {
      visitor: { label: 'Vizitatorul', sub: 'browser sau telefon' },
      cron: { label: 'Cron', sub: 'la 5 minute și lunar' },
      dev: { label: 'Eu', sub: 'git push pe un branch' },
      static: { label: 'Pagini statice', sub: '290+ pagini HTML, din CDN' },
      worker: { label: 'Worker (Astro)', sub: 'rulează doar ce e dinamic' },
      deploy: { label: 'Workers Builds', sub: 'deploy la merge pe main' },
      limit: { label: 'Limite pe IP', sub: '5 limitatoare, ferestre de 60 s' },
      turnstile: { label: 'Turnstile', sub: 'anti-spam fără CAPTCHA' },
      api: { label: '14 API-uri', sub: 'src/pages/api' },
      calendar: { label: 'Calendar', sub: 'Durable Object cu SQLite' },
      monitor: { label: 'Monitor', sub: 'Durable Object pentru uptime' },
      analytics: { label: 'Analytics Engine', sub: 'Web Vitals, CSP, clickuri' },
      claude: { label: 'Claude API', sub: 'cu prompt caching' },
      resend: { label: 'Resend', sub: 'emailuri' },
      web: { label: 'Alte site-uri', sub: 'citite de audit și de monitor' },
      ci: { label: 'GitHub Actions', sub: 'CI pe fiecare PR' },
    },
    scenarios: {
      page: {
        label: 'Deschizi o pagină',
        steps: [
          'Ceri o pagină, de exemplu pe asta.',
          'Cloudflare o trimite gata făcută din cel mai apropiat centru de date. Worker-ul nici nu pornește.',
        ],
      },
      audit: {
        label: 'Ceri un audit SEO',
        steps: [
          'Scrii adresa unui site și apeși „Verifică”.',
          'Cererea ajunge în Worker, pe /api/audit/.',
          'Cel mult 6 audituri pe minut de la același IP.',
          'Endpoint-ul descarcă doar HTML-ul site-ului: maximum 3 MB, în cel mult 10 secunde.',
          'Îl citește în flux cu HTMLRewriter și întoarce titlul, descrierea, titlurile și problemele găsite.',
        ],
      },
      ai: {
        label: 'Întrebi asistentul AI',
        steps: [
          'Pui o întrebare în fereastra asistentului.',
          'Worker-ul primește mesajul pe /api/asistent/.',
          'Cel mult 10 mesaje pe minut de la același IP.',
          'Prompt-ul conține doar conținutul site-ului, ca răspunsul să nu inventeze.',
          'Claude răspunde. Partea fixă a prompt-ului vine din cache, deci răspunsul e mai rapid și mai ieftin.',
        ],
      },
      booking: {
        label: 'Faci o programare',
        steps: [
          'Alegi o zi și o oră pentru un apel.',
          'Worker-ul primește cererea pe /api/programare/.',
          'Pentru formulare, limita e de 3 trimiteri pe minut de la același IP.',
          'Turnstile verifică pe server că nu e un bot.',
          'Durable Object-ul Calendar rezervă ora în SQLite, așa că doi oameni nu pot lua aceeași oră.',
          'Confirmările pleacă pe email prin Resend.',
        ],
      },
      monitor: {
        label: 'Cronul de la 5 minute',
        steps: [
          'La fiecare 5 minute, Cloudflare pornește un cron.',
          'Worker-ul îl trimite către Durable Object-ul Monitor.',
          'Monitorul ține starea și istoricul fiecărui site.',
          'Verifică site-urile clienților cu mentenanță.',
          'Dacă un site pică, pleacă o alertă pe email. Pe 1 ale lunii pleacă și raportul lunar.',
        ],
      },
      vitals: {
        label: 'Viteza reală, de la vizitatori',
        steps: [
          'Browserul tău măsoară LCP, INP și CLS cât stai pe pagină.',
          'Când pleci, valorile ajung la Worker cu sendBeacon.',
          'Endpoint-ul /api/vitale/ le validează.',
          'Ajung în Analytics Engine, unde văd viteza reală, nu doar pe cea din teste.',
        ],
      },
      pr: {
        label: 'Trimit o schimbare',
        steps: [
          'Fac schimbarea pe un branch și deschid un PR.',
          'CI-ul rulează Prettier, verificarea tipurilor, build-ul și Lighthouse pe mobil de 3 ori. Sub prag, PR-ul se face roșu.',
          'La merge pe main, Workers Builds face build-ul și deploy-ul.',
          'În câteva minute, paginile noi sunt pe CDN, în toată lumea.',
        ],
      },
    },
  },
  projects: {
    eyebrow: 'Proiecte',
    title: 'Ce am construit',
    text: 'Trei proiecte scrise de mine, de la prima linie până în producție. Pentru fiecare: ce problemă rezolvă și cum e făcut.',
    items: [
      {
        id: 'site',
        name: 'novavisiotech.ro',
        status: 'Site + backend · în producție din octombrie 2026',
        summary:
          'Site-ul pe care ești acum. L-am rescris de la zero, din WordPress în Astro, cu backend-ul pe Cloudflare Workers.',
        points: [
          'Peste 290 de pagini în română, engleză și germană. Build-ul se oprește dacă o traducere are altă structură sau alte cifre decât originalul.',
          '14 API-uri proprii: un audit SEO care citește alt site cu HTMLRewriter, testul de viteză prin PageSpeed Insights, programări, un portal pentru clienți fără parolă (link pe email + Turnstile), monitorizare uptime cu Durable Objects și rapoarte CSP.',
          'Endpoint pentru un asistent AI pe Claude API: răspunde doar din conținutul site-ului, cu prompt caching și limită de mesaje pe IP.',
          'Fiecare PR trece prin CI: Prettier, verificarea tipurilor, build și Lighthouse pe mobil. PR-ul se face roșu sub 95 la performanță, sub 100 la accesibilitate și SEO sau peste 2 s la LCP.',
        ],
        metrics: [
          { value: '290+', label: 'pagini, în română, engleză și germană' },
          { value: '14', label: 'API-uri proprii pe Cloudflare Workers' },
          { value: '100', label: 'accesibilitate, prag obligatoriu în CI' },
        ],
        stack: [
          'Astro 7',
          'TypeScript',
          'Tailwind CSS 4',
          'Cloudflare Workers',
          'Durable Objects',
          'Claude API',
          'GitHub Actions',
        ],
      },
      {
        id: 'mai-e-loc',
        name: 'Mai e loc?',
        status: 'Aplicație mobilă + web · în construcție',
        summary:
          'Aplicație de minifotbal: vezi câte locuri mai sunt într-un meci, intri singur și plătești doar locul tău.',
        points: [
          'Monorepo cu pnpm și Turborepo: aplicația iOS și Android în Expo (React Native), site-ul în Next.js pe Cloudflare și pachete comune pentru reguli (Zod), baza de date și design tokens.',
          'Supabase (PostgreSQL): 36 de migrații, cu reguli de acces la nivel de rând (RLS).',
          'Notificări, adăugare în calendar, biletul de meci trimis ca imagine, interfață în română și engleză.',
        ],
        metrics: [
          { value: '36', label: 'migrații în baza de date' },
          { value: '3', label: 'platforme: iOS, Android și web' },
          { value: '2', label: 'limbi în aplicație' },
        ],
        stack: ['Expo', 'React Native', 'Next.js', 'Supabase', 'PostgreSQL', 'Zod', 'Turborepo'],
      },
      {
        id: 'azi-pot',
        name: 'Azi Pot',
        status: 'Aplicație pentru tabletă și telefon · în construcție',
        summary:
          'Aplicație pentru centrele de terapie pentru copii: terapeutul notează datele în ședință, părintele vede progresul, iar centrul pregătește dosarul pentru decontare.',
        points: [
          'Merge și fără internet: datele se salvează pe tabletă într-o coadă (outbox) și se sincronizează când revine conexiunea.',
          'Sunt date sensibile despre copii, deci securitatea stă în baza de date: RLS pe tabele și 32 de fișiere de teste pgTAP care verifică cine ce poate vedea.',
          'Rapoarte PDF (lunar și pentru CAS) și 51 de fișiere de teste Jest pentru regulile aplicației.',
        ],
        metrics: [
          { value: '32', label: 'fișiere de teste pentru drepturi (pgTAP)' },
          { value: '51', label: 'fișiere de teste pentru reguli (Jest)' },
          { value: '0', label: 'internet necesar în ședință' },
        ],
        stack: [
          'Expo SDK 58',
          'React Native',
          'TypeScript',
          'Supabase',
          'PostgreSQL',
          'pgTAP',
          'Jest',
        ],
      },
    ],
    stack: 'Tehnologii',
    page: 'Vezi aplicația',
    note: 'Codul site-ului e public. Al aplicațiilor rămâne privat până la lansare; îl arăt cu plăcere la un interviu, cap-coadă.',
    code: 'Codul site-ului pe GitHub',
    gauges: {
      title: 'Pragurile Lighthouse din CI',
      note: 'Sub ele, PR-ul se face roșu și nu intră pe site.',
      min: 'minim',
      items: [
        { label: 'Performanță', value: '95' },
        { label: 'Accesibilitate', value: '100' },
        { label: 'Best practices', value: '95' },
        { label: 'SEO', value: '100' },
      ],
    },
  },
  skills: {
    eyebrow: 'Unelte',
    title: 'Cu ce lucrez',
    groups: [
      {
        name: 'Frontend',
        items: [
          'TypeScript',
          'Astro',
          'React',
          'React Native (Expo)',
          'Next.js',
          'Tailwind CSS',
          'Accesibilitate (WCAG)',
          'Core Web Vitals',
        ],
      },
      {
        name: 'Backend și date',
        items: [
          'Node.js',
          'Cloudflare Workers',
          'Supabase',
          'PostgreSQL',
          'RLS',
          'pgTAP',
          'API-uri REST',
          'Zod',
        ],
      },
      {
        name: 'Infrastructură',
        items: [
          'Cloudflare',
          'GitHub Actions',
          'EAS Build',
          'Lighthouse CI',
          'DNS și email (SPF, DKIM)',
        ],
      },
      {
        name: 'Și pentru clienți',
        items: ['WordPress', 'WooCommerce', 'Shopify', 'SEO tehnic', 'Google Ads și Meta Ads'],
      },
    ],
  },
  ai: {
    eyebrow: 'AI în lucru',
    title: 'Cum lucrez cu Claude Code',
    text: 'Folosesc Claude Code zilnic, dar cu reguli, nu pe încredere. Pentru aplicații mi-am construit un plugin propriu.',
    points: [
      '7 skill-uri pentru pașii care se repetă: migrații sigure în baza de date, teste, ecrane după design, build-uri și verificarea de dinainte de lansare.',
      '4 agenți cu roluri separate: unul caută în cod, unul implementează, iar doi doar citesc și verifică securitatea și designul.',
      'Un hook care blochează acțiunile riscante (secrete în aplicația mobilă, fișierul .env în commit) și cere confirmare înainte de orice deploy sau modificare în producție.',
      'Lucrez pe mai multe ramuri în paralel (git worktrees); fiecare schimbare intră prin PR, cu CI verde.',
      'Acum parcurg cursurile Anthropic Academy despre Claude.',
    ],
  },
  how: {
    eyebrow: 'Cum lucrez',
    title: 'Ce aduc într-o echipă',
    items: [
      {
        title: 'Măsor, nu ghicesc',
        text: 'Lighthouse în CI, Web Vitals reale de la vizitatori și praguri care opresc un PR când ceva se strică.',
      },
      {
        title: 'Securitate de la început',
        text: 'CSP strictă cu rapoarte, limite pe IP, Turnstile pe formulare și reguli de acces chiar în baza de date.',
      },
      {
        title: 'Vorbesc pe înțeles',
        text: 'Lucrez direct cu clienți care nu sunt tehnici: transform cerințe vagi în ceva construit și explic fără jargon.',
      },
    ],
  },
  clients: {
    title: 'Și proiecte pentru clienți',
    text: 'Prin Nova Visio Tech am livrat 9 proiecte: site-uri de prezentare, magazine online și mentenanță.',
    portfolio: 'Vezi portofoliul',
    lab: 'Aplicațiile, săptămână cu săptămână',
  },
  cta: {
    title: 'Hai să vorbim.',
    text: 'Pentru un rol sau o colaborare, cel mai repede mă găsești pe LinkedIn sau pe email.',
  },
};

const EN: FounderTexts = {
  meta: {
    title: 'Serban Hila, full-stack developer | Nova Visio Tech',
    description:
      'Serban Hila, founder of Nova Visio Tech: I build mobile and web products end to end with TypeScript, React Native, Next.js, Astro, Supabase and Cloudflare.',
  },
  crumb: 'Serban Hila',
  hero: {
    eyebrow: 'Founder of Nova Visio Tech · full-stack developer · Sibiu, Romania',
    title: 'Serban Hila.',
    accent: 'From the screen to the database.',
    lead: 'I build whole products and write both frontend and backend: fast, accessible interfaces, APIs, databases with access rules and everything that connects them. Below are my projects, with the technical details, not just screenshots.',
  },
  open: 'Looking for a full-stack role, frontend or backend, starting December 2026 or January 2027.',
  openShort: 'Available from December 2026',
  facts: [
    { value: '3', label: 'products I built solo, end to end' },
    { value: '700+', label: 'commits since 18 October' },
    { value: '14', label: 'custom APIs behind this site' },
  ],
  links: {
    linkedin: 'LinkedIn',
    github: 'GitHub',
    email: 'Email me',
    newTab: '(opens in a new tab)',
  },
  card: {
    eyebrow: 'Business card',
    title: 'Keep me',
    accent: 'in your phone.',
    text: 'Scan the code on the back of the card or save the contact straight to your address book: name, email, phone and LinkedIn in one file.',
    save: 'Save the contact',
    flip: 'Flip the card',
    role: 'Full-stack developer',
    tagline: 'Founder · Nova Visio Tech',
    scan: 'Scan to open my page',
    qr: 'QR code to my page:',
    city: 'Sibiu · Romania',
  },
  activity: {
    eyebrow: 'Activity',
    title: 'What the work looks like,',
    accent: 'day by day.',
    text: 'Each bar is one day, from 18 October to {to}, counted straight from git across all three repos: this site and the two apps. The app repos are private, so only the numbers show up here.',
    stats: {
      total: 'commits, no merges and no bots',
      active: 'days with at least one commit',
      peak: 'commits on the busiest day',
      avg: 'commits per active day, on average',
    },
    marks: [
      { date: '2026-10-18', label: 'I start the new site, in Astro' },
      { date: '2026-11-09', label: 'First commit in Mai e loc?' },
      { date: '2026-11-14', label: 'First commit in Azi Pot' },
    ],
    legend: 'Commits per repo',
    table: { caption: 'Commits per week', week: 'Week starting on', total: 'Total' },
    source: 'Counted with scripts/activitate.mjs from git log --all, last updated on {to}.',
  },
  term: {
    eyebrow: 'Terminal',
    title: 'Or ask',
    accent: 'the terminal.',
    text: 'For those who prefer the command line: type a command or tap one of the ones below.',
    label: 'Terminal command',
    hint: 'type help',
    welcome: 'Hi! Type help and press Enter to see what I know.',
    notFound: 'command not found:',
    tryHelp: 'Type help for the list of commands.',
    commands: 'Commands:',
    chips: 'Quick commands',
    desc: {
      help: 'this list',
      whoami: 'who I am and what I am looking for',
      projects: 'what I have built',
      stack: 'the tools I work with',
      activity: 'my pace, in commits',
      contact: 'how to reach me',
      hire: 'try it and see',
      clear: 'clear the screen',
    },
    chart: 'See the chart',
    hire: 'Permission granted. No password needed, just an email.',
    hireLink: 'Open the email',
    hireSubject: 'A full-stack role for you',
    hireCopy: 'Copy the address',
    hireCopied: 'Copied',
    nope: 'Nice try. This site goes through CI on every change, it does not delete that easily.',
  },
  live: {
    eyebrow: 'In production',
    title: 'Not a mock-up.',
    accent: 'It’s running now.',
    text: 'The monitor from the diagram above checks the site every 5 minutes. The numbers below come live from its Durable Object, through /api/status/, every time this page opens.',
    online: 'Online',
    down: 'Not responding',
    lastCheck: 'last check {ago}',
    uptime: 'available over the last 30 days',
    checks: { one: '{n} check', few: '{n} checks', other: '{n} checks' },
    incidents: { one: '{n} outage', few: '{n} outages', other: '{n} outages' },
    days: { one: '{n} day', few: '{n} days', other: '{n} days' },
    avg: 'average response time to checks',
    streak: 'in a row, without a single failed check',
    ssl: 'until the SSL certificate expires',
    chart: 'Availability per day, over the last 30 days',
    noData: 'no data',
    yours: 'This page, on your device',
    yoursText: 'Measured right now, in your browser.',
    ttfb: 'first byte (TTFB)',
    lcp: 'largest element (LCP)',
    load: 'full page',
    served: 'served from the Cloudflare data centre in {city}',
    error: 'The live data could not load right now.',
    full: 'Full status page',
  },
  code: {
    eyebrow: 'Production code',
    title: 'Four excerpts',
    accent: 'from the code running right now.',
    text: 'Four excerpts copied at build time straight from the files that run this site, so they can’t go stale: if a file changes, this page changes too, and if an excerpt disappears, the build stops.',
    pick: 'Pick an excerpt',
    lines: 'lines {a}–{b}',
    why: 'Why this way',
    items: {
      book: {
        title: 'Two requests, one time slot',
        sub: 'Bookings in a Durable Object',
        why: 'Every booking goes through the same Durable Object, so requests run one after another. The time slot is the primary key, and ON CONFLICT DO NOTHING plus rowsWritten tell you whether you got it. No locks, no hand-written transactions; old data is deleted on the next booking.',
      },
      limit: {
        title: 'A limit that cleans up after itself',
        sub: 'The in-memory sliding window',
        why: 'On top of Cloudflare’s 60-second limit sits a longer window in the instance’s memory. The map prunes itself once it passes 2000 keys, so it doesn’t grow forever with every new IP.',
      },
      monitor: {
        title: 'Uptime without a database server',
        sub: 'The monitor: one upsert per day',
        why: 'Every 5 minutes, the check adds or updates a single row per day (INSERT … ON CONFLICT DO UPDATE). So 30 days means 30 rows instead of more than 8,000. The same fields also tell how long the site has run without a single failed check.',
      },
      parity: {
        title: 'Translations that can’t get numbers wrong',
        sub: 'The parity check, at build time',
        why: 'Every translated text must carry exactly the Romanian numbers, written its own language’s way: “1.100 €” in Romanian passes as “€1,100” in English. A price changed in only one language stops the build.',
      },
    },
  },
  arch: {
    eyebrow: 'Architecture',
    title: 'This site,',
    accent: 'from the inside.',
    text: 'Pick a path and follow the request through the system: what stays static, what runs in the Worker and which services get called. It all runs on Cloudflare, with no server to manage.',
    pick: 'Pick a path',
    replay: 'Run it again',
    rows: {
      start: 'Starts',
      edge: 'Cloudflare',
      worker: 'In the Worker',
      state: 'State and data',
      outside: 'External services',
    },
    nodes: {
      visitor: { label: 'The visitor', sub: 'browser or phone' },
      cron: { label: 'Cron', sub: 'every 5 minutes and monthly' },
      dev: { label: 'Me', sub: 'git push to a branch' },
      static: { label: 'Static pages', sub: '290+ HTML pages, from the CDN' },
      worker: { label: 'Worker (Astro)', sub: 'runs only what is dynamic' },
      deploy: { label: 'Workers Builds', sub: 'deploy on merge to main' },
      limit: { label: 'Per-IP limits', sub: '5 limiters, 60 s windows' },
      turnstile: { label: 'Turnstile', sub: 'anti-spam without CAPTCHA' },
      api: { label: '14 APIs', sub: 'src/pages/api' },
      calendar: { label: 'Calendar', sub: 'Durable Object with SQLite' },
      monitor: { label: 'Monitor', sub: 'Durable Object for uptime' },
      analytics: { label: 'Analytics Engine', sub: 'Web Vitals, CSP, clicks' },
      claude: { label: 'Claude API', sub: 'with prompt caching' },
      resend: { label: 'Resend', sub: 'emails' },
      web: { label: 'Other websites', sub: 'read by the audit and the monitor' },
      ci: { label: 'GitHub Actions', sub: 'CI on every PR' },
    },
    scenarios: {
      page: {
        label: 'You open a page',
        steps: [
          'You request a page, this one for example.',
          'Cloudflare serves it ready-made from the nearest data centre. The Worker does not even start.',
        ],
      },
      audit: {
        label: 'You run an SEO audit',
        steps: [
          'You type a website address and press “Check”.',
          'The request reaches the Worker on /api/audit/.',
          'At most 6 audits per minute from the same IP.',
          'The endpoint downloads only the HTML of that site: at most 3 MB, within 10 seconds.',
          'It streams it through HTMLRewriter and returns the title, description, headings and the issues it found.',
        ],
      },
      ai: {
        label: 'You ask the AI assistant',
        steps: [
          'You ask a question in the assistant window.',
          'The Worker receives the message on /api/asistent/.',
          'At most 10 messages per minute from the same IP.',
          'The prompt holds only the content of this site, so the answer does not make things up.',
          'Claude answers. The fixed part of the prompt comes from the cache, so the answer is faster and cheaper.',
        ],
      },
      booking: {
        label: 'You book a call',
        steps: [
          'You pick a day and a time for a call.',
          'The Worker receives the request on /api/programare/.',
          'For forms, the limit is 3 submissions per minute from the same IP.',
          'Turnstile checks on the server that you are not a bot.',
          'The Calendar Durable Object reserves the slot in SQLite, so two people cannot take the same time.',
          'Confirmations go out by email through Resend.',
        ],
      },
      monitor: {
        label: 'The 5-minute cron',
        steps: [
          'Every 5 minutes, Cloudflare starts a cron.',
          'The Worker hands it to the Monitor Durable Object.',
          'The monitor keeps the state and history of every site.',
          'It checks the sites of clients on a maintenance plan.',
          'If a site goes down, an email alert goes out. On the 1st of the month, the monthly report goes out too.',
        ],
      },
      vitals: {
        label: 'Real speed, from visitors',
        steps: [
          'Your browser measures LCP, INP and CLS while you are on the page.',
          'When you leave, the values reach the Worker with sendBeacon.',
          'The /api/vitale/ endpoint validates them.',
          'They land in Analytics Engine, where I see the real speed, not just the one from tests.',
        ],
      },
      pr: {
        label: 'I ship a change',
        steps: [
          'I make the change on a branch and open a PR.',
          'CI runs Prettier, type checks, the build and Lighthouse on mobile 3 times. Below the thresholds, the PR turns red.',
          'On merge to main, Workers Builds runs the build and the deploy.',
          'Within minutes, the new pages are on the CDN, worldwide.',
        ],
      },
    },
  },
  projects: {
    eyebrow: 'Projects',
    title: 'What I have built',
    text: 'Three projects I wrote myself, from the first line to production. For each one: the problem it solves and how it is made.',
    items: [
      {
        id: 'site',
        name: 'novavisiotech.ro',
        status: 'Website + backend · in production since October 2026',
        summary:
          'The site you are on. I rewrote it from scratch, from WordPress to Astro, with the backend on Cloudflare Workers.',
        points: [
          'Over 290 pages in Romanian, English and German. The build fails if a translation has a different structure or different figures than the original.',
          '14 custom APIs: an SEO audit that reads another site with HTMLRewriter, a speed test through PageSpeed Insights, call booking, a passwordless client portal (email link + Turnstile), uptime monitoring with Durable Objects and CSP reports.',
          'An endpoint for an AI assistant on the Claude API: it answers only from the site content, with prompt caching and a per-IP message limit.',
          'Every PR runs through CI: Prettier, type checks, build and mobile Lighthouse. The PR turns red below 95 for performance, below 100 for accessibility and SEO, or above 2 s LCP.',
        ],
        metrics: [
          { value: '290+', label: 'pages in Romanian, English and German' },
          { value: '14', label: 'custom APIs on Cloudflare Workers' },
          { value: '100', label: 'accessibility, a required CI threshold' },
        ],
        stack: [
          'Astro 7',
          'TypeScript',
          'Tailwind CSS 4',
          'Cloudflare Workers',
          'Durable Objects',
          'Claude API',
          'GitHub Actions',
        ],
      },
      {
        id: 'mai-e-loc',
        name: 'Mai e loc?',
        status: 'Mobile + web app · in development',
        summary:
          'A five-a-side football app: see how many spots are left in a match, join on your own and pay only for your spot.',
        points: [
          'A pnpm and Turborepo monorepo: the iOS and Android app in Expo (React Native), the website in Next.js on Cloudflare, and shared packages for rules (Zod), the database and design tokens.',
          'Supabase (PostgreSQL): 36 migrations, with row-level security (RLS).',
          'Notifications, add-to-calendar, a match ticket shared as an image, Romanian and English UI.',
        ],
        metrics: [
          { value: '36', label: 'database migrations' },
          { value: '3', label: 'platforms: iOS, Android and web' },
          { value: '2', label: 'languages in the app' },
        ],
        stack: ['Expo', 'React Native', 'Next.js', 'Supabase', 'PostgreSQL', 'Zod', 'Turborepo'],
      },
      {
        id: 'azi-pot',
        name: 'Azi Pot',
        status: 'Tablet and phone app · in development',
        summary:
          'An app for children’s therapy centres: the therapist records data during the session, parents see the progress and the centre prepares the reimbursement file.',
        points: [
          'Works offline: data is saved on the tablet in an outbox queue and syncs when the connection is back.',
          'It holds sensitive data about children, so security lives in the database: RLS on the tables and 32 pgTAP test files that check who can see what.',
          'PDF reports (monthly and for the national health insurer) and 51 Jest test files for the app’s rules.',
        ],
        metrics: [
          { value: '32', label: 'test files for access rights (pgTAP)' },
          { value: '51', label: 'test files for app rules (Jest)' },
          { value: '0', label: 'internet needed during a session' },
        ],
        stack: [
          'Expo SDK 58',
          'React Native',
          'TypeScript',
          'Supabase',
          'PostgreSQL',
          'pgTAP',
          'Jest',
        ],
      },
    ],
    stack: 'Tech',
    page: 'See the app',
    note: 'The code of this site is public. The apps stay private until launch; I am happy to walk you through them in an interview, end to end.',
    code: 'The site’s code on GitHub',
    gauges: {
      title: 'The Lighthouse thresholds in CI',
      note: 'Below them, the PR turns red and never ships.',
      min: 'min.',
      items: [
        { label: 'Performance', value: '95' },
        { label: 'Accessibility', value: '100' },
        { label: 'Best practices', value: '95' },
        { label: 'SEO', value: '100' },
      ],
    },
  },
  skills: {
    eyebrow: 'Tools',
    title: 'What I work with',
    groups: [
      {
        name: 'Frontend',
        items: [
          'TypeScript',
          'Astro',
          'React',
          'React Native (Expo)',
          'Next.js',
          'Tailwind CSS',
          'Accessibility (WCAG)',
          'Core Web Vitals',
        ],
      },
      {
        name: 'Backend and data',
        items: [
          'Node.js',
          'Cloudflare Workers',
          'Supabase',
          'PostgreSQL',
          'RLS',
          'pgTAP',
          'REST APIs',
          'Zod',
        ],
      },
      {
        name: 'Infrastructure',
        items: [
          'Cloudflare',
          'GitHub Actions',
          'EAS Build',
          'Lighthouse CI',
          'DNS and email (SPF, DKIM)',
        ],
      },
      {
        name: 'Also for clients',
        items: ['WordPress', 'WooCommerce', 'Shopify', 'Technical SEO', 'Google Ads and Meta Ads'],
      },
    ],
  },
  ai: {
    eyebrow: 'AI at work',
    title: 'How I work with Claude Code',
    text: 'I use Claude Code every day, with rules rather than blind trust. For the apps I built my own plugin.',
    points: [
      '7 skills for the steps that repeat: safe database migrations, tests, screens from the design, builds and the pre-launch check.',
      '4 agents with separate roles: one searches the code, one implements, and two only read and review security and design.',
      'A hook that blocks risky actions (secrets in the mobile app, the .env file in a commit) and asks for confirmation before any deploy or production change.',
      'I work on several branches in parallel (git worktrees); every change goes in through a PR with green CI.',
      'I am currently taking the Anthropic Academy courses on Claude.',
    ],
  },
  how: {
    eyebrow: 'How I work',
    title: 'What I bring to a team',
    items: [
      {
        title: 'I measure, I don’t guess',
        text: 'Lighthouse in CI, real Web Vitals from visitors and thresholds that stop a PR when something breaks.',
      },
      {
        title: 'Security from the start',
        text: 'A strict CSP with reporting, per-IP limits, Turnstile on forms and access rules right in the database.',
      },
      {
        title: 'Plain communication',
        text: 'I work directly with non-technical clients: I turn vague requirements into something built and explain it without jargon.',
      },
    ],
  },
  clients: {
    title: 'And client projects',
    text: 'Through Nova Visio Tech I have delivered 9 projects: business websites, online shops and maintenance.',
    portfolio: 'See the portfolio',
    lab: 'The apps, week by week',
  },
  cta: {
    title: 'Let’s talk.',
    text: 'For a role or a collaboration, the fastest way to reach me is LinkedIn or email.',
  },
};

const DE: FounderTexts = {
  meta: {
    title: 'Serban Hila, Full-Stack-Entwickler | Nova Visio Tech',
    description:
      'Serban Hila, Gründer von Nova Visio Tech: Ich baue Mobile- und Web-Produkte von Anfang bis Ende, mit TypeScript, React Native, Next.js, Astro, Supabase und Cloudflare.',
  },
  crumb: 'Serban Hila',
  hero: {
    eyebrow: 'Gründer von Nova Visio Tech · Full-Stack-Entwickler · Sibiu, Rumänien',
    title: 'Serban Hila.',
    accent: 'Vom Bildschirm bis zur Datenbank.',
    lead: 'Ich baue ganze Produkte und schreibe Frontend und Backend: schnelle, barrierefreie Oberflächen, APIs, Datenbanken mit Zugriffsregeln und alles, was sie verbindet. Unten finden Sie meine Projekte mit den technischen Details, nicht nur Screenshots.',
  },
  open: 'Ich suche eine Full-Stack-Stelle, Frontend oder Backend, ab Dezember 2026 oder Januar 2027.',
  openShort: 'Verfügbar ab Dezember 2026',
  facts: [
    { value: '3', label: 'Produkte allein gebaut, von Anfang bis Ende' },
    { value: '700+', label: 'Commits seit dem 18. Oktober' },
    { value: '14', label: 'eigene APIs hinter dieser Website' },
  ],
  links: {
    linkedin: 'LinkedIn',
    github: 'GitHub',
    email: 'E-Mail schreiben',
    newTab: '(öffnet in einem neuen Tab)',
  },
  card: {
    eyebrow: 'Visitenkarte',
    title: 'Speichern Sie mich',
    accent: 'im Handy.',
    text: 'Scannen Sie den Code auf der Rückseite oder speichern Sie den Kontakt direkt im Adressbuch: Name, E-Mail, Telefon und LinkedIn in einer Datei.',
    save: 'Kontakt speichern',
    flip: 'Karte umdrehen',
    role: 'Full-Stack-Entwickler',
    tagline: 'Gründer · Nova Visio Tech',
    scan: 'Scannen, um meine Seite zu öffnen',
    qr: 'QR-Code zu meiner Seite:',
    city: 'Sibiu · Rumänien',
  },
  activity: {
    eyebrow: 'Aktivität',
    title: 'So sieht die Arbeit aus,',
    accent: 'Tag für Tag.',
    text: 'Jeder Balken ist ein Tag, vom 18. Oktober bis zum {to}, direkt aus git gezählt, über alle drei Repos: diese Website und die beiden Apps. Die App-Repos sind privat, deshalb erscheinen hier nur die Zahlen.',
    stats: {
      total: 'Commits, ohne Merges und ohne Bots',
      active: 'Tage mit mindestens einem Commit',
      peak: 'Commits am vollsten Tag',
      avg: 'Commits pro aktivem Tag im Schnitt',
    },
    marks: [
      { date: '2026-10-18', label: 'Ich beginne die neue Website, in Astro' },
      { date: '2026-11-09', label: 'Erster Commit in Mai e loc?' },
      { date: '2026-11-14', label: 'Erster Commit in Azi Pot' },
    ],
    legend: 'Commits pro Repo',
    table: { caption: 'Commits pro Woche', week: 'Woche ab dem', total: 'Gesamt' },
    source: 'Gezählt mit scripts/activitate.mjs aus git log --all, zuletzt aktualisiert am {to}.',
  },
  term: {
    eyebrow: 'Terminal',
    title: 'Oder fragen Sie',
    accent: 'das Terminal.',
    text: 'Für alle, die die Kommandozeile mögen: Tippen Sie einen Befehl oder wählen Sie einen der Befehle unten.',
    label: 'Befehl für das Terminal',
    hint: 'help tippen',
    welcome: 'Hallo! Tippen Sie help und drücken Sie Enter, um zu sehen, was ich weiß.',
    notFound: 'Befehl nicht gefunden:',
    tryHelp: 'Tippen Sie help für die Liste der Befehle.',
    commands: 'Befehle:',
    chips: 'Schnellbefehle',
    desc: {
      help: 'diese Liste',
      whoami: 'wer ich bin und was ich suche',
      projects: 'was ich gebaut habe',
      stack: 'die Werkzeuge, mit denen ich arbeite',
      activity: 'mein Tempo, in Commits',
      contact: 'wie Sie mich erreichen',
      hire: 'einfach ausprobieren',
      clear: 'den Bildschirm leeren',
    },
    chart: 'Zum Diagramm',
    hire: 'Berechtigung erteilt. Kein Passwort nötig, nur eine E-Mail.',
    hireLink: 'E-Mail öffnen',
    hireSubject: 'Eine Full-Stack-Stelle für Sie',
    hireCopy: 'Adresse kopieren',
    hireCopied: 'Kopiert',
    nope: 'Netter Versuch. Diese Website läuft bei jeder Änderung durch die CI, so leicht lässt sie sich nicht löschen.',
  },
  live: {
    eyebrow: 'In Produktion',
    title: 'Kein Mock-up.',
    accent: 'Es läuft gerade.',
    text: 'Der Monitor aus dem Diagramm oben prüft die Website alle 5 Minuten. Die Zahlen unten kommen live aus seinem Durable Object, über /api/status/, jedes Mal, wenn diese Seite geöffnet wird.',
    online: 'Online',
    down: 'Antwortet nicht',
    lastCheck: 'letzte Prüfung {ago}',
    uptime: 'verfügbar in den letzten 30 Tagen',
    checks: { one: '{n} Prüfung', few: '{n} Prüfungen', other: '{n} Prüfungen' },
    incidents: { one: '{n} Ausfall', few: '{n} Ausfälle', other: '{n} Ausfälle' },
    days: { one: '{n} Tag', few: '{n} Tage', other: '{n} Tage' },
    avg: 'durchschnittliche Antwortzeit der Prüfungen',
    streak: 'am Stück, ohne eine einzige fehlgeschlagene Prüfung',
    ssl: 'bis das SSL-Zertifikat abläuft',
    chart: 'Verfügbarkeit pro Tag, in den letzten 30 Tagen',
    noData: 'keine Daten',
    yours: 'Diese Seite, bei Ihnen',
    yoursText: 'Gerade eben gemessen, in Ihrem Browser.',
    ttfb: 'erstes Byte (TTFB)',
    lcp: 'größtes Element (LCP)',
    load: 'ganze Seite',
    served: 'ausgeliefert vom Cloudflare-Rechenzentrum {city}',
    error: 'Die Live-Daten konnten gerade nicht geladen werden.',
    full: 'Vollständige Statusseite',
  },
  code: {
    eyebrow: 'Produktionscode',
    title: 'Vier Ausschnitte',
    accent: 'aus dem Code, der gerade läuft.',
    text: 'Vier Ausschnitte, beim Build direkt aus den Dateien kopiert, die diese Website betreiben. Sie können also nicht veralten: Ändert sich eine Datei, ändert sich auch diese Seite, und verschwindet ein Ausschnitt, stoppt der Build.',
    pick: 'Ausschnitt wählen',
    lines: 'Zeilen {a}–{b}',
    why: 'Warum so',
    items: {
      book: {
        title: 'Zwei Anfragen, ein Termin',
        sub: 'Buchungen in einem Durable Object',
        why: 'Alle Buchungen laufen durch dasselbe Durable Object, die Anfragen werden also nacheinander ausgeführt. Der Termin ist der Primärschlüssel, und ON CONFLICT DO NOTHING plus rowsWritten sagen, ob man ihn bekommen hat. Keine Locks, keine handgeschriebenen Transaktionen; alte Daten werden bei der nächsten Buchung gelöscht.',
      },
      limit: {
        title: 'Ein Limit, das selbst aufräumt',
        sub: 'Das gleitende Fenster im Speicher',
        why: 'Über dem 60-Sekunden-Limit von Cloudflare liegt ein längeres Fenster im Speicher der Instanz. Die Map räumt sich selbst auf, sobald sie 2000 Schlüssel überschreitet, und wächst so nicht mit jeder neuen IP endlos weiter.',
      },
      monitor: {
        title: 'Uptime ohne Datenbankserver',
        sub: 'Der Monitor: ein Upsert pro Tag',
        why: 'Alle 5 Minuten fügt die Prüfung eine einzige Zeile pro Tag hinzu oder aktualisiert sie (INSERT … ON CONFLICT DO UPDATE). So sind 30 Tage 30 Zeilen statt über 8.000. Aus denselben Feldern ergibt sich auch, wie lange die Website ohne eine einzige fehlgeschlagene Prüfung läuft.',
      },
      parity: {
        title: 'Übersetzungen, die sich bei Zahlen nicht irren',
        sub: 'Die Paritätsprüfung beim Build',
        why: 'Jeder übersetzte Text muss genau die rumänischen Zahlen enthalten, in der Schreibweise seiner Sprache: „1.100 €“ im Rumänischen gilt als „€1,100“ im Englischen. Ein nur in einer Sprache geänderter Preis stoppt den Build.',
      },
    },
  },
  arch: {
    eyebrow: 'Architektur',
    title: 'Diese Website,',
    accent: 'von innen.',
    text: 'Wählen Sie einen Weg und verfolgen Sie die Anfrage durch das System: was statisch bleibt, was im Worker läuft und welche Dienste aufgerufen werden. Alles läuft auf Cloudflare, ohne Server zum Verwalten.',
    pick: 'Weg wählen',
    replay: 'Noch einmal',
    rows: {
      start: 'Start',
      edge: 'Cloudflare',
      worker: 'Im Worker',
      state: 'Zustand und Daten',
      outside: 'Externe Dienste',
    },
    nodes: {
      visitor: { label: 'Besucher', sub: 'Browser oder Handy' },
      cron: { label: 'Cron', sub: 'alle 5 Minuten und monatlich' },
      dev: { label: 'Ich', sub: 'git push auf einen Branch' },
      static: { label: 'Statische Seiten', sub: '290+ HTML-Seiten, aus dem CDN' },
      worker: { label: 'Worker (Astro)', sub: 'führt nur Dynamisches aus' },
      deploy: { label: 'Workers Builds', sub: 'Deploy beim Merge auf main' },
      limit: { label: 'Limits pro IP', sub: '5 Limiter, Fenster von 60 s' },
      turnstile: { label: 'Turnstile', sub: 'Spamschutz ohne CAPTCHA' },
      api: { label: '14 APIs', sub: 'src/pages/api' },
      calendar: { label: 'Calendar', sub: 'Durable Object mit SQLite' },
      monitor: { label: 'Monitor', sub: 'Durable Object für Uptime' },
      analytics: { label: 'Analytics Engine', sub: 'Web Vitals, CSP, Klicks' },
      claude: { label: 'Claude API', sub: 'mit Prompt Caching' },
      resend: { label: 'Resend', sub: 'E-Mails' },
      web: { label: 'Andere Websites', sub: 'gelesen von Audit und Monitor' },
      ci: { label: 'GitHub Actions', sub: 'CI bei jedem PR' },
    },
    scenarios: {
      page: {
        label: 'Sie öffnen eine Seite',
        steps: [
          'Sie rufen eine Seite auf, zum Beispiel diese.',
          'Cloudflare liefert sie fertig aus dem nächsten Rechenzentrum. Der Worker startet gar nicht erst.',
        ],
      },
      audit: {
        label: 'Sie starten ein SEO-Audit',
        steps: [
          'Sie geben eine Website-Adresse ein und klicken auf „Prüfen“.',
          'Die Anfrage erreicht den Worker unter /api/audit/.',
          'Höchstens 6 Audits pro Minute von derselben IP.',
          'Der Endpoint lädt nur das HTML der Website: höchstens 3 MB, in höchstens 10 Sekunden.',
          'Er liest es im Stream mit HTMLRewriter und liefert Titel, Beschreibung, Überschriften und gefundene Probleme.',
        ],
      },
      ai: {
        label: 'Sie fragen den KI-Assistenten',
        steps: [
          'Sie stellen eine Frage im Fenster des Assistenten.',
          'Der Worker empfängt die Nachricht unter /api/asistent/.',
          'Höchstens 10 Nachrichten pro Minute von derselben IP.',
          'Der Prompt enthält nur die Inhalte dieser Website, damit die Antwort nichts erfindet.',
          'Claude antwortet. Der feste Teil des Prompts kommt aus dem Cache, die Antwort ist also schneller und günstiger.',
        ],
      },
      booking: {
        label: 'Sie buchen einen Termin',
        steps: [
          'Sie wählen einen Tag und eine Uhrzeit für ein Gespräch.',
          'Der Worker empfängt die Anfrage unter /api/programare/.',
          'Für Formulare gilt ein Limit von 3 Anfragen pro Minute von derselben IP.',
          'Turnstile prüft auf dem Server, dass Sie kein Bot sind.',
          'Das Durable Object Calendar reserviert den Termin in SQLite, sodass zwei Personen nicht dieselbe Uhrzeit bekommen.',
          'Die Bestätigungen gehen per E-Mail über Resend raus.',
        ],
      },
      monitor: {
        label: 'Der 5-Minuten-Cron',
        steps: [
          'Alle 5 Minuten startet Cloudflare einen Cron.',
          'Der Worker gibt ihn an das Durable Object Monitor weiter.',
          'Der Monitor speichert Zustand und Verlauf jeder Website.',
          'Er prüft die Websites der Kunden mit Wartungsvertrag.',
          'Fällt eine Website aus, geht eine E-Mail-Warnung raus. Am 1. des Monats geht auch der Monatsbericht raus.',
        ],
      },
      vitals: {
        label: 'Echte Geschwindigkeit, von Besuchern',
        steps: [
          'Ihr Browser misst LCP, INP und CLS, solange Sie auf der Seite sind.',
          'Wenn Sie gehen, erreichen die Werte den Worker per sendBeacon.',
          'Der Endpoint /api/vitale/ prüft sie.',
          'Sie landen in Analytics Engine, wo ich die echte Geschwindigkeit sehe, nicht nur die aus Tests.',
        ],
      },
      pr: {
        label: 'Ich liefere eine Änderung',
        steps: [
          'Ich mache die Änderung auf einem Branch und öffne einen PR.',
          'Die CI führt Prettier, Typprüfung, Build und Lighthouse mobil 3-mal aus. Unter den Schwellen wird der PR rot.',
          'Beim Merge auf main übernimmt Workers Builds Build und Deploy.',
          'Nach wenigen Minuten sind die neuen Seiten weltweit im CDN.',
        ],
      },
    },
  },
  projects: {
    eyebrow: 'Projekte',
    title: 'Was ich gebaut habe',
    text: 'Drei Projekte, die ich selbst geschrieben habe, von der ersten Zeile bis zur Produktion. Für jedes: welches Problem es löst und wie es gebaut ist.',
    items: [
      {
        id: 'site',
        name: 'novavisiotech.ro',
        status: 'Website + Backend · in Produktion seit Oktober 2026',
        summary:
          'Die Website, auf der Sie gerade sind. Ich habe sie von Grund auf neu geschrieben, von WordPress zu Astro, mit dem Backend auf Cloudflare Workers.',
        points: [
          'Über 290 Seiten auf Rumänisch, Englisch und Deutsch. Der Build bricht ab, wenn eine Übersetzung eine andere Struktur oder andere Zahlen als das Original hat.',
          '14 eigene APIs: ein SEO-Audit, das eine andere Website mit HTMLRewriter liest, ein Geschwindigkeitstest über PageSpeed Insights, Terminbuchung, ein Kundenportal ohne Passwort (E-Mail-Link + Turnstile), Uptime-Monitoring mit Durable Objects und CSP-Berichte.',
          'Ein Endpoint für einen KI-Assistenten auf der Claude API: Er antwortet nur aus den Inhalten der Website, mit Prompt Caching und einem Nachrichtenlimit pro IP.',
          'Jeder PR läuft durch die CI: Prettier, Typprüfung, Build und Lighthouse mobil. Der PR wird rot unter 95 bei der Performance, unter 100 bei Barrierefreiheit und SEO oder über 2 s LCP.',
        ],
        metrics: [
          { value: '290+', label: 'Seiten auf Rumänisch, Englisch und Deutsch' },
          { value: '14', label: 'eigene APIs auf Cloudflare Workers' },
          { value: '100', label: 'Barrierefreiheit, Pflichtschwelle in der CI' },
        ],
        stack: [
          'Astro 7',
          'TypeScript',
          'Tailwind CSS 4',
          'Cloudflare Workers',
          'Durable Objects',
          'Claude API',
          'GitHub Actions',
        ],
      },
      {
        id: 'mai-e-loc',
        name: 'Mai e loc?',
        status: 'Mobile- + Web-App · in Entwicklung',
        summary:
          'Eine Kleinfeldfußball-App: Sie sehen, wie viele Plätze in einem Spiel noch frei sind, steigen allein ein und zahlen nur Ihren Platz.',
        points: [
          'Ein Monorepo mit pnpm und Turborepo: die iOS- und Android-App in Expo (React Native), die Website in Next.js auf Cloudflare und gemeinsame Pakete für Regeln (Zod), die Datenbank und Design Tokens.',
          'Supabase (PostgreSQL): 36 Migrationen, mit Row-Level Security (RLS).',
          'Benachrichtigungen, Eintrag in den Kalender, ein Spielticket als Bild zum Teilen, Oberfläche auf Rumänisch und Englisch.',
        ],
        metrics: [
          { value: '36', label: 'Datenbankmigrationen' },
          { value: '3', label: 'Plattformen: iOS, Android und Web' },
          { value: '2', label: 'Sprachen in der App' },
        ],
        stack: ['Expo', 'React Native', 'Next.js', 'Supabase', 'PostgreSQL', 'Zod', 'Turborepo'],
      },
      {
        id: 'azi-pot',
        name: 'Azi Pot',
        status: 'App für Tablet und Handy · in Entwicklung',
        summary:
          'Eine App für Therapiezentren für Kinder: Die Therapeutin erfasst die Daten in der Sitzung, die Eltern sehen den Fortschritt und das Zentrum bereitet die Abrechnung vor.',
        points: [
          'Funktioniert offline: Die Daten werden auf dem Tablet in einer Warteschlange (Outbox) gespeichert und synchronisiert, sobald die Verbindung zurück ist.',
          'Es sind sensible Daten über Kinder, deshalb liegt die Sicherheit in der Datenbank: RLS auf den Tabellen und 32 pgTAP-Testdateien, die prüfen, wer was sehen darf.',
          'PDF-Berichte (monatlich und für die Krankenkasse) und 51 Jest-Testdateien für die Regeln der App.',
        ],
        metrics: [
          { value: '32', label: 'Testdateien für Zugriffsrechte (pgTAP)' },
          { value: '51', label: 'Testdateien für App-Regeln (Jest)' },
          { value: '0', label: 'Internet nötig in der Sitzung' },
        ],
        stack: [
          'Expo SDK 58',
          'React Native',
          'TypeScript',
          'Supabase',
          'PostgreSQL',
          'pgTAP',
          'Jest',
        ],
      },
    ],
    stack: 'Technik',
    page: 'Zur App',
    note: 'Der Code dieser Website ist öffentlich. Die Apps bleiben bis zum Start privat; im Gespräch zeige ich sie gern, von Anfang bis Ende.',
    code: 'Der Code der Website auf GitHub',
    gauges: {
      title: 'Die Lighthouse-Schwellen in der CI',
      note: 'Darunter wird der PR rot und geht nicht live.',
      min: 'min.',
      items: [
        { label: 'Performance', value: '95' },
        { label: 'Barrierefreiheit', value: '100' },
        { label: 'Best Practices', value: '95' },
        { label: 'SEO', value: '100' },
      ],
    },
  },
  skills: {
    eyebrow: 'Werkzeuge',
    title: 'Womit ich arbeite',
    groups: [
      {
        name: 'Frontend',
        items: [
          'TypeScript',
          'Astro',
          'React',
          'React Native (Expo)',
          'Next.js',
          'Tailwind CSS',
          'Barrierefreiheit (WCAG)',
          'Core Web Vitals',
        ],
      },
      {
        name: 'Backend und Daten',
        items: [
          'Node.js',
          'Cloudflare Workers',
          'Supabase',
          'PostgreSQL',
          'RLS',
          'pgTAP',
          'REST-APIs',
          'Zod',
        ],
      },
      {
        name: 'Infrastruktur',
        items: [
          'Cloudflare',
          'GitHub Actions',
          'EAS Build',
          'Lighthouse CI',
          'DNS und E-Mail (SPF, DKIM)',
        ],
      },
      {
        name: 'Auch für Kunden',
        items: [
          'WordPress',
          'WooCommerce',
          'Shopify',
          'Technisches SEO',
          'Google Ads und Meta Ads',
        ],
      },
    ],
  },
  ai: {
    eyebrow: 'KI im Alltag',
    title: 'Wie ich mit Claude Code arbeite',
    text: 'Ich nutze Claude Code jeden Tag, mit Regeln statt blindem Vertrauen. Für die Apps habe ich ein eigenes Plugin gebaut.',
    points: [
      '7 Skills für wiederkehrende Schritte: sichere Datenbankmigrationen, Tests, Screens nach Design, Builds und die Prüfung vor dem Launch.',
      '4 Agenten mit getrennten Rollen: einer durchsucht den Code, einer implementiert, zwei lesen nur und prüfen Sicherheit und Design.',
      'Ein Hook, der riskante Aktionen blockiert (Secrets in der Mobile-App, die .env-Datei im Commit) und vor jedem Deploy oder jeder Änderung in Produktion nachfragt.',
      'Ich arbeite parallel auf mehreren Branches (git worktrees); jede Änderung kommt über einen PR mit grüner CI.',
      'Derzeit absolviere ich die Kurse der Anthropic Academy zu Claude.',
    ],
  },
  how: {
    eyebrow: 'Arbeitsweise',
    title: 'Was ich in ein Team einbringe',
    items: [
      {
        title: 'Messen statt raten',
        text: 'Lighthouse in der CI, echte Web Vitals von Besuchern und Schwellen, die einen PR stoppen, wenn etwas kaputtgeht.',
      },
      {
        title: 'Sicherheit von Anfang an',
        text: 'Strikte CSP mit Berichten, Limits pro IP, Turnstile auf Formularen und Zugriffsregeln direkt in der Datenbank.',
      },
      {
        title: 'Klare Kommunikation',
        text: 'Ich arbeite direkt mit nicht-technischen Kunden: Ich mache aus vagen Anforderungen etwas Fertiges und erkläre es ohne Fachjargon.',
      },
    ],
  },
  clients: {
    title: 'Und Kundenprojekte',
    text: 'Mit Nova Visio Tech habe ich 9 Projekte geliefert: Unternehmenswebsites, Onlineshops und Wartung.',
    portfolio: 'Zu den Referenzen',
    lab: 'Die Apps, Woche für Woche',
  },
  cta: {
    title: 'Lassen Sie uns sprechen.',
    text: 'Für eine Stelle oder eine Zusammenarbeit erreichen Sie mich am schnellsten über LinkedIn oder per E-Mail.',
  },
};

assertParity(RO, EN, 'en', 'fondator');
assertParity(RO, DE, 'de', 'fondator');

const BY_LOCALE: Record<Locale, FounderTexts> = { ro: RO, en: EN, de: DE };
export const founder = (locale: Locale): FounderTexts => BY_LOCALE[locale];
