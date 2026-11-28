/**
 * Aplicațiile proprii în portofoliu (/portofoliu/mai-e-loc/, /portofoliu/azi-pot/), cardurile lor din
 * /portofoliu/ și secțiunea de pe prima pagină. Ce scrie despre fiecare aplicație e ce apare pe
 * maieloc.ro și azipot.ro (citite pe 26 nov 2026). Nicio cifră de utilizatori până nu există una reală.
 */

export interface AppTexts {
  meta: { title: string; description: string };
  /** Sub nume: ce fel de aplicație e. */
  tagline: string;
  /** Starea de acum (în dezvoltare, unde pornește). */
  status: string;
  /** O frază, pentru cardul de pe prima pagină și din /portofoliu/. */
  pitch: string;
  /** Prima frază din hero. */
  summary: string;
  audience: string;
  where: string;
  features: { title: string; text: string }[];
  /** O descriere pentru fiecare ecran (și textul alternativ al capturii), în ordinea din data/aplicatii.ts. */
  screens: string[];
  /** „Sub capotă”: cifre numărate în repo-ul aplicației și trei decizii tehnice, cu locul lor din cod. */
  engineering: {
    stats: { value: string; label: string }[];
    items: { title: string; problem: string; solution: string; where: string }[];
    next: string;
  };
  /** De ce există aplicația, cu vorbele lui Serban de pe site-ul aplicației. */
  why: { quote: string; paragraphs: string[] };
}

export const APP_UI = {
  crumb: { label: 'Portofoliu', href: '/portofoliu/' },
  kicker: 'Aplicație proprie',
  facts: {
    audience: 'Pentru cine',
    where: 'Unde',
    platforms: 'Platforme',
    stack: 'Construită cu',
  },
  platforms: 'iOS, Android și web',
  visit: 'Vezi site-ul aplicației',
  newTab: '(se deschide într-o filă nouă)',
  idea: 'Ai o idee de aplicație?',
  ideaMessage: (name: string) =>
    `Salut! Am văzut aplicația ${name} în portofoliu și am și eu o idee de aplicație.`,
  features: { eyebrow: 'Ce face', title: { main: 'Ce face', accent: 'aplicația.' } },
  screens: {
    eyebrow: 'Ecrane',
    title: { main: 'Din', accent: 'aplicație.' },
    note: 'Capturi reale din aplicație, cu date demo.',
  },
  why: { eyebrow: 'Povestea', title: { main: 'De ce', accent: 'am făcut-o.' } },
  engineering: {
    eyebrow: 'Sub capotă',
    title: { main: 'Cum e', accent: 'construită.' },
    text: 'Pentru cine vrea să vadă și codul: cifre numărate în repo și trei decizii tehnice, fiecare cu locul ei din cod.',
    problem: 'Problema',
    solution: 'Soluția',
    where: 'În cod',
    next: 'Ce urmează',
    note: 'Numărate în repo pe 27 noiembrie 2026.',
  },
  nav: { aria: 'Cealaltă aplicație', next: 'Cealaltă aplicație' },
  cta: {
    eyebrow: 'Aplicația ta',
    title: 'Ai o idee?',
    text: 'Spune-ne ce vrei să construiești. Îți răspundem sincer dacă e o aplicație, un site sau ceva mai simplu.',
    label: 'Scrie-ne pe WhatsApp',
  },
  /** Cardul aplicației din /portofoliu/ și de pe prima pagină. */
  card: { open: 'Vezi aplicația', shotAlt: (name: string) => `Ecran din aplicația ${name}` },
};

