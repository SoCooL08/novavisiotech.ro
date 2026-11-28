/** /de/mehrsprachige-website/: die deutsche Version von /creare-site-multilingv/. */
import { pageHref } from '../config';
import type { BlockPage } from '../types';
import { quoteCta } from '../domenii/shared';
import { linkIn, plansOf } from './shared';

const MESSAGE = 'Hallo! Ich möchte eine Website in mehreren Sprachen: ';

export const multilingvDe: BlockPage = {
  meta: {
    title: 'Mehrsprachige Website: RO, EN, DE | Nova Visio Tech',
    description:
      'Eine Website auf Rumänisch, Englisch und Deutsch, mit einer Adresse pro Sprache und hreflang, damit Google jedem seine Version zeigt. Im Premium enthalten.',
  },
  crumbs: [
    { label: 'Leistungen', href: pageHref('web-design', 'de') },
    { label: 'Mehrsprachige Website', href: pageHref('multilingv', 'de') },
  ],
  service: { name: 'Mehrsprachige Website erstellen', type: 'Webdesign' },
  hero: {
    eyebrow: 'Mehrsprachige Website · RO / EN / DE',
    title: 'Eine mehrsprachige Website,',
    accent: 'die Google in jeder Sprache versteht.',
    lead: 'Ein automatischer Übersetzungsbutton bringt Ihnen keine Kunden aus Deutschland. Eine mehrsprachige Website hat eine Adresse pro Sprache, Texte für die Leser dort und die Signale, die Google sagen, welche Version es wem zeigen soll. Genau so haben wir unsere eigene Website gebaut, auf Rumänisch, Englisch und Deutsch.',
    facts: [
      { value: '3 Sprachen', label: 'auf unserer Website: Rumänisch, Englisch, Deutsch' },
      { value: '1 Adresse', label: 'für jede Seite, in jeder Sprache' },
      { value: '0', label: 'automatische Weiterleitungen nach Land' },
    ],
    visual: 'search',
    primary: { label: 'Kostenloses Angebot anfragen', message: MESSAGE },
    secondary: { label: 'Preise ansehen', href: '#preturi' },
  },
  blocks: [
    {
      type: 'story',
      eyebrow: 'Wie man es richtig macht',
      title: { main: 'Was eine Website', accent: 'wirklich mehrsprachig macht.' },
      items: [
        {
          tag: 'Adressen',
          title: 'Eine Adresse pro Sprache',
          text: 'novavisiotech.ro/en/ und /de/, nicht dieselbe Adresse mit per JavaScript ausgetauschtem Text. Google indexiert jede Version einzeln und kann sie im richtigen Land zeigen.',
        },
        {
          tag: 'hreflang',
          title: 'Die Seiten kennen einander',
          text: 'Über hreflang sagt jede Seite, welche Versionen sie in den anderen Sprachen hat. Wer auf Deutsch sucht, sieht Sie auf Deutsch, nicht auf Rumänisch.',
        },
        {
          tag: 'Keine Weiterleitung',
          title: 'Die Sprache vorschlagen, nicht aufzwingen',
          text: 'Google rät von automatischen Weiterleitungen nach IP ab: Sein Crawler kommt meist aus den USA und würde nur Englisch sehen. Wir zeigen ein dezentes Banner mit der passenden Sprache, und die Wahl des Besuchers wird gespeichert.',
        },
        {
          tag: 'Texte',
          title: 'Angepasst, nicht Wort für Wort übersetzt',
          text: 'Ein deutscher Tourist sucht nach „Hermannstadt“, nicht nach „Sibiu“. Preise, Einheiten und Beispiele werden für den Leser dort geschrieben.',
        },
        {
          tag: 'Details',
          title: 'Alles, was man sieht, in der eigenen Sprache',
          text: 'Das Menü, die Buttons, die vorausgefüllte WhatsApp-Nachricht, die Fehler im Formular, die 404-Seite. Nicht nur der Haupttext.',
        },
      ],
    },
    {
      type: 'bento',
      eyebrow: 'Wer es braucht',
      title: { main: 'Wer von einer', accent: 'zweiten Sprache profitiert.' },
      items: [
        {
          tag: 'Tourismus',
          title: 'Pensionen, Hotels, Restaurants',
          text: 'Hermannstadt und die Mărginimea empfangen Touristen aus Deutschland, Österreich und ganz Europa. Eine englische oder deutsche Version bringt Direktbuchungen, ohne die Provision der Plattformen.',
        },
        {
          title: 'Exportierende Firmen',
          text: 'Hersteller und Lieferanten mit Kunden in Deutschland oder Österreich: Der Einkäufer prüft die Website, bevor er ein Angebot anfragt.',
        },
        {
          title: 'Kliniken und Praxen',
          text: 'Patienten aus der Diaspora oder Ausländer, die in der Stadt leben.',
        },
        {
          tag: 'IT',
          title: 'Start-ups und IT-Firmen',
          text: 'Die Kunden sind von Anfang an international, also ist Englisch die Hauptversion.',
        },
      ],
    },
    {
      type: 'proof',
      eyebrow: 'Echte Beispiele',
      title: { main: 'Websites in mehreren Sprachen,', accent: 'schon online.' },
      text: 'Maison Ducil, eine Schule für Wimpernverlängerung in Bangkok, hat ihre Website auf Thai und Englisch. Sofiaman verkauft auf Rumänisch und Englisch, mit Auswahl von Land und Währung.',
      clients: ['maisonducil', 'sofiaman'],
      internal: true,
      link: linkIn('portfolio', 'de'),
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Preise',
      title: { main: 'Mehrsprachig,', accent: 'im Premium enthalten.' },
      text: 'Premium enthält die Versionen auf Rumänisch, Englisch und Deutsch. Für eine kleinere Website mit einer zweiten Sprache machen wir Ihnen ein eigenes Angebot.',
      plans: plansOf('site-uri', ['Business', 'Premium'], 'de'),
      split: true,
      footnote:
        'Wer die Texte übersetzt (Sie, ein Übersetzer oder wir), legen wir im Angebot fest. Bei Shopify-Shops werden Sprachen und Währungen in der Plattform hinzugefügt.',
      link: linkIn('prices', 'de'),
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Was man uns', accent: 'zu Sprachen fragt.' },
      items: [
        {
          q: 'Reicht nicht Google Translate auf der Website?',
          a: 'Für den Besucher vielleicht, für Google nicht: Text, der im Browser automatisch übersetzt wird, wird nicht indexiert, also erscheinen Sie nicht in Suchen in anderen Sprachen. Und eine maschinelle Übersetzung merkt man, besonders auf Deutsch.',
        },
        {
          q: 'Müssen alle Seiten übersetzt werden?',
          a: 'Nein. Sie können mit den Seiten anfangen, die für ausländische Kunden zählen (Leistungen, Preise, Kontakt), und den Rest nach und nach ergänzen. Auf unserer Website wurde zuerst die Startseite übersetzt.',
        },
        {
          q: 'Kann ich für jedes Land eine eigene Domain haben?',
          a: 'Das geht (.de, .at), aber für eine kleine Firma empfehlen wir dieselbe Domain mit /en/ und /de/: So bleibt die ganze Autorität bei Google bei einer einzigen Website.',
        },
        {
          q: 'Wie ändere ich die Texte in jeder Sprache?',
          a: 'Im CMS der Website, in dem jede Sprache ihre eigenen Texte hat, getrennt. Sie ändern den deutschen Text, ohne die rumänische Version anzufassen.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Kunden auch', accent: 'aus dem Ausland.' },
      services: ['web-design', 'google-ads', 'magazin'],
      niches: ['pensiune', 'productie', 'shopify'],
      guidesTitle: 'Hilfreiche Ratgeber',
      guides: [
        { label: 'Was eine Website in Rumänien kostet', href: '/cat-costa-un-site-in-romania/' },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'de'),
};
