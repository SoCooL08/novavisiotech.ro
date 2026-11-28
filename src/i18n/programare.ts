/**
 * /programare-apel/: programarea unui apel de 20 de minute. Orele: src/lib/programare.ts; calendarul:
 * src/lib/calendar.ts; programarea: /api/programare/. În 3 limbi; paritatea e verificată la build.
 * `client` ajunge în scriptul paginii ca JSON; `email` e confirmarea trimisă omului ({name},
 * {when}, {phone} se completează pe server).
 */
import type { Locale } from './config';
import { assertParity } from './parity';

export type BookingError = 'invalid' | 'slot' | 'taken' | 'captcha' | 'rate' | 'config' | 'server';

const RO = {
  meta: {
    title: 'Programează un apel de 20 de minute | Nova Visio Tech',
    description:
      'Alege ora care ți se potrivește pentru un apel gratuit de 20 de minute despre site, reclame sau profilul de Google. Primești confirmarea pe email, cu invitație în calendar.',
  },
  crumb: { label: 'Programează un apel', href: '/programare-apel/' },
  hero: {
    eyebrow: 'Apel gratuit · 20 de minute',
    title: 'Programează un apel,',
    accent: 'la ora ta.',
    lead: 'Alegi ziua și ora, iar noi te sunăm. În 20 de minute vorbim despre ce vinzi, cui și ce are sens pentru tine: site, reclame sau doar profilul de Google. Gratuit și fără obligații.',
  },
  steps: { day: 'Alege ziua', time: 'Alege ora (ora României)', you: 'Cum te contactăm' },
  form: {
    name: 'Numele tău',
    contact: 'Telefon sau email',
    contactHint: 'Te sunăm la telefon; pe email primești confirmarea cu invitația în calendar.',
    note: 'Despre ce vrei să vorbim? (opțional)',
    consent: 'Sunt de acord să fiu contactat pentru apel, conform',
    consentLink: 'politicii de confidențialitate',
    submit: 'Programează apelul',
  },
  faq: {
    eyebrow: '[01] · Întrebări',
    title: { main: 'Ce se întâmplă', accent: 'la apel.' },
    items: [
      {
        q: 'Costă ceva?',
        a: 'Nu. Apelul e gratuit și fără obligații. Dacă la final ți se potrivește ceva, primești o ofertă scrisă; dacă nu, îți spunem sincer.',
      },
      {
        q: 'Ce trebuie să pregătesc?',
        a: 'Nimic special. Ajută să știi ce vrei să obții (mai multe cereri, vânzări online, programări) și, dacă ai, un site care îți place.',
      },
      {
        q: 'Cum anulez sau schimb ora?',
        a: 'Răspunde la emailul de confirmare sau scrie-ne pe WhatsApp, oricând înainte de apel.',
      },
    ],
  },
  cta: {
    eyebrow: 'Preferi acum?',
    title: 'Scrie-ne pe WhatsApp.',
    text: 'Răspundem de obicei în mai puțin de o oră, în timpul programului.',
    message: 'Salut! Aș vrea să vorbim despre un proiect.',
  },
  client: {
    loading: 'Se încarcă orele libere…',
    none: 'Nu mai sunt ore libere în zilele următoare. Scrie-ne pe WhatsApp și găsim o oră.',
    busy: 'ocupat',
    pick: 'Alege mai întâi o oră.',
    sending: 'Se trimite…',
    done: {
      title: 'Gata, te-am programat!',
      text: 'Te sunăm {when}. Dacă ai lăsat un email, ți-am trimis confirmarea cu invitația în calendar.',
    },
    ics: 'Adaugă în calendar',
    errors: {
      invalid: 'Completează numele, un telefon sau un email valid și bifează acordul.',
      slot: 'Ora aleasă nu mai e disponibilă. Alege alta.',
      taken: 'Cineva tocmai a luat ora asta. Alege alta.',
      captcha: 'Verificarea anti-spam a eșuat. Mai încearcă o dată.',
      rate: 'Prea multe încercări. Mai încearcă peste câteva minute.',
      config: 'Programarea nu merge acum. Scrie-ne pe WhatsApp.',
      server: 'Ceva n-a mers. Mai încearcă o dată sau scrie-ne pe WhatsApp.',
    } satisfies Record<BookingError, string>,
  },
  email: {
    subject: 'Apelul tău cu Nova Visio Tech: {when}',
    body: 'Salut, {name}!\n\nTe-am programat: {when} (ora României). Te sunăm noi, apelul durează 20 de minute.\n\nAi atașată invitația pentru calendar. Dacă vrei să schimbi ora, răspunde la acest email sau scrie-ne pe WhatsApp la {phone}.\n\nPe curând,\nNova Visio Tech',
    event: 'Apel cu Nova Visio Tech',
    eventText: 'Apel de 20 de minute. Te sunăm noi. Telefon: {phone}',
  },
};