export const APPS_TEXT: Record<string, AppTexts> = {
  'mai-e-loc': {
    meta: {
      title: 'Mai e loc?: aplicația pentru meciuri | Nova Visio Tech',
      description:
        'Mai e loc?, aplicația noastră pentru minifotbal în Sibiu: vezi câte locuri mai sunt într-un meci, intri singur și plătești doar locul tău.',
    },
    tagline: 'Aplicație de sport · minifotbal',
    status: 'În dezvoltare · pornește în Sibiu',
    pitch: 'Vezi câte locuri mai sunt într-un meci, intri singur și plătești doar locul tău.',
    summary:
      'Mai e loc? arată meciurile din oraș care mai au locuri libere. Intri singur, cu o apăsare, plătești doar partea ta și nu mai aduni tu oamenii.',
    audience: 'Jucători fără echipă fixă și terenuri de sport',
    where: 'Sibiu, apoi toată țara',
    features: [
      {
        title: 'Meciurile cu locuri libere',
        text: 'Ora, locul și câți mai trebuie, dintr-o privire. La fel și la turele pe munte.',
      },
      {
        title: 'Intri cu o apăsare',
        text: 'Meciul se confirmă când sunt 12 jucători. Dacă nu se adună destui, nu se joacă.',
      },
      {
        title: 'Plătești doar locul tău',
        text: 'Nu tot terenul: prețul se împarte la toți cei din meci.',
      },
      {
        title: 'Biletul, și fără internet',
        text: 'Biletul are cod QR și merge și fără semnal, la intrarea pe teren.',
      },
      {
        title: 'Minifotbal, apoi alte sporturi',
        text: 'Pornim cu 6 la 6 pe terenurile sintetice din Sibiu. Apoi vin padel, tenis, baschet, volei și turele pe munte.',
      },
    ],
    screens: [
      'Meciul s-a umplut: 12 din 12 jucători, iar meciul se confirmă',
      'Acasă: meciurile din oraș care mai au locuri libere',
      'Biletul de meci, cu cod QR, care merge și fără internet',
    ],
    engineering: {
      stats: [
        { value: '36', label: 'migrații SQL' },
        { value: '77', label: 'politici RLS în Postgres' },
        { value: '634', label: 'verificări pgTAP, în 31 de fișiere' },
        { value: '4', label: 'pachete comune în monorepo (Turborepo)' },
      ],
      items: [
        {
          title: 'Același teren, aceeași oră: imposibil',
          problem:
            'Rezervările vin din aplicație, din panoul web și de la telefonul patronului. Două care se suprapun pe același teren ar însemna două echipe la poartă.',
          solution:
            'Regula stă în baza de date, nu în codul aplicației: o constrângere de excludere (btree_gist) refuză orice rezervare activă care se suprapune pe același teren, oricine ar scrie-o.',
          where: 'supabase/migrations/20261109000004_rezervari.sql',
        },
        {
          title: 'Ultimul loc din meci',
          problem: 'Doi jucători apasă în aceeași secundă pe ultimul loc liber.',
          solution:
            'Înscrierea e o funcție în Postgres care blochează rândul meciului (SELECT … FOR UPDATE): primul intră, al doilea ajunge pe lista de așteptare. Tot acolo, scorul de seriozitate decide cine poate intra în meciurile cu plata la teren.',
          where: 'supabase/migrations/20261110000009_gamificare.sql · join_lobby',
        },
        {
          title: 'Biletul, și fără semnal',
          problem: 'La intrarea pe teren de multe ori nu e semnal, iar coada nu așteaptă.',
          solution:
            'Biletul se salvează pe telefon, cu un cod de 8 semne fără 0, O, 1, I și L, ca să nu se confunde la tastat. Patronul îl scanează cu camera sau cu un cititor USB, iar serverul răspunde: intrat, deja scanat, prea devreme sau prea târziu.',
          where: 'supabase/migrations/20261110000012_bilet.sql · apps/mobile/src/data/ticket.ts',
        },
      ],
      next: 'Plata online prin Stripe Connect: conturile bazelor sunt deja în modelul de date, dar până pornește plata, se plătește la teren. Apoi lansarea în Sibiu.',
    },
    why: {
      quote: '„Când lipsesc doi, meciul nu se mai joacă.”',
      paragraphs: [
        'Am jucat fotbal la turnee, în campionat și pe teren mare. Și m-am lovit mereu de aceeași problemă: oamenii.',
        'Am făcut Mai e loc? ca să aduc împreună oameni cu aceeași pasiune, ca să nu mai rămână nimeni acasă doar pentru că prietenii lui n-au timp joi seara.',
      ],
    },
  },
  'azi-pot': {
    meta: {
      title: 'Azi Pot: aplicație pentru centre de terapie | Nova Visio Tech',
      description:
        'Azi Pot, aplicația noastră pentru centrele de terapie pentru copii: date notate în ședință și fără internet, progresul văzut de părinți, dosarul CAS gata.',
    },
    tagline: 'Aplicație pentru centre de terapie',
    status: 'În curând în App Store și Google Play',
    pitch:
      'Terapeutul notează în ședință, părintele vede progresul, iar dosarul CAS se face singur.',
    summary:
      'Azi Pot e aplicația pentru centrele de terapie pentru copii (ABA, logopedie, psihopedagogie): terapeutul notează în ședință, părintele vede progresul, iar dosarul CAS se face singur.',
    audience: 'Centre ABA, cabinete de logopedie și psihopedagogie',
    where: 'Toată țara',
    features: [
      {
        title: 'Ședința, notată pe loc',
        text: 'Două atingeri pe încercare: nivelul de ajutor și Corect / Incorect. Merge și fără internet; datele se trimit singure când revine semnalul.',
      },
      {
        title: 'Progres și rapoarte',
        text: 'Reușita fără ajutor pe fiecare program, grafice pe ultimele ședințe și raportul lunar pentru părinți, ca PDF.',
      },
      {
        title: 'Dosarul CAS, fără nopți pierdute',
        text: 'Anexa B, registrul de activități și fișele lunare ies din datele pe care centrul le are deja.',
      },
      {
        title: 'Părinții văd progresul',
        text: 'Cu un cod de invitație, părintele vede doar copilul lui: ce s-a lucrat, temele pentru acasă și următoarea ședință.',
      },
      {
        title: 'Datele copiilor, păzite',
        text: 'Servere în Uniunea Europeană, date criptate pe tabletă, acces pe roluri și CNP-ul doar pe server.',
      },
    ],
    screens: [
      'Ziua terapeutului: ședințele de azi și ce necesită atenție',
      'Ședința: nivelul de ajutor și Corect / Incorect, cu o atingere',
      'Progresul pe fiecare program, cu graficele făcute singure',
      'Ecranul copilului: întrebări cu mascota, fără „ai pierdut”',
    ],
    engineering: {
      stats: [
        { value: '36', label: 'migrații SQL' },
        { value: '94', label: 'politici RLS în Postgres' },
        { value: '32', label: 'fișiere de teste pgTAP pentru baza de date' },
        { value: '51', label: 'fișiere de teste în aplicație (Jest)' },
      ],
      items: [
        {
          title: 'Ședința merge și fără internet',
          problem:
            'În multe săli de terapie semnalul e slab, iar terapeutul nu poate aștepta după server în mijlocul unei ședințe.',
          solution:
            'Totul se scrie întâi în SQLite, pe tabletă, și intră într-o coadă. Motorul de sincronizare trimite întâi și abia apoi descarcă, incremental, după (updated_at, cheie), cu 120 de secunde de suprapunere. O eroare trecătoare oprește runda; una permanentă marchează doar rândul ei, ca să nu blocheze restul cozii.',
          where: 'app/src/sync/engine.ts',
        },
        {
          title: 'Date criptate pe tabletă',
          problem:
            'O tabletă uitată în sală nu are voie să devină o scurgere de date despre copii.',
          solution:
            'Baza locală e SQLite compilat cu SQLCipher. Cheia de 256 de biți se generează aleator la prima pornire și stă în Keychain sau Keystore, doar pe acel dispozitiv; PRAGMA key e prima instrucțiune după deschidere, altfel fișierul ar fi tratat ca necriptat.',
          where: 'app/src/db/expo-driver.ts · app/src/lib/secure-storage.ts',
        },
        {
          title: 'CNP-ul nu ajunge pe tabletă',
          problem: 'Decontarea CAS cere CNP-ul copilului, cea mai sensibilă dată din aplicație.',
          solution:
            'CNP-ul stă doar pe server, într-un tabel care nu se sincronizează pe tabletă. O funcție din schema privată îl validează (13 cifre, data nașterii, cifra de control), iar cele 94 de politici RLS dau fiecărui rol doar ce are voie să vadă.',
          where: 'supabase/migrations/20261115120000_cas.sql',
        },
      ],
      next: 'Publicarea în App Store și Google Play, apoi primele centre care o folosesc în ședințe.',
    },
    why: {
      quote: '„Mai puține hârtii, mai mult timp pentru copii.”',
      paragraphs: [
        'În multe centre, datele din ședință ajung întâi pe hârtie, apoi în Excel, iar dosarul CAS se face seara, la final de lună.',
        'Azi Pot mută totul în ședință: terapeutul notează o singură dată, iar graficele, raportul pentru părinți și dosarul CAS ies din aceleași date.',
      ],
    },
  },
};

