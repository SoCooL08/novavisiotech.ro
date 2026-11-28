/** Scriptul din Portfolio.astro (mutat aici ca pagina să facă mai puține cereri). */
import uiCss from '../../components/home/portfolio-ui.css?url';
import {
  finePointer,
  loadMotion,
  onFirstInteraction,
  reducedMotion,
  refreshScroll,
  stillBelow,
} from '../motion';

const section = document.querySelector<HTMLElement>('[data-pf]');
const track = document.querySelector<HTMLElement>('[data-pf-track]');
const glow = document.querySelector<HTMLElement>('[data-pf-glow]');
/** Proiectele clienților; `slides` are în plus cardul de la final („Proiectul tău poate fi următorul”). */
const panels = [...document.querySelectorAll<HTMLElement>('[data-pf-panel]')];
const slides = track ? [...track.querySelectorAll<HTMLElement>('.pf-panel')] : [];
const MINT = '#2ee6c6';

// Culoarea brandului fiecărui client (prin CSSOM: atributele style sunt blocate de CSP).
panels.forEach((p) => p.dataset.accent && p.style.setProperty('--accent', p.dataset.accent));
// Literele numelui urcă pe rând: fiecare își știe poziția (pentru întârziere).
panels.forEach((p) =>
  p
    .querySelectorAll<HTMLElement>('.pf-name .ch')
    .forEach((ch, k) => ch.style.setProperty('--i', `${k}`)),
);

// Pe desktop, imaginile vecinilor ar porni la încărcare abia când proiectul vine spre centru (și
// s-ar decoda chiar în timpul mișcării: sacadat). Le cerem și le decodăm din timp, cât secțiunea e
// încă la un ecran-două distanță. Pe telefon se cer pe rând: doar proiectul activ și vecinii lui.
if (section && matchMedia('(min-width: 1024px)').matches) {
  const warm = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      warm.disconnect();
      section.querySelectorAll<HTMLImageElement>('img').forEach((img) => {
        img.loading = 'eager';
        img.decode().catch(() => {});
      });
    },
    { rootMargin: '150% 0px' },
  );
  warm.observe(section);
}

// Cifra rezultatului numără în sus o singură dată, când proiectul ajunge în centru și se vede
// (odată cu intrarea textului), nu când cardul abia a intrat pe margine.
const counted = new WeakSet<Element>();
const countUp = (panel: HTMLElement | undefined) => {
  const el = panel?.querySelector<HTMLElement>('[data-count]');
  if (!panel || !el || counted.has(el) || reducedMotion()) return;
  if (!panel.hasAttribute('data-active') || !panel.hasAttribute('data-inview')) return;
  counted.add(el);
  const m = (el.dataset.count ?? '').match(/^([^\d]*)(\d+)(.*)$/);
  if (!m) return;
  const [, pre, num, post] = m;
  const t0 = performance.now() + 350;
  const tick = (now: number) => {
    const k = Math.min(Math.max((now - t0) / 1300, 0), 1);
    el.textContent = `${pre}${Math.round(+num * (1 - Math.pow(1 - k, 3)))}${post}`;
    if (k < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

// Ecranele „vii” (derulare automată), textul în cascadă și cifra pornesc doar cât proiectul se vede.
const live = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      e.target.toggleAttribute('data-inview', e.isIntersecting);
      if (e.isIntersecting) countUp(e.target as HTMLElement);
    }),
  { threshold: 0.35 },
);
slides.forEach((p) => live.observe(p));

