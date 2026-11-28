/** /de/website-startup/: die deutsche Version von /creare-site-startup/. */
import { pageHref } from '../config';
import { planByName, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { pricesLink, quoteCta } from './shared';

const MESSAGE = 'Hallo! Ich arbeite an einem Start-up und brauche eine Website / Landingpage für ';

export const startupDe: BlockPage = {
  meta: {
    title: 'Website für Start-ups und Apps | Nova Visio Tech',
    description:
      'Eine Website für ein Start-up oder eine SaaS-App: Validierungs-Landingpage mit Warteliste, englische Version, Preise, Dokumentation und technisches SEO.',
  },
  crumbs: [
    { label: 'Leistungen', href: pageHref('web-design', 'de') },
    { label: 'Website für Start-ups', href: pageHref('startup', 'de') },
  ],
  service: { name: 'Website-Erstellung für Start-ups und Apps', type: 'Webdesign' },
  hero: {
    eyebrow: 'Website für Start-ups, Apps und SaaS',
    title: 'Eine Start-up-Website,',
    accent: 'die mit dem Produkt wächst.',
    lead: 'Am Anfang brauchen Sie eine Seite, die klar sagt, was Sie lösen, und E-Mail-Adressen sammelt. Sechs Monate später brauchen Sie Preise, Dokumentation, einen Blog und eine englische Version. Wir bauen von Anfang an auf einer Basis, die all das aufnehmen kann, ohne die Website bei jeder Finanzierungsrunde neu zu bauen.',
    facts: [
      {
        value: planByName('Landing', 'de').price.replace(/^ab\s+/, ''),
        label: 'Validierungs-Landingpage',
      },
      { value: '99', label: 'PageSpeed auf dem Handy, auf unserer Website, mit demselben Stack' },
      { value: '5 Tage', label: 'Werktage für eine Landingpage' },
    ],
    visual: 'build',
    primary: { label: 'Kostenloses Angebot anfragen', message: MESSAGE },
    secondary: { label: 'Zur Landingpage', href: pageHref('landing-page', 'de') },
  },
  blocks: [
    {
      type: 'steps',
      eyebrow: 'In Etappen',
      title: { main: 'Die Website,', accent: 'im Tempo des Start-ups.' },
      steps: [
        {
          tag: 'Validierung',
          title: 'Landingpage mit Warteliste',
          text: 'Das Problem, die Lösung, für wen es ist, ein E-Mail-Formular. Sie sehen, ob die Leute das Produkt wirklich wollen, bevor Sie alles bauen.',
        },
        {
          tag: 'Start',
          title: 'Website mit Preisen und Funktionen',
          text: 'Die Preisseite, eine Seite pro wichtiger Funktion, häufige Fragen, der Link zur App.',
        },
        {
          tag: 'Wachstum',
          title: 'Blog, Dokumentation, Sprachen',
          text: 'Artikel für die Suchen Ihrer Kunden, Dokumentation für Nutzer, die englische Version (oder umgekehrt, Rumänisch für den lokalen Markt).',
        },
      ],
    },
    {
      type: 'bento',
      eyebrow: 'Was zählt',
      title: { main: 'Was den Unterschied macht', accent: 'für ein neues Produkt.' },
      items: [
        {
          tag: 'Tempo',
          title: 'Schnell ab dem ersten Tag',
          text: 'Astro, ohne unnötiges JavaScript, gehostet bei Cloudflare. Mit diesem Stack hat unsere eigene Website 99 auf dem Handy bei PageSpeed.',
        },
        {
          tag: 'SEO',
          title: 'Technisches SEO von Anfang an',
          text: 'Saubere Adressen, Sitemap, strukturierte Daten, Titel auf jeder Seite. Sie reparieren es nicht erst, wenn Sie schon Traffic zu verlieren haben.',
        },
        {
          tag: 'Messung',
          title: 'Die Ereignisse, die zählen',
          text: 'Anmeldungen, Klicks auf „Kostenlos testen“, Besuche auf der Preisseite. Analytics und Pixel im Paket Business installiert.',
        },
        {
          title: 'Die Verbindung zur App',
          text: 'Die Buttons führen zu Ihrer App (app.ihredomain.de), mit erhaltenen Kampagnenparametern.',
        },
        {
          title: 'Englisch von Anfang an',
          text: 'Wenn der Markt international ist, ist Englisch die Hauptversion, mit korrektem hreflang für Rumänisch.',
        },
      ],
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Preise',
      title: { main: 'Klein anfangen,', accent: 'wachsen ohne Neubau.' },
      text: 'Landing für die Validierung, Business für den Start, Premium für mehrere Sprachen und Sonderfunktionen.',
      plans: plansOf('site-uri', ['Landing', 'Business', 'Premium'], 'de'),
      split: true,
      link: pricesLink('de'),
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Was Gründer', accent: 'uns fragen.' },
      items: [
        {
          q: 'Kann ich eine Landingpage nicht selbst mit einem Baukasten machen?',
          a: 'Können Sie, und für einen Test von einer Woche ist das eine gute Idee. Der Unterschied zeigt sich, wenn Sie Tempo auf dem Handy, SEO und eine Website wollen, die wächst, ohne die Plattform zu wechseln.',
        },
        {
          q: 'Bauen Sie auch die App?',
          a: 'Die App selbst ist nicht Teil unserer Pakete: Sie bleibt bei Ihrem Team, und die Website verweist auf sie. Kleinere Funktionen auf der Website (ein Rechner, ein erweitertes Formular) gehören zu Premium, als Sonderfunktionen.',
        },
        {
          q: 'Kann ich die Texte oft ändern, nach jedem Test?',
          a: 'Ja. Bei Business bekommen Sie das CMS und ändern Überschriften, Texte und Preise selbst.',
        },
        {
          q: 'Machen Sie auch Werbung zum Start?',
          a: 'Ja, Google Ads und Meta Ads, mit Conversion-Tracking. Das Werbebudget wird separat bezahlt, direkt an Google oder Meta.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Von der Validierung', accent: 'zu den ersten Kunden.' },
      services: ['web-design', 'google-ads', 'meta-ads'],
      niches: ['landing-page', 'multilingv', 'optimizare-seo'],
      guidesTitle: 'Hilfreiche Ratgeber',
      guides: [
        { label: 'SEO-Ratgeber für Start-ups: die ersten 90 Tage', href: '/ghid-seo-startup/' },
        {
          label: 'Landingpage oder Unternehmenswebsite?',
          href: '/landing-page-sau-site-de-prezentare/',
        },
        {
          label: 'Website oder Google Ads: womit anfangen',
          href: '/site-sau-google-ads-cu-ce-incepi/',
        },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'de'),
};
