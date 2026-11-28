/**
 * Site-urile cu mentenanță pe care le verificăm la 5 minute (src/lib/monitor.ts). Fiecare primește
 * pagina lui de status: /status/?s=<id> (sau /en/status/, /de/status/, după limba clientului),
 * cu disponibilitatea, timpul de răspuns, certificatul SSL, backup-ul și rapoartele lunare.
 *
 * Un client nou: copiază rândul „demo” și schimbă-l. `id` e partea secretă din link: litere mici
 * și cifre, greu de ghicit (ex. `node -e "console.log(crypto.randomUUID().slice(0, 13))"`).
 * Repo-ul e privat, deci emailurile din `reportTo` nu ajung publice.
 */
import type { Locale } from '../i18n/config';

export type BackupPlan = {
  /** Cât de des se face: zilnic, săptămânal sau la fiecare modificare (site-uri în git). */
  every: 'daily' | 'weekly' | 'change';
  /** Câte zile se păstrează copiile (0 = tot istoricul). */
  keepDays: number;
  /** Ultima dată când am verificat că backup-ul există și se poate restaura (AAAA-LL-ZZ). */
  checked: string;
};

export type MonitoredSite = {
  id: string;
  /** Numele afișat pe pagină și în emailuri. */
  name: string;
  /** Adresa verificată (prima pagină a site-ului). */
  url: string;
  /** Limba paginii de status din link și a raportului lunar trimis clientului. */
  lang: Locale;
  backup: BackupPlan;
  /** Opțional: emailurile clientului care primesc raportul lunar (pe 1 ale lunii). */
  reportTo?: string[];
};

export const SITES: readonly MonitoredSite[] = [
  {
    // exemplul public, pentru prezentări: site-ul nostru
    id: 'demo',
    name: 'Nova Visio Tech',
    url: 'https://novavisiotech.ro/',
    lang: 'ro',
    backup: { every: 'change', keepDays: 0, checked: '2026-10-22' },
  },
];

export const siteById = (id: string) => SITES.find((s) => s.id === id);
