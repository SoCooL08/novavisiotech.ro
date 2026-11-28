/**
 * Programarea unui apel de 20 de minute (/programare-apel/): orele la care se poate programa, aceleași
 * în browser (lista de ore) și în Worker (/api/programare/ acceptă doar ore din listă).
 *
 * Program: luni–vineri, 10:00–17:00 ora României (ultimul apel începe la 16:30), din jumătate în
 * jumătate de oră, în următoarele 14 zile, cu cel puțin 3 ore înainte. Orele circulă ca ISO în UTC;
 * ora României (inclusiv ora de vară) o dă Intl, nu un decalaj scris de mână.
 */
export const TZ = 'Europe/Bucharest';
export const DAYS_AHEAD = 14;
const START = 10 * 60;
const END = 17 * 60;
const STEP = 30;
const LEAD_MS = 3 * 60 * 60 * 1000;
export const CALL_MINUTES = 20;

/** Decalajul față de UTC al României la momentul `ms` (minute, ex. 180 vara, 120 iarna). */
function offsetAt(ms: number): number {
  const name = new Intl.DateTimeFormat('en-US', { timeZone: TZ, timeZoneName: 'longOffset' })
    .formatToParts(new Date(ms))
    .find((p) => p.type === 'timeZoneName')?.value;
  const m = name?.match(/GMT([+-])(\d{2}):(\d{2})/);
  return m ? (m[1] === '-' ? -1 : 1) * (Number(m[2]) * 60 + Number(m[3])) : 0;
}

/** Ziua din calendar (an, lună, zi, zi a săptămânii) în România, pentru momentul `ms`. */
function localDay(ms: number) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone: TZ,
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      weekday: 'short',
    })
      .formatToParts(new Date(ms))
      .map((p) => [p.type, p.value]),
  );
  return { y: +parts.year, m: +parts.month, d: +parts.day, wd: parts.weekday as string };
}

/** Ora României y-m-d h:min → momentul UTC (ms). */
function zoned(y: number, m: number, d: number, minutes: number): number {
  const guess = Date.UTC(y, m - 1, d, 0, minutes);
  return guess - offsetAt(guess - offsetAt(guess) * 60_000) * 60_000;
}

/** Toate orele care se pot programa acum, grupate pe zile (ISO UTC). */
export function slotDays(now = Date.now()): { day: string; slots: string[] }[] {
  const out: { day: string; slots: string[] }[] = [];
  for (let i = 0; i <= DAYS_AHEAD; i++) {
    const { y, m, d, wd } = localDay(now + i * 86_400_000);
    if (wd === 'Sat' || wd === 'Sun') continue;
    const slots: string[] = [];
    for (let t = START; t + CALL_MINUTES <= END; t += STEP) {
      const at = zoned(y, m, d, t);
      if (at - now >= LEAD_MS) slots.push(new Date(at).toISOString());
    }
    if (slots.length)
      out.push({ day: `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`, slots });
  }
  return out;
}

/** Ora e una dintre cele care se pot programa acum? */
export const isBookable = (iso: string, now = Date.now()) =>
  slotDays(now).some((d) => d.slots.includes(iso));

/** Invitația de calendar (.ics) pentru apel; aceeași pentru noi și pentru client. */
export function ics(o: { start: string; title: string; description: string; uid: string }): string {
  const fmt = (ms: number) =>
    new Date(ms)
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\.\d{3}/, '');
  const start = Date.parse(o.start);
  const esc = (s: string) => s.replace(/[\\,;]/g, (c) => `\\${c}`).replace(/\n/g, '\\n');
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Nova Visio Tech//Programare apel//RO',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${o.uid}@novavisiotech.ro`,
    `DTSTAMP:${fmt(Date.now())}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(start + CALL_MINUTES * 60_000)}`,
    `SUMMARY:${esc(o.title)}`,
    `DESCRIPTION:${esc(o.description)}`,
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');
}
