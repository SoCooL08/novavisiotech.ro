/**
 * Textele ferestrei de chat a asistentului AI (src/scripts/asistent.ts), în cele 3 limbi. Le încarcă
 * browserul (doar când asistentul e pornit), deci rămân mici; ce știe asistentul e în
 * src/lib/asistent-context.ts.
 */
import type { Locale } from './config';

export type AssistError = 'config' | 'invalid' | 'limit' | 'busy' | 'failed' | 'refusal';

export const ASISTENT: Record<
  Locale,
  {
    button: string;
    title: string;
    hello: string;
    placeholder: string;
    send: string;
    close: string;
    note: string;
    whatsapp: string;
    errors: Record<AssistError, string>;
  }
> = {
  ro: {
    button: 'Întreabă asistentul',
    title: 'Asistentul Nova Visio Tech',
    hello:
      'Salut! Te ajut cu întrebări despre site-uri, magazine online, reclame, mentenanță și prețuri. Ce vrei să afli?',
    placeholder: 'Scrie întrebarea ta…',
    send: 'Trimite',
    close: 'Închide',
    note: 'Răspunsuri generate de AI din informațiile de pe site. Pentru o ofertă exactă, scrie-ne.',
    whatsapp: 'Scrie-ne pe WhatsApp',
    errors: {
      config: 'Asistentul nu e pornit acum. Scrie-ne pe WhatsApp.',
      invalid: 'Scrie o întrebare.',
      limit: 'Prea multe mesaje într-un timp scurt. Mai încearcă peste câteva minute.',
      busy: 'Asistentul e ocupat. Mai încearcă puțin mai târziu sau scrie-ne pe WhatsApp.',
      failed: 'N-am putut răspunde acum. Mai încearcă sau scrie-ne pe WhatsApp.',
      refusal: 'Nu pot răspunde la asta. Te ajutăm noi pe WhatsApp.',
    },
  },
  en: {
    button: 'Ask the assistant',
    title: 'Nova Visio Tech assistant',
    hello:
      'Hi! I can help with questions about websites, online shops, ads, maintenance and prices. What would you like to know?',
    placeholder: 'Type your question…',
    send: 'Send',
    close: 'Close',
    note: 'AI-generated answers based on the information on this website. For an exact quote, message us.',
    whatsapp: 'Message us on WhatsApp',
    errors: {
      config: 'The assistant isn’t switched on right now. Message us on WhatsApp.',
      invalid: 'Type a question.',
      limit: 'Too many messages in a short time. Please try again in a few minutes.',
      busy: 'The assistant is busy. Try again a little later or message us on WhatsApp.',
      failed: 'We couldn’t answer right now. Try again or message us on WhatsApp.',
      refusal: 'I can’t answer that. We’ll help you on WhatsApp.',
    },
  },
  de: {
    button: 'Assistenten fragen',
    title: 'Nova-Visio-Tech-Assistent',
    hello:
      'Hallo! Ich helfe Ihnen bei Fragen zu Websites, Onlineshops, Werbung, Wartung und Preisen. Was möchten Sie wissen?',
    placeholder: 'Ihre Frage…',
    send: 'Senden',
    close: 'Schließen',
    note: 'KI-generierte Antworten auf Basis der Informationen dieser Website. Für ein genaues Angebot schreiben Sie uns.',
    whatsapp: 'Per WhatsApp schreiben',
    errors: {
      config: 'Der Assistent ist gerade nicht eingeschaltet. Schreiben Sie uns per WhatsApp.',
      invalid: 'Bitte geben Sie eine Frage ein.',
      limit:
        'Zu viele Nachrichten in kurzer Zeit. Bitte versuchen Sie es in ein paar Minuten erneut.',
      busy: 'Der Assistent ist ausgelastet. Versuchen Sie es etwas später oder schreiben Sie uns per WhatsApp.',
      failed:
        'Wir konnten gerade nicht antworten. Versuchen Sie es erneut oder schreiben Sie uns per WhatsApp.',
      refusal: 'Darauf kann ich nicht antworten. Wir helfen Ihnen gern per WhatsApp.',
    },
  },
};