export type ProgramareContent = typeof RO;

const EN: ProgramareContent = {
  meta: {
    title: 'Book a 20-minute call | Nova Visio Tech',
    description:
      'Pick a time that suits you for a free 20-minute call about your website, ads or Google profile. You get an email confirmation with a calendar invite.',
  },
  crumb: { label: 'Book a call', href: '/en/book-a-call/' },
  hero: {
    eyebrow: 'Free call · 20 minutes',
    title: 'Book a call,',
    accent: 'at your time.',
    lead: 'Pick the day and time, and we call you. In 20 minutes we talk about what you sell, to whom and what makes sense for you: a website, ads or just your Google profile. Free, with no strings attached.',
  },
  steps: { day: 'Pick a day', time: 'Pick a time (Romanian time)', you: 'How we reach you' },
  form: {
    name: 'Your name',
    contact: 'Phone or email',
    contactHint:
      'We call you on the phone; by email you get the confirmation with a calendar invite.',
    note: 'What would you like to talk about? (optional)',
    consent: 'I agree to be contacted for the call, as described in the',
    consentLink: 'privacy policy',
    submit: 'Book the call',
  },
  faq: {
    eyebrow: '[01] · Questions',
    title: { main: 'What happens', accent: 'on the call.' },
    items: [
      {
        q: 'Does it cost anything?',
        a: 'No. The call is free and comes with no strings attached. If something fits at the end, you get a written quote; if not, we tell you honestly.',
      },
      {
        q: 'What should I prepare?',
        a: 'Nothing special. It helps to know what you want (more enquiries, online sales, bookings) and, if you have one, a website you like.',
      },
      {
        q: 'How do I cancel or change the time?',
        a: 'Reply to the confirmation email or message us on WhatsApp, any time before the call.',
      },
    ],
  },
  cta: {
    eyebrow: 'Prefer right now?',
    title: 'Message us on WhatsApp.',
    text: 'We usually reply in less than an hour during business hours.',
    message: 'Hi! I’d like to talk about a project.',
  },
  client: {
    loading: 'Loading free times…',
    none: 'There are no free times in the coming days. Message us on WhatsApp and we’ll find a time.',
    busy: 'taken',
    pick: 'Pick a time first.',
    sending: 'Sending…',
    done: {
      title: 'Done, you’re booked!',
      text: 'We’ll call you {when}. If you left an email, we’ve sent you the confirmation with a calendar invite.',
    },
    ics: 'Add to calendar',
    errors: {
      invalid: 'Fill in your name and a valid phone or email, and tick the consent box.',
      slot: 'That time is no longer available. Pick another one.',
      taken: 'Someone just took that time. Pick another one.',
      captcha: 'The anti-spam check failed. Please try again.',
      rate: 'Too many attempts. Please try again in a few minutes.',
      config: 'Booking isn’t working right now. Message us on WhatsApp.',
      server: 'Something went wrong. Try again or message us on WhatsApp.',
    },
  },
  email: {
    subject: 'Your call with Nova Visio Tech: {when}',
    body: 'Hi {name}!\n\nYou’re booked: {when} (Romanian time). We’ll call you, and the call takes 20 minutes.\n\nThe calendar invite is attached. To change the time, reply to this email or message us on WhatsApp at {phone}.\n\nSpeak soon,\nNova Visio Tech',
    event: 'Call with Nova Visio Tech',
    eventText: 'A 20-minute call. We’ll call you. Phone: {phone}',
  },
};

