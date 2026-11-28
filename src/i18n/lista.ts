/**
 * Lista de așteptare a aplicațiilor proprii (src/components/page/Waitlist.astro, /api/lista/): cine
 * lasă emailul primește un singur mesaj, la lansare. În 3 limbi; paritatea e verificată la build.
 */
import type { Locale } from './config';
import { assertParity } from './parity';

const RO = {
  eyebrow: 'Lista de lansare',
  title: (name: string) => `Află primul când pornește ${name}`,
  text: 'Lasă-ne emailul și îți scriem o singură dată, în ziua lansării. Fără newsletter, fără spam.',
  field: 'Adresa de email',
  consent: 'Sunt de acord să primesc emailul de lansare, conform',
  consentLink: 'politicii de confidențialitate',
  submit: 'Anunță-mă',
  client: {
    sending: 'Se trimite…',
    sent: 'Gata, ești pe listă! Îți scriem în ziua lansării.',
    errors: {
      invalid: 'Scrie o adresă de email validă și bifează acordul.',
      captcha: 'Verificarea anti-spam a eșuat. Mai încearcă o dată.',
      rate: 'Prea multe încercări. Mai încearcă peste câteva minute.',
      config: 'Lista nu merge acum. Scrie-ne pe WhatsApp și te trecem noi.',
      server: 'Ceva n-a mers. Mai încearcă o dată.',
    },
  },
};

export type ListaContent = typeof RO;
export type ListaClient = ListaContent['client'];

const EN: ListaContent = {
  eyebrow: 'Launch list',
  title: (name: string) => `Be the first to know when ${name} launches`,
  text: 'Leave your email and we’ll write once, on launch day. No newsletter, no spam.',
  field: 'Email address',
  consent: 'I agree to receive the launch email, as described in the',
  consentLink: 'privacy policy',
  submit: 'Notify me',
  client: {
    sending: 'Sending…',
    sent: 'Done, you’re on the list! We’ll write on launch day.',
    errors: {
      invalid: 'Enter a valid email address and tick the consent box.',
      captcha: 'The anti-spam check failed. Please try again.',
      rate: 'Too many attempts. Please try again in a few minutes.',
      config: 'The list isn’t working right now. Message us on WhatsApp and we’ll add you.',
      server: 'Something went wrong. Please try again.',
    },
  },
};

const DE: ListaContent = {
  eyebrow: 'Startliste',
  title: (name: string) => `Erfahren Sie als Erste, wann ${name} startet`,
  text: 'Hinterlassen Sie Ihre E-Mail, und wir schreiben Ihnen ein einziges Mal, am Starttag. Kein Newsletter, kein Spam.',
  field: 'E-Mail-Adresse',
  consent: 'Ich bin einverstanden, die Start-E-Mail zu erhalten, gemäß der',
  consentLink: 'Datenschutzerklärung',
  submit: 'Benachrichtigen',
  client: {
    sending: 'Wird gesendet…',
    sent: 'Fertig, Sie stehen auf der Liste! Wir schreiben Ihnen am Starttag.',
    errors: {
      invalid: 'Bitte eine gültige E-Mail-Adresse eingeben und die Einwilligung ankreuzen.',
      captcha: 'Die Spam-Prüfung ist fehlgeschlagen. Bitte noch einmal versuchen.',
      rate: 'Zu viele Versuche. Bitte in ein paar Minuten erneut versuchen.',
      config:
        'Die Liste funktioniert gerade nicht. Schreiben Sie uns auf WhatsApp, wir tragen Sie ein.',
      server: 'Etwas ist schiefgelaufen. Bitte noch einmal versuchen.',
    },
  },
};

assertParity(RO, EN, 'en', 'lista de așteptare');
assertParity(RO, DE, 'de', 'lista de așteptare');

const BY_LOCALE: Record<Locale, ListaContent> = { ro: RO, en: EN, de: DE };
export const lista = (locale: Locale) => BY_LOCALE[locale];
