/**
 * Pagina de status a clienților cu mentenanță (/status/?s=<cod>, src/components/page/StatusPage.astro,
 * src/scripts/status.ts) și emailul cu raportul lunar trimis clientului (src/lib/monitor.ts). În
 * textele `client` și `mail`, {acoladele} se completează la afișare ({de} = „de ” din „20 de zile”, doar
 * în română). Paritatea e verificată la build.
 */
import { pageHref, type Locale } from './config';
import { assertParity } from './parity';

const ro = {
  meta: {
    title: 'Statusul site-ului | Nova Visio Tech',
    description:
      'Pagina de status a clienților cu mentenanță: disponibilitatea site-ului, timpul de răspuns, certificatul SSL, backup-ul și raportul lunar.',
  },
  hero: {
    eyebrow: 'Mentenanță',
    title: 'Statusul',
    accent: 'site-ului tău.',
    lead: 'Îți verificăm site-ul la fiecare 5 minute, zi și noapte. Aici vezi ce am găsit: dacă merge, cât de repede răspunde, cât mai e valabil certificatul SSL și când s-a făcut backup-ul.',
  },
  crumb: { label: 'Status site', href: pageHref('status', 'ro') },
  noCode: {
    title: 'Pagina ta de status are un link personal.',
    text: 'O primesc clienții cu mentenanță, odată cu primul raport. Nu-l mai găsești? Scrie-ne și ți-l retrimitem.',
    service: { label: 'Vezi ce include mentenanța', href: pageHref('mentenanta', 'ro') },
    contact: { label: 'Scrie-ne', href: pageHref('contact', 'ro') },
  },
  client: {
    loading: 'Se încarcă datele…',
    notFound: 'Linkul nu e valid. Verifică-l sau scrie-ne și ți-l retrimitem.',
    error: 'Nu am putut încărca datele. Mai încearcă o dată peste un minut.',
    up: 'Site-ul funcționează',
    down: 'Site-ul nu răspunde',
    pending: 'Prima verificare e în curs',
    lastCheck: 'Ultima verificare: {time}',
    downSince: 'Nu răspunde din {time}',
    last30: 'Ultimele 30 de zile',
    month: 'Raportul lunar: {month}',
    uptime: 'Disponibilitate',
    uptimeSub: '{down} min nefuncțional',
    response: 'Timp mediu de răspuns',
    responseSub: 'măsurat la fiecare verificare',
    ssl: 'Certificat SSL',
    sslDays: 'expiră în {n} {de}zile',
    sslExpired: 'a expirat',
    sslUnknown: 'în verificare',
    sslSub: '{issuer}, valabil până pe {date}',
    backup: 'Backup',
    backupEvery: {
      daily: 'zilnic',
      weekly: 'săptămânal',
      change: 'la fiecare modificare',
    },
    backupKeep: 'păstrat {n} {de}zile',
    backupAll: 'cu tot istoricul',
    backupChecked: 'verificat pe {date}',
    noData: 'fără date',
    days: 'Zi cu zi',
    dayTip: '{date}: {pct}',
    dayTipDown: '{date}: {pct}, {down} min nefuncțional',
    legend: {
      good: 'a mers tot timpul',
      warn: 'peste 99%',
      bad: 'sub 99%',
      none: 'fără date',
    },
    incidents: 'Întreruperi',
    noIncidents: 'Nicio întrerupere în perioada asta.',
    ongoing: 'în curs',
    duration: '{n} min',
    durationLong: '{h} h {m} min',
    code: 'cod {code}',
    timeout: 'fără răspuns',
    reports: 'Rapoarte lunare',
    pick: 'Alege perioada',
    pdf: 'Descarcă raportul (PDF)',
    note: 'Verificăm site-ul din rețeaua Cloudflare la fiecare 5 minute. O întrerupere se trece în listă după două verificări nereușite la rând, iar noi primim imediat un email.',
  },
  mail: {
    subject: 'Raportul lunar pentru {site}: {month}',
    body: 'Bună ziua,\n\nRaportul lunar pentru {site}, {month}:\n\nDisponibilitate: {uptime}\nTimp mediu de răspuns: {response}\nÎntreruperi: {incidents}\nCertificat SSL: {ssl}\n\nRaportul complet, cu descărcare PDF:\n{link}\n\nO zi bună,\nNova Visio Tech',
  },
};

