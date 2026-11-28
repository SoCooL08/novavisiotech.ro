/**
 * /cod-qr-recenzii-google/: codul QR care duce clientul direct la recenzia de pe Google, plus un
 * card de pus pe tejghea (4 pe o foaie A4). Totul se face în browser (src/scripts/qr.ts): linkul
 * nu ajunge la noi. În 3 limbi; paritatea (aceleași liste, aceleași cifre) e verificată la build.
 *
 * `client` ajunge în scriptul paginii ca JSON. Textele de pe card (`CARD`) sunt aceleași pe toate
 * paginile: limba cardului se alege separat de limba paginii (ex. card în engleză pentru turiști).
 */
import { pageHref, type Locale } from './config';
import { assertParity } from './parity';

/** Textele de pe cardul printat, pe limba aleasă pentru card. */
export const CARD = {
  ro: {
    title: 'Ți-a plăcut la noi?',
    text: 'Scanează codul și lasă-ne o recenzie pe Google. Durează 30 de secunde.',
    thanks: 'Mulțumim!',
  },
  en: {
    title: 'Enjoyed your visit?',
    text: 'Scan the code and leave us a review on Google. It takes 30 seconds.',
    thanks: 'Thank you!',
  },
  de: {
    title: 'Hat es Ihnen gefallen?',
    text: 'Scannen Sie den Code und bewerten Sie uns auf Google. Es dauert 30 Sekunden.',
    thanks: 'Vielen Dank!',
  },
} as const;

const RO = {
  meta: {
    title: 'Cod QR pentru recenzii Google, gratuit | Nova Visio Tech',
    description:
      'Fă gratuit codul QR care duce clienții direct la recenzia de pe Google, plus un card de pus pe tejghea, gata de printat. Nu salvăm nimic.',
  },
  crumb: { label: 'Cod QR recenzii', href: '/cod-qr-recenzii-google/' },
  schema: {
    name: 'Generator de cod QR pentru recenzii Google',
    description:
      'Codul QR care deschide direct formularul de recenzie Google al firmei, plus un card de printat.',
  },
  hero: {
    eyebrow: 'Unealtă gratuită · Recenzii Google',
    title: 'Cod QR pentru recenzii Google,',
    accent: 'gata de pus pe tejghea.',
    lead: 'Lipești linkul de recenzii din profilul firmei, iar noi îți facem codul QR și un card de printat. Clientul scanează și ajunge direct la stelele de pe Google. Totul se face în browserul tău: nu salvăm nimic.',
  },
  form: {
    link: 'Linkul de recenzii Google (sau Place ID)',
    linkPlaceholder: 'https://g.page/r/…/review',
    name: 'Numele firmei (apare pe card)',
    namePlaceholder: 'ex. Cafeneaua din Piața Mică',
    submit: 'Fă codul QR',
    help: 'Unde găsesc linkul de recenzii?',
    steps: [
      'Caută numele firmei pe Google, logat cu contul care administrează profilul.',
      'În panoul profilului apasă „Cere recenzii” (în engleză „Ask for reviews”).',
      'Copiază linkul din fereastra care se deschide și lipește-l aici.',
    ],
    finder: {
      before: 'N-ai acces la profil? Găsești Place ID-ul firmei în',
      label: 'Place ID Finder de la Google',
      after: '.',
    },
  },
  result: {
    eyebrow: 'Rezultatul',
    title: 'Codul tău QR și cardul',
    lang: 'Limba cardului',
    theme: 'Culori',
    themes: { light: 'Deschis (pentru printat)', dark: 'Închis' },
    print: 'Printează 4 carduri pe o foaie A4',
    printNote: 'Taie foaia în 4: fiecare card are 10,5 × 14,8 cm (A6).',
    png: 'Descarcă codul (PNG)',
    svg: 'Descarcă codul (SVG)',
    test: 'Deschide linkul',
    preview: 'Previzualizarea cardului',
  },
  more: {
    text: 'Codul aduce recenzii. Profilul complet, răspunsurile la recenzii și ce spune ChatGPT despre tine le facem noi, în 3 zile lucrătoare:',
    link: { label: 'Vizibil Local, 149 €', href: pageHref('vizibil-local', 'ro') },
  },
  faq: {
    eyebrow: '[01] · Întrebări',
    title: { main: 'Ce ne întreabă', accent: 'cei care fac codul.' },
    items: [
      {
        q: 'Costă ceva?',
        a: 'Nu. Codul și cardul sunt gratuite și rămân ale tale. Nu-ți cerem emailul și nu salvăm linkul: totul se face în browserul tău.',
      },
      {
        q: 'Codul expiră?',
        a: 'Nu. Codul QR conține direct linkul tău de recenzii, fără vreo redirecționare prin noi. Merge cât timp există profilul firmei pe Google.',
      },
      {
        q: 'Pot oferi o reducere în schimbul unei recenzii?',
        a: 'Nu. Google interzice recenziile plătite sau răsplătite, iar profilul poate fi penalizat. Cere recenzii tuturor clienților, nu doar celor mulțumiți, și răspunde la fiecare.',
      },
      {
        q: 'Unde pun cardul?',
        a: 'Acolo unde clientul așteaptă câteva secunde: la casă, pe masă, lângă bon, în sala de așteptare, în colet. Și trimite linkul pe WhatsApp după fiecare comandă: acolo merge cel mai bine.',
      },
    ],
  },
  cta: {
    eyebrow: 'Mai multe recenzii',
    title: 'Vrei profilul de Google complet?',
    text: 'Completăm profilul, răspundem la ultimele 20 de recenzii și îți dăm mesajul gata scris pentru clienți. 149 €, gata în 3 zile lucrătoare.',
    message: 'Salut! Am făcut codul QR pentru recenzii și m-ar interesa și pachetul Vizibil Local.',
  },
  client: {
    empty: 'Lipește linkul de recenzii sau Place ID-ul firmei.',
    notGoogle:
      'Linkul nu pare de la Google. Copiază-l din „Cere recenzii”, în profilul firmei de pe Google.',
    maps: 'Linkul deschide profilul de pe Maps, nu direct formularul de recenzie. Merge, dar linkul din „Cere recenzii” e mai bun: clientul ajunge direct la stele.',
    ok: 'Gata! Scanează codul cu telefonul ca să-l verifici.',
    file: 'cod-qr-recenzii-google',
  },
};

