/** /de/website-arztpraxis-klinik/: die deutsche Version von /creare-site-clinica-medicala/. */
import { pageHref } from '../config';
import { planByName, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { pricesLink, quoteCta } from './shared';

const MESSAGE = 'Hallo! Ich habe eine Klinik und hätte gern eine Website.';
const CMR =
  'https://www.cmr.ro/wp-content/uploads/2026/04/codul-de-deontologie-medicala-al-colegiului-medicilor-din-romania-actualizat-aprilie-2026.pdf';

export const clinicaDe: BlockPage = {
  meta: {
    title: 'Website für Kliniken, nach dem CMR-Kodex | Nova Visio Tech',
    description:
      'Eine Website für Klinik oder Arztpraxis: Fachbereiche, Ärzte, Preise und Termine, nach dem CMR-Kodex 2026, mit geschützten Patientendaten.',
  },
  crumbs: [
    { label: 'Leistungen', href: pageHref('web-design', 'de') },
    { label: 'Website für Kliniken', href: pageHref('clinica', 'de') },
  ],
  service: {
    name: 'Website-Erstellung für Kliniken und Arztpraxen',
    type: 'Medizinisches Webdesign',
  },
  hero: {
    eyebrow: 'Website für Kliniken und Arztpraxen',
    title: 'Eine Website für Kliniken,',
    accent: 'informativ, wie es der CMR-Kodex verlangt.',
    lead: 'Medizinische Werbung dient in Rumänien ausschließlich der Information: welche Leistungen Sie anbieten, wer die Ärzte sind, wo und wann Sie arbeiten. Eine gute Klinik-Website macht genau das, sehr klar, und führt Patienten zu einem Termin, ohne in einem Formular nach Gesundheitsdaten zu fragen.',
    facts: [
      {
        value: planByName('Business', 'de').price,
        label: 'komplette Website mit 5–8 Seiten, Paket Business',
      },
      { value: '0', label: 'Superlative, Vergleiche oder Erfolgsgarantien' },
      { value: '3 Raten', label: 'ohne Zinsen und ohne Bank' },
    ],
    visual: 'build',
    primary: { label: 'Kostenloses Angebot anfragen', message: MESSAGE },
    secondary: { label: 'Preise ansehen', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Was sie enthält',
      title: { main: 'Alles, was eine medizinische Website', accent: 'sagen darf.' },
      text: 'Die Liste unten folgt den Inhalten, die Art. 42 des CMR-Kodex (der rumänischen Ärztekammer) erlaubt.',
      items: [
        {
          tag: 'Fachbereiche',
          title: 'Eine Seite pro Fachbereich',
          text: 'Kardiologie, Pädiatrie, Gynäkologie, Labor: welche zugelassenen Leistungen die Klinik jeweils anbietet. So erscheinen Sie bei „Kardiologe Hermannstadt“, nicht nur beim Namen der Klinik.',
        },
        {
          tag: 'Ärzte',
          title: 'Die Ärzte, mit überprüfbaren Fakten',
          text: 'Fachrichtung, Kompetenzen, berufliche Stufe, Titel und Lebenslauf. Kein „der Beste“, kein „führend“.',
        },
        {
          title: 'Preise und CAS',
          text: 'Die Preisliste für Konsultationen und Untersuchungen und was über den Vertrag mit der staatlichen Krankenkasse (CAS) läuft.',
        },
        {
          title: 'Vorbereitung auf Untersuchungen',
          text: 'Was Patienten vor einer Blutuntersuchung oder einem Ultraschall tun. Gesundheitsinformationen, vom Kodex erlaubt und bei Google gesucht.',
        },
        {
          title: 'Sprechzeiten, Adresse, Parken',
          text: 'Die Zeiten für jeden Fachbereich, die Karte, die Anfahrt und alle Kontaktwege.',
        },
        {
          tag: 'Termine',
          title: 'Termine mit einem Tipp',
          text: 'Telefon und WhatsApp auf jeder Seite. Ein Terminsystem mit Kalender wird an das angebunden, was die Klinik schon nutzt, und separat angeboten.',
        },
      ],
    },
    {
      type: 'callout',
      eyebrow: 'Der CMR-Kodex',
      title: { main: 'Was nicht', accent: 'auf der Website einer Klinik steht.' },
      paragraphs: [
        'Der Kodex der ärztlichen Berufsethik (Art. 42) verbietet in der medizinischen Werbung vergleichende, herabsetzende oder superlativische Aussagen und Erfolgsversprechen; Garantien zum Ergebnis eines medizinischen Eingriffs sind ein Disziplinarvergehen (Art. 49). Ärzte verbinden ihr Bild nicht mit Preisnachlässen oder anderen materiellen Vorteilen.',
        'Die Website darf keine Werbung für Arzneimittel, Medizinprodukte, Nahrungsergänzungsmittel oder Kosmetika machen und keine Werbelinks dorthin enthalten (Art. 45). Fotos und Videos mit Patienten stammen nur aus eigenen Fällen, mit ihrer Zustimmung.',
      ],
      link: {
        label: 'CMR-Kodex der ärztlichen Berufsethik, April 2026 (PDF, Rumänisch)',
        href: CMR,
      },
    },
    {
      type: 'compare',
      eyebrow: 'Patientendaten',
      title: {
        main: 'Gesundheitsdaten:',
        accent: 'so wenig wie möglich, so geschützt wie möglich.',
      },
      text: 'Gesundheitsdaten sind in der DSGVO eine besondere Kategorie (Art. 9). Am sichersten ist es, sie gar nicht über die Website zu erheben.',
      bad: {
        title: 'Was wir oft sehen',
        items: [
          'Ein Formular „Beschreiben Sie Ihre Symptome“, das an irgendeine E-Mail-Adresse geht',
          'Das Werbe-Pixel auf der Terminseite',
          'Patientenfotos ohne schriftliche Zustimmung',
          'Eine Datenschutzerklärung, von einer anderen Firma kopiert',
        ],
      },
      good: {
        title: 'Wie wir es machen',
        items: [
          'Das Formular fragt nur nach Name, Telefon und Fachbereich',
          'Keine Werbe-Pixel auf den Terminseiten',
          'Bilder nur aus eigenen Fällen, mit Zustimmung des Patienten',
          'Eine Datenschutzerklärung für das, was die Website wirklich erhebt',
        ],
      },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Preise',
      title: { main: 'Websites,', accent: 'von Grund auf programmiert.' },
      text: 'Business für eine Klinik mit einigen Fachbereichen und einer Seite für jeden, Premium für viele Fachbereiche, mehrere Standorte oder eine englische Version.',
      plans: plansOf('site-uri', ['Start', 'Business', 'Premium'], 'de'),
      split: true,
      link: pricesLink('de'),
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Was Kliniken', accent: 'uns fragen.' },
      items: [
        {
          q: 'Dürfen wir online werben?',
          a: 'Der CMR-Kodex erlaubt Online-Werbung (Art. 43 und 48), mit präzisen, leicht überprüfbaren Angaben, die Patienten nicht in die Irre führen. Wir schreiben sie nach denselben Regeln wie die Website, und Sie prüfen sie vor dem Start.',
        },
        {
          q: 'Dürfen wir Patientenbewertungen zeigen?',
          a: 'Echte Google-Bewertungen können angezeigt werden, ohne nur die lobenden Stellen herauszupicken und ohne Gesundheitsdaten. Wir schreiben und kaufen keine Bewertungen.',
        },
        {
          q: 'Können wir über die Website Online-Konsultationen anbieten?',
          a: 'Der CMR-Kodex verbietet Konsultationen über das Internet, außer gesetzlich geregelten (Art. 42). Die Website kann einen Termin buchen, ihn aber nicht ersetzen.',
        },
        {
          q: 'Wir haben schon eine Website. Lohnt sich ein Neubau?',
          a: 'Wir prüfen sie kostenlos: Tempo auf dem Handy, Gliederung nach Fachbereichen und ob die Texte dem Kodex entsprechen. Manchmal reichen ein paar neue Seiten, manchmal lohnt sich ein Neubau.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Mehr Patienten,', accent: 'aus lokalen Suchen.' },
      services: ['web-design', 'vizibil-local', 'mentenanta'],
      niches: ['stomatologic', 'multilingv', 'refacere-site'],
      guidesTitle: 'Hilfreiche Ratgeber',
      guides: [
        {
          label: 'DSGVO für eine kleine Website: was Pflicht ist',
          href: '/gdpr-site-mic-ce-esti-obligat-sa-ai/',
        },
        {
          label: 'Google-Bewertungen richtig erbitten',
          href: '/recenzii-google-cum-le-ceri-sibiu/',
        },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'de'),
};