export type StatusContent = typeof ro;

const en: StatusContent = {
  meta: {
    title: 'Website status | Nova Visio Tech',
    description:
      'The status page for maintenance clients: website availability, response time, SSL certificate, backups and the monthly report.',
  },
  hero: {
    eyebrow: 'Maintenance',
    title: 'Your website’s',
    accent: 'status.',
    lead: 'We check your website every 5 minutes, day and night. Here you can see what we found: whether it’s up, how fast it responds, how long the SSL certificate is still valid and when the last backup ran.',
  },
  crumb: { label: 'Website status', href: pageHref('status', 'en') },
  noCode: {
    title: 'Your status page has a personal link.',
    text: 'Maintenance clients receive it with their first report. Can’t find it? Write to us and we’ll send it again.',
    service: { label: 'See what maintenance includes', href: pageHref('mentenanta', 'en') },
    contact: { label: 'Write to us', href: pageHref('contact', 'en') },
  },
  client: {
    loading: 'Loading the data…',
    notFound: 'This link isn’t valid. Check it or write to us and we’ll send it again.',
    error: 'We couldn’t load the data. Please try again in a minute.',
    up: 'The website is up',
    down: 'The website isn’t responding',
    pending: 'The first check is running',
    lastCheck: 'Last check: {time}',
    downSince: 'Not responding since {time}',
    last30: 'Last 30 days',
    month: 'Monthly report: {month}',
    uptime: 'Availability',
    uptimeSub: '{down} min down',
    response: 'Average response time',
    responseSub: 'measured at every check',
    ssl: 'SSL certificate',
    sslDays: 'expires in {n} days',
    sslExpired: 'has expired',
    sslUnknown: 'being checked',
    sslSub: '{issuer}, valid until {date}',
    backup: 'Backup',
    backupEvery: {
      daily: 'daily',
      weekly: 'weekly',
      change: 'on every change',
    },
    backupKeep: 'kept for {n} days',
    backupAll: 'with the full history',
    backupChecked: 'checked on {date}',
    noData: 'no data',
    days: 'Day by day',
    dayTip: '{date}: {pct}',
    dayTipDown: '{date}: {pct}, {down} min down',
    legend: {
      good: 'up all day',
      warn: 'above 99%',
      bad: 'below 99%',
      none: 'no data',
    },
    incidents: 'Outages',
    noIncidents: 'No outages in this period.',
    ongoing: 'ongoing',
    duration: '{n} min',
    durationLong: '{h} h {m} min',
    code: 'code {code}',
    timeout: 'no response',
    reports: 'Monthly reports',
    pick: 'Choose the period',
    pdf: 'Download the report (PDF)',
    note: 'We check the website from the Cloudflare network every 5 minutes. An outage is listed after two failed checks in a row, and we get an email right away.',
  },
  mail: {
    subject: 'Monthly report for {site}: {month}',
    body: 'Hello,\n\nThe monthly report for {site}, {month}:\n\nAvailability: {uptime}\nAverage response time: {response}\nOutages: {incidents}\nSSL certificate: {ssl}\n\nThe full report, with a PDF download:\n{link}\n\nHave a good day,\nNova Visio Tech',
  },
};

