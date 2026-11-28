/**
 * Conținutul primei pagini, pe limbi. Româna e textul de pe site-ul actual,
 * engleza și germana sunt adaptate, nu traduse cuvânt cu cuvânt. Germana folosește „Hermannstadt”.
 * Cifrele (prețuri, rezultate) sunt aceleași în toate limbile.
 */
import type { Locale } from './config';

type Word = { t: string; tone?: 'mint' | 'blue' };
const words = (s: string, mint: string[] = [], blue: string[] = []): Word[] =>
  s.split(' ').map((t) => ({
    t,
    tone: mint.includes(t) ? 'mint' : blue.includes(t) ? 'blue' : undefined,
  }));

export type ServiceId = 'app' | 'site' | 'ads' | 'social';

const FAQ_RO: { q: string; a: string }[] = [
  // 28 nov: aplicațiile primele și aici; răspunsul e cel de pe /dezvoltare-aplicatii/ (fără preț afișat).
  {
    q: 'Cât costă și cât durează o aplicație?',
    a: 'Depinde de ce trebuie să facă: o aplicație cu programări nu costă cât una cu plăți împărțite între utilizatori. După un apel de 20 de minute îți arătăm un prototip pe care îl poți apăsa, apoi primești în scris un preț fix și termenul pentru prima versiune. Pornim mereu cu cea mai mică versiune care rezolvă problema, ca s-o vezi folosită cât mai repede.',
  },
  {
    q: 'Cât costă un site web în Sibiu?',
    a: 'Un landing page (o singură pagină) pornește de la 260 €, un site de prezentare de 1–3 pagini de la 550 €, iar un magazin online de la 790 €. Oferta finală o stabilim după o scurtă discuție, fără costuri ascunse. Toate pachetele sunt pe pagina de prețuri.',
  },
  {
    q: 'Cât durează realizarea unui site?',
    a: 'Depinde de complexitate. Un landing page e gata în 5 zile lucrătoare, dacă ai textele și pozele pregătite. Un site de prezentare durează de obicei 1–2 săptămâni, iar un magazin online 3–5 săptămâni. După prima discuție îți dăm un termen clar și îl respectăm.',
  },
  {
    q: 'Se poate plăti în rate?',
    a: 'Da, în 3 tranșe, fără dobândă și fără bancă: avans la semnare, a doua tranșă la lansare și ultima la 30 de zile după lansare. De exemplu, site-ul Start de 550 € înseamnă 250 € avans + 2 × 150 €. Tranșele sunt trecute în contract.',
  },
  {
    q: 'Lucrați doar cu firme din Sibiu?',
    a: 'Nu. Suntem în Sibiu, dar facem site-uri pentru afaceri din toată țara și din afară: în portofoliu avem clienți din Mangalia și din Thailanda. Discutăm pe WhatsApp sau la telefon, deci nu e nevoie să ne vedem ca să pornim proiectul.',
  },
  {
    q: 'Site-ul, domeniul și conturile sunt pe numele meu?',
    a: 'Da. Domeniul și conturile de Google și Meta se fac pe numele tău și rămân ale tale. Site-ul devine integral al tău după ultima tranșă, iar la pachetele lunare cu site inclus, la finalul contractului. Nu deții nimic „prin noi”.',
  },
  {
    q: 'Pot să-mi editez singur site-ul după lansare?',
    a: 'Da. Construim site-uri ușor de administrat, iar la pachetul Business și la magazinele online primești și instruire, ca să schimbi singur texte, poze și prețuri. Dacă preferi să nu te ocupi deloc, abonamentul de mentenanță include ore de modificări.',
  },
  {
    q: 'Ce include mentenanța lunară?',
    a: 'De la 49 €/lună: backup zilnic, actualizări de securitate, monitorizare 24/7 și certificat SSL. Pachetele Parteneriat (129 €) și Business+ (249 €) adaugă 2, respectiv 5 ore de modificări pe lună și raport lunar.',
  },
  {
    q: 'Bugetul de reclamă e inclus în prețul campaniilor?',
    a: 'Nu. Prețul afișat la Google/Meta Ads este comisionul nostru de management (strategie, configurare, optimizare). Bugetul de reclamă se plătește separat, direct în Google sau Meta, și rămâne integral al tău. Recomandăm minimum 800 €/lună, pentru că sub acest prag nu se adună destule date ca să optimizezi campania.',
  },
];

