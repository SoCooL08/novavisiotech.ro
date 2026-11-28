/** Deutsche Texte der Apps (Original: aplicatii.ts). Gleiche Struktur und Zahlen wie im Rumänischen. */
import type { AppTexts } from './aplicatii';

export const APP_UI_DE = {
  crumb: { label: 'Referenzen', href: '/de/referenzen/' },
  kicker: 'Eigene App',
  facts: {
    audience: 'Für wen',
    where: 'Wo',
    platforms: 'Plattformen',
    stack: 'Gebaut mit',
  },
  platforms: 'iOS, Android und Web',
  visit: 'Zur Website der App',
  newTab: '(öffnet in einem neuen Tab)',
  idea: 'Sie haben eine App-Idee?',
  ideaMessage: (name: string) =>
    `Hallo! Ich habe die App ${name} in Ihren Referenzen gesehen und habe auch eine App-Idee.`,
  features: { eyebrow: 'Was sie kann', title: { main: 'Was die App', accent: 'kann.' } },
  screens: {
    eyebrow: 'Screens',
    title: { main: 'Aus der', accent: 'App.' },
    note: 'Echte Screenshots aus der App, mit Demodaten.',
  },
  why: { eyebrow: 'Die Geschichte', title: { main: 'Warum', accent: 'wir sie bauen.' } },
  engineering: {
    eyebrow: 'Unter der Haube',
    title: { main: 'Wie sie', accent: 'gebaut ist.' },
    text: 'Für alle, die auch den Code sehen wollen: im Repo gezählte Zahlen und drei technische Entscheidungen, jede mit ihrer Stelle im Code.',
    problem: 'Das Problem',
    solution: 'Die Lösung',
    where: 'Im Code',
    next: 'Wie es weitergeht',
    note: 'Im Repo gezählt am 27. November 2026.',
  },
  nav: { aria: 'Die andere App', next: 'Die andere App' },
  cta: {
    eyebrow: 'Ihre App',
    title: 'Sie haben eine Idee?',
    text: 'Erzählen Sie uns, was Sie bauen möchten. Wir sagen Ihnen ehrlich, ob es eine App, eine Website oder etwas Einfacheres braucht.',
    label: 'Schreiben Sie uns auf WhatsApp',
  },
  card: { open: 'Zur App', shotAlt: (name: string) => `Screen aus der App ${name}` },
};

