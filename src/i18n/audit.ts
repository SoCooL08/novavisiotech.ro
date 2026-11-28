/**
 * /audit-seo-gratuit/: auditul SEO instant (14 verificări pe prima pagină a unui site). Verificările
 * și scorul: src/lib/audit-seo.ts; auditul îl face /api/audit/. În 3 limbi; paritatea (aceleași
 * liste, aceleași cifre) e verificată la build. `client` ajunge în scriptul paginii ca JSON; în
 * `okCount` / `fixCount`, {n} e numărul.
 */
import type { CheckId } from '../lib/audit-seo';
import { pageHref, type Locale } from './config';
import { assertParity } from './parity';

type CheckText = { name: string; ok: string; fail: string };

const RO = {
  meta: {
    title: 'Audit SEO gratuit pentru site-ul tău | Nova Visio Tech',
    description:
      'Audit SEO gratuit în câteva secunde: 14 verificări pe prima pagină a site-ului tău (titlu, descriere, H1, sitemap, date pentru Google) și ce e de reparat.',
  },
  crumb: { label: 'Audit SEO', href: '/audit-seo-gratuit/' },
  schema: {
    name: 'Audit SEO gratuit',
    description: '14 verificări SEO de bază pe prima pagină a unui site, cu ce e de reparat.',
  },
  hero: {
    eyebrow: 'Unealtă gratuită · SEO',
    title: 'Audit SEO gratuit,',
    accent: 'în câteva secunde.',
    lead: 'Scrii adresa site-ului, iar noi îi citim prima pagină cum o citește Google: titlul, descrierea, titlurile, imaginile, datele pentru Google, robots.txt și sitemap-ul. Primești 14 verificări și ce e de reparat, pe înțeles.',
  },
  form: {
    label: 'Adresa site-ului',
    placeholder: 'firma-ta.ro',
    submit: 'Fă auditul',
    hint: 'Citim doar prima pagină, ca un vizitator. Nu salvăm adresa.',
  },
  result: { eyebrow: 'Rezultatul', title: 'Scorul SEO al primei pagini' },
  links: {
    speed: {
      text: 'Pentru Google contează și viteza:',
      label: 'testează viteza site-ului',
      href: pageHref('viteza', 'ro'),
    },
    guide: {
      text: 'Vrei să verifici mai mult, singur?',
      label: 'Ghidul de audit SEO în 30 de minute',
      href: '/audit-seo-in-30-de-minute/',
    },
    service: {
      text: 'Vrei să reparăm noi ce a ieșit roșu?',
      label: 'Optimizare SEO',
      href: pageHref('optimizare-seo', 'ro'),
    },
  },
  faq: {
    eyebrow: '[01] · Întrebări',
    title: { main: 'Ce înseamnă', accent: 'scorul tău.' },
    items: [
      {
        q: 'Ce verifică auditul?',
        a: 'Prima pagină a site-ului, cum o vede Google: lucrurile de bază, de la titlu și descriere până la sitemap și datele structurate. Nu verifică tot site-ul și nici linkurile din alte site-uri.',
      },
      {
        q: 'Un scor maxim înseamnă că apar primul în Google?',
        a: 'Nu. Înseamnă că baza e în regulă. Pozițiile depind și de conținut, de linkurile din alte site-uri, de recenzii și, la căutările locale, de profilul de Google.',
      },
      {
        q: 'De ce iese altfel decât în alte unelte?',
        a: 'Fiecare unealtă are criteriile ei. Noi ne uităm la ce contează pentru o firmă locală și explicăm pe înțeles ce e de reparat.',
      },
      {
        q: 'Îmi reparați voi ce iese roșu?',
        a: 'Da. La majoritatea site-urilor, problemele de bază se rezolvă în câteva ore. Scrie-ne pe WhatsApp cu rezultatul și îți spunem pe loc cât costă.',
      },
    ],
  },
  cta: {
    eyebrow: 'Ai probleme roșii?',
    title: 'Le reparăm noi.',
    text: 'Titluri, descrieri, sitemap, date structurate și viteză: îți spunem pe loc ce e de făcut și cât costă, fără obligații.',
    message:
      'Salut! Am făcut auditul SEO pe site-ul vostru și aș vrea să-mi reparați ce a ieșit roșu.',
  },
  client: {
    checking: 'Citim pagina…',
    scoreLabel: 'din 100',
    okCount: '{n} în regulă',
    fixCount: '{n} de reparat',
    statuses: { ok: 'În regulă', warn: 'De îmbunătățit', fail: 'De reparat' },
    values: {
      title: 'Găsit:',
      description: 'Găsită:',
      h1: 'H1 pe pagină:',
      alt: 'Imagini fără descriere:',
      schema: 'Tipuri:',
      lang: 'Limba:',
    } as Partial<Record<CheckId, string>>,
    errors: {
      invalid: 'Scrie adresa site-ului (ex. firma-ta.ro).',
      unreachable: 'Nu am putut deschide site-ul. Verifică adresa sau mai încearcă o dată.',
      notHtml: 'La adresa asta nu e o pagină web.',
      limit: 'Ai făcut multe audituri într-un timp scurt. Mai încearcă peste câteva minute.',
      failed: 'Nu am putut face auditul acum. Mai încearcă o dată.',
    },
    checks: {
      indexable: {
        name: 'Google are voie să arate pagina',
        ok: 'Nicio etichetă „noindex”: pagina poate apărea în Google.',
        fail: 'Pagina are „noindex”: Google n-o arată deloc. Scoate eticheta din pagină (sau din antetul X-Robots-Tag).',
      },
      https: {
        name: 'Conexiune securizată (HTTPS)',
        ok: 'Site-ul se deschide pe https.',
        fail: 'Site-ul nu e pe https: browserul îl arată „nesigur”, iar Google îl dezavantajează. Pune un certificat SSL (de obicei gratuit) și redirecționează http spre https.',
      },
      title: {
        name: 'Titlul paginii',
        ok: 'Are titlu, de lungime bună.',
        fail: 'Titlul lipsește sau e prea scurt ori prea lung. Scrie 50–60 de caractere: serviciul principal, orașul și numele firmei.',
      },
      description: {
        name: 'Descrierea pentru Google',
        ok: 'Are descriere, de lungime bună.',
        fail: 'Descrierea lipsește sau are o lungime proastă. Scrie 120–160 de caractere care spun ce faci, unde și de ce să te aleagă omul.',
      },
      h1: {
        name: 'Un singur titlu principal (H1)',
        ok: 'Pagina are exact un H1.',
        fail: 'Pagina nu are H1 sau are mai multe. Pune unul singur, care spune clar ce oferi.',
      },
      viewport: {
        name: 'Adaptată pentru telefon',
        ok: 'Pagina se potrivește pe ecranul telefonului.',
        fail: 'Lipsește eticheta „viewport”: pe telefon pagina apare micșorată, iar majoritatea vizitelor vin de pe telefon.',
      },
      robots: {
        name: 'robots.txt',
        ok: 'Fișierul există și nu blochează site-ul.',
        fail: 'robots.txt lipsește sau blochează tot site-ul („Disallow: /”). Unul greșit poate scoate site-ul din Google.',
      },
      sitemap: {
        name: 'Harta site-ului (sitemap)',
        ok: 'Am găsit sitemap-ul.',
        fail: 'Nu am găsit sitemap-ul. Fă unul (sitemap.xml), trece-l în robots.txt și trimite-l în Google Search Console.',
      },
      canonical: {
        name: 'Adresa principală (canonical)',
        ok: 'Pagina își declară adresa principală.',
        fail: 'Lipsește „canonical”: dacă pagina se deschide la mai multe adrese, Google poate împărți pozițiile între ele.',
      },
      lang: {
        name: 'Limba paginii',
        ok: 'Limba e declarată.',
        fail: 'Lipsește atributul „lang”: Google și cititoarele de ecran trebuie să ghicească limba.',
      },
      alt: {
        name: 'Descrierea imaginilor (alt)',
        ok: 'Toate imaginile au descriere.',
        fail: 'Unele imagini n-au descriere (alt). Spune pe scurt ce se vede: ajută Google Imagini și oamenii care nu văd.',
      },
      og: {
        name: 'Previzualizarea la distribuire',
        ok: 'Are titlu și imagine pentru Facebook și WhatsApp.',
        fail: 'Lipsesc „og:title” sau „og:image”: linkul tău apare fără imagine pe Facebook și WhatsApp.',
      },
      schema: {
        name: 'Date structurate pentru Google',
        ok: 'Pagina are date structurate (schema.org).',
        fail: 'Nu am găsit date structurate. Un bloc „LocalBusiness” cu adresa, telefonul și programul ajută Google să te arate corect.',
      },
      tel: {
        name: 'Telefonul se poate apăsa',
        ok: 'Ai un link „tel:”: pe telefon, omul te sună cu o atingere.',
        fail: 'Numărul de telefon nu e link: pe telefon, omul trebuie să-l copieze. Fă-l link „tel:”.',
      },
    } satisfies Record<CheckId, CheckText>,
  },
};