const RO = {
  meta: {
    // 28 nov (Serban: aplicațiile primele): „web design” și „Sibiu” rămân în titlu, pentru căutările din Google.
    title: 'Aplicații mobile și web design în Sibiu | Nova Visio Tech',
    description:
      'Construim aplicații pentru iOS, Android și web, site-uri rapide și magazine online, apoi reclamele Google și Meta și conținutul care le aduc clienți. Din Sibiu, pentru toată România.',
  },
  whatsapp: {
    general: 'Salut! Aș vrea o ofertă.',
    portfolio: 'Salut! Am văzut portofoliul și vreau un site ca acestea.',
    reels: 'Salut! Vreau reel-uri și postări pentru afacerea mea.',
    plan: (plan: string, price: string) => `Salut! Mă interesează pachetul ${plan} (${price}).`,
  },
  hero: {
    eyebrow: 'Aplicații, web design și marketing · Sibiu',
    title: words(
      'Aplicații și site-uri care aduc clienți reali, nu doar vizite.',
      ['clienți', 'reali,'],
      ['vizite.'],
    ),
    text: 'Construim aplicații pentru iOS, Android și web, site-uri și magazine rapide, apoi reclamele și conținutul care le aduc oameni. Încearcă telefonul: e Mai e loc?, aplicația noastră.',
    cta: 'Cere o ofertă pe WhatsApp',
    secondary: { label: 'Vezi portofoliul', href: '/portofoliu/' },
    /*
     * Telefonul din hero (27 nov, Serban: „mai wow”, aplicațiile primele): trei file. Aplicații =
     * Mai e loc? pe care o poți apăsa (acasă → meci → bilet, capturi reale cu date demo), Site-uri =
     * un proiect din portofoliu derulat în telefon, Marketing = un reel de-al nostru.
     */
    stage: {
      aria: 'Ce construim',
      tabs: ['Aplicații', 'Site-uri', 'Marketing'],
      app: [
        'Mai e loc? Apasă pe meciul care mai are nevoie de un jucător.',
        'Ai intrat în meci: locul tău e pe teren. Acum apasă „Vezi biletul”.',
        'Biletul merge și fără internet. Așa construim aplicațiile.',
      ],
      hot: ['Intră în meciul de la 20:00', 'Vezi biletul', 'Înapoi'],
      appLink: 'Vezi aplicația',
      site: 'Fideliana: produsele pe tipuri de utilaj și comanda direct din coș.',
      siteLink: 'Vezi proiectul',
      marketing: 'Reel-urile noastre: idee, filmare și montaj, făcute de noi.',
      marketingLink: 'Vezi social media',
    },
    // scurtături spre pagina potrivită (aceleași pagini în EN/DE)
    intents: {
      label: 'Ce cauți?',
      items: [
        { label: 'O aplicație', href: '/dezvoltare-aplicatii/' },
        { label: 'Un site nou', href: '/servicii-web-design/' },
        { label: 'Un magazin online', href: '/magazin-online-sibiu/' },
        { label: 'Clienți din reclame', href: '/google-ads-sibiu/' },
        { label: 'Cât costă?', href: '/calculator-pret-site/' },
      ],
    },
    speedLcp: 'Pagina asta a apărut pe ecranul tău în',
    speedLoad: 'Pagina asta s-a încărcat în',
    speedGoogle: 'Google consideră bun sub 2,5 s.',
    speedTest: { label: 'Testează-ți site-ul', href: '/test-viteza-site/' } as {
      label: string;
      href: string;
    } | null,
    stats: [
      { value: '2', label: 'aplicații proprii, construite în public' },
      { value: '9', label: 'site-uri și magazine livrate' },
      { value: '< 1 h', label: 'răspuns pe WhatsApp, de obicei' },
    ],
  },
  marquee: { title: 'Au ales Nova Visio Tech', pause: 'Pauză', play: 'Pornește' },
  services: {
    eyebrow: '[02] · Ce facem',
    title: words('Patru servicii, un singur scop: clienți noi.', ['un', 'singur', 'scop:']),
    text: 'Le iei separat sau împreună. Tu te ocupi de afacere, noi de tot ce ține de online: aplicație, site, reclame și conținut.',
    cta: 'Vreau ofertă',
    railAria: 'Serviciile, pe rând',
    items: [
      {
        id: 'app',
        tag: 'Produs',
        short: 'Aplicații',
        title: 'Aplicații pentru iOS, Android și web',
        description:
          'Aplicații construite de la zero, la fel ca ale noastre: Mai e loc? și Azi Pot. Pornim de la problema pe care o rezolvi și îți arătăm un prototip pe care îl poți apăsa înainte de prima linie de cod.',
        points: [
          'Prototip pe care îl apeși, înainte de cod',
          'Un singur cod pentru iOS, Android și web',
          'Merge și fără internet, se sincronizează după',
          'Preț fix în scris, iar codul rămâne al tău',
        ],
        link: { label: 'Vezi cum lucrăm la aplicații', href: '/dezvoltare-aplicatii/' },
        message: 'Salut! Am o idee de aplicație și vreau să discutăm.',
      },
      {
        id: 'site',
        tag: 'Fundație',
        short: 'Site-uri',
        title: 'Site-uri și magazine online',
        description:
          'Site-uri de prezentare și magazine online scrise de la zero, rapide pe telefon și gândite să transforme vizitatorii în cereri.',
        points: [
          'Design făcut pentru afacerea ta, nu un șablon',
          'Se încarcă rapid pe telefon, gata pentru Google',
          'Domeniul și site-ul sunt pe numele tău',
          'Mentenanță după lansare, de la 49 €/lună',
        ],
        price: 'de la 260 € · magazin de la 790 €',
        link: { label: 'Vezi serviciile web', href: '/servicii-web-design/' },
        message: 'Salut! Vreau o ofertă pentru un site.',
      },
      {
        id: 'ads',
        tag: 'Trafic',
        short: 'Reclame',
        title: 'Reclame Google și Meta',
        description:
          'Campanii Google Ads, Facebook și Instagram care aduc cereri, nu doar click-uri. Le configurăm, le urmărim și le optimizăm săptămânal.',
        points: [
          'Cuvinte cheie și public ales pentru zona ta',
          'Conversii urmărite: știi ce aduce fiecare leu',
          'Optimizare săptămânală pe cost și rezultat',
          'Raport lunar pe înțelesul tuturor',
        ],
        link: { label: 'Vezi Google Ads', href: '/google-ads-sibiu/' },
        message: 'Salut! Vreau să discutăm despre reclame Google / Meta.',
      },
      {
        id: 'social',
        tag: 'Conținut',
        short: 'Social media',
        title: 'Social media: reel‑uri și postări',
        description:
          'Conținut care oprește scroll-ul: reel-uri filmate la tine și postări gândite pentru clienții tăi, publicate constant, lună de lună.',
        points: [
          'Reel-uri filmate la locația ta',
          'Postări și texte scrise pentru publicul tău',
          'Calendar lunar, aprobat de tine',
          'Facebook, Instagram și TikTok',
        ],
        message: 'Salut! Mă interesează social media (reel-uri și postări).',
      },
    ] as {
      id: ServiceId;
      tag: string;
      short: string;
      title: string;
      description: string;
      points: string[];
      price?: string;
      link?: { label: string; href: string };
      message: string;
    }[],
    visuals: {
      domain: 'afacerea-ta.ro',
      fast: 'Rapid',
      fastSuffix: 'pe telefon',
      query: 'web design sibiu',
      sponsored: 'Sponsorizat',
      business: 'Afacerea ta · Sibiu',
      call: 'Sună',
      quote: 'Cere ofertă',
      toast: 'Cerere nouă',
      toastFrom: 'de pe Google Ads',
      reels: ['Înainte / după', 'Din culise', 'Sfatul săptămânii', 'Înainte / după'],
      handle: '@afacerea.ta',
      comment: 'Comentariu nou',
      message: 'Mesaj: „Cât costă?”',
      online: 'Online',
      response: 'Timp de răspuns',
      checks: ['Backup zilnic · 03:00', 'Actualizări de securitate', 'Certificat SSL valid'],
      platforms: 'iOS · Android · web',
      offline: 'Merge și fără internet',
    },
  },
  portfolio: {
    eyebrow: '[03] · Portofoliu',
    title: words('Site-uri care lucrează pentru clienții noștri.', ['lucrează']),
    text: 'Nouă proiecte livrate, de la pensiuni și cabinete la magazine online, în România și în Thailanda.',
    all: { label: 'Toate proiectele', href: '/portofoliu/' },
    apps: { label: 'Aplicațiile noastre: Mai e loc? și Azi Pot', href: '#aplicatii' },
    trackAria: 'Proiecte: schimbă-le cu săgețile stânga și dreapta',
    prev: 'Proiectul anterior',
    next: 'Proiectul următor',
    visit: 'Vezi site-ul',
    project: 'Vezi proiectul',
    newTab: '(se deschide într-o filă nouă)',
    tagsAria: 'Ce am făcut',
    cursor: 'Vezi proiectul →',
    live: 'online',
    ctaEyebrow: 'Următorul?',
    ctaTitle: 'Proiectul tău poate fi următorul.',
    ctaText: 'Spune-ne pe scurt ce ai în minte și primești o ofertă gratuită, fără obligații.',
    ctaButton: 'Cere o ofertă',
    shotAlt: (name: string) => `Prima pagină a site-ului ${name}`,
    clients: {
      fideliana: {
        type: 'Site de prezentare · echipamente profesionale',
        result: 'Comandă din coș, livrare în toată țara',
      },
      oti: {
        type: 'Magazin online · consumabile HoReCa',
        result: 'Optimizat pentru comenzi de volum',
      },
      sonnenhaus: {
        type: 'Site de prezentare · pensiune lângă Sibiu',
        result: 'Rezervări direct pe WhatsApp',
      },
      sofiaman: {
        type: 'Magazin online premium · îmbrăcăminte',
        result: 'Magazin în română și engleză',
      },
      maisonducil: { type: 'Site de prezentare · Thailanda', result: 'Performanță excelentă' },
      metas: { type: 'Site de vânzare mașini · Sibiu', result: 'Design personalizat' },
      drsava: {
        type: 'Site de prezentare · cabinet stomatologic',
        result: 'Vizibilitate locală crescută',
      },
      arulash: {
        type: 'Site de prezentare și programări · beauty',
        result: 'Programări direct în mesaje',
      },
      savoarea: {
        type: 'Restaurant cu comenzi online · Sibiu',
        result: 'Comenzi online cu plată cu cardul',
      },
    } as Record<string, { type: string; result: string }>,
    tags: {} as Record<string, string>,
  },
  reels: {
    eyebrow: '[04] · Social media',
    title: { before: 'Conținut care', accent: 'oprește', after: 'scroll-ul.' },
    text: 'Reel-uri pe care le-am făcut și publicat pentru Nova Visio Tech. La fel lucrăm și pentru tine: idee, filmare, montaj, publicare.',
    cta: 'Vreau reel-uri',
    titles: {
      'audit-3-secunde': 'Clientul tău te caută pe Google',
      'schita-la-site': 'De la schiță la site',
      'recenzie-1-stea': 'Ai primit 1 stea',
      'revizie-49': 'De ce 49 € pe lună',
      'chatgpt-locatie': 'ChatGPT știe unde ești',
      'cafenea-plan': 'Cafenea nouă în Sibiu',
    } as Record<string, string>,
  },
  process: {
    eyebrow: '[05] · Cum lucrăm',
    title: { main: 'Pas cu pas,', accent: 'fără surprize.' },
    text: 'De la primul mesaj până la site-ul online. Știi exact ce urmează la fiecare etapă: cine face ce, când și cât costă.',
    stage: 'ETAPA',
    steps: [
      {
        title: 'Discuție',
        text: 'Apel scurt în care înțelegem ce îți trebuie și ce obiective ai.',
      },
      {
        title: 'Ofertă și plan',
        text: 'Primești preț clar, termen și ce conține exact proiectul.',
      },
      {
        title: 'Construire',
        text: 'Construim aplicația sau site-ul și îți arătăm progresul pe parcurs.',
      },
      {
        title: 'Lansare și suport',
        text: 'Punem site-ul online și rămânem alături pentru tot ce urmează.',
      },
    ],
  },
  pricing: {
    eyebrow: '[06] · Prețuri',
    title: { main: 'Prețuri clare,', accent: 'fără costuri ascunse.' },
    coded: {
      before: 'Site-urile de prezentare sunt',
      strong: 'codate de la zero:',
      after:
        'fără WordPress, fără teme și fără pluginuri de actualizat. De aici viteza și securitatea.',
    },
    payNote: 'Plătești integral sau în 3 tranșe, fără dobândă:',
    quick: 'Nu știi ce pachet? 3 întrebări',
    payAria: 'Mod de plată',
    full: 'Integral',
    split: 'În 3 tranșe',
    perProject: '/ proiect',
    deposit: 'avans +',
    onRequest: 'tranșe la cerere',
    chipCoded: 'Codat de la zero',
    chipShop: 'Platformă de magazin',
    choose: 'Alege',
    strip: [
      { strong: 'Premium', text: 'de la 1.900 €' },
      { strong: 'Magazin Shop Start', text: '1.400 €' },
      { strong: 'Mentenanță', text: 'de la 49 €/lună' },
    ],
    all: { label: 'Vezi toate pachetele', href: '/preturi/' },
    plans: [
      {
        name: 'Landing',
        price: 'de la 260 €',
        coded: true,
        tech: 'Astro + Tailwind CSS · găzduire Cloudflare',
        features: [
          'O pagină de prezentare, design NVT',
          'Formular de contact + WhatsApp',
          'SEO de bază: titlu, descriere, Google',
          'Gata în 5 zile lucrătoare',
          'Prima lună de mentenanță inclusă',
        ],
      },
      {
        name: 'Start',
        price: '550 €',
        deposit: '250 €',
        installments: '2 × 150 €',
        coded: true,
        tech: 'Astro + Tailwind CSS · găzduire Cloudflare',
        features: [
          'Site de 1–3 pagini',
          'Design personalizat, responsive',
          'Optimizare de viteză și mobil',
          'SEO on-page de bază',
          'Primele 2 luni de mentenanță incluse',
        ],
      },
      {
        name: 'Business',
        badge: 'Cel mai ales',
        price: '1.100 €',
        deposit: '300 €',
        installments: '2 × 400 €',
        coded: true,
        tech: 'Astro + CMS Keystatic (editezi singur) · Cloudflare',
        features: [
          'Site complet de 5–8 pagini',
          'Design custom premium',
          'SEO on-page avansat și blog',
          'Analytics și pixeli integrați',
          'Instruire video pentru administrare',
        ],
      },
      {
        name: 'Shop Mini',
        price: '790 €',
        deposit: '190 €',
        installments: '2 × 300 €',
        coded: false,
        tech: 'Shopify sau WooCommerce · plăți și AWB integrate',
        features: [
          'Magazin online, până la 30 de produse',
          'Plată cu cardul sau ramburs',
          'Curier cu AWB',
          'Pagini legale: termeni, GDPR, ANPC',
          'Instruire video: adaugi singur produse',
        ],
      },
    ] as {
      name: string;
      badge?: string;
      price: string;
      deposit?: string;
      installments?: string;
      coded: boolean;
      tech: string;
      features: string[];
    }[],
  },
  promises: {
    eyebrow: '[07] · De ce noi',
    title: { main: 'Promisiuni pe care', accent: 'le ținem.' },
    items: [
      {
        icon: 'owner',
        title: 'Site-ul e al tău',
        text: 'Domeniul și conturile sunt pe numele tău, mereu.',
        wide: true,
      },
      {
        icon: 'clock',
        title: 'Răspuns în 48 h',
        text: 'Cel mult, la orice cerere nouă. De obicei, în sub o oră.',
      },
      {
        icon: 'backup',
        title: 'Backup zilnic',
        text: 'Datele tale, salvate automat în fiecare zi.',
      },
      { icon: 'calendar', title: 'Suport 30 de zile', text: 'Inclus după lansare.' },
      { icon: 'deadline', title: 'Livrare la timp', text: 'Termene clare, agreate de la start.' },
      {
        icon: 'chat',
        title: 'Comunicare directă',
        text: 'Vorbești cu omul care face munca, fără intermediari și fără jargon.',
        wide: true,
      },
    ],
    visuals: {
      domain: 'afacerea-ta.ro',
      owner: 'Proprietar',
      company: 'Firma ta SRL',
      backup: 'Backup 03:00',
      chatIn: 'Salut! Când e gata site-ul?',
      chatOut: 'Joi la 10. Îți trimit linkul. ✓',
    },
  },
  faq: {
    eyebrow: '[08] · Întrebări frecvente',
    title: { main: 'Răspunsuri,', accent: 'fără jargon.' },
    other: 'Ai altă întrebare?',
    otherLink: 'Scrie-ne direct',
    items: FAQ_RO,
  },
  cta: {
    eyebrow: 'Răspuns rapid',
    title: 'Hai să vorbim.',
    text: 'Spune-ne pe scurt ce ai nevoie și primești o ofertă orientativă în câteva ore. Fără formulare lungi, fără obligații.',
    whatsapp: 'Scrie-ne pe WhatsApp',
    call: 'Sună:',
    note: 'De obicei răspundem în mai puțin de o oră.',
  },
};

