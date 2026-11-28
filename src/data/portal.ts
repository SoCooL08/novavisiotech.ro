/**
 * Portalul clienților (/portal/): cine poate intra (emailurile) și ce vede: etapa proiectului, ce
 * urmează, tranșele de plată și fișierele. Clientul intră cu un link primit pe email (fără parolă),
 * doar dacă adresa lui e aici. Textele proiectului (nume, „ce urmează”, fișiere, tranșe) se scriu
 * direct în limba clientului.
 *
 * Un client nou: copiază rândul „demo”. După commit + deploy, clientul poate intra din /portal/.
 * Repo-ul e privat, deci emailurile și sumele nu ajung publice.
 */
import { SITE } from '../config/site';
import type { Locale } from '../i18n/config';

/** Etapele unui proiect, în ordine (textele lor: i18n/portal.ts → steps). */
export const STEPS = ['oferta', 'design', 'dezvoltare', 'testare', 'lansat', 'mentenanta'] as const;
export type Step = (typeof STEPS)[number];

export type Payment = {
  /** Ex. „Avans 50%”. */
  label: string;
  amount: number;
  /** Scadența (AAAA-LL-ZZ). */
  due: string;
  /** Data plății (AAAA-LL-ZZ); lipsește cât timp nu e plătită. */
  paid?: string;
};

export type ProjectFile = {
  label: string;
  /** Linkul fișierului (Google Drive, PDF de pe site etc.). */
  href: string;
};

export type Project = {
  name: string;
  /** Adresa site-ului (după lansare sau varianta de test). */
  url?: string;
  step: Step;
  /** Ce urmează, pe scurt. */
  next?: string;
  /** Lansarea estimată (AAAA-LL-ZZ). */
  launch?: string;
  currency: 'EUR' | 'RON';
  payments: Payment[];
  files: ProjectFile[];
  /** Codul paginii de status (src/data/monitorizare.ts), pentru clienții cu mentenanță. */
  statusId?: string;
};

export type PortalClient = {
  /** Adresele de email cu care clientul poate cere linkul de intrare. */
  emails: string[];
  /** Cum îl salutăm: „Bună, Ana!”. */
  name: string;
  company: string;
  lang: Locale;
  projects: Project[];
};

export const CLIENTS: readonly PortalClient[] = [
  {
    // clientul de prezentare: linkul ajunge pe adresa firmei
    emails: [SITE.email],
    name: 'Serban',
    company: 'Nova Visio Tech (demo)',
    lang: 'ro',
    projects: [
      {
        name: 'Site de prezentare',
        url: 'https://novavisiotech.ro/',
        step: 'dezvoltare',
        next: 'Îți trimitem varianta de test până vineri: o verifici pe telefon și ne spui ce schimbăm.',
        launch: '2026-11-16',
        currency: 'EUR',
        payments: [
          { label: 'Avans 50%', amount: 645, due: '2026-10-15', paid: '2026-10-15' },
          { label: 'Tranșa 2 (25%)', amount: 323, due: '2026-11-02' },
          { label: 'Tranșa finală (25%), la lansare', amount: 322, due: '2026-11-16' },
        ],
        files: [
          { label: 'Pachetele și prețurile', href: 'https://novavisiotech.ro/preturi/' },
          { label: 'Ce include mentenanța', href: 'https://novavisiotech.ro/mentenanta-site/' },
        ],
        statusId: 'demo',
      },
    ],
  },
];

export const clientByEmail = (email: string) => {
  const e = email.trim().toLowerCase();
  return CLIENTS.find((c) => c.emails.some((x) => x.toLowerCase() === e));
};
