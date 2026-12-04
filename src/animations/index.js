// Orquestração de todo o motion dentro de gsap.matchMedia():
//  - reduce  → sem parallax, smooth scroll, partículas ou cursor; só fades de 0,3s
//  - mobile  → enxuto: fades curtos em lote, sem pin, parallax, SplitText, traços ou cursor
//  - desktop → tudo
import { gsap, ScrollTrigger } from '../js/gsap.js';
import { splitLines, words, write, fadeUp, staggerChildren, cards, pop, revealArch, curtain, reducedFade, simpleReveals } from './reveal.js';
import { drawSVG } from './draw.js';
import { parallax } from './parallax.js';
import { magnetic, tilt } from './interactions.js';
import { initHero, heroReduced, heroSimple } from '../js/hero.js';
import { initDust } from '../js/dust.js';
import { initMarquee } from '../js/marquee.js';
import { initColecoesPinned, initColecoesCarousel } from '../js/colecoes.js';
import { initProcesso, processoStatic } from '../js/processo.js';
import { initFooter } from '../js/footer.js';
import { initCursor } from '../js/cursor.js';

const $$ = (sel) => [...document.querySelectorAll(sel)];

const REVEALS = {
  lines: splitLines,
  words,
  write,
  'fade-up': fadeUp,
  fade: fadeUp,
  stagger: staggerChildren,
  cards,
  pop,
  arch: revealArch,
  curtain,
  draw: drawSVG,
};

export function initAnimations({ lenis, introReady }) {
  const mm = gsap.matchMedia();

  mm.add(
    {
      desktop: '(min-width: 769px) and (prefers-reduced-motion: no-preference)',
      mobile: '(max-width: 768px) and (prefers-reduced-motion: no-preference)',
      reduce: '(prefers-reduced-motion: reduce)',
    },
    (ctx) => {
      const { desktop, mobile, reduce } = ctx.conditions;
      const cleanups = [];

      if (reduce) {
        heroReduced();
        $$('[data-anim]').forEach(reducedFade);
        processoStatic();
        cleanups.push(initColecoesCarousel());
        return () => cleanups.forEach((fn) => fn?.());
      }

      // Celular: motion enxuto — fades curtos, sem pin, parallax, SplitText, traços ou cursor
      if (mobile) {
        heroSimple({ ready: introReady });
        simpleReveals();
        processoStatic();
        cleanups.push(initColecoesCarousel());
        const marquee = document.querySelector('.marquee');
        marquee?.classList.add('is-css');
        cleanups.push(() => marquee?.classList.remove('is-css'));
        return () => cleanups.forEach((fn) => fn?.());
      }

      // 1) Pin primeiro: os gatilhos criados depois já contam com o espaço do pin
      cleanups.push(desktop ? initColecoesPinned() : initColecoesCarousel());

      // 2) Momentos especiais
      cleanups.push(initHero({ ready: introReady, mobile }));
      cleanups.push(initMarquee(lenis));
      cleanups.push(initProcesso({ vertical: mobile }));
      initFooter();

      // 3) Revelações genéricas por atributo, criadas em lotes curtos (sem tarefas longas)
      let alive = true;
      cleanups.push(() => { alive = false; });
      const tasks = $$('[data-anim]').map((el) => () => REVEALS[el.dataset.anim]?.(el));
      const step = () => {
        if (!alive) return;
        const until = performance.now() + 10;
        ctx.add(() => { while (tasks.length && performance.now() < until) tasks.shift()(); });
        if (tasks.length) setTimeout(step, 0);
        else ScrollTrigger.refresh();
      };
      step();

      // 4) Parallax (pela metade no mobile)
      const factor = mobile ? 0.5 : 1;
      $$('[data-parallax]').forEach((el) => parallax(el, { factor }));
      $$('[data-parallax-box]').forEach((el) => parallax(el, { factor, attr: 'parallaxBox' }));
      if (desktop) {
        $$('[data-col-speed]').forEach((col) => {
          const s = parseFloat(col.dataset.colSpeed);
          gsap.fromTo(col, { yPercent: -s * 50 }, {
            yPercent: s * 50,
            ease: 'none',
            scrollTrigger: { trigger: '.gal', start: 'top bottom', end: 'bottom top', scrub: 1 },
          });
        });
      }

      // 5) CTA final: texto escala levemente no scroll
      gsap.fromTo('[data-cta-title]', { scale: 0.9 }, {
        scale: 1,
        ease: 'none',
        scrollTrigger: { trigger: '.cta', start: 'top bottom', end: 'center center', scrub: 1 },
      });

      // 6) Desktop: interações de ponteiro, poeira dourada e cursor
      if (desktop) {
        $$('[data-magnetic]').forEach((el) => cleanups.push(magnetic(el)));
        $$('[data-tilt]').forEach((el) => cleanups.push(tilt(el)));
        cleanups.push(initDust());
        cleanups.push(initCursor());
      }

      ScrollTrigger.refresh();
      return () => cleanups.forEach((fn) => fn?.());
    },
  );

  return mm;
}
