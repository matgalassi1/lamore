// Revelações reutilizáveis, ativadas por data-anim="…" (ver index.js)
import { gsap, ScrollTrigger, SplitText } from '../js/gsap.js';
import { EASE, DUR, STAGGER, TRIGGER } from './config.js';

const st = (trigger, extra = {}) => ({ trigger, ...TRIGGER, ...extra });
const media = (root) => root.querySelector('.arch__media img, .arch__media .img-ph');

/** Título por linhas com máscara: yPercent 110 → 0 (SplitText, re-split automático). */
export function splitLines(el, { delay = 0, scrollTrigger = true } = {}) {
  SplitText.create(el, {
    type: 'lines',
    mask: 'lines',
    linesClass: 'split-line',
    autoSplit: true,
    onSplit(self) {
      gsap.set(el, { visibility: 'visible' });
      return gsap.from(self.lines, {
        yPercent: 110,
        duration: DUR.reveal,
        ease: EASE.in,
        stagger: 0.12,
        delay,
        scrollTrigger: scrollTrigger ? st(el) : undefined,
      });
    },
  });
}

/** Palavras que “acendem” com o scroll (opacity .15 → 1, scrub). */
export function words(el) {
  const split = SplitText.create(el, { type: 'words', wordsClass: 'w', aria: 'none' });
  gsap.fromTo(split.words, { opacity: 0.15 }, {
    opacity: 1,
    ease: 'none',
    stagger: 0.1,
    scrollTrigger: { trigger: el, start: 'top 78%', end: 'bottom 50%', scrub: 1 },
  });
}

/** Palavra script que se “escreve” (máscara da esquerda para a direita). */
export function write(el, { delay = 0, duration = 1.6, scrollTrigger = true } = {}) {
  return gsap.fromTo(el,
    { visibility: 'visible', clipPath: 'inset(-40% 100% -40% -10%)' },
    { clipPath: 'inset(-40% -10% -40% -10%)', duration, delay, ease: 'power2.inOut',
      scrollTrigger: scrollTrigger ? st(el) : undefined });
}

export function fadeUp(el, { y = 40, delay = 0 } = {}) {
  return gsap.fromTo(el, { autoAlpha: 0, y }, {
    autoAlpha: 1, y: 0, duration: 1.1, delay, ease: EASE.in, scrollTrigger: st(el),
  });
}

export function staggerChildren(el) {
  return gsap.fromTo(el.children, { autoAlpha: 0, y: 30 }, {
    autoAlpha: 1, y: 0, duration: 1, ease: EASE.in, stagger: STAGGER + 0.03, scrollTrigger: st(el),
  });
}

/** Cards que sobem em stagger com rotateX leve (perspectiva no pai). */
export function cards(el) {
  const items = [...el.children];
  gsap.set(items, { transition: 'none' });
  return gsap.fromTo(items, { autoAlpha: 0, y: 70, rotationX: -22, transformOrigin: '50% 100%' }, {
    autoAlpha: 1, y: 0, rotationX: 0, duration: DUR.reveal, ease: EASE.in, stagger: 0.12,
    scrollTrigger: st(el),
    onComplete: () => gsap.set(items, { clearProps: 'transform,transition' }),
  });
}

/** Entrada com scale + fade (acessórios). */
export function pop(el) {
  return gsap.fromTo(el, { autoAlpha: 0, scale: 0.92 }, {
    autoAlpha: 1, scale: 1, duration: 1.4, ease: EASE.in, scrollTrigger: st(el, { start: 'top 85%' }),
  });
}

/** Arco revelado de baixo para cima + zoom interno 1.25 → 1 + filete aparecendo. */
export function revealArch(el, { delay = 0, scrollTrigger = true, duration = DUR.hero } = {}) {
  const box = el.querySelector('.arch__media');
  const tl = gsap.timeline({ delay, scrollTrigger: scrollTrigger ? st(el) : undefined });
  tl.fromTo(box, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration, ease: EASE.in });
  const img = media(el);
  if (img) tl.fromTo(img, { scale: 1.25 }, { scale: 1, duration: duration + 0.2, ease: EASE.in }, 0);
  tl.to(el, { '--frame-o': 0.8, duration: 1, ease: 'power2.out' }, 0.5);
  return tl;
}

/** Cortina: bloco champanhe/bordô que desliza para fora revelando a foto. */
export function curtain(el) {
  const cur = el.querySelector('.curtain');
  const img = media(el);
  const tl = gsap.timeline({ scrollTrigger: st(el, { start: 'top 85%' }) });
  tl.to(cur, { yPercent: -101, duration: 1.3, ease: EASE.curtain });
  if (img) tl.fromTo(img, { scale: 1.2 }, { scale: 1, duration: 1.6, ease: EASE.in }, 0.25);
  tl.set(cur, { display: 'none' });
  return tl;
}

/** Reduced-motion: fade curto de 0,3s. */
export function reducedFade(el) {
  return gsap.to(el, { autoAlpha: 1, duration: 0.3, ease: 'power1.out', scrollTrigger: st(el, { start: 'top 95%' }) });
}

/** Celular: um fade-up curto, em lote, para todos os [data-anim] (leve para a CPU). */
export function simpleReveals(selector = '[data-anim]:not([data-anim="draw"])') {
  gsap.set(selector, { y: 20 });
  return ScrollTrigger.batch(selector, {
    start: 'top 92%',
    once: true,
    onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power2.out', stagger: 0.08, overwrite: true }),
  });
}
