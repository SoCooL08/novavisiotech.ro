/**
 * Scriptul din <head> al paginilor care primesc morph-ul (MorphIn.astro) și hash-ul lui pentru CSP.
 * Astro nu face hash pentru scripturile `is:inline`, așa că pagina îl adaugă singură, în frontmatter:
 * `Astro.csp?.insertScriptHash(MORPH_IN_HASH)` (în fișierul paginii, ca să ajungă în meta-ul CSP).
 *
 * La sosire (`pagereveal`, cu tranziție, de pe alt URL al site-ului), fiecare țintă
 * `[data-morph-target="<nume>"]` care se vede (sus în ecran) primește numele ei de tranziție și
 * `data-morphed` (MorphStyles îi oprește animația de intrare). O țintă de sub ecran (coperta unui
 * articol pe telefon) rămâne nenumită: imaginea n-ar avea unde să zboare.
 * Textul e scris pe un rând ca hash-ul să nu depindă de Prettier.
 */
import { createHash } from 'node:crypto';

export const MORPH_IN = `addEventListener('pagereveal',function(e){var a=window.navigation&&navigation.activation;if(!e.viewTransition||!a||!a.from||!a.from.url||new URL(a.from.url).origin!==location.origin)return;document.querySelectorAll('[data-morph-target]').forEach(function(t){var r=t.getBoundingClientRect();if(r.top<innerHeight*0.85&&r.bottom>0){t.style.viewTransitionName=t.dataset.morphTarget;t.dataset.morphed=''}})})`;

export const MORPH_IN_HASH: `sha256-${string}` = `sha256-${createHash('sha256').update(MORPH_IN).digest('base64')}`;
