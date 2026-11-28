/**
 * /portofoliu/ și studiile de caz (/portofoliu/<client>/).
 * Ce scrie despre fiecare site e ce se vede pe site-ul live (verificat pe 19 oct 2026), iar rezultatele
 * nu mai au cifre (27 nov 2026: sursa lor nu era sigură, le-am scos). Când Serban are
 * povestea unui proiect (de unde a pornit, cât a durat), intră în `story`.
 */
import type { BlockPage } from './types';
import { PRICES_LINK } from './servicii/shared';

export interface CaseStudy {
  meta: { title: string; description: string };
  industry: string;
  location: string;
  /** Prima frază din hero: ce e firma și ce face site-ul. */
  summary: string;
  /** „Pe site găsești”: ce conține site-ul live. */
  features: { title: string; text: string }[];
  /** Povestea proiectului, când o avem de la Serban. */
  story?: string[];
}

/** Etichetele din date (src/data/clients.ts) → cum le scriem pe pagină. */
export const TAG_LABELS: Record<string, string> = {
  'Dezvoltare web': 'Dezvoltare web',
  SEO: 'SEO',
  eCommerce: 'Magazin și comenzi online',
  'UX/UI': 'UX/UI',
};

export const CASE_UI = {
  crumb: { label: 'Portofoliu', href: '/portofoliu/' },
  facts: {
    industry: 'Domeniu',
    location: 'Unde',
    work: 'Ce am lucrat',
    result: 'Rezultatul',
    /** Pentru proiectele fără o cifră raportată: eticheta e o descriere, nu un rezultat. */
    highlight: 'Pe scurt',
    /** După „Ce am lucrat”, la proiectele făcute împreună cu alt dezvoltator. */
    collab: 'în colaborare',
  },
  live: 'Vezi site-ul live',
  newTab: '(se deschide într-o filă nouă)',
  similar: 'Vreau un site ca ăsta',
  similarMessage: (name: string) =>
    `Salut! Am văzut proiectul ${name} din portofoliu și aș vrea ceva asemănător.`,
  features: {
    eyebrow: 'Pe site găsești',
    title: { main: 'Ce face', accent: 'site-ul.' },
  },
  story: { eyebrow: 'Povestea', title: { main: 'Cum a pornit', accent: 'proiectul.' } },
  result: {
    eyebrow: 'Rezultatul',
    note: 'Rezultat raportat de client.',
  },
  nav: { aria: 'Alte proiecte', prev: 'Proiectul anterior', next: 'Proiectul următor' },
  cta: {
    eyebrow: 'Proiectul tău',
    title: 'Următorul ești tu.',
    text: 'Spune-ne ce ai în minte și primești o ofertă orientativă în câteva ore, gratuit și fără obligații.',
    label: 'Scrie-ne pe WhatsApp',
  },
};