export type QrContent = typeof RO;

const EN: QrContent = {
  meta: {
    title: 'Free Google review QR code | Nova Visio Tech',
    description:
      'Make a free QR code that takes customers straight to your Google review form, plus a counter card ready to print. Nothing is saved.',
  },
  crumb: { label: 'Review QR code', href: '/en/google-review-qr-code/' },
  schema: {
    name: 'Google review QR code generator',
    description:
      'A QR code that opens the business’s Google review form directly, plus a printable card.',
  },
  hero: {
    eyebrow: 'Free tool · Google reviews',
    title: 'A Google review QR code,',
    accent: 'ready for your counter.',
    lead: 'Paste the review link from your business profile and we make the QR code and a printable card. Customers scan it and land right on the Google stars. Everything happens in your browser: nothing is saved.',
  },
  form: {
    link: 'Google review link (or Place ID)',
    linkPlaceholder: 'https://g.page/r/…/review',
    name: 'Business name (shown on the card)',
    namePlaceholder: 'e.g. The Little Square Café',
    submit: 'Make the QR code',
    help: 'Where do I find the review link?',
    steps: [
      'Search for your business on Google while signed in with the account that manages the profile.',
      'In the profile panel, tap “Ask for reviews”.',
      'Copy the link from the window that opens and paste it here.',
    ],
    finder: {
      before: 'No access to the profile? Find the business’s Place ID with',
      label: 'Google’s Place ID Finder',
      after: '.',
    },
  },
  result: {
    eyebrow: 'The result',
    title: 'Your QR code and card',
    lang: 'Card language',
    theme: 'Colours',
    themes: { light: 'Light (for printing)', dark: 'Dark' },
    print: 'Print 4 cards on an A4 sheet',
    printNote: 'Cut the sheet in 4: each card is 10.5 × 14.8 cm (A6).',
    png: 'Download the code (PNG)',
    svg: 'Download the code (SVG)',
    test: 'Open the link',
    preview: 'Card preview',
  },
  more: {
    text: 'The code brings reviews. A complete profile, replies to reviews and what ChatGPT says about you are on us, in 3 working days:',
    link: { label: 'Local Visibility, €149', href: pageHref('vizibil-local', 'en') },
  },
  faq: {
    eyebrow: '[01] · Questions',
    title: { main: 'What people ask', accent: 'when they make the code.' },
    items: [
      {
        q: 'Does it cost anything?',
        a: 'No. The code and the card are free and yours to keep. We don’t ask for your email and don’t save the link: everything happens in your browser.',
      },
      {
        q: 'Does the code expire?',
        a: 'No. The QR code holds your review link directly, with no redirect through us. It works for as long as the business profile exists on Google.',
      },
      {
        q: 'Can I offer a discount in exchange for a review?',
        a: 'No. Google bans paid or rewarded reviews, and the profile can be penalised. Ask every customer for a review, not just the happy ones, and reply to each one.',
      },
      {
        q: 'Where should I put the card?',
        a: 'Wherever customers wait a few seconds: at the till, on the table, next to the receipt, in the waiting room, in the parcel. And send the link on WhatsApp after every order: that works best.',
      },
    ],
  },
  cta: {
    eyebrow: 'More reviews',
    title: 'Want a complete Google profile?',
    text: 'We complete the profile, reply to your last 20 reviews and give you a ready-made message for customers. €149, done in 3 working days.',
    message:
      'Hi! I made the review QR code and I’m interested in the Local Visibility package too.',
  },
  client: {
    empty: 'Paste the review link or the business’s Place ID.',
    notGoogle:
      'That doesn’t look like a Google link. Copy it from “Ask for reviews” in your Google business profile.',
    maps: 'This link opens the profile on Maps, not the review form itself. It works, but the “Ask for reviews” link is better: customers land right on the stars.',
    ok: 'Done! Scan the code with your phone to check it.',
    file: 'google-review-qr-code',
  },
};