export const APPS_TEXT_DE: Record<string, AppTexts> = {
  'mai-e-loc': {
    meta: {
      title: 'Mai e loc?: unsere App für Fußballspiele | Nova Visio Tech',
      description:
        'Mai e loc? ist unsere App für Kleinfeldfußball in Hermannstadt (Sibiu): freie Plätze in einem Spiel sehen, allein mitspielen, nur den eigenen Platz zahlen.',
    },
    tagline: 'Sport-App · Kleinfeldfußball',
    status: 'In Entwicklung · Start in Hermannstadt (Sibiu)',
    pitch:
      'Sehen, wie viele Plätze in einem Spiel noch frei sind, allein mitspielen und nur den eigenen Platz zahlen.',
    summary:
      'Mai e loc? („Noch ein Platz frei?“) zeigt die Spiele in der Stadt, bei denen noch Plätze frei sind. Man tritt allein mit einem Tipp bei, zahlt nur seinen Anteil und muss keine Mannschaft mehr zusammentrommeln.',
    audience: 'Spieler ohne feste Mannschaft und Sportanlagen',
    where: 'Hermannstadt (Sibiu), dann ganz Rumänien',
    features: [
      {
        title: 'Spiele mit freien Plätzen',
        text: 'Uhrzeit, Ort und wie viele noch fehlen, auf einen Blick. Ebenso bei Bergtouren.',
      },
      {
        title: 'Mit einem Tipp dabei',
        text: 'Ein Spiel wird bestätigt, sobald 12 Spieler dabei sind. Kommen nicht genug zusammen, findet es nicht statt.',
      },
      {
        title: 'Nur den eigenen Platz zahlen',
        text: 'Nicht den ganzen Platz: Der Preis wird auf alle Spieler aufgeteilt.',
      },
      {
        title: 'Ein Ticket, auch offline',
        text: 'Das Ticket hat einen QR-Code und funktioniert am Eingang auch ohne Empfang.',
      },
      {
        title: 'Erst Fußball, dann weitere Sportarten',
        text: 'Wir starten mit 6 gegen 6 auf den Kunstrasenplätzen in Hermannstadt. Danach folgen Padel, Tennis, Basketball, Volleyball und Bergtouren.',
      },
    ],
    screens: [
      'Das Spiel ist voll: 12 von 12 Spielern, das Spiel ist bestätigt',
      'Start: die Spiele in der Stadt mit freien Plätzen',
      'Das Spielticket mit QR-Code, das auch offline funktioniert',
    ],
    engineering: {
      stats: [
        { value: '36', label: 'SQL-Migrationen' },
        { value: '77', label: 'RLS-Policies in Postgres' },
        { value: '634', label: 'pgTAP-Prüfungen in 31 Dateien' },
        { value: '4', label: 'gemeinsame Pakete im Monorepo (Turborepo)' },
      ],
      items: [
        {
          title: 'Gleicher Platz, gleiche Zeit: unmöglich',
          problem:
            'Buchungen kommen aus der App, dem Web-Panel und vom Telefon des Platzbetreibers. Zwei überlappende auf demselben Platz hießen zwei Teams am Tor.',
          solution:
            'Die Regel steht in der Datenbank, nicht im App-Code: Ein Exclusion Constraint (btree_gist) lehnt jede aktive Buchung ab, die sich auf demselben Platz überschneidet, egal wer sie schreibt.',
          where: 'supabase/migrations/20261109000004_rezervari.sql',
        },
        {
          title: 'Der letzte Platz im Spiel',
          problem: 'Zwei Spieler tippen in derselben Sekunde auf den letzten freien Platz.',
          solution:
            'Die Anmeldung ist eine Postgres-Funktion, die die Zeile des Spiels sperrt (SELECT … FOR UPDATE): Der Erste ist drin, der Zweite landet auf der Warteliste. Dort entscheidet auch ein Zuverlässigkeitswert, wer an Spielen mit Zahlung vor Ort teilnehmen darf.',
          where: 'supabase/migrations/20261110000009_gamificare.sql · join_lobby',
        },
        {
          title: 'Das Ticket, auch ohne Empfang',
          problem:
            'Am Eingang zum Platz gibt es oft keinen Empfang, und die Schlange wartet nicht.',
          solution:
            'Das Ticket wird auf dem Telefon gespeichert, mit einem Code aus 8 Zeichen ohne 0, O, 1, I und L, damit beim Tippen nichts verwechselt wird. Der Betreiber scannt es mit der Kamera oder einem USB-Leser, und der Server antwortet: eingecheckt, schon gescannt, zu früh oder zu spät.',
          where: 'supabase/migrations/20261110000012_bilet.sql · apps/mobile/src/data/ticket.ts',
        },
      ],
      next: 'Online-Zahlung über Stripe Connect: Die Konten der Plätze sind schon im Datenmodell, aber bis die Zahlung live ist, wird vor Ort bezahlt. Danach der Start in Sibiu.',
    },
    why: {
      quote: '„Wenn zwei fehlen, findet das Spiel nicht statt.“',
      paragraphs: [
        'Ich habe Fußball in Turnieren, in der Liga und auf dem Großfeld gespielt. Und bin immer auf dasselbe Problem gestoßen: die Leute zusammenzubekommen.',
        'Ich habe Mai e loc? gebaut, um Menschen mit derselben Leidenschaft zusammenzubringen, damit niemand zu Hause bleibt, nur weil seine Freunde am Donnerstagabend keine Zeit haben.',
      ],
    },
  },
  'azi-pot': {
    meta: {
      title: 'Azi Pot: App für Therapiezentren | Nova Visio Tech',
      description:
        'Azi Pot ist unsere App für Therapiezentren für Kinder: Daten direkt in der Sitzung, auch offline, Fortschritt für Eltern sichtbar, Kassenunterlagen fertig.',
    },
    tagline: 'App für Therapiezentren',
    status: 'Bald im App Store und bei Google Play',
    pitch:
      'Therapeuten erfassen in der Sitzung, Eltern sehen den Fortschritt, die Kassenunterlagen entstehen von selbst.',
    summary:
      'Azi Pot („Heute kann ich“) ist die App für Therapiezentren für Kinder (ABA, Logopädie, Heilpädagogik): Therapeuten erfassen Daten in der Sitzung, Eltern sehen den Fortschritt und die Monatsunterlagen für die rumänische Krankenkasse (CAS) entstehen von selbst.',
    audience: 'ABA-Zentren, Praxen für Logopädie und Heilpädagogik',
    where: 'Ganz Rumänien',
    features: [
      {
        title: 'Die Sitzung, direkt erfasst',
        text: 'Zwei Tipps pro Versuch: Hilfestufe und Richtig / Falsch. Funktioniert auch offline; die Daten werden gesendet, sobald wieder Empfang da ist.',
      },
      {
        title: 'Fortschritt und Berichte',
        text: 'Erfolgsquote ohne Hilfe pro Programm, Diagramme über die letzten Sitzungen und ein monatlicher PDF-Bericht für Eltern.',
      },
      {
        title: 'Kassenunterlagen ohne Nachtschichten',
        text: 'Die CAS-Anlagen, das Tätigkeitsregister und die Monatsblätter entstehen aus Daten, die das Zentrum ohnehin hat.',
      },
      {
        title: 'Eltern sehen den Fortschritt',
        text: 'Mit einem Einladungscode sieht ein Elternteil nur das eigene Kind: woran gearbeitet wurde, Hausaufgaben und die nächste Sitzung.',
      },
      {
        title: 'Kinderdaten, gut geschützt',
        text: 'Server in der Europäischen Union, verschlüsselte Daten auf dem Tablet, Zugriff nach Rollen und die Personenkennziffer nur auf dem Server.',
      },
    ],
    screens: [
      'Der Tag der Therapeutin: die heutigen Sitzungen und was Aufmerksamkeit braucht',
      'Eine Sitzung: Hilfestufe und Richtig / Falsch mit einem Tipp',
      'Fortschritt pro Programm, mit automatisch erstellten Diagrammen',
      'Der Bildschirm für das Kind: Fragen mit dem Maskottchen, ohne „verloren“',
    ],
    engineering: {
      stats: [
        { value: '36', label: 'SQL-Migrationen' },
        { value: '94', label: 'RLS-Policies in Postgres' },
        { value: '32', label: 'pgTAP-Testdateien für die Datenbank' },
        { value: '51', label: 'Testdateien in der App (Jest)' },
      ],
      items: [
        {
          title: 'Sitzungen funktionieren ohne Internet',
          problem:
            'In vielen Therapieräumen ist der Empfang schwach, und mitten in einer Sitzung kann niemand auf einen Server warten.',
          solution:
            'Alles wird zuerst in SQLite auf dem Tablet geschrieben und landet in einer Warteschlange. Die Sync-Engine sendet zuerst und lädt erst dann, inkrementell nach (updated_at, Schlüssel), mit 120 Sekunden Überlappung. Ein vorübergehender Fehler stoppt die Runde; ein dauerhafter markiert nur seine eigene Zeile, damit er den Rest der Warteschlange nicht blockiert.',
          where: 'app/src/sync/engine.ts',
        },
        {
          title: 'Verschlüsselte Daten auf dem Tablet',
          problem:
            'Ein im Raum vergessenes Tablet darf nicht zu einem Datenleck über Kinder werden.',
          solution:
            'Die lokale Datenbank ist SQLite, kompiliert mit SQLCipher. Der 256-Bit-Schlüssel wird beim ersten Start zufällig erzeugt und liegt im Keychain oder Keystore, nur auf diesem Gerät; PRAGMA key ist die erste Anweisung nach dem Öffnen, sonst würde die Datei als unverschlüsselt behandelt.',
          where: 'app/src/db/expo-driver.ts · app/src/lib/secure-storage.ts',
        },
        {
          title: 'Die CNP kommt nie aufs Tablet',
          problem:
            'Die Abrechnung mit der rumänischen Krankenkasse (CAS) braucht die persönliche Identifikationsnummer des Kindes (CNP), die sensibelsten Daten der App.',
          solution:
            'Die CNP liegt nur auf dem Server, in einer Tabelle, die nie aufs Tablet synchronisiert wird. Eine Funktion in einem privaten Schema prüft sie (13 Ziffern, Geburtsdatum, Prüfziffer), und die 94 RLS-Policies geben jeder Rolle nur, was sie sehen darf.',
          where: 'supabase/migrations/20261115120000_cas.sql',
        },
      ],
      next: 'Veröffentlichung im App Store und bei Google Play, danach die ersten Zentren, die sie in Sitzungen nutzen.',
    },
    why: {
      quote: '„Weniger Papier, mehr Zeit für die Kinder.“',
      paragraphs: [
        'In vielen Zentren landen die Sitzungsdaten zuerst auf Papier, dann in Excel, und die Kassenunterlagen entstehen abends am Monatsende.',
        'Azi Pot verlegt alles in die Sitzung: Therapeuten erfassen einmal, und Diagramme, Elternbericht und Kassenunterlagen entstehen aus denselben Daten.',
      ],
    },
  },
};

export const APPS_HOME_DE = {
  eyebrow: 'NVT Labor · eigene Apps',
  title: { main: 'Wir bauen auch', accent: 'eigene Apps.' },
  text: 'Neben den Websites unserer Kunden entwickeln wir zwei eigene Apps von Grund auf und zeigen sie, während sie wachsen.',
  now: 'Gerade in Arbeit',
  link: { label: 'Ins Labor', href: '/de/labor/' },
  pulse: {
    label: 'Öffentlich gebaut',
    live: 'Live von GitHub',
    commits: { one: '1 Commit', few: '{n} Commits', many: '{n} Commits' },
    span: '{c} in {d} Tagen, über alle drei Projekte',
    week: '{c} in den letzten 7 Tagen',
    app: 'letzter Commit {t} · {n} heute',
    today: '{c} heute, über alle drei Projekte',
    site: 'Zuletzt auf der Website, {t}:',
  },
};
