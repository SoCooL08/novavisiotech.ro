/**
 * Aplicațiile proprii Nova Visio Tech (construite „în public”), afișate în portofoliu lângă site-uri.
 * Capturile sunt ecrane reale din aplicații, cu date demo (inițiale și meciuri de probă). Nicio cifră
 * de utilizatori sau de vânzări până nu există una reală. Textele stau în src/i18n/aplicatii*.ts.
 */
import type { ImageMetadata } from 'astro';
import azipotAcasa from '../assets/apps/azipot-t-acasa.png';
import azipotCopil from '../assets/apps/azipot-c-q.png';
import azipotGrafice from '../assets/apps/azipot-t-grafice.png';
import azipotIcon from '../assets/apps/azipot-icon.png';
import azipotSedinta from '../assets/apps/azipot-s03.png';
import maielocAcasa from '../assets/apps/maieloc-acasa.jpg';
import maielocBilet from '../assets/apps/maieloc-bilet.png';
import maielocIcon from '../assets/apps/maieloc-icon.png';
import maielocMeci from '../assets/apps/maieloc-meci.jpg';

export type App = {
  /** Cheia din texte și adresa: /portofoliu/<id>/. */
  id: string;
  name: string;
  domain: string;
  url: string;
  icon: ImageMetadata;
  /** Ecranele, în ordinea poveștii; primul e cel din card. */
  screens: ImageMetadata[];
  /** Culoarea aplicației (glow-ul din spatele telefonului). */
  accent: string;
  /** „Scena”: noapte cu reflectoare (sport) sau calmă (terapie). */
  mood: 'night' | 'calm';
  /** schema.org applicationCategory */
  category: string;
  /** Tehnologiile, așa cum sunt în proiect (nu se traduc). */
  stack: string[];
};

export const APPS: App[] = [
  {
    id: 'mai-e-loc',
    name: 'Mai e loc?',
    domain: 'maieloc.ro',
    url: 'https://maieloc.ro/',
    icon: maielocIcon,
    screens: [maielocMeci, maielocAcasa, maielocBilet],
    accent: '#ff7a1a',
    mood: 'night',
    category: 'SportsApplication',
    stack: ['Expo (iOS + Android)', 'Next.js', 'Supabase'],
  },
  {
    id: 'azi-pot',
    name: 'Azi Pot',
    domain: 'azipot.ro',
    url: 'https://azipot.ro/',
    icon: azipotIcon,
    screens: [azipotAcasa, azipotSedinta, azipotGrafice, azipotCopil],
    accent: '#2ee6c6',
    mood: 'calm',
    category: 'HealthApplication',
    stack: ['Expo (iOS + Android)', 'Supabase (Frankfurt)', 'Offline-first', 'PDF (dosarul CAS)'],
  },
];

export const APP_IDS = APPS.map((a) => a.id);
export const appById = (id: string) => APPS.find((a) => a.id === id);
