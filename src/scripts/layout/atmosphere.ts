/** Scriptul din Atmosphere.astro (mutat aici ca pagina să facă mai puține cereri). */
import { finePointer, reducedMotion } from '../motion';

const light = document.querySelector<HTMLElement>('[data-cursor-light]');
if (light && finePointer() && !reducedMotion()) {
  // pornește din mijlocul ecranului; mărimea ferestrei se citește la prima mișcare, nu la pornire
  let x = 0;
  let y = 0;
  let cx = -1;
  let cy = -1;
  let raf = 0;
  const tick = () => {
    cx += (x - cx) * 0.08;
    cy += (y - cy) * 0.08;
    light.style.translate = `${cx.toFixed(1)}px ${cy.toFixed(1)}px`;
    raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.5 ? requestAnimationFrame(tick) : 0;
  };
  addEventListener(
    'pointermove',
    (e) => {
      x = e.clientX;
      y = e.clientY;
      if (cx < 0) {
        cx = innerWidth / 2;
        cy = innerHeight / 3;
      }
      light.setAttribute('data-on', '');
      if (!raf) raf = requestAnimationFrame(tick);
    },
    { passive: true },
  );
}