const DE: ProgramareContent = {
  meta: {
    title: 'Termin für ein 20-Minuten-Gespräch | Nova Visio Tech',
    description:
      'Wählen Sie eine passende Zeit für ein kostenloses 20-Minuten-Gespräch über Website, Werbung oder Google-Profil. Sie erhalten eine Bestätigung per E-Mail mit Kalendereinladung.',
  },
  crumb: { label: 'Termin buchen', href: '/de/termin-buchen/' },
  hero: {
    eyebrow: 'Kostenloses Gespräch · 20 Minuten',
    title: 'Buchen Sie ein Gespräch,',
    accent: 'zu Ihrer Zeit.',
    lead: 'Sie wählen Tag und Uhrzeit, und wir rufen Sie an. In 20 Minuten sprechen wir darüber, was Sie verkaufen, an wen und was für Sie sinnvoll ist: Website, Werbung oder nur Ihr Google-Profil. Kostenlos und unverbindlich.',
  },
  steps: {
    day: 'Tag wählen',
    time: 'Uhrzeit wählen (rumänische Zeit)',
    you: 'Wie wir Sie erreichen',
  },
  form: {
    name: 'Ihr Name',
    contact: 'Telefon oder E-Mail',
    contactHint: 'Wir rufen Sie an; per E-Mail erhalten Sie die Bestätigung mit Kalendereinladung.',
    note: 'Worüber möchten Sie sprechen? (optional)',
    consent: 'Ich bin einverstanden, für das Gespräch kontaktiert zu werden, gemäß der',
    consentLink: 'Datenschutzerklärung',
    submit: 'Gespräch buchen',
  },
  faq: {
    eyebrow: '[01] · Fragen',
    title: { main: 'Was im Gespräch', accent: 'passiert.' },
    items: [
      {
        q: 'Kostet das etwas?',
        a: 'Nein. Das Gespräch ist kostenlos und unverbindlich. Passt am Ende etwas, bekommen Sie ein schriftliches Angebot; wenn nicht, sagen wir es Ihnen ehrlich.',
      },
      {
        q: 'Was sollte ich vorbereiten?',
        a: 'Nichts Besonderes. Es hilft zu wissen, was Sie erreichen möchten (mehr Anfragen, Onlineverkäufe, Terminbuchungen) und, falls vorhanden, eine Website, die Ihnen gefällt.',
      },
      {
        q: 'Wie sage ich ab oder verschiebe den Termin?',
        a: 'Antworten Sie auf die Bestätigungs-E-Mail oder schreiben Sie uns per WhatsApp, jederzeit vor dem Gespräch.',
      },
    ],
  },
  cta: {
    eyebrow: 'Lieber sofort?',
    title: 'Schreiben Sie uns per WhatsApp.',
    text: 'Wir antworten meist in weniger als einer Stunde, während der Bürozeiten.',
    message: 'Hallo! Ich möchte über ein Projekt sprechen.',
  },
  client: {
    loading: 'Freie Zeiten werden geladen…',
    none: 'In den nächsten Tagen sind keine Zeiten frei. Schreiben Sie uns per WhatsApp, und wir finden einen Termin.',
    busy: 'belegt',
    pick: 'Wählen Sie zuerst eine Uhrzeit.',
    sending: 'Wird gesendet…',
    done: {
      title: 'Fertig, Ihr Termin steht!',
      text: 'Wir rufen Sie {when} an. Wenn Sie eine E-Mail angegeben haben, haben wir Ihnen die Bestätigung mit Kalendereinladung geschickt.',
    },
    ics: 'Zum Kalender hinzufügen',
    errors: {
      invalid:
        'Geben Sie Ihren Namen und eine gültige Telefonnummer oder E-Mail ein und setzen Sie das Häkchen.',
      slot: 'Diese Uhrzeit ist nicht mehr verfügbar. Wählen Sie eine andere.',
      taken: 'Jemand hat diese Uhrzeit gerade gebucht. Wählen Sie eine andere.',
      captcha: 'Die Spam-Prüfung ist fehlgeschlagen. Bitte versuchen Sie es erneut.',
      rate: 'Zu viele Versuche. Bitte versuchen Sie es in ein paar Minuten erneut.',
      config: 'Die Buchung funktioniert gerade nicht. Schreiben Sie uns per WhatsApp.',
      server:
        'Etwas ist schiefgelaufen. Versuchen Sie es erneut oder schreiben Sie uns per WhatsApp.',
    },
  },
  email: {
    subject: 'Ihr Gespräch mit Nova Visio Tech: {when}',
    body: 'Hallo {name}!\n\nIhr Termin steht: {when} (rumänische Zeit). Wir rufen Sie an, das Gespräch dauert 20 Minuten.\n\nDie Kalendereinladung ist angehängt. Um den Termin zu ändern, antworten Sie auf diese E-Mail oder schreiben Sie uns per WhatsApp an {phone}.\n\nBis bald,\nNova Visio Tech',
    event: 'Gespräch mit Nova Visio Tech',
    eventText: 'Ein 20-Minuten-Gespräch. Wir rufen Sie an. Telefon: {phone}',
  },
};

const PROGRAMARE: Record<Locale, ProgramareContent> = { ro: RO, en: EN, de: DE };
for (const l of ['en', 'de'] as const) assertParity(RO, PROGRAMARE[l], l, 'programare');

export const programare = (locale: Locale): ProgramareContent => PROGRAMARE[locale];
/** Ce ajunge în browser; orele libere le calculează browserul (pagina e statică). */
export type ProgramareClient = ProgramareContent['client'] & { locale: Locale };
