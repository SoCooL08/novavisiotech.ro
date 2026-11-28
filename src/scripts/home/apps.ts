/** Scriptul secțiunii „Laboratorul” (Apps.astro), adus de src/scripts/home.ts. */
import appsCss from '../../components/home/apps.css?url';
import { refreshScroll } from '../motion';

// Stilurile secțiunii (apps.css) se cer cu 1,5 ecrane înainte să ajungă secțiunea în ecran.
const section = document.querySelector('#aplicatii');
if (section) {
  const io = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = appsCss;
      // secțiunea își schimbă înălțimea când vin stilurile; secțiunile fixate de dedesubt se recalculează
      link.onload = refreshScroll;
      document.head.appendChild(link);
    },
    { rootMargin: '150% 0px' },
  );
  io.observe(section);
}