export type HomeContent = typeof RO;

const EN: HomeContent = {
  meta: {
    title: 'App development & web design in Sibiu, Romania | Nova Visio Tech',
    description:
      'We build apps for iOS, Android and the web, fast hand-coded websites and online stores, then the Google & Meta ads and content that bring them customers. Based in Sibiu, Romania.',
  },
  whatsapp: {
    general: 'Hi! I’d like a quote.',
    portfolio: 'Hi! I saw your portfolio and I’d like a website like these.',
    reels: 'Hi! I’d like reels and posts for my business.',
    plan: (plan, price) => `Hi! I’m interested in the ${plan} package (${price}).`,
  },
  hero: {
    eyebrow: 'Apps, web design & marketing · Sibiu, Romania',
    title: words(
      'Apps and websites that bring real clients, not just visits.',
      ['real', 'clients,'],
      ['visits.'],
    ),
    text: 'We build apps for iOS, Android and the web, fast websites and online stores, then the ads and content that bring people to them. Try the phone: it’s Mai e loc?, our own app.',
    cta: 'Get a quote on WhatsApp',
    secondary: { label: 'See our work', href: '/en/portfolio/' },
    stage: {
      aria: 'What we build',
      tabs: ['Apps', 'Websites', 'Marketing'],
      app: [
        'Mai e loc? Tap the match that still needs one more player.',
        'You’re in: your spot is on the pitch. Now tap “Vezi biletul” (your ticket).',
        'The ticket works offline too. That’s how we build apps.',
      ],
      hot: ['Join the 8 pm match', 'See the ticket', 'Back'],
      appLink: 'See the app',
      site: 'Fideliana: products sorted by machine type, ordered straight from the cart.',
      siteLink: 'See the project',
      marketing: 'Our own reels: idea, filming and editing, all done by us.',
      marketingLink: 'See social media',
    },
    intents: {
      label: 'What do you need?',
      items: [
        { label: 'An app', href: '/en/app-development/' },
        { label: 'A new website', href: '/en/web-design-services/' },
        { label: 'An online store', href: '/en/online-store-development/' },
        { label: 'Clients from ads', href: '/en/google-ads-management/' },
        { label: 'How much?', href: '/en/website-cost-calculator/' },
      ],
    },
    speedLcp: 'This page appeared on your screen in',
    speedLoad: 'This page loaded in',
    speedGoogle: 'Google considers anything under 2.5 s good.',
    speedTest: { label: 'Test your website', href: '/en/website-speed-test/' },
    stats: [
      { value: '2', label: 'apps of our own, built in public' },
      { value: '9', label: 'websites and stores delivered' },
      { value: '< 1 h', label: 'usual reply time on WhatsApp' },
    ],
  },
  marquee: { title: 'Trusted by', pause: 'Pause', play: 'Play' },
  services: {
    eyebrow: '[02] · What we do',
    title: words('Four services, one goal: new clients.', ['one', 'goal:']),
    text: 'Pick one or combine them. You run your business, we take care of everything online: app, website, ads and content.',
    cta: 'Get a quote',
    railAria: 'Our services, one by one',
    items: [
      {
        id: 'app',
        tag: 'Product',
        short: 'Apps',
        title: 'Apps for iOS, Android and the web',
        description:
          'Apps built from scratch, the same way we build our own: Mai e loc? and Azi Pot. We start from the problem you solve and show you a prototype you can tap before the first line of code.',
        points: [
          'A prototype you can tap, before any code',
          'One codebase for iOS, Android and the web',
          'Works offline and syncs when it’s back online',
          'A fixed price in writing, and the code is yours',
        ],
        link: { label: 'How we build apps', href: '/en/app-development/' },
        message: 'Hi! I have an app idea and I’d like to talk.',
      },
      {
        id: 'site',
        tag: 'Foundation',
        short: 'Websites',
        title: 'Websites and online stores',
        description:
          'Business websites and online stores written from scratch, fast on mobile and designed to turn visitors into enquiries.',
        points: [
          'Designed for your business, not a template',
          'Loads fast on mobile, ready for Google',
          'The domain and the website are in your name',
          'Website care after launch, from €49/month',
        ],
        price: 'from €260 · stores from €790',
        message: 'Hi! I’d like a quote for a website.',
      },
      {
        id: 'ads',
        tag: 'Traffic',
        short: 'Ads',
        title: 'Google and Meta ads',
        description:
          'Google Ads, Facebook and Instagram campaigns that bring enquiries, not just clicks. We set them up, track them and optimise them every week.',
        points: [
          'Keywords and audiences chosen for your area',
          'Tracked conversions: you know what every euro brings',
          'Weekly optimisation on cost and results',
          'A monthly report anyone can read',
        ],
        message: 'Hi! I’d like to talk about Google / Meta ads.',
      },
      {
        id: 'social',
        tag: 'Content',
        short: 'Social media',
        title: 'Social media: reels and posts',
        description:
          'Content that stops the scroll: reels filmed at your place and posts written for your customers, published consistently, month after month.',
        points: [
          'Reels filmed on location',
          'Posts and captions written for your audience',
          'A monthly calendar you approve',
          'Facebook, Instagram and TikTok',
        ],
        message: 'Hi! I’m interested in social media (reels and posts).',
      },
    ],
    visuals: {
      domain: 'your-business.com',
      fast: 'Fast',
      fastSuffix: 'on mobile',
      query: 'web design sibiu',
      sponsored: 'Sponsored',
      business: 'Your business · Sibiu',
      call: 'Call',
      quote: 'Get a quote',
      toast: 'New enquiry',
      toastFrom: 'from Google Ads',
      reels: ['Before / after', 'Behind the scenes', 'Tip of the week', 'Before / after'],
      handle: '@your.business',
      comment: 'New comment',
      message: 'Message: “How much?”',
      online: 'Online',
      response: 'Response time',
      checks: ['Daily backup · 03:00', 'Security updates', 'Valid SSL certificate'],
      platforms: 'iOS · Android · web',
      offline: 'Works offline',
    },
  },
  portfolio: {
    eyebrow: '[03] · Portfolio',
    title: words('Websites that work for our clients.', ['work']),
    text: 'Nine projects delivered, from guesthouses and clinics to online stores, in Romania and Thailand.',
    all: { label: 'All projects', href: '/en/portfolio/' },
    apps: { label: 'Our own apps: Mai e loc? and Azi Pot', href: '#aplicatii' },
    trackAria: 'Projects: switch with the left and right arrow keys',
    prev: 'Previous project',
    next: 'Next project',
    visit: 'Visit website',
    project: 'See the project',
    newTab: '(opens in a new tab)',
    tagsAria: 'What we did',
    cursor: 'See the project →',
    live: 'live',
    ctaEyebrow: 'Next?',
    ctaTitle: 'Your project could be next.',
    ctaText: 'Tell us briefly what you have in mind and get a free, no-obligation quote.',
    ctaButton: 'Get a quote',
    shotAlt: (name) => `The ${name} website home page`,
    clients: {
      fideliana: {
        type: 'Business website · professional equipment',
        result: 'Ordering from the cart, delivery nationwide',
      },
      oti: { type: 'Online store · hospitality supplies', result: 'Built for bulk orders' },
      sonnenhaus: {
        type: 'Business website · guesthouse near Sibiu',
        result: 'Bookings straight to WhatsApp',
      },
      sofiaman: {
        type: 'Premium online store · clothing',
        result: 'Store in Romanian and English',
      },
      maisonducil: { type: 'Business website · Thailand', result: 'Excellent performance' },
      metas: { type: 'Car dealership website · Sibiu', result: 'Custom design' },
      drsava: { type: 'Business website · dental clinic', result: 'Better local visibility' },
      arulash: { type: 'Website with online booking · beauty', result: 'Bookings straight to DMs' },
    },
    tags: {
      'Dezvoltare web': 'Web development',
      'UX/UI': 'UX/UI',
      SEO: 'SEO',
      eCommerce: 'eCommerce',
    },
  },
  reels: {
    eyebrow: '[04] · Social media',
    title: { before: 'Content that', accent: 'stops', after: 'the scroll.' },
    text: 'Reels we made and published for Nova Visio Tech (in Romanian). We work the same way for you: idea, filming, editing, publishing.',
    cta: 'I want reels',
    titles: {
      'audit-3-secunde': 'Your customer is searching on Google',
      'schita-la-site': 'From sketch to website',
      'recenzie-1-stea': 'You got a 1-star review',
      'revizie-49': 'Why €49 a month',
      'chatgpt-locatie': 'ChatGPT knows where you are',
      'cafenea-plan': 'A new café in Sibiu',
    },
  },
  process: {
    eyebrow: '[05] · How we work',
    title: { main: 'Step by step,', accent: 'no surprises.' },
    text: 'From the first message to the website going live. You always know what comes next: who does what, when, and how much it costs.',
    stage: 'STEP',
    steps: [
      {
        title: 'Talk',
        text: 'A short call to understand what you need and what you want to achieve.',
      },
      {
        title: 'Quote and plan',
        text: 'A clear price, a deadline and exactly what the project includes.',
      },
      {
        title: 'Build',
        text: 'We build the app or the website and show you the progress along the way.',
      },
      {
        title: 'Launch and support',
        text: 'We put the website live and stay with you for everything that follows.',
      },
    ],
  },
  pricing: {
    eyebrow: '[06] · Pricing',
    title: { main: 'Clear prices,', accent: 'no hidden costs.' },
    coded: {
      before: 'Our business websites are',
      strong: 'hand-coded from scratch:',
      after:
        'no WordPress, no themes and no plugins to update. That’s where the speed and security come from.',
    },
    payNote: 'Pay in full or in 3 instalments, no interest:',
    quick: 'Not sure which package? 3 questions',
    payAria: 'Payment option',
    full: 'In full',
    split: '3 instalments',
    perProject: '/ project',
    deposit: 'deposit +',
    onRequest: 'instalments on request',
    chipCoded: 'Hand-coded',
    chipShop: 'Store platform',
    choose: 'Choose',
    strip: [
      { strong: 'Premium', text: 'from €1,900' },
      { strong: 'Shop Start', text: '€1,400' },
      { strong: 'Website care', text: 'from €49/month' },
    ],
    all: { label: 'Ask about other packages', href: '/en/#contact-rapid' },
    plans: [
      {
        name: 'Landing',
        price: 'from €260',
        coded: true,
        tech: 'Astro + Tailwind CSS · Cloudflare hosting',
        features: [
          'A one-page website, NVT design',
          'Contact form + WhatsApp',
          'SEO basics: title, description, Google',
          'Ready in 5 working days',
          'First month of website care included',
        ],
      },
      {
        name: 'Start',
        price: '€550',
        deposit: '€250',
        installments: '2 × €150',
        coded: true,
        tech: 'Astro + Tailwind CSS · Cloudflare hosting',
        features: [
          'A 1–3 page website',
          'Custom, responsive design',
          'Speed and mobile optimisation',
          'On-page SEO basics',
          'First 2 months of website care included',
        ],
      },
      {
        name: 'Business',
        badge: 'Most chosen',
        price: '€1,100',
        deposit: '€300',
        installments: '2 × €400',
        coded: true,
        tech: 'Astro + Keystatic CMS (edit it yourself) · Cloudflare',
        features: [
          'A full 5–8 page website',
          'Premium custom design',
          'Advanced on-page SEO and blog',
          'Analytics and pixels set up',
          'Video training for managing the site',
        ],
      },
      {
        name: 'Shop Mini',
        price: '€790',
        deposit: '€190',
        installments: '2 × €300',
        coded: false,
        tech: 'Shopify or WooCommerce · payments and shipping built in',
        features: [
          'Online store with up to 30 products',
          'Card or cash on delivery',
          'Courier with shipping labels',
          'Legal pages: terms, GDPR, consumer protection',
          'Video training: add products yourself',
        ],
      },
    ],
  },
  promises: {
    eyebrow: '[07] · Why us',
    title: { main: 'Promises we', accent: 'keep.' },
    items: [
      {
        icon: 'owner',
        title: 'The website is yours',
        text: 'The domain and the accounts are in your name, always.',
        wide: true,
      },
      {
        icon: 'clock',
        title: 'Reply within 48 h',
        text: 'At most, to every new request. Usually in under an hour.',
      },
      { icon: 'backup', title: 'Daily backups', text: 'Your data, saved automatically every day.' },
      { icon: 'calendar', title: '30 days of support', text: 'Included after launch.' },
      {
        icon: 'deadline',
        title: 'On-time delivery',
        text: 'Clear deadlines, agreed from the start.',
      },
      {
        icon: 'chat',
        title: 'Direct communication',
        text: 'You talk to the person doing the work, with no middlemen and no jargon.',
        wide: true,
      },
    ],
    visuals: {
      domain: 'your-business.com',
      owner: 'Owner',
      company: 'Your Company Ltd',
      backup: 'Backup 03:00',
      chatIn: 'Hi! When will the website be ready?',
      chatOut: 'Thursday at 10. I’ll send you the link. ✓',
    },
  },
  faq: {
    eyebrow: '[08] · FAQ',
    title: { main: 'Answers,', accent: 'no jargon.' },
    other: 'Another question?',
    otherLink: 'Message us directly',
    items: [
      {
        q: 'How much does an app cost, and how long does it take?',
        a: 'It depends on what it has to do: a booking app doesn’t cost as much as one with payments split between users. After a 20-minute call we show you a prototype you can tap, then you get a fixed price and the deadline for the first version, in writing. We always start with the smallest version that solves the problem, so you see it in use as soon as possible.',
      },
      {
        q: 'How much does a website cost?',
        a: 'A landing page (a single page) starts at €260, a 1–3 page business website at €550 and an online store at €790. We settle the final price after a short conversation, with no hidden costs.',
      },
      {
        q: 'How long does it take?',
        a: 'It depends on complexity. A landing page is ready in 5 working days if you have your texts and photos ready. A business website usually takes 1–2 weeks and an online store 3–5 weeks. After our first call you get a clear deadline, and we stick to it.',
      },
      {
        q: 'Can I pay in instalments?',
        a: 'Yes, in 3 instalments with no interest and no bank: a deposit when we sign, the second payment at launch and the last one 30 days after launch. For example, the €550 Start website means €250 upfront + 2 × €150. The instalments are written into the contract.',
      },
      {
        q: 'Do you work with clients outside Romania?',
        a: 'Yes. We’re based in Sibiu, Romania, but we build websites for businesses across the country and abroad: our portfolio includes a client in Thailand. We talk on WhatsApp, by phone or video call, so we don’t need to meet in person to get started.',
      },
      {
        q: 'Are the website, domain and accounts in my name?',
        a: 'Yes. The domain and your Google and Meta accounts are set up in your name and stay yours. The website becomes fully yours after the last instalment. You don’t own anything “through us”.',
      },
      {
        q: 'Can I edit the website myself after launch?',
        a: 'Yes. With the Business package and online stores you get training, so you can change texts, photos and prices yourself. If you’d rather not deal with it at all, the website care plan includes hours for changes.',
      },
      {
        q: 'What does monthly website care include?',
        a: 'From €49/month: daily backups, security updates, 24/7 monitoring and an SSL certificate. The Partnership (€129) and Business+ (€249) plans add 2 and 5 hours of changes per month, plus a monthly report.',
      },
      {
        q: 'Is the ad budget included in the campaign price?',
        a: 'No. The Google/Meta Ads price is our management fee (strategy, setup, optimisation). The ad budget is paid separately, directly to Google or Meta, and stays fully yours. We recommend at least €800/month, because below that there isn’t enough data to optimise a campaign.',
      },
    ],
  },
  cta: {
    eyebrow: 'Fast reply',
    title: 'Let’s talk.',
    text: 'Tell us briefly what you need and get an estimate within a few hours. No long forms, no obligation.',
    whatsapp: 'Message us on WhatsApp',
    call: 'Call:',
    note: 'We usually reply in less than an hour.',
  },
};

