/**
 * Scripturile secțiunilor de pe prima pagină (src/components/home/HomePage.astro), într-un singur
 * modul: browserul face o cerere în loc de șase, iar Lighthouse (telefon lent, simulat) vede LCP-ul
 * cu ~300 ms mai devreme. Ordinea e cea din pagină.
 */
import './home/hero';
import './home/apps';
import './home/services';
import './home/portfolio';
import './home/reels';
import './home/process';
import './home/pricing';
import './home/promises';
