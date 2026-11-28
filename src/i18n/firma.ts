/**
 * „Vezi-ți firma” de pe prima pagină: câmpul în care vizitatorul scrie numele firmei, iar machetele
 * din servicii și promisiuni îl preiau. Câmpul îl construiește src/scripts/home/services.ts când
 * secțiunea se apropie, deci textele de aici nu intră în HTML-ul primei pagini (bugetul de 44.000 B).
 * `wa` se adaugă la finalul mesajelor de WhatsApp, înaintea numelui.
 */
import type { Locale } from './config';

export const FIRMA: Record<Locale, { label: string; placeholder: string; wa: string }> = {
  ro: {
    label: 'Vezi-le cu numele firmei tale',
    placeholder: 'Cum se numește firma ta?',
    wa: 'Firma mea:',
  },
  en: {
    label: 'See them with your business name',
    placeholder: 'What is your business called?',
    wa: 'My business:',
  },
  de: {
    label: 'Mit dem Namen Ihrer Firma ansehen',
    placeholder: 'Wie heißt Ihre Firma?',
    wa: 'Meine Firma:',
  },
};