const de: StatusContent = {
  meta: {
    title: 'Website-Status | Nova Visio Tech',
    description:
      'Die Statusseite für Wartungskunden: Verfügbarkeit der Website, Antwortzeit, SSL-Zertifikat, Backups und der Monatsbericht.',
  },
  hero: {
    eyebrow: 'Wartung',
    title: 'Der Status',
    accent: 'Ihrer Website.',
    lead: 'Wir prüfen Ihre Website alle 5 Minuten, Tag und Nacht. Hier sehen Sie, was wir gefunden haben: ob sie läuft, wie schnell sie antwortet, wie lange das SSL-Zertifikat noch gültig ist und wann das letzte Backup lief.',
  },
  crumb: { label: 'Website-Status', href: pageHref('status', 'de') },
  noCode: {
    title: 'Ihre Statusseite hat einen persönlichen Link.',
    text: 'Wartungskunden erhalten ihn mit dem ersten Bericht. Nicht mehr auffindbar? Schreiben Sie uns, wir schicken ihn erneut.',
    service: { label: 'Was die Wartung umfasst', href: pageHref('mentenanta', 'de') },
    contact: { label: 'Schreiben Sie uns', href: pageHref('contact', 'de') },
  },
  client: {
    loading: 'Daten werden geladen…',
    notFound:
      'Dieser Link ist ungültig. Prüfen Sie ihn oder schreiben Sie uns, wir schicken ihn erneut.',
    error: 'Die Daten konnten nicht geladen werden. Bitte versuchen Sie es in einer Minute erneut.',
    up: 'Die Website läuft',
    down: 'Die Website antwortet nicht',
    pending: 'Die erste Prüfung läuft',
    lastCheck: 'Letzte Prüfung: {time}',
    downSince: 'Keine Antwort seit {time}',
    last30: 'Letzte 30 Tage',
    month: 'Monatsbericht: {month}',
    uptime: 'Verfügbarkeit',
    uptimeSub: '{down} Min. nicht erreichbar',
    response: 'Durchschnittliche Antwortzeit',
    responseSub: 'bei jeder Prüfung gemessen',
    ssl: 'SSL-Zertifikat',
    sslDays: 'läuft in {n} Tagen ab',
    sslExpired: 'ist abgelaufen',
    sslUnknown: 'wird geprüft',
    sslSub: '{issuer}, gültig bis {date}',
    backup: 'Backup',
    backupEvery: {
      daily: 'täglich',
      weekly: 'wöchentlich',
      change: 'bei jeder Änderung',
    },
    backupKeep: '{n} Tage aufbewahrt',
    backupAll: 'mit dem gesamten Verlauf',
    backupChecked: 'geprüft am {date}',
    noData: 'keine Daten',
    days: 'Tag für Tag',
    dayTip: '{date}: {pct}',
    dayTipDown: '{date}: {pct}, {down} Min. nicht erreichbar',
    legend: {
      good: 'den ganzen Tag erreichbar',
      warn: 'über 99%',
      bad: 'unter 99%',
      none: 'keine Daten',
    },
    incidents: 'Ausfälle',
    noIncidents: 'Keine Ausfälle in diesem Zeitraum.',
    ongoing: 'läuft noch',
    duration: '{n} Min.',
    durationLong: '{h} Std. {m} Min.',
    code: 'Code {code}',
    timeout: 'keine Antwort',
    reports: 'Monatsberichte',
    pick: 'Zeitraum wählen',
    pdf: 'Bericht herunterladen (PDF)',
    note: 'Wir prüfen die Website alle 5 Minuten aus dem Cloudflare-Netz. Ein Ausfall wird nach zwei fehlgeschlagenen Prüfungen in Folge aufgeführt, und wir bekommen sofort eine E-Mail.',
  },
  mail: {
    subject: 'Monatsbericht für {site}: {month}',
    body: 'Guten Tag,\n\nder Monatsbericht für {site}, {month}:\n\nVerfügbarkeit: {uptime}\nDurchschnittliche Antwortzeit: {response}\nAusfälle: {incidents}\nSSL-Zertifikat: {ssl}\n\nDer vollständige Bericht, mit PDF-Download:\n{link}\n\nEinen schönen Tag,\nNova Visio Tech',
  },
};

const STATUS: Record<Locale, StatusContent> = { ro, en, de };
for (const l of ['en', 'de'] as const) assertParity(ro, STATUS[l], l, 'status');

export const status = (locale: Locale): StatusContent => STATUS[locale];
export type StatusClient = StatusContent['client'];