export type AuditContent = typeof RO;

const EN: AuditContent = {
  meta: {
    title: 'Free SEO audit for your website | Nova Visio Tech',
    description:
      'A free SEO audit in seconds: 14 checks on your website’s home page (title, description, H1, sitemap, structured data) and what to fix.',
  },
  crumb: { label: 'SEO audit', href: '/en/free-seo-audit/' },
  schema: {
    name: 'Free SEO audit',
    description: '14 basic SEO checks on a website’s home page, with what to fix.',
  },
  hero: {
    eyebrow: 'Free tool · SEO',
    title: 'A free SEO audit,',
    accent: 'in seconds.',
    lead: 'Type your website address and we read its home page the way Google does: the title, the description, the headings, the images, the structured data, robots.txt and the sitemap. You get 14 checks and what to fix, in plain words.',
  },
  form: {
    label: 'Website address',
    placeholder: 'your-business.com',
    submit: 'Run the audit',
    hint: 'We only read the home page, like a visitor. We don’t save the address.',
  },
  result: { eyebrow: 'The result', title: 'Your home page SEO score' },
  links: {
    speed: {
      text: 'Speed matters to Google too:',
      label: 'test your website speed',
      href: pageHref('viteza', 'en'),
    },
    guide: {
      text: 'Want to check more yourself?',
      label: 'The 30-minute SEO audit guide',
      href: '/en/blog/seo-audit-in-30-minutes/',
    },
    service: {
      text: 'Want us to fix what came up red?',
      label: 'SEO services',
      href: pageHref('optimizare-seo', 'en'),
    },
  },
  faq: {
    eyebrow: '[01] · Questions',
    title: { main: 'What your score', accent: 'means.' },
    items: [
      {
        q: 'What does the audit check?',
        a: 'Your home page, the way Google sees it: the basics, from the title and description to the sitemap and structured data. It doesn’t check the whole site or the links from other websites.',
      },
      {
        q: 'Does a top score mean I rank first on Google?',
        a: 'No. It means the basics are in place. Rankings also depend on content, links from other websites, reviews and, for local searches, your Google profile.',
      },
      {
        q: 'Why is it different from other tools?',
        a: 'Every tool has its own criteria. We look at what matters for a local business and explain in plain words what to fix.',
      },
      {
        q: 'Can you fix what comes up red?',
        a: 'Yes. On most websites the basic issues take a few hours to fix. Send us the result on WhatsApp and we’ll tell you the price on the spot.',
      },
    ],
  },
  cta: {
    eyebrow: 'Red issues?',
    title: 'We’ll fix them.',
    text: 'Titles, descriptions, sitemap, structured data and speed: we tell you on the spot what needs doing and what it costs, no strings attached.',
    message: 'Hi! I ran the SEO audit on your website and I’d like you to fix what came up red.',
  },
  client: {
    checking: 'Reading the page…',
    scoreLabel: 'out of 100',
    okCount: '{n} fine',
    fixCount: '{n} to fix',
    statuses: { ok: 'Fine', warn: 'Could be better', fail: 'To fix' },
    values: {
      title: 'Found:',
      description: 'Found:',
      h1: 'H1s on the page:',
      alt: 'Images without a description:',
      schema: 'Types:',
      lang: 'Language:',
    },
    errors: {
      invalid: 'Type your website address (e.g. your-business.com).',
      unreachable: 'We couldn’t open the website. Check the address or try again.',
      notHtml: 'There’s no web page at this address.',
      limit: 'You ran a lot of audits in a short time. Please try again in a few minutes.',
      failed: 'We couldn’t run the audit right now. Please try again.',
    },
    checks: {
      indexable: {
        name: 'Google may show the page',
        ok: 'No “noindex” tag: the page can appear on Google.',
        fail: 'The page has “noindex”: Google doesn’t show it at all. Remove the tag from the page (or from the X-Robots-Tag header).',
      },
      https: {
        name: 'Secure connection (HTTPS)',
        ok: 'The website opens on https.',
        fail: 'The website isn’t on https: browsers mark it “not secure” and Google ranks it lower. Add an SSL certificate (usually free) and redirect http to https.',
      },
      title: {
        name: 'Page title',
        ok: 'It has a title of a good length.',
        fail: 'The title is missing, too short or too long. Write 50–60 characters: your main service, your city and your business name.',
      },
      description: {
        name: 'Description for Google',
        ok: 'It has a description of a good length.',
        fail: 'The description is missing or a bad length. Write 120–160 characters on what you do, where, and why people should choose you.',
      },
      h1: {
        name: 'A single main heading (H1)',
        ok: 'The page has exactly one H1.',
        fail: 'The page has no H1 or several. Use one, saying clearly what you offer.',
      },
      viewport: {
        name: 'Mobile-friendly',
        ok: 'The page fits the phone screen.',
        fail: 'The “viewport” tag is missing: on phones the page shows zoomed out, and most visits come from phones.',
      },
      robots: {
        name: 'robots.txt',
        ok: 'The file exists and doesn’t block the website.',
        fail: 'robots.txt is missing or blocks the whole website (“Disallow: /”). A wrong one can take the website off Google.',
      },
      sitemap: {
        name: 'Sitemap',
        ok: 'We found the sitemap.',
        fail: 'We couldn’t find a sitemap. Make one (sitemap.xml), list it in robots.txt and submit it in Google Search Console.',
      },
      canonical: {
        name: 'Main address (canonical)',
        ok: 'The page declares its main address.',
        fail: '“canonical” is missing: if the page opens at several addresses, Google may split the rankings between them.',
      },
      lang: {
        name: 'Page language',
        ok: 'The language is declared.',
        fail: 'The “lang” attribute is missing: Google and screen readers have to guess the language.',
      },
      alt: {
        name: 'Image descriptions (alt)',
        ok: 'All images have a description.',
        fail: 'Some images have no description (alt). Say briefly what’s in them: it helps Google Images and people who can’t see.',
      },
      og: {
        name: 'Share preview',
        ok: 'It has a title and an image for Facebook and WhatsApp.',
        fail: '“og:title” or “og:image” is missing: your link shows without an image on Facebook and WhatsApp.',
      },
      schema: {
        name: 'Structured data for Google',
        ok: 'The page has structured data (schema.org).',
        fail: 'We found no structured data. A “LocalBusiness” block with your address, phone and opening hours helps Google show you correctly.',
      },
      tel: {
        name: 'Tap-to-call phone number',
        ok: 'You have a “tel:” link: on phones, people call you with one tap.',
        fail: 'The phone number isn’t a link: on phones, people have to copy it. Make it a “tel:” link.',
      },
    },
  },
};