export const CASES: Record<string, CaseStudy> = {
  savoarea: {
    meta: {
      title: 'Savoarea Transilvaniei: comenzi online | Nova Visio Tech',
      description:
        'Studiu de caz: site cu comenzi online și plată cu cardul pentru Savoarea Transilvaniei, restaurant din Sibiu care gătește zilnic prânz ardelenesc.',
    },
    industry: 'Restaurant, prânz gătit zilnic',
    location: 'Sibiu',
    summary:
      'Savoarea Transilvaniei gătește zilnic prânz ardelenesc în Sibiu. Pe site, clienții aleg din meniul zilei, plătesc cu cardul și ridică mâncarea sau o primesc acasă.',
    features: [
      {
        title: 'Meniul zilei și al săptămânii',
        text: 'Ciorbe, mâncăruri tradiționale și meniu complet, cu alergenii și valorile nutriționale la fiecare fel.',
      },
      {
        title: 'Comandă online',
        text: 'Comenzi între 12:00 și 18:00, cu plata cu cardul online sau numerar la ridicare ori la livrare.',
      },
      {
        title: 'Ridicare sau livrare',
        text: 'Ridicare de pe strada Egalității 16 sau livrare în Sibiu, gratuită de la 5 meniuri.',
      },
      {
        title: 'Pentru firme',
        text: 'Prânz livrat la birou, facturi pe CUI trimise pe email și alerte pe email cu meniul zilei.',
      },
    ],
  },
  fideliana: {
    meta: {
      title: 'Fideliana: site cu comenzi de produse | Nova Visio Tech',
      description:
        'Studiu de caz: site pentru Fideliana din Sibiu, echipamente pentru utilaje grele, cu produse pe categorii și comandă din coș.',
    },
    industry: 'Echipamente pentru utilaje grele',
    location: 'Sibiu',
    summary:
      'Fideliana produce și livrează echipamente și piese pentru utilaje din construcții, agricultură, deszăpezire și logistică. Site-ul le arată pe tipuri de utilaj și aduce comenzi direct din pagină.',
    features: [
      {
        title: 'Produse pe tipuri de utilaj',
        text: 'Excavatoare, încărcătoare frontale, tractoare, camioane, jeep-uri și stivuitoare, fiecare cu echipamentele lui: cupe, lame de zăpadă, cuple rapide.',
      },
      {
        title: 'Comandă din coș',
        text: 'Coș de cumpărături, cu plata prin transfer bancar, card sau ramburs și livrare în toată țara.',
      },
      {
        title: 'Cerere de ofertă și WhatsApp',
        text: 'Formular de ofertă, WhatsApp, telefon și email, pentru clienții care vor întâi o discuție.',
      },
      {
        title: 'Parteneri, promoții, blog',
        text: 'Pagini pentru mărcile partenere, promoții, noutăți și ghiduri despre cupe și sisteme de dinți.',
      },
    ],
  },
  oti: {
    meta: {
      title: 'OTI: magazin online de consumabile HoReCa | Nova Visio Tech',
      description:
        'Studiu de caz: magazin online OTI pentru consumabile HoReCa și pentru casă, gândit pentru comenzi de volum, cu prețuri cu și fără TVA și reduceri pe praguri.',
    },
    industry: 'Consumabile HoReCa și pentru casă',
    location: 'România',
    summary:
      'OTI vinde online consumabile pentru HoReCa și pentru casă: hârtie, ambalaje de unică folosință, saci și produse de curățenie. Magazinul e gândit pentru comenzi de volum.',
    features: [
      {
        title: 'Prețuri cu și fără TVA',
        text: 'Fiecare produs arată prețul cu și fără TVA, stocul și cantitatea, iar adăugarea în coș se face direct din listă.',
      },
      {
        title: 'Reduceri de volum',
        text: '3%, 5% și 10% reducere la praguri de 500, 1.000 și 2.000 de lei fără TVA, plus puncte de fidelitate.',
      },
      {
        title: 'Cont, favorite, istoric',
        text: 'Cont de client, listă de favorite, produse văzute recent și newsletter.',
      },
      {
        title: 'Livrare și pagini legale',
        text: 'Comandă minimă afișată clar, livrare în 1–2 zile lucrătoare și toate paginile legale: retur, garanție, termeni.',
      },
    ],
  },
  sonnenhaus: {
    meta: {
      title: 'Sonnenhaus: site pentru pensiune lângă Sibiu | Nova Visio Tech',
      description:
        'Studiu de caz: site pentru pensiunea Sonnenhaus din Marpod, lângă Sibiu, cu camere, galerie, hartă și rezervări pe WhatsApp.',
    },
    industry: 'Pensiune cu piscină',
    location: 'Marpod, județul Sibiu',
    summary:
      'Sonnenhaus e o pensiune cu piscină încălzită în Marpod, la aproximativ 30 km de Sibiu. Site-ul prezintă camerele, facilitățile și împrejurimile și duce cererile de rezervare direct pe WhatsApp.',
    features: [
      {
        title: 'Camere și tarife',
        text: 'Camera dublă superior, camera twin și închirierea întregii case pentru 10–14 persoane, cu tarife, mic dejun și regulile casei.',
      },
      {
        title: 'Rezervare pe WhatsApp',
        text: 'Butoanele de rezervare deschid WhatsApp, iar rezervarea se confirmă cu un avans de 50%.',
      },
      {
        title: 'Galerie și facilități',
        text: 'Galerie pe categorii: camere, living cu șemineu, bucătărie, piscină, curte și foișor.',
      },
      {
        title: 'Hartă și ce vezi în zonă',
        text: 'Hartă interactivă a Văii Hârtibaciului și atracțiile din apropiere, după timpul de mers: centrul Sibiului, ASTRA, Bâlea Lac.',
      },
      {
        title: 'Recenzii și întrebări',
        text: 'Recenzii de pe Google, Booking.com și TripAdvisor, plus răspunsuri despre animale, drum și piscina iarna.',
      },
    ],
  },
  sofiaman: {
    meta: {
      title: 'Sofiaman: magazin online de pijamale | Nova Visio Tech',
      description:
        'Studiu de caz: magazin online Sofiaman pentru pijamale și îmbrăcăminte de casă, cu ghid de mărimi, recenzii și plată rapidă.',
    },
    industry: 'Pijamale și îmbrăcăminte de casă',
    location: 'Târgu Neamț, județul Neamț',
    summary:
      'Sofiaman vinde online pijamale, îmbrăcăminte de casă și textile pentru casă și are și magazine fizice. Magazinul online duce vizitatorul repede de la produs la comandă.',
    features: [
      {
        title: 'Colecții și categorii',
        text: 'Pijamale, cămăși de noapte, halate, papuci, lenjerii, pături și lumânări, plus colecții de sezon și noutăți.',
      },
      {
        title: 'Ghid de mărimi și recenzii',
        text: 'Ghid de mărimi, mărimi mari, note și recenzii pe produse, cele mai vândute și adăugare rapidă în coș.',
      },
      {
        title: 'Plată și livrare',
        text: 'Card, Apple Pay, Google Pay și Shop Pay; livrare prin mai mulți curieri și în lockere, gratuită peste o anumită valoare.',
      },
      {
        title: 'Retur și magazine fizice',
        text: 'Retur în 30 de zile, gratuit în magazine, și o pagină cu magazinele fizice.',
      },
      {
        title: 'Română și engleză',
        text: 'Site în română și engleză, cu alegerea țării și a monedei.',
      },
    ],
  },
  maisonducil: {
    meta: {
      title: 'Maison Ducil Thailand: site bilingv | Nova Visio Tech',
      description:
        'Studiu de caz: site în thailandeză și engleză pentru Maison Ducil din Bangkok, școală de extensii de gene, cu cursuri online, produse și contact pe LINE.',
    },
    industry: 'Cursuri și produse pentru extensii de gene',
    location: 'Bangkok, Thailanda',
    summary:
      'Maison Ducil e o școală de extensii de gene din Bangkok, care vinde și produse importate din Franța. Site-ul e în thailandeză și engleză și adună înscrieri pentru cursurile online.',
    features: [
      {
        title: 'Thailandeză și engleză',
        text: 'Două versiuni de limbă, pentru clienții din Thailanda și pentru cei internaționali.',
      },
      {
        title: 'Cursuri online și listă de așteptare',
        text: 'Trei cursuri online (extensii, lifting de gene, chimia adezivului), cu formular pentru lista de așteptare.',
      },
      {
        title: 'Produse, cu comparație',
        text: 'Adezivi, pensete, gene și accesorii, cu o comparație între trei adezivi după viteza de fixare; cumpărarea se face prin magazinul oficial de pe Shopee.',
      },
      {
        title: 'Contact pe LINE',
        text: 'LINE (aplicația de mesaje folosită în Thailanda), telefon și email, plus rețelele sociale și newsletter.',
      },
    ],
  },
  metas: {
    meta: {
      title: 'Metas Automobile: site pentru parc auto | Nova Visio Tech',
      description:
        'Studiu de caz: site pentru Metas Automobile, parc auto din Sibiu, cu stoc de mașini, credit auto, buy-back și cereri de preț sau test drive.',
    },
    industry: 'Parc auto, mașini rulate',
    location: 'Sibiu',
    summary:
      'Metas Automobile vinde mașini rulate în Sibiu și le aduce la comandă din Germania și din restul Europei. Site-ul pune stocul în față și duce vizitatorul spre o cerere de preț sau un test drive.',
    features: [
      {
        title: 'Stocul de mașini',
        text: 'Fiecare mașină are pagina ei: preț în euro, an, combustibil, putere, kilometri și motor.',
      },
      {
        title: 'Credit auto',
        text: 'Finanțare prin parteneri (TBI Bank, Mogo), pe până la 60 de luni.',
      },
      {
        title: 'Buy-back și import la comandă',
        text: 'Mașina veche poate fi evaluată și dată ca avans, iar mașinile se pot aduce la comandă din Europa.',
      },
      {
        title: 'Cerere de preț și test drive',
        text: 'Formulare pentru cererea de preț și programarea unui test drive, plus WhatsApp și prețuri în EUR sau RON.',
      },
    ],
  },
  drsava: {
    meta: {
      title: 'Dr. Sava Lidia: site cabinet stomatologic | Nova Visio Tech',
      description:
        'Studiu de caz: site de prezentare pentru cabinetul stomatologic Dr. Sava Lidia din Sibiu, cu informații despre decontarea CAS, galerie și blog.',
    },
    industry: 'Cabinet stomatologic',
    location: 'Sibiu',
    summary:
      'Cabinetul doctoriței Lidia Sava din Sibiu pune accent pe prevenție și pe pacienții copii și tineri. Site-ul prezintă cabinetul și explică ce servicii se pot deconta prin Casa de Asigurări.',
    features: [
      {
        title: 'Prezentarea cabinetului',
        text: 'Despre medic, despre cabinet și despre grija pentru pacienții tineri, cu accent pe prevenție și igiena orală.',
      },
      {
        title: 'Decontare prin CAS',
        text: 'Ce servicii stomatologice se pot deconta prin Casa de Asigurări de Sănătate Sibiu.',
      },
      {
        title: 'Galerie foto',
        text: 'Fotografii cu cabinetul, sala de dezinfecție și aparatura.',
      },
      {
        title: 'Blog pentru pacienți',
        text: 'Articole scrise pentru pacienți, legate din paginile principale.',
      },
    ],
  },
  arulash: {
    meta: {
      title: 'Arulash Academy: site academie de gene | Nova Visio Tech',
      description:
        'Studiu de caz: site pentru AruLash Academy din Mangalia, cursuri de extensii de gene, cu portofoliu, recenzii și programări.',
    },
    industry: 'Academie de extensii de gene',
    location: 'Mangalia',
    summary:
      'AruLash Academy e academia de extensii de gene a Andreei Ruican din Mangalia, cu cursuri online și cu prezență fizică. Site-ul prezintă cursurile și lucrările și duce cursantele spre o programare.',
    features: [
      {
        title: 'Cursurile, pe larg',
        text: 'Cursul Basic 1–4D (5 zile, grupe de maximum 3) și cursul individual de perfecționare, cu tot ce se învață.',
      },
      {
        title: 'Portofoliu de lucrări',
        text: 'Galerie cu lucrări și premii, plus stilurile de gene: natural, soft și efecte creative.',
      },
      {
        title: 'Recenzii și întrebări',
        text: 'Păreri ale cursantelor și răspunsuri despre începători, durată, modele și suportul de după curs.',
      },
      {
        title: 'Programare dintr-un click',
        text: 'Butoanele „Programează o sesiune” și „Scrie-mi” duc direct în mesajele de Instagram, unde se fac programările.',
      },
    ],
  },
};

