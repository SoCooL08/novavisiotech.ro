/** /de/website-relaunch/: die deutsche Version von /refacere-site/. */
import { pageHref } from '../config';
import type { BlockPage } from '../types';
import { auditCta } from '../domenii/shared';
import { linkIn, planByName, plansOf } from './shared';

const MESSAGE = 'Hallo! Ich möchte meine Website neu machen lassen. Die Adresse ist: ';

const start = planByName('Start', 'de');

export const refacereSiteDe: BlockPage = {
  meta: {
    title: 'Website-Relaunch und Umzug von WordPress | Nova Visio Tech',
    description: `Website-Relaunch und Umzug von WordPress auf Code, mit den alten Adressen und 301-Weiterleitungen. Unsere eigene Website: PageSpeed 83 → 99. Ab ${start.price}.`,
  },
  crumbs: [
    { label: 'Leistungen', href: pageHref('web-design', 'de') },
    { label: 'Website-Relaunch', href: pageHref('refacere-site', 'de') },
  ],
  service: { name: 'Website-Relaunch und Umzug', type: 'Website-Redesign' },
  hero: {
    eyebrow: 'Website-Relaunch · Redesign',
    title: 'Website-Relaunch und Umzug von WordPress,',
    accent: 'ohne Google zu verlieren.',
    lead: 'Eine neue Website fängt bei Google nicht bei null an, wenn Sie sie richtig umziehen. Wir behalten die Adressen, die Besuche bringen, setzen eine 301-Weiterleitung auf die, die sich ändern, und prüfen in der Search Console, dass Google den Umzug verstanden hat. Bei unserer eigenen Website haben wir das am 19. Oktober 2026 gemacht.',
    facts: [
      { value: '37', label: 'alte Adressen beim Umzug unserer Website behalten' },
      { value: '83 → 99', label: 'PageSpeed auf dem Handy, vorher und nachher' },
      { value: start.price, label: 'neue Website mit 1–3 Seiten, Paket Start' },
    ],
    visual: 'build',
    primary: { label: 'Gratis-Analyse anfragen', message: MESSAGE },
    secondary: { label: 'Aktuelle Website testen', href: pageHref('viteza', 'de') },
  },
  blocks: [
    {
      type: 'story',
      eyebrow: 'Was verloren geht',
      title: { main: 'Was bei einem hastigen Umzug', accent: 'verloren geht.' },
      text: 'Die neue Website sieht besser aus, aber nach einem Monat klingelt das Telefon seltener. Meist aus einem dieser Gründe.',
      items: [
        {
          tag: 'Adressen',
          title: 'Alte Seiten zeigen den Fehler 404',
          text: 'Google hatte sie in den Ergebnissen, Menschen hatten sie als Lesezeichen. Ohne Weiterleitung nimmt Google sie aus der Suche, und ihre Besuche gehen verloren.',
        },
        {
          tag: 'Titel',
          title: 'Titel und Beschreibungen verschwinden',
          text: 'Die Texte aus Yoast oder einem anderen SEO-Plugin wandern nicht von selbst in die neue Website. Ohne sie wählt Google selbst, was angezeigt wird.',
        },
        {
          tag: 'Links',
          title: 'Links von anderen Websites führen ins Leere',
          text: 'Ein Artikel in der Lokalpresse oder ein Firmenverzeichnis, das Sie empfohlen hat, zeigt jetzt auf eine Seite, die es nicht mehr gibt.',
        },
        {
          tag: 'Formulare',
          title: 'Anfragen kommen nicht mehr an',
          text: 'Das neue Formular ist schön, schickt die E-Mails aber an eine falsche Adresse oder in den Spam. Sie merken es nach einem Monat Stille.',
        },
        {
          tag: 'Messung',
          title: 'Sie wissen nicht mehr, woher die Kunden kommen',
          text: 'Google Analytics, das Meta-Pixel und die Google-Ads-Conversions bleiben auf der alten Website. Die Werbung optimiert blind.',
        },
      ],
    },
    {
      type: 'steps',
      eyebrow: 'Wie wir umziehen',
      title: { main: 'Vier Schritte,', accent: 'die alte Website bleibt bis zum Ende online.' },
      steps: [
        {
          title: 'Die Bestandsaufnahme',
          text: 'Alle Adressen aus der Sitemap und der Search Console, dazu die Seiten mit Links von anderen Websites. Wir notieren Titel und Beschreibung jeder Seite.',
        },
        {
          title: 'Die Weiterleitungskarte',
          text: 'Jede alte Adresse bleibt gleich oder bekommt eine 301-Weiterleitung auf die neue Seite, die sie ersetzt. Nichts endet in einem 404.',
        },
        {
          title: 'Wir bauen auf einer Testadresse',
          text: 'Die neue Website liegt auf einer eigenen Adresse, vor Google verborgen, bis Sie sie freigeben. Wir testen Formular, WhatsApp und Messung.',
        },
        {
          title: 'Umzug und Kontrolle',
          text: 'Die Domain wechselt auf die neue Website, die Sitemap wird erneut in der Search Console eingereicht, und in den folgenden Wochen beobachten wir Fehler und Positionen.',
        },
      ],
    },
    {
      type: 'callout',
      eyebrow: 'Fallstudie: wir selbst',
      title: { main: 'novavisiotech.ro,', accent: 'von WordPress auf Code.' },
      paragraphs: [
        'Am 19. Oktober 2026 haben wir die Website der Agentur von WordPress und Elementor auf eine programmierte Website umgezogen, gehostet bei Cloudflare. Alle 37 alten Adressen antworten wie vorher, auch die 20 Artikel; RSS-Feed, Kategorien und alte Autorenseiten leiten auf ihre Entsprechung weiter.',
        'Die neue Sitemap war noch am selben Abend in der Search Console. Der PageSpeed-Wert auf dem Handy stieg von 83 auf 99, und die Firmen-E-Mail lief ohne Unterbrechung: Bei einem Website-Umzug fassen wir die E-Mail-Einträge im DNS nicht an.',
      ],
      link: { label: 'Wie schnell ist Ihre Website?', href: pageHref('viteza', 'de') },
    },
    {
      type: 'compare',
      eyebrow: 'Reparieren oder neu bauen',
      title: { main: 'Wenn Reparaturen', accent: 'nicht mehr reichen.' },
      text: 'Nicht jede langsame Website muss neu gebaut werden. Manchmal reichen komprimierte Bilder und ein paar entfernte Plugins. Die Zeichen unten sagen, dass die Reparaturen an ihre Grenze gekommen sind.',
      bad: {
        title: 'Zeichen, dass es Zeit ist',
        items: [
          'PageSpeed-Wert unter 50 auf dem Handy (Googles roter Bereich), obwohl die Bilder schon optimiert sind',
          'Dutzende Plugins, und jedes Update macht etwas anderes kaputt',
          'Sie können keinen Preis ändern, ohne jemanden anzurufen',
          'Auf dem Handy ist der Text klein und die Buttons überlappen sich',
          'Das Theme bekommt keine Updates mehr vom Autor',
        ],
      },
      good: {
        title: 'Was Sie nach dem Relaunch bekommen',
        items: [
          'Eine programmierte Website, ohne Theme und ohne Plugins zum Aktualisieren',
          'Alte Adressen behalten oder per 301 weitergeleitet',
          'Die Titel und Texte, die Besuche brachten, behalten und verbessert',
          'Formular und WhatsApp vor dem Umzug getestet',
          'Analytics, Pixel und Conversions ab dem ersten Tag umgezogen',
        ],
      },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Preise',
      title: { main: 'Ein Relaunch kostet', accent: 'so viel wie eine neue Website.' },
      text: 'Der Preis ist der einer neuen Website derselben Größe. Die Bestandsaufnahme der Adressen und die Weiterleitungen gehören zur Arbeit.',
      plans: plansOf('site-uri', ['Start', 'Business', 'Premium'], 'de'),
      split: true,
      footnote:
        'Sie haben einen Shop umzuziehen? Für Shops nutzen wir Shopify oder WooCommerce; Produkte, Kunden und Bestellungen ziehen mit dem Export der Plattform um.',
      link: linkIn('prices', 'de'),
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Was man uns', accent: 'vor dem Umzug fragt.' },
      items: [
        {
          q: 'Verliere ich meine Google-Positionen?',
          a: 'Google empfiehlt beim Umzug einer Website permanente Weiterleitungen (301), und genau das machen wir. In den ersten Wochen können die Positionen schwanken, während Google die Seiten neu liest; deshalb beobachten wir nach dem Umzug die Search Console.',
        },
        {
          q: 'Wie lange ist die Website offline?',
          a: 'Gar nicht. Die neue Website entsteht auf einer Testadresse, und beim Umzug ändert sich nur, wohin die Domain zeigt. Besucher sehen die alte Website bis zu der Minute, in der sie die neue sehen.',
        },
        {
          q: 'Behalte ich meine Domain und meine E-Mail?',
          a: 'Ja. Die Domain bleibt Ihr Eigentum, und die E-Mail wird nicht angefasst: Wir ziehen nur die Website um, nicht die E-Mail-Einträge.',
        },
        {
          q: 'Behalten Sie die aktuellen Texte?',
          a: 'Wir behalten, was Besuche bringt (die Search Console zeigt genau, welche Seiten), und schreiben neu, was veraltet oder unklar ist. Sie geben die neuen Texte vor dem Start frei.',
        },
        {
          q: 'Kann ich die neue Website selbst bearbeiten?',
          a: 'Ja, beim Paket Business bekommen Sie ein CMS, in dem Sie Texte und Fotos ändern, plus eine Video-Einweisung. Bei den kleineren Paketen laufen Änderungen über die Stunden, die in der Wartung Partnerschaft oder Business+ enthalten sind.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Nach dem Umzug:', accent: 'was als Nächstes kommt.' },
      services: ['web-design', 'mentenanta', 'vizibil-local'],
      niches: ['optimizare-seo', 'multilingv', 'woocommerce', 'shopify'],
      guidesTitle: 'Hilfreiche Ratgeber',
      guides: [
        {
          label: 'Website umziehen, ohne Positionen zu verlieren',
          href: '/cum-muti-un-site-fara-sa-pierzi-pozitiile/',
        },
        { label: 'WordPress oder programmierte Website?', href: '/wordpress-sau-site-codat/' },
        { label: 'Warum Ihre Website langsam ist', href: '/de-ce-site-ul-tau-este-lent/' },
        {
          label: 'Die ersten 30 Tage nach dem Start',
          href: '/primele-30-de-zile-dupa-lansarea-site-ului/',
        },
        { label: 'Wartung: warum sie kein Extra ist', href: '/mentenanta-site-de-ce-conteaza/' },
      ],
    },
  ],
  cta: auditCta(MESSAGE, 'de'),
};
