/** /de/website-abo/: die deutsche Version von /site-web-abonament-lunar/. */
import { pageHref } from '../config';
import { euro } from '../format';
import type { BlockPage } from '../types';
import { monthlyPlans, quoteCta } from '../domenii/shared';
import { footnoteOf, planByName } from './shared';

const MESSAGE = 'Hallo! Mich interessiert die Website im Monatsabo. Meine Firma ist ';

/** „1.100 €” / „ab 449 €” → 1100 / 449 */
const eur = (text: string) => Number(text.replace(/[^\d]/g, ''));
const fmt = (n: number) => euro(n, 'de');

const lansare = planByName('Lansare', 'de');
const crestere = planByName('Creștere', 'de');
const scalare = planByName('Scalare', 'de');
const start = planByName('Start', 'de');
/** Die Einrichtungsgebühr steht in der Paketnotiz: „390 € Einrichtung · …” */
const setup = eur(lansare.note?.split('·')[0] ?? '');
if (!setup) throw new Error('Die Einrichtungsgebühr fehlt in der Notiz des Pakets (pricing.ts)');
const year = setup + 12 * eur(lansare.price);

export const abonamentDe: BlockPage = {
  meta: {
    title: `Website im Monatsabo, ab ${lansare.price} | Nova Visio Tech`,
    description: `Website, Wartung und Werbung in einem Monatsabo: ${fmt(setup)} Einrichtung, dann ab ${lansare.price}/Monat, 12 Monate Laufzeit. Die Website gehört am Ende Ihnen.`,
  },
  crumbs: [
    { label: 'Preise', href: pageHref('pricing', 'de') },
    { label: 'Website im Monatsabo', href: pageHref('abonament', 'de') },
  ],
  service: { name: 'Website im Monatsabonnement', type: 'Webdesign und Marketing' },
  hero: {
    eyebrow: 'Monatsabo · Website inklusive',
    title: 'Eine Website im Monatsabo:',
    accent: 'ohne Entwicklungskosten am Anfang.',
    lead: `Statt ${start.price} für eine Website und dann separat Wartung und Werbung zu bezahlen, zahlen Sie am Anfang ${fmt(setup)} und danach einen festen Monatsbetrag. Enthalten sind Website, Hosting, Wartung, monatliche Änderungen und die Betreuung der Werbung. Der Vertrag läuft 12 Monate, und die Website bleibt Ihr Eigentum.`,
    facts: [
      { value: fmt(setup), label: 'Einrichtung, einmalig' },
      { value: lansare.price, label: `im Monat, Paket ${lansare.name}` },
      { value: '12 Monate', label: 'Laufzeit, danach gehört die Website Ihnen' },
    ],
    visual: 'build',
    primary: { label: 'Kostenloses Angebot anfragen', message: MESSAGE },
    secondary: { label: 'Pakete ansehen', href: '#preturi' },
  },
  blocks: [
    {
      type: 'breakdown',
      eyebrow: 'Die Rechnung für ein Jahr',
      title: { main: 'Was Sie', accent: 'im ersten Jahr zahlen.' },
      text: `Das Paket ${lansare.name}, ohne versteckte Kosten. Das Werbebudget (das Geld, das an Google oder Meta geht) zahlen Sie separat, direkt von Ihrer Karte.`,
      caption: `${lansare.name} · 12 Monate`,
      rows: [
        { label: 'Einrichtung', hint: 'einmalig, bei Unterschrift', value: fmt(setup) },
        {
          label: `12 × ${lansare.price}`,
          hint: 'Website, Hosting, Wartung, Werbung, 2 Stunden Änderungen',
          value: fmt(12 * eur(lansare.price)),
        },
        { label: 'Summe im ersten Jahr', value: fmt(year), accent: true },
      ],
      note: `Dieselbe Website (${start.name}, 1–3 Seiten) kostet einzeln ${start.price}, dazu kommen Wartung und das Honorar für die Werbung. Das Abo lohnt sich, wenn Sie auch Werbung wollen, nicht nur die Website.`,
    },
    {
      type: 'compare',
      eyebrow: 'Für wen',
      title: {
        main: 'Abo oder Einmalzahlung?',
        accent: 'Es hängt davon ab, was Sie von der Website wollen.',
      },
      bad: {
        title: 'Die Einmalzahlung ist besser, wenn',
        items: [
          'Sie nur die Website wollen, ohne Werbung',
          'Sie schon jemanden für die Wartung haben',
          'Sie keinen Vertrag über 12 Monate wollen',
          'Sie die Website in 3 Raten bezahlen können',
        ],
      },
      good: {
        title: 'Das Abo ist besser, wenn',
        items: [
          'Sie eine Firma gründen und am Anfang keine große Summe zahlen wollen',
          'Sie Website und Werbung vom selben Team wollen',
          'Sie monatliche Änderungen wollen, ohne jedes Mal ein Angebot anzufragen',
          'Sie jeden Monat einen Bericht und ein Strategiegespräch wollen',
        ],
      },
    },
    monthlyPlans(
      `${lansare.name} für eine Website mit 1–3 Seiten und eine Werbeplattform, ${crestere.name} für eine Website mit 5–8 Seiten mit Google und Meta, ${scalare.name} für Shops und Firmen mit mehreren Kampagnen.`,
      'de',
    ),
    {
      type: 'steps',
      eyebrow: 'Wie es losgeht',
      title: { main: 'Von der Unterschrift', accent: 'zur ersten Kampagne.' },
      steps: [
        {
          title: 'Das Gespräch',
          text: 'Was Sie verkaufen, an wen, welches Werbebudget Sie haben. Sie bekommen eine Paketempfehlung, meist innerhalb von 2 Stunden.',
        },
        {
          title: 'Vertrag und Einrichtung',
          text: `Sie zahlen ${fmt(setup)}, und wir unterschreiben den Vertrag über 12 Monate. 30 Tage Garantie: Wenn Sie es sich anders überlegen, erstatten wir die Einrichtungsgebühr.`,
        },
        {
          title: 'Die Website',
          text: 'Wir bauen die Website mit Ihren Texten und Fotos.',
        },
        {
          title: 'Werbung und Bericht',
          text: 'Wir starten die Kampagnen, optimieren sie, und Sie bekommen den Monatsbericht mit einem Strategiegespräch.',
        },
      ],
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Was man uns', accent: 'zum Abo fragt.' },
      items: [
        {
          q: 'Was passiert nach 12 Monaten?',
          a: 'Die Website bleibt Ihr Eigentum. Sie können sie bei uns nur in der Wartung lassen oder sie zu einer anderen Firma umziehen, samt Domain.',
        },
        {
          q: 'Ist das Werbebudget enthalten?',
          a: 'Nein. Das Abo deckt unsere Arbeit. Das Werbebudget zahlen Sie direkt an Google oder Meta, von Ihrer eigenen Karte, und Sie sehen jeden ausgegebenen Leu.',
        },
        {
          q: 'Was fällt unter die Änderungsstunden?',
          a: footnoteOf('mentenanta', 'de')?.replace('* ', '') ?? '',
        },
        {
          q: 'Ist das dasselbe wie eine Website in Raten?',
          a: `Nein. In Raten bezahlen Sie nur die Website, in 3 Zahlungen ohne Zinsen (bei ${start.name}: ${start.deposit} Anzahlung + ${start.installments}). Das Abo enthält auch Wartung, Änderungen und Werbung, über 12 Monate.`,
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Andere Wege,', accent: 'anzufangen.' },
      services: ['web-design', 'google-ads', 'mentenanta'],
      niches: ['landing-page', 'judetul-sibiu', 'romania'],
      guidesTitle: 'Hilfreiche Ratgeber',
      guides: [
        { label: 'Website in Raten: so funktioniert es', href: '/site-web-in-rate/' },
        {
          label: 'Website oder Google Ads: womit anfangen',
          href: '/site-sau-google-ads-cu-ce-incepi/',
        },
        { label: 'Was eine Website in Rumänien kostet', href: '/cat-costa-un-site-in-romania/' },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'de'),
};