/** Secțiunea de pe prima pagină. */
export const APPS_HOME = {
  eyebrow: 'Laboratorul NVT · aplicații proprii',
  title: { main: 'Construim și', accent: 'aplicațiile noastre.' },
  text: 'Pe lângă site-urile clienților, construim de la zero două aplicații ale noastre și le arătăm pe măsură ce cresc.',
  now: 'Acum construim',
  link: { label: 'Intră în Laborator', href: '/laborator/' },
  /*
   * „Construit în public”, live din GitHub (28 nov, /api/jurnal/). Până vin datele live (sau fără
   * token), se văd cifrele din activitate.json de la build. {c} = numărul cu forma lui de plural
   * (`commits`), {n} = doar numărul, {t} = ora relativă, {d} = zile. Pentru aplicații: doar ore și
   * numere, fără mesaje (repo-uri private).
   */
  pulse: {
    label: 'Construit în public',
    live: 'Live din GitHub',
    commits: { one: '1 commit', few: '{n} commit-uri', many: '{n} de commit-uri' },
    span: '{c} în {d} de zile, pe cele trei proiecte',
    week: '{c} în ultimele 7 zile',
    app: 'ultimul commit {t} · {n} azi',
    today: '{c} azi, pe cele trei proiecte',
    site: 'Ultimul pe site, {t}:',
  },
};
