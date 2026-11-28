/**
 * Abonarea la articole (src/components/blog/Subscribe.astro, /api/abonare/): textele blocului de pe
 * blog și ale emailului de confirmare ({link} = linkul semnat). În 3 limbi; paritatea e verificată
 * la build.
 */
import type { Locale } from './config';
import { assertParity } from './parity';

const RO = {
  eyebrow: 'Articole noi',
  title: 'Primește articolele noi pe email.',
  text: 'Un email când publicăm un ghid nou despre site-uri, Google și reclame: cifre reale, fără spam. Te dezabonezi cu un click din orice email.',
  field: 'Adresa de email',
  consent: 'Sunt de acord să primesc articolele pe email, conform',
  consentLink: 'politicii de confidențialitate',
  submit: 'Abonează-mă',
  client: {
    sending: 'Se trimite…',
    sent: 'Aproape gata! Ți-am trimis un email: apasă linkul din el ca să confirmi abonarea.',
    confirmed: 'Gata, te-ai abonat! Primești următorul articol pe email.',
    expired: 'Linkul de confirmare nu mai e valabil. Abonează-te din nou mai jos.',
    errors: {
      invalid: 'Scrie o adresă de email validă și bifează acordul.',
      captcha: 'Verificarea anti-spam a eșuat. Mai încearcă o dată.',
      rate: 'Prea multe încercări. Mai încearcă peste câteva minute.',
      config: 'Abonarea nu merge acum. Mai încearcă mai târziu.',
      server: 'Ceva n-a mers. Mai încearcă o dată.',
    },
  },
  mail: {
    subject: 'Confirmă abonarea la articolele Nova Visio Tech',
    body: 'Salut!\n\nCineva (sperăm că tu) a cerut să primească articolele noi de pe novavisiotech.ro la această adresă.\n\nConfirmă abonarea aici:\n{link}\n\nLinkul e valabil 7 zile. Dacă nu ai cerut tu, ignoră emailul: nu te abonăm fără confirmare.\n\nNova Visio Tech',
  },
};

export type AbonareContent = typeof RO;

const EN: AbonareContent = {
  eyebrow: 'New articles',
  title: 'Get new articles by email.',
  text: 'One email when we publish a new guide on websites, Google and ads: real numbers, no spam. Unsubscribe with one click from any email.',
  field: 'Email address',
  consent: 'I agree to receive articles by email, as described in the',
  consentLink: 'privacy policy',
  submit: 'Subscribe',
  client: {
    sending: 'Sending…',
    sent: 'Almost done! We’ve sent you an email: click the link in it to confirm.',
    confirmed: 'Done, you’re subscribed! The next article lands in your inbox.',
    expired: 'That confirmation link has expired. Subscribe again below.',
    errors: {
      invalid: 'Enter a valid email address and tick the consent box.',
      captcha: 'The anti-spam check failed. Please try again.',
      rate: 'Too many attempts. Please try again in a few minutes.',
      config: 'Subscribing isn’t working right now. Please try again later.',
      server: 'Something went wrong. Please try again.',
    },
  },
  mail: {
    subject: 'Confirm your subscription to Nova Visio Tech articles',
    body: 'Hi!\n\nSomeone (hopefully you) asked to receive new articles from novavisiotech.ro at this address.\n\nConfirm your subscription here:\n{link}\n\nThe link is valid for 7 days. If it wasn’t you, ignore this email: we don’t subscribe anyone without confirmation.\n\nNova Visio Tech',
  },
};

const DE: AbonareContent = {
  eyebrow: 'Neue Artikel',
  title: 'Neue Artikel per E-Mail.',
  text: 'Eine E-Mail, wenn wir einen neuen Ratgeber zu Websites, Google und Werbung veröffentlichen: echte Zahlen, kein Spam. Abmelden mit einem Klick aus jeder E-Mail.',
  field: 'E-Mail-Adresse',
  consent: 'Ich bin einverstanden, Artikel per E-Mail zu erhalten, gemäß der',
  consentLink: 'Datenschutzerklärung',
  submit: 'Abonnieren',
  client: {
    sending: 'Wird gesendet…',
    sent: 'Fast geschafft! Wir haben Ihnen eine E-Mail geschickt: Klicken Sie auf den Link, um das Abo zu bestätigen.',
    confirmed: 'Fertig, Sie sind angemeldet! Der nächste Artikel kommt per E-Mail.',
    expired: 'Der Bestätigungslink ist abgelaufen. Melden Sie sich unten erneut an.',
    errors: {
      invalid: 'Geben Sie eine gültige E-Mail-Adresse ein und setzen Sie das Häkchen.',
      captcha: 'Die Spam-Prüfung ist fehlgeschlagen. Bitte versuchen Sie es erneut.',
      rate: 'Zu viele Versuche. Bitte versuchen Sie es in ein paar Minuten erneut.',
      config: 'Die Anmeldung funktioniert gerade nicht. Bitte versuchen Sie es später erneut.',
      server: 'Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.',
    },
  },
  mail: {
    subject: 'Bestätigen Sie Ihr Abo der Nova-Visio-Tech-Artikel',
    body: 'Hallo!\n\nJemand (hoffentlich Sie) möchte die neuen Artikel von novavisiotech.ro an diese Adresse erhalten.\n\nBestätigen Sie das Abo hier:\n{link}\n\nDer Link ist 7 Tage gültig. Wenn Sie das nicht waren, ignorieren Sie diese E-Mail: Ohne Bestätigung melden wir niemanden an.\n\nNova Visio Tech',
  },
};

const ABONARE: Record<Locale, AbonareContent> = { ro: RO, en: EN, de: DE };
for (const l of ['en', 'de'] as const) assertParity(RO, ABONARE[l], l, 'abonare');

export const abonare = (locale: Locale): AbonareContent => ABONARE[locale];
export type AbonareClient = AbonareContent['client'];
