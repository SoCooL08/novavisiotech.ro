/**
 * Portalul clienților (/portal/, src/components/page/PortalPage.astro, src/scripts/portal.ts,
 * /api/portal/): textele paginii și ale emailului cu linkul de intrare ({link}). În textele
 * `client`, {acoladele} se completează la afișare. Paritatea e verificată la build.
 */
import { pageHref, type Locale } from './config';
import { assertParity } from './parity';

const ro = {
  meta: {
    title: 'Portalul clienților | Nova Visio Tech',
    description:
      'Portalul clienților Nova Visio Tech: etapa proiectului, ce urmează, fișierele și tranșele de plată, cu intrare prin link pe email, fără parolă.',
  },
  hero: {
    eyebrow: 'Portal clienți',
    title: 'Proiectul tău,',
    accent: 'la vedere.',
    lead: 'Vezi în ce etapă e site-ul, ce urmează, fișierele proiectului și tranșele de plată. Intri cu un link primit pe email, fără parolă.',
  },
  crumb: { label: 'Portal clienți', href: pageHref('portal', 'ro') },
  login: {
    title: 'Intră în portal',
    field: 'Emailul cu care lucrăm',
    submit: 'Trimite-mi linkul',
    hint: 'Îți trimitem pe email un link de intrare, valabil 30 de minute. Rămâi conectat 30 de zile pe acest dispozitiv.',
  },
  client: {
    sending: 'Se trimite…',
    sent: 'Dacă adresa e a unui client, ți-am trimis linkul de intrare. Verifică și folderul Spam.',
    entering: 'Te conectăm…',
    expired: 'Linkul de intrare a expirat. Cere unul nou mai jos.',
    loading: 'Se încarcă proiectele…',
    errors: {
      invalid: 'Scrie o adresă de email validă.',
      captcha: 'Verificarea anti-spam a eșuat. Mai încearcă o dată.',
      rate: 'Prea multe încercări. Mai încearcă peste câteva minute.',
      config: 'Portalul nu merge acum. Scrie-ne pe WhatsApp și te ajutăm.',
      server: 'Ceva n-a mers. Mai încearcă o dată.',
    },
    hello: 'Bună, {name}!',
    logout: 'Ieși din portal',
    steps: {
      oferta: 'Ofertă acceptată',
      design: 'Design',
      dezvoltare: 'Dezvoltare',
      testare: 'Testare',
      lansat: 'Lansat',
      mentenanta: 'Mentenanță',
    },
    stepLabel: 'Etapa {n} din {total}: {step}',
    next: 'Ce urmează',
    launch: 'Lansare estimată: {date}',
    payments: 'Tranșe de plată',
    cols: { label: 'Tranșa', amount: 'Suma', due: 'Scadența', state: 'Starea' },
    paid: 'plătită pe {date}',
    open: 'de plătit',
    late: 'întârziată',
    paidTotal: 'Plătit: {paid} din {total}',
    left: 'Rămas de plată: {left}',
    files: 'Fișierele proiectului',
    noFiles: 'Încă nu sunt fișiere.',
    statusLink: 'Statusul site-ului (uptime, SSL, backup)',
    ask: 'Întreabă-ne despre proiect',
    askText: 'Salut! Am o întrebare despre proiectul „{project}”.',
  },
  mail: {
    subject: 'Linkul tău pentru portalul Nova Visio Tech',
    body: 'Bună ziua,\n\nAici e linkul de intrare în portalul clienților:\n{link}\n\nLinkul e valabil 30 de minute. Dacă nu l-ai cerut tu, ignoră emailul: fără el nu intră nimeni.\n\nNova Visio Tech',
  },
};

export type PortalContent = typeof ro;

const en: PortalContent = {
  meta: {
    title: 'Client portal | Nova Visio Tech',
    description:
      'The Nova Visio Tech client portal: your project stage, what comes next, the files and the payment instalments, with an email link instead of a password.',
  },
  hero: {
    eyebrow: 'Client portal',
    title: 'Your project,',
    accent: 'in plain sight.',
    lead: 'See which stage your website is at, what comes next, the project files and the payment instalments. You sign in with a link sent by email, no password.',
  },
  crumb: { label: 'Client portal', href: pageHref('portal', 'en') },
  login: {
    title: 'Sign in to the portal',
    field: 'The email we work with',
    submit: 'Send me the link',
    hint: 'We email you a sign-in link, valid for 30 minutes. You stay signed in for 30 days on this device.',
  },
  client: {
    sending: 'Sending…',
    sent: 'If this address belongs to a client, we’ve sent the sign-in link. Check your Spam folder too.',
    entering: 'Signing you in…',
    expired: 'The sign-in link has expired. Request a new one below.',
    loading: 'Loading your projects…',
    errors: {
      invalid: 'Enter a valid email address.',
      captcha: 'The anti-spam check failed. Please try again.',
      rate: 'Too many attempts. Please try again in a few minutes.',
      config: 'The portal isn’t working right now. Message us on WhatsApp and we’ll help.',
      server: 'Something went wrong. Please try again.',
    },
    hello: 'Hi, {name}!',
    logout: 'Sign out',
    steps: {
      oferta: 'Offer accepted',
      design: 'Design',
      dezvoltare: 'Development',
      testare: 'Testing',
      lansat: 'Launched',
      mentenanta: 'Maintenance',
    },
    stepLabel: 'Stage {n} of {total}: {step}',
    next: 'What comes next',
    launch: 'Estimated launch: {date}',
    payments: 'Payment instalments',
    cols: { label: 'Instalment', amount: 'Amount', due: 'Due date', state: 'Status' },
    paid: 'paid on {date}',
    open: 'to pay',
    late: 'overdue',
    paidTotal: 'Paid: {paid} of {total}',
    left: 'Left to pay: {left}',
    files: 'Project files',
    noFiles: 'No files yet.',
    statusLink: 'Website status (uptime, SSL, backups)',
    ask: 'Ask us about the project',
    askText: 'Hi! I have a question about the “{project}” project.',
  },
  mail: {
    subject: 'Your Nova Visio Tech client portal link',
    body: 'Hello,\n\nHere is your sign-in link for the client portal:\n{link}\n\nThe link is valid for 30 minutes. If you didn’t request it, ignore this email: nobody gets in without it.\n\nNova Visio Tech',
  },
};