export const portofoliu: BlockPage = {
  meta: {
    title: 'Portofoliu: site-uri, magazine și aplicații | Nova Visio Tech',
    description:
      'Proiecte reale Nova Visio Tech: site-uri și magazine online pentru firme din Sibiu, din țară și din Thailanda, plus aplicațiile noastre Mai e loc? și Azi Pot.',
  },
  crumbs: [{ label: 'Portofoliu', href: '/portofoliu/' }],
  hero: {
    eyebrow: 'Portofoliu web design · Sibiu',
    title: 'Munca noastră,',
    accent: 'rezultatele tale.',
    lead: 'Nu colecționăm site-uri frumoase de dragul lor. Fie că e un magazin online care vinde sau un site de prezentare care aduce cereri, fiecare proiect pornește de la o întrebare simplă: cum aducem mai mulți clienți?',
    facts: [
      { value: '9', label: 'proiecte livrate' },
      { value: '2', label: 'aplicații proprii, construite în public' },
      { value: 'RO · TH', label: 'clienți în România și Thailanda' },
    ],
    primary: {
      label: 'Cere o ofertă',
      message: 'Salut! Am văzut portofoliul și vreau un site ca acestea.',
    },
    secondary: { label: 'Vezi prețurile', href: '/preturi/' },
  },
  blocks: [
    {
      type: 'proof',
      id: 'proiecte',
      eyebrow: 'Proiecte',
      title: { main: 'Fiecare proiect,', accent: 'cu povestea lui.' },
      text: 'Apasă pe un proiect ca să vezi ce face. Primele două sunt aplicațiile noastre, în dezvoltare.',
      clients: [
        'savoarea',
        'fideliana',
        'oti',
        'sonnenhaus',
        'maisonducil',
        'sofiaman',
        'metas',
        'drsava',
        'arulash',
      ],
      apps: ['mai-e-loc', 'azi-pot'],
      internal: true,
      filters: {
        all: 'Toate',
        aria: 'Filtrează proiectele',
        options: [
          { label: 'Aplicații', kind: 'app' },
          { label: 'Site-uri de prezentare', kind: 'site' },
          { label: 'Magazine și comenzi online', kind: 'shop' },
        ],
      },
    },
    {
      type: 'steps',
      eyebrow: 'Cum lucrăm',
      title: { main: 'Fiecare proiect,', accent: 'același standard.' },
      steps: [
        {
          title: 'Înțelegem afacerea',
          text: 'Obiective, public, concurență. Definim ce înseamnă „succes” înainte să construim ceva.',
        },
        {
          title: 'Construim cu cap',
          text: 'Design și dezvoltare pe identitatea ta, gândite pentru viteză și pentru cereri din prima.',
        },
        {
          title: 'Lansăm și măsurăm',
          text: 'Punem site-ul online, configurăm urmărirea și vedem ce funcționează, cu date.',
        },
        {
          title: 'Ajustăm continuu',
          text: 'Întărim ce aduce clienți și tăiem ce consumă degeaba. Creșterea e un proces.',
        },
      ],
    },
    {
      type: 'bento',
      eyebrow: 'De ce noi',
      title: { main: 'Ce primesc', accent: 'clienții noștri.' },
      items: [
        {
          title: 'Comunicare directă',
          text: 'Vorbești direct cu cel care îți construiește proiectul. Fără intermediari, fără telefon stricat.',
        },
        {
          title: 'Viteză și calitate tehnică',
          text: 'Site-uri rapide, optimizate pentru Google și pentru telefon. Partea tehnică e tratată serios, nu lăsată „pe după”.',
        },
        {
          title: 'Suport după lansare',
          text: 'Nu dispărem după predare. Rămânem aproape cu mentenanță și ajustări la nevoie.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Servicii',
      title: { main: 'Ce putem face', accent: 'pentru tine.' },
      services: ['web-design', 'magazin', 'google-ads'],
    },
  ],
  cta: {
    eyebrow: 'Proiectul tău',
    title: 'Următorul ești tu.',
    text: 'Spune-ne ce ai în minte și primești o ofertă gratuită, fără obligații.',
    label: 'Cere o ofertă',
    message: 'Salut! Am văzut portofoliul și vreau un site ca acestea.',
    secondary: PRICES_LINK,
  },
};
