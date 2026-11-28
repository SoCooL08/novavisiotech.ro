/** Scriptul din ScrollTop.astro (mutat aici ca pagina să facă mai puține cereri). */
/**
 * Butonul „Înapoi sus”: apare după aproape un ecran de scroll, inelul arată cât din pagină s-a citit.
 * Urcă cu derularea lină nativă (imediat, cu „reduce motion”).
 */
import { afterPaint, glideTo } from '../motion';

const btn = document.querySelector<HTMLButtonElement>('[data-to-top]');
if (btn) {
  let ticking = false;
  // Înălțimea paginii se citește doar când se schimbă: citită la fiecare cadru de scroll, ar forța
  // browserul să recalculeze layout-ul chiar după animațiile GSAP din același cadru. Prima citire
  // o face ResizeObserver, după primul layout: citită sincron la pornire, ar fi calculat tot
  // layout-ul paginii în sarcina scriptului ăstuia (sarcină lungă după FCP, adică TBT).
  let max = 0;
  let screen = innerHeight;
  let y = 0;
  const measure = () => {
    screen = innerHeight;
    max = document.documentElement.scrollHeight - screen;
  };
  const update = () => {
    btn.style.setProperty('--p', max > 0 ? Math.min(y / max, 1).toFixed(4) : '0');
    btn.toggleAttribute('data-visible', y > screen * 0.9);
    ticking = false;
  };
  // pe telefon butonul e ascuns (CSS): fără lucru la fiecare cadru de scroll. Poziția se citește
  // în evenimentul scroll, nu în cadru (acolo ar forța stilurile animațiilor GSAP, ca la header).
  const shown = matchMedia('(width >= 48rem)');
  addEventListener(
    'scroll',
    () => {
      if (!shown.matches) return;
      y = scrollY;
      if (!ticking) requestAnimationFrame(update);
      ticking = true;
    },
    { passive: true },
  );
  // ResizeObserver doar măsoară (fără scrieri: o scriere acolo poate cere încă un layout în
  // același cadru); starea butonului o pune prima oară afterPaint, după ce s-a măsurat
  new ResizeObserver(measure).observe(document.body);
  addEventListener('resize', measure, { passive: true });
  afterPaint(() => {
    y = scrollY;
    update();
  });

  btn.addEventListener('click', () => {
    glideTo(0);
    // Cine folosește tastatura continuă de sus, de la logo, nu de pe un buton care tocmai dispare.
    document.querySelector<HTMLElement>('[data-header] a')?.focus({ preventScroll: true });
  });
}