// Cursorul „Vezi site-ul” urmărește mouse-ul deasupra dispozitivelor (doar mouse).
const cursor = document.querySelector<HTMLElement>('[data-pf-cursor]');
if (cursor && finePointer() && !reducedMotion()) {
  let x = 0;
  let y = 0;
  let cx = 0;
  let cy = 0;
  let raf = 0;
  const follow = () => {
    cx += (x - cx) * 0.2;
    cy += (y - cy) * 0.2;
    cursor.style.translate = `${cx.toFixed(1)}px ${cy.toFixed(1)}px`;
    raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.5 ? requestAnimationFrame(follow) : 0;
  };
  document.querySelectorAll<HTMLElement>('[data-pf-hover]').forEach((el) => {
    el.addEventListener('pointerenter', (e) => {
      x = cx = e.clientX;
      y = cy = e.clientY;
      cursor.style.translate = `${x}px ${y}px`;
      cursor.setAttribute('data-on', '');
    });
    el.addEventListener('pointerleave', () => cursor.removeAttribute('data-on'));
    el.addEventListener('pointermove', (e) => {
      x = e.clientX;
      y = e.clientY;
      if (!raf) raf = requestAnimationFrame(follow);
    });
  });
}

// Mouse deasupra proiectului: rama și lumina urmăresc cursorul, laptopul și telefonul se înclină
// (telefonul e mai în față, deci se mișcă mai mult), iar pe ecrane trece o reflexie ca pe sticlă.
if (finePointer() && !reducedMotion()) {
  panels.forEach((panel) => {
    const devices = panel.querySelector<HTMLElement>('[data-pf-hover]');
    const stage = panel.querySelector<HTMLElement>('[data-pf-stage]');
    let e: PointerEvent | undefined;
    let raf = 0;
    const paint = () => {
      raf = 0;
      if (!e) return;
      // întâi citim pozițiile, apoi scriem stilurile: altfel browserul recalculează layout-ul la fiecare cadru
      const r = panel.getBoundingClientRect();
      const d = devices?.matches(':hover') ? devices.getBoundingClientRect() : undefined;
      panel.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(0)}px`);
      panel.style.setProperty('--my', `${(e.clientY - r.top).toFixed(0)}px`);
      if (!d || !stage) return;
      const px = Math.min(Math.max((e.clientX - d.left) / d.width, 0), 1);
      const py = Math.min(Math.max((e.clientY - d.top) / d.height, 0), 1);
      stage.style.setProperty('--ry', `${((px - 0.5) * 16).toFixed(2)}deg`);
      stage.style.setProperty('--rx', `${((0.5 - py) * 11).toFixed(2)}deg`);
      stage.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
      stage.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
    };
    panel.addEventListener('pointermove', (ev) => {
      e = ev;
      if (!raf) raf = requestAnimationFrame(paint);
    });
    devices?.addEventListener('pointerleave', () =>
      ['--rx', '--ry', '--gx', '--gy'].forEach((p) => stage?.style.removeProperty(p)),
    );
  });
}

/*
 * Scena cover-flow (stilurile și descrierea: portfolio-ui.css). Proiectele stau în aceeași celulă;
 * scriptul îi spune fiecăruia unde e față de centru (`--o`, `--a`, `--op`), iar mișcarea o face
 * tranziția din CSS, pe transform + opacity. Banda e circulară: după ultimul card vine primul.
 * Nimic nu e legat de scroll-ul paginii.
 */
function carousel(root: HTMLElement, band: HTMLElement) {
  const n = slides.length;
  const still = reducedMotion();
  const dots: HTMLElement[] = [];
  let active = 0;
  /** Cât e trasă banda cu mouse-ul sau cu degetul, în proiecte (0 când nu se trage). */
  let shift = 0;

  const layout = () =>
    slides.forEach((slide, i) => {
      // distanța până la centru, pe drumul cel mai scurt al benzii circulare
      const o = ((((i - active - shift + n / 2) % n) + n) % n) - n / 2;
      const d = Math.abs(o);
      slide.style.setProperty('--o', o.toFixed(3));
      slide.style.setProperty('--a', Math.min(d, 1).toFixed(3));
      slide.style.setProperty(
        '--op',
        (d <= 1 ? 1 - 0.6 * d : Math.max(0, (0.4 * (1.7 - d)) / 0.7)).toFixed(3),
      );
      slide.toggleAttribute('data-far', d >= 1.7);
    });

  const show = (i: number) => {
    active = ((i % n) + n) % n;
    glow?.style.setProperty('--accent', slides[active].dataset.accent ?? MINT);
    slides.forEach((slide, k) => {
      slide.toggleAttribute('data-active', k === active);
      // doar proiectul din centru poate fi atins sau primi focus; un click pe un vecin ajunge la bandă
      slide.inert = k !== active;
    });
    dots.forEach((dot, k) => {
      if (k === active) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    countUp(slides[active]);
    layout();
  };
  /** Alegerea omului (săgeată, miniatură, tragere, tastă) oprește schimbarea automată. */
  const pick = (i: number) => {
    root.removeAttribute('data-auto');
    show(i);
  };

  // Dock-ul: câte o miniatură pe proiect, din captura de telefon cea mai mică (deja în srcset).
  const dock = root.querySelector<HTMLElement>('[data-pf-dock]');
  slides.forEach((slide, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'pf-dot';
    const name = (slide.querySelector('.sr-only') ?? slide.querySelector('.eyebrow'))?.textContent;
    dot.setAttribute('aria-label', name?.trim() ?? '');
    dot.style.setProperty('--accent', slide.dataset.accent ?? MINT);
    const src = slide
      .querySelector<HTMLImageElement>('[data-pf-phone] img')
      ?.srcset.split(/,\s+/)
      .map((candidate) => candidate.trim().split(/\s+/))
      .sort((a, b) => parseInt(a[1]) - parseInt(b[1]))[0]?.[0];
    if (src) {
      const img = new Image();
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.draggable = false;
      img.src = src;
      dot.appendChild(img);
    } else dot.textContent = '+';
    const tip = document.createElement('span');
    tip.className = 'pf-tip';
    tip.setAttribute('aria-hidden', 'true');
    tip.textContent = name?.trim() ?? '';
    dot.appendChild(tip);
    dot.addEventListener('click', () => pick(i));
    dock?.appendChild(dot);
    dots.push(dot);
  });
  root.querySelector('[data-pf-prev]')?.addEventListener('click', () => pick(active - 1));
  root.querySelector('[data-pf-next]')?.addEventListener('click', () => pick(active + 1));

  // Dock-ul se „umflă” sub cursor, ca în macOS (doar mouse): fiecare miniatură crește cu cât e mai
  // aproape de cursor. Centrele se citesc o dată, la intrarea mouse-ului.
  if (dock && finePointer() && !still) {
    let centers: number[] = [];
    dock.addEventListener('pointerenter', () => {
      centers = dots.map((dot) => {
        const r = dot.getBoundingClientRect();
        return r.left + r.width / 2;
      });
    });
    dock.addEventListener('pointermove', (e) =>
      dots.forEach((dot, i) => {
        const k = Math.max(0, 1 - Math.abs(e.clientX - centers[i]) / 120);
        dot.style.setProperty('--k', (k * k).toFixed(3));
      }),
    );
    dock.addEventListener('pointerleave', () =>
      dots.forEach((dot) => dot.style.removeProperty('--k')),
    );
  }

  band.addEventListener('keydown', (e) => {
    const to = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: n - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    pick(to);
  });

  // Tragerea cu mouse-ul sau cu degetul: banda urmărește mâna, apoi se așază pe proiectul cel mai
  // apropiat (o mișcare scurtă și rapidă trece la următorul). Pe verticală, pagina derulează normal.
  let start: { x: number; y: number; id: number; t: number; step: number } | undefined;
  let dragging = false;
  let swallow = false;
  let raf = 0;
  band.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    start = {
      x: e.clientX,
      y: e.clientY,
      id: e.pointerId,
      t: e.timeStamp,
      step: slides[active].offsetWidth || 1,
    };
  });
  band.addEventListener('pointermove', (e) => {
    if (!start || e.pointerId !== start.id) return;
    const dx = e.clientX - start.x;
    if (!dragging) {
      if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(e.clientY - start.y)) return;
      dragging = true;
      // mișcarea continuă și când mâna iese de pe bandă
      try {
        band.setPointerCapture(e.pointerId);
      } catch {}
      band.setAttribute('data-drag', '');
      root.removeAttribute('data-auto');
    }
    shift = -dx / start.step;
    if (!raf)
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (dragging) layout();
      });
  });
  const release = (e: PointerEvent) => {
    if (!start || e.pointerId !== start.id) return;
    const dx = e.clientX - start.x;
    const speed = dx / Math.max(e.timeStamp - start.t, 1);
    start = undefined;
    if (!dragging) return;
    dragging = false;
    // click-ul care urmează după o tragere nu deschide linkul și nu schimbă proiectul
    swallow = true;
    setTimeout(() => (swallow = false), 80);
    let move = Math.round(shift);
    if (!move && (Math.abs(dx) > 60 || Math.abs(speed) > 0.45)) move = dx < 0 ? 1 : -1;
    shift = 0;
    band.removeAttribute('data-drag');
    show(active + Math.max(-2, Math.min(2, move)));
  };
  band.addEventListener('pointerup', release);
  band.addEventListener('pointercancel', release);
  band.addEventListener('dragstart', (e) => e.preventDefault());
  band.addEventListener(
    'click',
    (e) => {
      if (swallow) {
        swallow = false;
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      // click pe un vecin (inert, deci ținta e banda): vine în centru
      if (e.target === band) pick(active + (e.clientX > innerWidth / 2 ? 1 : -1));
    },
    true,
  );

  // săgețile, dock-ul și cursorul stau ascunse (`hidden`) până pornește scena
  root.querySelectorAll<HTMLElement>('[hidden]').forEach((el) => (el.hidden = false));
  root.classList.add('is-live');
  show(0);

  // Schimbarea automată: linia de sub miniatura curentă se umple (CSS), apoi vine proiectul următor.
  // Doar cât scena e în ecran, cu pauză cât mouse-ul, degetul sau focusul e pe ea.
  if (!still) {
    const pin = root.querySelector<HTMLElement>('[data-pf-pin]')!;
    const hold = (on: boolean) => () => root.toggleAttribute('data-hold', on);
    pin.addEventListener('pointerenter', hold(true));
    pin.addEventListener('pointerleave', hold(false));
    pin.addEventListener('pointercancel', hold(false));
    pin.addEventListener('focusin', hold(true));
    pin.addEventListener('focusout', hold(false));
    pin.addEventListener('animationend', (e) => {
      if (e.animationName === 'pf-prog' && root.hasAttribute('data-auto')) show(active + 1);
    });
    new IntersectionObserver(([e]) => root.toggleAttribute('data-vis', e.isIntersecting), {
      threshold: 0.5,
    }).observe(band);
    root.setAttribute('data-auto', '');
  }
}

// Stilurile scenei (portfolio-ui.css) se cer cu 1,5 ecrane înainte de secțiune; scena pornește abia
// când au ajuns. Până atunci, sau fără JavaScript, proiectele stau pe rândul glisabil.
if (section && track) {
  const io = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = uiCss;
      link.onload = () => {
        carousel(section, track);
        // secțiunea își schimbă înălțimea; secțiunile fixate de dedesubt se recalculează
        refreshScroll();
      };
      document.head.appendChild(link);
    },
    { rootMargin: '150% 0px' },
  );
  io.observe(section);
}

onFirstInteraction(async () => {
  // Titlul secțiunii: cuvintele urcă pe rând, din blur.
  const title = document.querySelector('#pf-titlu');
  if (!title || reducedMotion() || !stillBelow(title)) return;
  const { gsap } = await loadMotion();
  gsap.from(title.querySelectorAll('.sw'), {
    yPercent: 60,
    opacity: 0,
    // blur-ul animat doar cu mouse (pe telefon e scump)
    ...(finePointer() ? { filter: 'blur(10px)' } : {}),
    stagger: 0.07,
    duration: 1.1,
    ease: 'expo.out',
    scrollTrigger: { trigger: title, start: 'top 85%', once: true },
  });
});