const DE: QrContent = {
  meta: {
    title: 'QR-Code für Google-Bewertungen, gratis | Nova Visio Tech',
    description:
      'Erstellen Sie kostenlos den QR-Code, der Kunden direkt zur Google-Bewertung führt, plus eine druckfertige Thekenkarte. Nichts wird gespeichert.',
  },
  crumb: { label: 'Bewertungs-QR-Code', href: '/de/google-bewertungen-qr-code/' },
  schema: {
    name: 'QR-Code-Generator für Google-Bewertungen',
    description:
      'Ein QR-Code, der direkt das Google-Bewertungsformular der Firma öffnet, plus eine druckbare Karte.',
  },
  hero: {
    eyebrow: 'Kostenloses Tool · Google-Bewertungen',
    title: 'QR-Code für Google-Bewertungen,',
    accent: 'bereit für die Theke.',
    lead: 'Fügen Sie den Bewertungslink aus Ihrem Unternehmensprofil ein, und wir erstellen den QR-Code und eine Karte zum Ausdrucken. Ihre Kunden scannen und landen direkt bei den Google-Sternen. Alles passiert in Ihrem Browser: Wir speichern nichts.',
  },
  form: {
    link: 'Google-Bewertungslink (oder Place ID)',
    linkPlaceholder: 'https://g.page/r/…/review',
    name: 'Firmenname (steht auf der Karte)',
    namePlaceholder: 'z. B. Café am Kleinen Ring',
    submit: 'QR-Code erstellen',
    help: 'Wo finde ich den Bewertungslink?',
    steps: [
      'Suchen Sie Ihre Firma bei Google, angemeldet mit dem Konto, das das Profil verwaltet.',
      'Tippen Sie im Profil auf „Rezensionen anfordern“ (englisch „Ask for reviews“).',
      'Kopieren Sie den Link aus dem Fenster, das sich öffnet, und fügen Sie ihn hier ein.',
    ],
    finder: {
      before: 'Kein Zugriff auf das Profil? Die Place ID Ihrer Firma finden Sie mit dem',
      label: 'Place ID Finder von Google',
      after: '.',
    },
  },
  result: {
    eyebrow: 'Das Ergebnis',
    title: 'Ihr QR-Code und Ihre Karte',
    lang: 'Sprache der Karte',
    theme: 'Farben',
    themes: { light: 'Hell (zum Drucken)', dark: 'Dunkel' },
    print: '4 Karten auf ein A4-Blatt drucken',
    printNote: 'Schneiden Sie das Blatt in 4: Jede Karte ist 10,5 × 14,8 cm groß (A6).',
    png: 'Code herunterladen (PNG)',
    svg: 'Code herunterladen (SVG)',
    test: 'Link öffnen',
    preview: 'Vorschau der Karte',
  },
  more: {
    text: 'Der Code bringt Bewertungen. Ein vollständiges Profil, Antworten auf Bewertungen und was ChatGPT über Sie sagt, übernehmen wir, in 3 Arbeitstagen:',
    link: { label: 'Lokale Sichtbarkeit, 149 €', href: pageHref('vizibil-local', 'de') },
  },
  faq: {
    eyebrow: '[01] · Fragen',
    title: { main: 'Was uns gefragt wird,', accent: 'wenn jemand den Code erstellt.' },
    items: [
      {
        q: 'Kostet das etwas?',
        a: 'Nein. Code und Karte sind kostenlos und gehören Ihnen. Wir fragen nicht nach Ihrer E-Mail und speichern den Link nicht: Alles passiert in Ihrem Browser.',
      },
      {
        q: 'Läuft der Code ab?',
        a: 'Nein. Der QR-Code enthält direkt Ihren Bewertungslink, ohne Umleitung über uns. Er funktioniert, solange das Unternehmensprofil bei Google existiert.',
      },
      {
        q: 'Darf ich einen Rabatt für eine Bewertung anbieten?',
        a: 'Nein. Google verbietet bezahlte oder belohnte Bewertungen, und das Profil kann abgestraft werden. Bitten Sie alle Kunden um eine Bewertung, nicht nur die zufriedenen, und antworten Sie auf jede.',
      },
      {
        q: 'Wo stelle ich die Karte auf?',
        a: 'Dort, wo Kunden ein paar Sekunden warten: an der Kasse, auf dem Tisch, neben dem Beleg, im Wartezimmer, im Paket. Und schicken Sie den Link nach jeder Bestellung per WhatsApp: Das wirkt am besten.',
      },
    ],
  },
  cta: {
    eyebrow: 'Mehr Bewertungen',
    title: 'Möchten Sie ein vollständiges Google-Profil?',
    text: 'Wir vervollständigen das Profil, beantworten Ihre letzten 20 Bewertungen und geben Ihnen eine fertige Nachricht für Kunden. 149 €, fertig in 3 Arbeitstagen.',
    message:
      'Hallo! Ich habe den Bewertungs-QR-Code erstellt und interessiere mich auch für das Paket Lokale Sichtbarkeit.',
  },
  client: {
    empty: 'Fügen Sie den Bewertungslink oder die Place ID Ihrer Firma ein.',
    notGoogle:
      'Das sieht nicht nach einem Google-Link aus. Kopieren Sie ihn über „Rezensionen anfordern“ in Ihrem Google-Unternehmensprofil.',
    maps: 'Dieser Link öffnet das Profil auf Maps, nicht direkt das Bewertungsformular. Das funktioniert, aber der Link aus „Rezensionen anfordern“ ist besser: Kunden landen direkt bei den Sternen.',
    ok: 'Fertig! Scannen Sie den Code mit dem Handy, um ihn zu prüfen.',
    file: 'google-bewertungen-qr-code',
  },
};

const QR: Record<Locale, QrContent> = { ro: RO, en: EN, de: DE };
for (const l of ['en', 'de'] as const) assertParity(RO, QR[l], l, 'qr');

export const qr = (locale: Locale): QrContent => QR[locale];
export type QrClient = QrContent['client'] & { cards: typeof CARD; locale: Locale };