const de: PortalContent = {
  meta: {
    title: 'Kundenportal | Nova Visio Tech',
    description:
      'Das Kundenportal von Nova Visio Tech: Projektphase, nächste Schritte, Dateien und Zahlungsraten, mit Anmeldelink per E-Mail statt Passwort.',
  },
  hero: {
    eyebrow: 'Kundenportal',
    title: 'Ihr Projekt,',
    accent: 'auf einen Blick.',
    lead: 'Sehen Sie, in welcher Phase Ihre Website ist, was als Nächstes kommt, die Projektdateien und die Zahlungsraten. Sie melden sich mit einem Link per E-Mail an, ohne Passwort.',
  },
  crumb: { label: 'Kundenportal', href: pageHref('portal', 'de') },
  login: {
    title: 'Im Portal anmelden',
    field: 'Die E-Mail, mit der wir arbeiten',
    submit: 'Link zusenden',
    hint: 'Wir senden Ihnen einen Anmeldelink, 30 Minuten gültig. Auf diesem Gerät bleiben Sie 30 Tage angemeldet.',
  },
  client: {
    sending: 'Wird gesendet…',
    sent: 'Wenn die Adresse zu einem Kunden gehört, haben wir den Anmeldelink geschickt. Prüfen Sie auch den Spam-Ordner.',
    entering: 'Sie werden angemeldet…',
    expired: 'Der Anmeldelink ist abgelaufen. Fordern Sie unten einen neuen an.',
    loading: 'Projekte werden geladen…',
    errors: {
      invalid: 'Geben Sie eine gültige E-Mail-Adresse ein.',
      captcha: 'Die Spam-Prüfung ist fehlgeschlagen. Bitte versuchen Sie es erneut.',
      rate: 'Zu viele Versuche. Bitte versuchen Sie es in ein paar Minuten erneut.',
      config: 'Das Portal funktioniert gerade nicht. Schreiben Sie uns auf WhatsApp, wir helfen.',
      server: 'Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.',
    },
    hello: 'Hallo, {name}!',
    logout: 'Abmelden',
    steps: {
      oferta: 'Angebot angenommen',
      design: 'Design',
      dezvoltare: 'Entwicklung',
      testare: 'Test',
      lansat: 'Online',
      mentenanta: 'Wartung',
    },
    stepLabel: 'Phase {n} von {total}: {step}',
    next: 'Als Nächstes',
    launch: 'Geplanter Start: {date}',
    payments: 'Zahlungsraten',
    cols: { label: 'Rate', amount: 'Betrag', due: 'Fällig am', state: 'Status' },
    paid: 'bezahlt am {date}',
    open: 'offen',
    late: 'überfällig',
    paidTotal: 'Bezahlt: {paid} von {total}',
    left: 'Noch offen: {left}',
    files: 'Projektdateien',
    noFiles: 'Noch keine Dateien.',
    statusLink: 'Website-Status (Uptime, SSL, Backups)',
    ask: 'Fragen zum Projekt',
    askText: 'Hallo! Ich habe eine Frage zum Projekt „{project}“.',
  },
  mail: {
    subject: 'Ihr Link für das Kundenportal von Nova Visio Tech',
    body: 'Guten Tag,\n\nhier ist Ihr Anmeldelink für das Kundenportal:\n{link}\n\nDer Link ist 30 Minuten gültig. Wenn Sie ihn nicht angefordert haben, ignorieren Sie diese E-Mail: Ohne den Link kommt niemand hinein.\n\nNova Visio Tech',
  },
};

const PORTAL: Record<Locale, PortalContent> = { ro, en, de };
for (const l of ['en', 'de'] as const) assertParity(ro, PORTAL[l], l, 'portal');

export const portal = (locale: Locale): PortalContent => PORTAL[locale];
export type PortalClientTexts = PortalContent['client'];
