/** Scriptul din Promises.astro (mutat aici ca pagina să facă mai puține cereri). */
import promisesCss from '../../components/home/promises.css?url';
import { finePointer, reducedMotion } from '../motion';

// Stilurile secțiunii (promises.css) se cer cu 1,5 ecrane înainte să ajungă secțiunea în ecran.
const section = document.querySelector('#promisiuni');
if (section) {
  const io = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = promisesCss;
      document.head.appendChild(link);
    },
    { rootMargin: '150% 0px' },
  );
  io.observe(section);
}

const bento = document.querySelector<HTMLElement>('[data-bento]');
const tiles = [...document.querySelectorAll<HTMLElement>('[data-tile]')];

// mini-animațiile rulează doar cât grila e în ecran
if (bento) {
  new IntersectionObserver(([e]) => bento.toggleAttribute('data-inview', e.isIntersecting), {
    threshold: 0.15,
  }).observe(bento);
}

// marginea luminoasă urmărește cursorul pe toată grila (fiecare card își calculează poziția)
if (bento && finePointer() && !reducedMotion()) {
  bento.addEventListener('pointermove', (e) => {
    tiles.forEach((t) => {
      const r = t.getBoundingClientRect();
      t.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(0)}px`);
      t.style.setProperty('--my', `${(e.clientY - r.top).toFixed(0)}px`);
    });
  });
}

// Intrarea cardurilor: .wow-depth (styles/wow.css), legată de scroll, ca restul cardurilor.
