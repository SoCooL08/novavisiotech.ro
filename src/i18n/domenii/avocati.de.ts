/** /de/website-anwaltskanzlei/: die deutsche Version von /creare-site-avocat/. */
import { pageHref } from '../config';
import { planByName, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { pricesLink, quoteCta } from './shared';

const MESSAGE = 'Hallo! Ich bin Anwalt und hätte gern eine Website für meine Kanzlei.';
const UNBR =
  'https://www.unbr.ro/wp-content/uploads/2025/05/01_08_Anexa-08_Decizie-interpretativa-125-2024_publicitate.pdf';

export const avocatiDe: BlockPage = {
  meta: {
    title: 'Website für Anwälte, nach den UNBR-Regeln | Nova Visio Tech',
    description:
      'Eine Website für eine Kanzlei: Rechtsgebiete, diskreter Kontakt, Domain und Werbung nach dem Berufsstatut und der Entscheidung UNBR 125/2024.',
  },
  crumbs: [
    { label: 'Leistungen', href: pageHref('web-design', 'de') },
    { label: 'Website für Anwälte', href: pageHref('avocati', 'de') },
  ],
  service: { name: 'Website-Erstellung für Anwaltskanzleien', type: 'Webdesign' },
  hero: {
    eyebrow: 'Website für Anwälte und Kanzleien',
    title: 'Eine Website für Anwälte,',
    accent: 'sachlich, klar und nach den Regeln des Berufsstands.',
    lead: 'Wer einen Anwalt sucht, will schnell drei Dinge wissen: ob Sie sein Problem bearbeiten, wer Sie sind und wie er zu einem Gespräch kommt. Die Website beantwortet alle drei, ohne Superlative und ohne Versprechen, denn Anwaltswerbung hat in Rumänien Regeln, die im Gesetz und im Berufsstatut stehen.',
    facts: [
      { value: planByName('Start', 'de').price, label: 'Unternehmenswebsite, Paket Start' },
      { value: '0', label: 'Vergleiche mit anderen Anwälten oder Erfolgsversprechen' },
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
      title: { main: 'Was ein Mandant sucht,', accent: 'bevor er anruft.' },
      items: [
        {
          tag: 'Rechtsgebiete',
          title: 'Die Rechtsgebiete, verständlich erklärt',
          text: 'Je eine Seite für Familienrecht, Erbrecht, Arbeitsrecht oder Handelsstreitigkeiten: welche Fälle Sie abdecken und wie die Zusammenarbeit abläuft. So findet Sie, wer genau sein Problem sucht.',
        },
        {
          title: 'Wer Sie sind',
          text: 'Ihre Ausbildung, Ihre Anwaltskammer, die Sprachen, in denen Sie arbeiten. Überprüfbare Fakten, keine Adjektive.',
        },
        {
          title: 'Diskreter Kontakt',
          text: 'Das Formular fragt nur nach Name, Telefon und Rechtsgebiet, nicht nach Details des Falls. Der Rest wird in der Beratung besprochen.',
        },
        {
          title: 'Wo und wann',
          text: 'Adresse der Kanzlei, Sprechzeiten, Karte und wie man einen Beratungstermin vereinbart.',
        },
        {
          tag: 'Artikel',
          title: 'Artikel, die die Schritte erklären',
          text: 'Welche Unterlagen ein Erbfall braucht, wie eine Scheidung beim Notar oder vor Gericht abläuft. Sie beantworten die Suchen, bei denen sich Menschen noch informieren.',
        },
      ],
    },
    {
      type: 'callout',
      eyebrow: 'Die Regeln des Berufsstands',
      title: { main: 'Was wir nicht', accent: 'auf die Website eines Anwalts schreiben.' },
      paragraphs: [
        'Das Statut des Anwaltsberufs (Art. 243¹) verlangt, dass alles, was Sie veröffentlichen, auch online, transparent, wahrheitsgemäß und fair ist und weder vergleichend mit anderen Berufsträgern noch mehrdeutig oder irreführend. Deshalb steht auf der Website weder „der beste Anwalt in Hermannstadt“ noch eine Quote gewonnener Prozesse oder ein Erfolgsversprechen.',
        'Die Auslegungsentscheidung UNBR Nr. 125/2024 fügt zwei Regeln hinzu, die direkt die Website betreffen: Der Domainname darf allgemeine Begriffe nur zusammen mit dem Namen der Kanzlei oder ihren Initialen verwenden (also nicht „scheidungsanwalt.ro“), und Werbung in Suchmaschinen und sozialen Netzwerken darf sich nicht nur auf allgemeine Begriffe stützen, ohne den Kanzleinamen.',
      ],
      link: { label: 'Entscheidung UNBR 125/2024 lesen (PDF, Rumänisch)', href: UNBR },
    },
    {
      type: 'steps',
      eyebrow: 'Google',
      title: { main: 'So erscheinen Sie bei Google,', accent: 'im Rahmen der Regeln.' },
      steps: [
        {
          title: 'Eine Domain mit Ihrem Namen',
          text: 'Z. B. „popescu-avocat.ro“. Wir wählen von Anfang an eine Domain, die Sie nicht wechseln müssen.',
        },
        {
          title: 'Seiten pro Rechtsgebiet',
          text: 'Google zeigt die Seite zum Erbrecht dem, der „Anwalt Erbrecht Hermannstadt“ sucht, ohne dass Sie den Begriff im Namen führen.',
        },
        {
          title: 'Ihr Google-Profil',
          text: 'Die richtige Kategorie, Sprechzeiten, Adresse. Die Bewertungen der Mandanten bleiben ihre: Wir schreiben sie nicht und kaufen sie nicht.',
        },
        {
          title: 'Anzeigen mit dem Kanzleinamen',
          text: 'Wenn Sie Google Ads wollen, tragen die Anzeigen den Namen der Kanzlei, nicht nur „Scheidungsanwalt“. Wir prüfen sie vor dem Start mit Ihnen.',
        },
      ],
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Preise',
      title: { main: 'Websites,', accent: 'von Grund auf programmiert.' },
      text: 'Start für einen Anwalt mit 2–3 Rechtsgebieten, Business für eine Kanzlei mit mehreren Anwälten, einer Seite pro Rechtsgebiet und Artikeln.',
      plans: plansOf('site-uri', ['Start', 'Business', 'Premium'], 'de'),
      split: true,
      link: pricesLink('de'),
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Was Anwälte', accent: 'uns fragen.' },
      items: [
        {
          q: 'Darf ich als Anwalt bei Google werben?',
          a: 'Das Gesetz erlaubt Werbung, sofern sie sachlich ist und der Wahrheit entspricht (Gesetz 51/1995, Art. 47). Nach der Entscheidung UNBR 125/2024 darf sich Suchmaschinenwerbung nicht nur auf allgemeine Begriffe stützen, ohne den Kanzleinamen. Klären Sie eine Kampagne vorher auch mit Ihrer Anwaltskammer ab.',
        },
        {
          q: 'Ich habe schon eine Domain wie „anwalt-stadt.ro“. Was tun?',
          a: 'Die Entscheidung UNBR 125/2024 sieht sie als mehrdeutig an. Wir ziehen die Website auf eine Domain mit dem Kanzleinamen um und setzen eine 301-Weiterleitung von der alten, damit Sie bestehende Links nicht verlieren.',
        },
        {
          q: 'Darf ich Mandantennamen oder gewonnene Fälle veröffentlichen?',
          a: 'Schweigepflicht und Werberegeln machen das zu riskantem Terrain. Auf den Websites, die wir bauen, stehen keine Mandantennamen, keine Quoten gewonnener Prozesse und keine erfundenen Bewertungen.',
        },
        {
          q: 'Kann ich die Artikel selbst ändern?',
          a: 'Ja. Beim Paket Business bekommen Sie ein CMS, in dem Sie Artikel schreiben und veröffentlichen, plus eine Video-Einweisung.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Mehr Mandanten,', accent: 'aus der Suche.' },
      services: ['web-design', 'vizibil-local', 'google-ads'],
      niches: ['refacere-site', 'multilingv', 'judetul-sibiu'],
      guidesTitle: 'Hilfreiche Ratgeber',
      guides: [
        {
          label: 'DSGVO für eine kleine Website: was Pflicht ist',
          href: '/gdpr-site-mic-ce-esti-obligat-sa-ai/',
        },
        {
          label: 'Warum Sie nicht auf der ersten Google-Seite sind',
          href: '/de-ce-nu-apari-pe-prima-pagina-google-sibiu/',
        },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'de'),
};