const DE: AuditContent = {
  meta: {
    title: 'Kostenloser SEO-Check für Ihre Website | Nova Visio Tech',
    description:
      'Kostenloser SEO-Check in Sekunden: 14 Prüfungen der Startseite Ihrer Website (Titel, Beschreibung, H1, Sitemap, strukturierte Daten) und was zu reparieren ist.',
  },
  crumb: { label: 'SEO-Check', href: '/de/kostenloser-seo-check/' },
  schema: {
    name: 'Kostenloser SEO-Check',
    description: '14 grundlegende SEO-Prüfungen der Startseite einer Website, mit Lösungen.',
  },
  hero: {
    eyebrow: 'Kostenloses Tool · SEO',
    title: 'Kostenloser SEO-Check,',
    accent: 'in Sekunden.',
    lead: 'Geben Sie die Adresse Ihrer Website ein, und wir lesen die Startseite so, wie Google sie liest: Titel, Beschreibung, Überschriften, Bilder, strukturierte Daten, robots.txt und Sitemap. Sie bekommen 14 Prüfungen und verständlich erklärt, was zu reparieren ist.',
  },
  form: {
    label: 'Adresse der Website',
    placeholder: 'ihre-firma.de',
    submit: 'Check starten',
    hint: 'Wir lesen nur die Startseite, wie ein Besucher. Wir speichern die Adresse nicht.',
  },
  result: { eyebrow: 'Das Ergebnis', title: 'Der SEO-Wert Ihrer Startseite' },
  links: {
    speed: {
      text: 'Für Google zählt auch das Tempo:',
      label: 'Website-Speedtest',
      href: pageHref('viteza', 'de'),
    },
    guide: {
      text: 'Möchten Sie selbst mehr prüfen?',
      label: 'Der SEO-Audit in 30 Minuten',
      href: '/de/blog/seo-audit-in-30-minuten/',
    },
    service: {
      text: 'Sollen wir reparieren, was rot ist?',
      label: 'SEO-Optimierung',
      href: pageHref('optimizare-seo', 'de'),
    },
  },
  faq: {
    eyebrow: '[01] · Fragen',
    title: { main: 'Was Ihr Wert', accent: 'bedeutet.' },
    items: [
      {
        q: 'Was prüft der Check?',
        a: 'Die Startseite Ihrer Website, so wie Google sie sieht: die Grundlagen, von Titel und Beschreibung bis zu Sitemap und strukturierten Daten. Er prüft weder die ganze Website noch Links von anderen Websites.',
      },
      {
        q: 'Heißt der Höchstwert, dass ich bei Google ganz oben stehe?',
        a: 'Nein. Er heißt, dass die Grundlagen stimmen. Die Platzierung hängt auch von Inhalten, Links von anderen Websites, Bewertungen und, bei lokalen Suchen, vom Google-Profil ab.',
      },
      {
        q: 'Warum weicht das Ergebnis von anderen Tools ab?',
        a: 'Jedes Tool hat eigene Kriterien. Wir schauen auf das, was für ein lokales Unternehmen zählt, und erklären verständlich, was zu reparieren ist.',
      },
      {
        q: 'Reparieren Sie, was rot ist?',
        a: 'Ja. Bei den meisten Websites sind die Grundprobleme in wenigen Stunden behoben. Schicken Sie uns das Ergebnis per WhatsApp, und wir nennen Ihnen sofort den Preis.',
      },
    ],
  },
  cta: {
    eyebrow: 'Rote Punkte?',
    title: 'Wir reparieren sie.',
    text: 'Titel, Beschreibungen, Sitemap, strukturierte Daten und Tempo: Wir sagen Ihnen sofort, was zu tun ist und was es kostet, unverbindlich.',
    message:
      'Hallo! Ich habe den SEO-Check auf Ihrer Website gemacht und möchte, dass Sie reparieren, was rot ist.',
  },
  client: {
    checking: 'Seite wird gelesen…',
    scoreLabel: 'von 100',
    okCount: '{n} in Ordnung',
    fixCount: '{n} zu reparieren',
    statuses: { ok: 'In Ordnung', warn: 'Verbesserbar', fail: 'Zu reparieren' },
    values: {
      title: 'Gefunden:',
      description: 'Gefunden:',
      h1: 'H1 auf der Seite:',
      alt: 'Bilder ohne Beschreibung:',
      schema: 'Typen:',
      lang: 'Sprache:',
    },
    errors: {
      invalid: 'Geben Sie die Adresse Ihrer Website ein (z. B. ihre-firma.de).',
      unreachable:
        'Wir konnten die Website nicht öffnen. Prüfen Sie die Adresse oder versuchen Sie es erneut.',
      notHtml: 'Unter dieser Adresse gibt es keine Webseite.',
      limit:
        'Sie haben in kurzer Zeit viele Checks gemacht. Bitte versuchen Sie es in ein paar Minuten erneut.',
      failed: 'Wir konnten den Check gerade nicht durchführen. Bitte versuchen Sie es noch einmal.',
    },
    checks: {
      indexable: {
        name: 'Google darf die Seite zeigen',
        ok: 'Kein „noindex“: Die Seite kann bei Google erscheinen.',
        fail: 'Die Seite hat „noindex“: Google zeigt sie überhaupt nicht. Entfernen Sie das Tag aus der Seite (oder aus dem X-Robots-Tag-Header).',
      },
      https: {
        name: 'Sichere Verbindung (HTTPS)',
        ok: 'Die Website öffnet sich über https.',
        fail: 'Die Website läuft nicht über https: Browser zeigen „nicht sicher“, und Google stuft sie herab. Installieren Sie ein SSL-Zertifikat (meist kostenlos) und leiten Sie http auf https um.',
      },
      title: {
        name: 'Seitentitel',
        ok: 'Ein Titel guter Länge ist vorhanden.',
        fail: 'Der Titel fehlt oder ist zu kurz bzw. zu lang. Schreiben Sie 50–60 Zeichen: Hauptleistung, Stadt und Firmenname.',
      },
      description: {
        name: 'Beschreibung für Google',
        ok: 'Eine Beschreibung guter Länge ist vorhanden.',
        fail: 'Die Beschreibung fehlt oder hat eine schlechte Länge. Schreiben Sie 120–160 Zeichen dazu, was Sie tun, wo und warum man Sie wählen sollte.',
      },
      h1: {
        name: 'Eine einzige Hauptüberschrift (H1)',
        ok: 'Die Seite hat genau eine H1.',
        fail: 'Die Seite hat keine oder mehrere H1. Verwenden Sie eine einzige, die klar sagt, was Sie anbieten.',
      },
      viewport: {
        name: 'Für das Handy angepasst',
        ok: 'Die Seite passt auf den Handybildschirm.',
        fail: 'Das „viewport“-Tag fehlt: Auf dem Handy erscheint die Seite verkleinert, und die meisten Besuche kommen vom Handy.',
      },
      robots: {
        name: 'robots.txt',
        ok: 'Die Datei existiert und blockiert die Website nicht.',
        fail: 'robots.txt fehlt oder blockiert die ganze Website („Disallow: /“). Eine falsche Datei kann die Website aus Google entfernen.',
      },
      sitemap: {
        name: 'Sitemap',
        ok: 'Wir haben die Sitemap gefunden.',
        fail: 'Wir haben keine Sitemap gefunden. Erstellen Sie eine (sitemap.xml), tragen Sie sie in robots.txt ein und reichen Sie sie in der Google Search Console ein.',
      },
      canonical: {
        name: 'Hauptadresse (canonical)',
        ok: 'Die Seite gibt ihre Hauptadresse an.',
        fail: '„canonical“ fehlt: Öffnet sich die Seite unter mehreren Adressen, kann Google die Platzierungen aufteilen.',
      },
      lang: {
        name: 'Sprache der Seite',
        ok: 'Die Sprache ist angegeben.',
        fail: 'Das Attribut „lang“ fehlt: Google und Screenreader müssen die Sprache raten.',
      },
      alt: {
        name: 'Bildbeschreibungen (alt)',
        ok: 'Alle Bilder haben eine Beschreibung.',
        fail: 'Manche Bilder haben keine Beschreibung (alt). Sagen Sie kurz, was zu sehen ist: Das hilft Google Bilder und Menschen, die nicht sehen.',
      },
      og: {
        name: 'Vorschau beim Teilen',
        ok: 'Titel und Bild für Facebook und WhatsApp sind vorhanden.',
        fail: '„og:title“ oder „og:image“ fehlt: Ihr Link erscheint auf Facebook und WhatsApp ohne Bild.',
      },
      schema: {
        name: 'Strukturierte Daten für Google',
        ok: 'Die Seite hat strukturierte Daten (schema.org).',
        fail: 'Wir haben keine strukturierten Daten gefunden. Ein „LocalBusiness“-Block mit Adresse, Telefon und Öffnungszeiten hilft Google, Sie korrekt anzuzeigen.',
      },
      tel: {
        name: 'Telefonnummer zum Antippen',
        ok: 'Es gibt einen „tel:“-Link: Auf dem Handy ruft man Sie mit einem Tipp an.',
        fail: 'Die Telefonnummer ist kein Link: Auf dem Handy muss man sie kopieren. Machen Sie daraus einen „tel:“-Link.',
      },
    },
  },
};

const AUDIT: Record<Locale, AuditContent> = { ro: RO, en: EN, de: DE };
for (const l of ['en', 'de'] as const) assertParity(RO, AUDIT[l], l, 'audit');

export const audit = (locale: Locale): AuditContent => AUDIT[locale];
export type AuditClient = AuditContent['client'];