const DE: HomeContent = {
  meta: {
    title: 'App-Entwicklung & Webdesign in Hermannstadt (Sibiu) | Nova Visio Tech',
    description:
      'Wir bauen Apps für iOS, Android und Web, schnelle, handprogrammierte Websites und Onlineshops – und dann die Google- und Meta-Werbung und die Inhalte, die ihnen Kunden bringen. Aus Hermannstadt (Sibiu), Rumänien.',
  },
  whatsapp: {
    general: 'Hallo! Ich hätte gern ein Angebot.',
    portfolio: 'Hallo! Ich habe eure Referenzen gesehen und möchte eine ähnliche Website.',
    reels: 'Hallo! Ich möchte Reels und Beiträge für mein Unternehmen.',
    plan: (plan, price) => `Hallo! Ich interessiere mich für das Paket ${plan} (${price}).`,
  },
  hero: {
    eyebrow: 'Apps, Webdesign & Marketing · Hermannstadt (Sibiu)',
    title: words(
      'Apps und Websites, die echte Kunden bringen – nicht nur Besucher.',
      ['echte', 'Kunden'],
      ['Besucher.'],
    ),
    text: 'Wir bauen Apps für iOS, Android und Web, schnelle Websites und Onlineshops – und dann die Werbung und Inhalte, die Menschen dorthin bringen. Probieren Sie das Handy aus: Das ist Mai e loc?, unsere eigene App.',
    cta: 'Angebot per WhatsApp',
    secondary: { label: 'Referenzen ansehen', href: '/de/referenzen/' },
    stage: {
      aria: 'Was wir bauen',
      tabs: ['Apps', 'Websites', 'Marketing'],
      app: [
        'Mai e loc? Tippen Sie auf das Spiel, dem noch ein Spieler fehlt.',
        'Sie sind dabei: Ihr Platz ist auf dem Feld. Tippen Sie jetzt auf „Vezi biletul“ (Ihr Ticket).',
        'Das Ticket funktioniert auch offline. So bauen wir Apps.',
      ],
      hot: ['Dem Spiel um 20 Uhr beitreten', 'Ticket ansehen', 'Zurück'],
      appLink: 'Zur App',
      site: 'Fideliana: Produkte nach Maschinentyp, bestellt direkt über den Warenkorb.',
      siteLink: 'Zum Projekt',
      marketing: 'Unsere eigenen Reels: Idee, Dreh und Schnitt, alles von uns.',
      marketingLink: 'Zu Social Media',
    },
    intents: {
      label: 'Was suchen Sie?',
      items: [
        { label: 'Eine App', href: '/de/app-entwicklung/' },
        { label: 'Eine neue Website', href: '/de/webdesign-leistungen/' },
        { label: 'Einen Onlineshop', href: '/de/onlineshop-erstellen/' },
        { label: 'Mehr Kunden durch Werbung', href: '/de/google-ads-betreuung/' },
        { label: 'Was kostet es?', href: '/de/website-kostenrechner/' },
      ],
    },
    speedLcp: 'Diese Seite war auf Ihrem Bildschirm nach',
    speedLoad: 'Diese Seite war vollständig geladen nach',
    speedGoogle: 'Laut Google gilt alles unter 2,5 s als gut.',
    speedTest: { label: 'Testen Sie Ihre Website', href: '/de/website-speedtest/' },
    stats: [
      { value: '2', label: 'eigene Apps, öffentlich gebaut' },
      { value: '9', label: 'Websites und Shops umgesetzt' },
      { value: '< 1 Std.', label: 'übliche Antwortzeit auf WhatsApp' },
    ],
  },
  marquee: { title: 'Sie vertrauen uns', pause: 'Pause', play: 'Abspielen' },
  services: {
    eyebrow: '[02] · Leistungen',
    title: words('Vier Leistungen, ein Ziel: neue Kunden.', ['ein', 'Ziel:']),
    text: 'Einzeln oder kombiniert. Sie kümmern sich um Ihr Geschäft, wir um alles Digitale: App, Website, Werbung und Inhalte.',
    cta: 'Angebot anfragen',
    railAria: 'Unsere Leistungen im Überblick',
    items: [
      {
        id: 'app',
        tag: 'Produkt',
        short: 'Apps',
        title: 'Apps für iOS, Android und Web',
        description:
          'Apps von Grund auf gebaut, genauso wie unsere eigenen: Mai e loc? und Azi Pot. Wir starten bei dem Problem, das Sie lösen, und zeigen Ihnen einen klickbaren Prototyp, bevor die erste Zeile Code entsteht.',
        points: [
          'Ein klickbarer Prototyp, noch vor dem Code',
          'Ein Code für iOS, Android und Web',
          'Funktioniert offline und synchronisiert danach',
          'Festpreis schriftlich, und der Code gehört Ihnen',
        ],
        link: { label: 'So bauen wir Apps', href: '/de/app-entwicklung/' },
        message: 'Hallo! Ich habe eine App-Idee und möchte darüber sprechen.',
      },
      {
        id: 'site',
        tag: 'Fundament',
        short: 'Websites',
        title: 'Websites und Onlineshops',
        description:
          'Firmen-Websites und Onlineshops, von Grund auf programmiert, schnell auf dem Handy und darauf ausgelegt, Besucher in Anfragen zu verwandeln.',
        points: [
          'Design für Ihr Unternehmen, keine Vorlage',
          'Lädt schnell auf dem Handy, bereit für Google',
          'Domain und Website laufen auf Ihren Namen',
          'Wartung nach dem Start, ab 49 €/Monat',
        ],
        price: 'ab 260 € · Shops ab 790 €',
        message: 'Hallo! Ich hätte gern ein Angebot für eine Website.',
      },
      {
        id: 'ads',
        tag: 'Reichweite',
        short: 'Werbung',
        title: 'Google- und Meta-Werbung',
        description:
          'Google-Ads-, Facebook- und Instagram-Kampagnen, die Anfragen bringen, nicht nur Klicks. Wir richten sie ein, messen sie und optimieren sie jede Woche.',
        points: [
          'Keywords und Zielgruppen für Ihre Region',
          'Gemessene Conversions: Sie wissen, was jeder Euro bringt',
          'Wöchentliche Optimierung nach Kosten und Ergebnis',
          'Ein monatlicher Bericht, den jeder versteht',
        ],
        message: 'Hallo! Ich möchte über Google- / Meta-Werbung sprechen.',
      },
      {
        id: 'social',
        tag: 'Inhalte',
        short: 'Social Media',
        title: 'Social Media: Reels und Beiträge',
        description:
          'Inhalte, bei denen man beim Scrollen hängen bleibt: Reels, bei Ihnen vor Ort gedreht, und Beiträge für Ihre Kunden – regelmäßig, Monat für Monat.',
        points: [
          'Reels, bei Ihnen vor Ort gedreht',
          'Beiträge und Texte für Ihre Zielgruppe',
          'Monatlicher Redaktionsplan, von Ihnen freigegeben',
          'Facebook, Instagram und TikTok',
        ],
        message: 'Hallo! Ich interessiere mich für Social Media (Reels und Beiträge).',
      },
    ],
    visuals: {
      domain: 'ihr-unternehmen.de',
      fast: 'Schnell',
      fastSuffix: 'auf dem Handy',
      query: 'webdesign hermannstadt',
      sponsored: 'Gesponsert',
      business: 'Ihr Unternehmen · Hermannstadt',
      call: 'Anrufen',
      quote: 'Angebot',
      toast: 'Neue Anfrage',
      toastFrom: 'über Google Ads',
      reels: ['Vorher / nachher', 'Hinter den Kulissen', 'Tipp der Woche', 'Vorher / nachher'],
      handle: '@ihr.unternehmen',
      comment: 'Neuer Kommentar',
      message: 'Nachricht: „Was kostet das?“',
      online: 'Online',
      response: 'Antwortzeit',
      checks: ['Tägliches Backup · 03:00', 'Sicherheitsupdates', 'Gültiges SSL-Zertifikat'],
      platforms: 'iOS · Android · Web',
      offline: 'Funktioniert offline',
    },
  },
  portfolio: {
    eyebrow: '[03] · Referenzen',
    title: words('Websites, die für unsere Kunden arbeiten.', ['arbeiten.']),
    text: 'Neun umgesetzte Projekte, von Pensionen und Praxen bis zu Onlineshops, in Rumänien und Thailand.',
    all: { label: 'Alle Projekte', href: '/de/referenzen/' },
    apps: { label: 'Unsere eigenen Apps: Mai e loc? und Azi Pot', href: '#aplicatii' },
    trackAria: 'Projekte: Wechsel mit den Pfeiltasten links und rechts',
    prev: 'Vorheriges Projekt',
    next: 'Nächstes Projekt',
    visit: 'Website ansehen',
    project: 'Zum Projekt',
    newTab: '(öffnet in einem neuen Tab)',
    tagsAria: 'Was wir gemacht haben',
    cursor: 'Zum Projekt →',
    live: 'online',
    ctaEyebrow: 'Als Nächstes?',
    ctaTitle: 'Ihr Projekt könnte das nächste sein.',
    ctaText:
      'Erzählen Sie uns kurz, was Sie vorhaben, und erhalten Sie ein kostenloses, unverbindliches Angebot.',
    ctaButton: 'Angebot anfragen',
    shotAlt: (name) => `Startseite der Website ${name}`,
    clients: {
      fideliana: {
        type: 'Firmen-Website · Profi-Ausrüstung',
        result: 'Bestellung über den Warenkorb, Lieferung landesweit',
      },
      oti: { type: 'Onlineshop · Gastronomiebedarf', result: 'Für Großbestellungen optimiert' },
      sonnenhaus: {
        type: 'Firmen-Website · Pension bei Hermannstadt',
        result: 'Buchungen direkt per WhatsApp',
      },
      sofiaman: {
        type: 'Premium-Onlineshop · Bekleidung',
        result: 'Shop auf Rumänisch und Englisch',
      },
      maisonducil: { type: 'Firmen-Website · Thailand', result: 'Hervorragende Performance' },
      metas: { type: 'Website für Autohandel · Hermannstadt', result: 'Individuelles Design' },
      drsava: { type: 'Firmen-Website · Zahnarztpraxis', result: 'Bessere lokale Sichtbarkeit' },
      arulash: {
        type: 'Website mit Online-Terminbuchung · Beauty',
        result: 'Termine direkt per Nachricht',
      },
    },
    tags: {
      'Dezvoltare web': 'Webentwicklung',
      'UX/UI': 'UX/UI',
      SEO: 'SEO',
      eCommerce: 'E-Commerce',
    },
  },
  reels: {
    eyebrow: '[04] · Social Media',
    title: { before: 'Inhalte, die', accent: 'das Scrollen', after: 'stoppen.' },
    text: 'Reels, die wir für Nova Visio Tech gedreht und veröffentlicht haben (auf Rumänisch). Genauso arbeiten wir für Sie: Idee, Dreh, Schnitt, Veröffentlichung.',
    cta: 'Ich will Reels',
    titles: {
      'audit-3-secunde': 'Ihr Kunde sucht Sie bei Google',
      'schita-la-site': 'Von der Skizze zur Website',
      'recenzie-1-stea': 'Eine 1-Stern-Bewertung',
      'revizie-49': 'Warum 49 € im Monat',
      'chatgpt-locatie': 'ChatGPT weiß, wo Sie sind',
      'cafenea-plan': 'Ein neues Café in Hermannstadt',
    },
  },
  process: {
    eyebrow: '[05] · Ablauf',
    title: { main: 'Schritt für Schritt,', accent: 'ohne Überraschungen.' },
    text: 'Von der ersten Nachricht bis zur fertigen Website. Sie wissen immer, was als Nächstes kommt: wer was macht, wann und was es kostet.',
    stage: 'SCHRITT',
    steps: [
      {
        title: 'Gespräch',
        text: 'Ein kurzes Telefonat, in dem wir herausfinden, was Sie brauchen und was Sie erreichen wollen.',
      },
      {
        title: 'Angebot und Plan',
        text: 'Ein klarer Preis, ein Termin und genau, was das Projekt umfasst.',
      },
      {
        title: 'Umsetzung',
        text: 'Wir bauen die App oder die Website und zeigen Ihnen zwischendurch den Fortschritt.',
      },
      {
        title: 'Start und Betreuung',
        text: 'Wir stellen die Website online und bleiben für alles Weitere an Ihrer Seite.',
      },
    ],
  },
  pricing: {
    eyebrow: '[06] · Preise',
    title: { main: 'Klare Preise,', accent: 'keine versteckten Kosten.' },
    coded: {
      before: 'Unsere Firmen-Websites sind',
      strong: 'von Grund auf programmiert:',
      after:
        'kein WordPress, keine Themes und keine Plugins, die man ständig aktualisieren muss. Das macht sie schnell und sicher.',
    },
    payNote: 'Komplett oder in 3 Raten zahlen, ohne Zinsen:',
    quick: 'Unsicher beim Paket? 3 Fragen',
    payAria: 'Zahlungsart',
    full: 'Komplett',
    split: 'In 3 Raten',
    perProject: '/ Projekt',
    deposit: 'Anzahlung +',
    onRequest: 'Raten auf Anfrage',
    chipCoded: 'Handprogrammiert',
    chipShop: 'Shop-Plattform',
    choose: 'Wählen:',
    strip: [
      { strong: 'Premium', text: 'ab 1.900 €' },
      { strong: 'Shop Start', text: '1.400 €' },
      { strong: 'Wartung', text: 'ab 49 €/Monat' },
    ],
    all: { label: 'Nach weiteren Paketen fragen', href: '/de/#contact-rapid' },
    plans: [
      {
        name: 'Landing',
        price: 'ab 260 €',
        coded: true,
        tech: 'Astro + Tailwind CSS · Hosting bei Cloudflare',
        features: [
          'Eine Präsentationsseite im NVT-Design',
          'Kontaktformular + WhatsApp',
          'SEO-Grundlagen: Titel, Beschreibung, Google',
          'Fertig in 5 Arbeitstagen',
          'Erster Monat Wartung inklusive',
        ],
      },
      {
        name: 'Start',
        price: '550 €',
        deposit: '250 €',
        installments: '2 × 150 €',
        coded: true,
        tech: 'Astro + Tailwind CSS · Hosting bei Cloudflare',
        features: [
          'Website mit 1–3 Seiten',
          'Individuelles, responsives Design',
          'Optimiert für Tempo und Handy',
          'On-Page-SEO-Grundlagen',
          'Erste 2 Monate Wartung inklusive',
        ],
      },
      {
        name: 'Business',
        badge: 'Am beliebtesten',
        price: '1.100 €',
        deposit: '300 €',
        installments: '2 × 400 €',
        coded: true,
        tech: 'Astro + Keystatic CMS (selbst bearbeiten) · Cloudflare',
        features: [
          'Komplette Website mit 5–8 Seiten',
          'Premium-Design nach Maß',
          'Erweitertes On-Page-SEO und Blog',
          'Analytics und Pixel eingerichtet',
          'Video-Schulung für die Verwaltung',
        ],
      },
      {
        name: 'Shop Mini',
        price: '790 €',
        deposit: '190 €',
        installments: '2 × 300 €',
        coded: false,
        tech: 'Shopify oder WooCommerce · Zahlung und Versand integriert',
        features: [
          'Onlineshop mit bis zu 30 Produkten',
          'Kartenzahlung oder Nachnahme',
          'Versand mit Etiketten',
          'Rechtstexte: AGB, DSGVO, Verbraucherschutz',
          'Video-Schulung: Produkte selbst anlegen',
        ],
      },
    ],
  },
  promises: {
    eyebrow: '[07] · Warum wir',
    title: { main: 'Versprechen, die wir', accent: 'halten.' },
    items: [
      {
        icon: 'owner',
        title: 'Die Website gehört Ihnen',
        text: 'Domain und Konten laufen auf Ihren Namen, immer.',
        wide: true,
      },
      {
        icon: 'clock',
        title: 'Antwort in 48 Std.',
        text: 'Spätestens, auf jede neue Anfrage. Meist in unter einer Stunde.',
      },
      {
        icon: 'backup',
        title: 'Tägliches Backup',
        text: 'Ihre Daten, jeden Tag automatisch gesichert.',
      },
      { icon: 'calendar', title: '30 Tage Support', text: 'Nach dem Start inklusive.' },
      {
        icon: 'deadline',
        title: 'Pünktliche Lieferung',
        text: 'Klare Termine, von Anfang an vereinbart.',
      },
      {
        icon: 'chat',
        title: 'Direkte Kommunikation',
        text: 'Sie sprechen mit der Person, die die Arbeit macht – ohne Zwischenhändler und ohne Fachchinesisch.',
        wide: true,
      },
    ],
    visuals: {
      domain: 'ihr-unternehmen.de',
      owner: 'Inhaber',
      company: 'Ihre Firma GmbH',
      backup: 'Backup 03:00',
      chatIn: 'Hallo! Wann ist die Website fertig?',
      chatOut: 'Donnerstag um 10. Ich schicke Ihnen den Link. ✓',
    },
  },
  faq: {
    eyebrow: '[08] · Häufige Fragen',
    title: { main: 'Antworten,', accent: 'ohne Fachchinesisch.' },
    other: 'Noch eine Frage?',
    otherLink: 'Schreiben Sie uns direkt',
    items: [
      {
        q: 'Was kostet eine App, und wie lange dauert es?',
        a: 'Das hängt davon ab, was sie können muss: Eine Termin-App kostet nicht so viel wie eine mit Zahlungen, die sich auf mehrere Nutzer verteilen. Nach einem 20-Minuten-Gespräch zeigen wir Ihnen einen klickbaren Prototyp, danach bekommen Sie Festpreis und Termin für die erste Version schriftlich. Wir starten immer mit der kleinsten Version, die das Problem löst, damit Sie sie so schnell wie möglich im Einsatz sehen.',
      },
      {
        q: 'Was kostet eine Website?',
        a: 'Eine Landingpage (eine einzelne Seite) gibt es ab 260 €, eine Firmen-Website mit 1–3 Seiten ab 550 € und einen Onlineshop ab 790 €. Den genauen Preis legen wir nach einem kurzen Gespräch fest, ohne versteckte Kosten.',
      },
      {
        q: 'Wie lange dauert es?',
        a: 'Das hängt vom Umfang ab. Eine Landingpage ist in 5 Arbeitstagen fertig, wenn Texte und Fotos bereitliegen. Eine Firmen-Website dauert meist 1–2 Wochen, ein Onlineshop 3–5 Wochen. Nach dem ersten Gespräch bekommen Sie einen klaren Termin – und wir halten ihn ein.',
      },
      {
        q: 'Kann ich in Raten zahlen?',
        a: 'Ja, in 3 Raten, ohne Zinsen und ohne Bank: Anzahlung bei Vertragsabschluss, die zweite Rate beim Start und die letzte 30 Tage danach. Beim Paket Start (550 €) sind das zum Beispiel 250 € Anzahlung + 2 × 150 €. Die Raten stehen im Vertrag.',
      },
      {
        q: 'Arbeiten Sie auch mit Kunden außerhalb Rumäniens?',
        a: 'Ja. Wir sitzen in Hermannstadt (Sibiu), bauen aber Websites für Unternehmen in ganz Rumänien und im Ausland – zu unseren Referenzen gehört ein Kunde in Thailand. Wir sprechen per WhatsApp, Telefon oder Videocall, ein persönliches Treffen ist nicht nötig.',
      },
      {
        q: 'Laufen Website, Domain und Konten auf meinen Namen?',
        a: 'Ja. Die Domain und Ihre Google- und Meta-Konten werden auf Ihren Namen angelegt und bleiben Ihr Eigentum. Die Website gehört Ihnen nach der letzten Rate vollständig. Nichts davon läuft nur über uns.',
      },
      {
        q: 'Kann ich die Website nach dem Start selbst bearbeiten?',
        a: 'Ja. Beim Paket Business und bei Onlineshops bekommen Sie eine Schulung, damit Sie Texte, Fotos und Preise selbst ändern können. Wenn Sie sich gar nicht darum kümmern wollen, enthält das Wartungspaket Stunden für Änderungen.',
      },
      {
        q: 'Was ist in der monatlichen Wartung enthalten?',
        a: 'Ab 49 €/Monat: tägliches Backup, Sicherheitsupdates, Überwachung rund um die Uhr und ein SSL-Zertifikat. Die Pakete Partnerschaft (129 €) und Business+ (249 €) enthalten zusätzlich 2 bzw. 5 Stunden Änderungen pro Monat und einen Monatsbericht.',
      },
      {
        q: 'Ist das Werbebudget im Kampagnenpreis enthalten?',
        a: 'Nein. Der Preis für Google-/Meta-Ads ist unsere Betreuungsgebühr (Strategie, Einrichtung, Optimierung). Das Werbebudget zahlen Sie separat und direkt an Google oder Meta, es gehört vollständig Ihnen. Wir empfehlen mindestens 800 €/Monat; darunter kommen zu wenige Daten für eine Optimierung zusammen.',
      },
    ],
  },
  cta: {
    eyebrow: 'Schnelle Antwort',
    title: 'Lassen Sie uns reden.',
    text: 'Erzählen Sie uns kurz, was Sie brauchen, und erhalten Sie innerhalb weniger Stunden eine Einschätzung. Keine langen Formulare, keine Verpflichtung.',
    whatsapp: 'Schreiben Sie uns auf WhatsApp',
    call: 'Anrufen:',
    note: 'Wir antworten meist in weniger als einer Stunde.',
  },
};

export const HOME: Record<Locale, HomeContent> = { ro: RO, en: EN, de: DE };
export const home = (locale: Locale): HomeContent => HOME[locale];
