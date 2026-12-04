// Desenho de traços SVG (stroke-dashoffset) sem plugin pago
import { gsap } from '../js/gsap.js';
import { TRIGGER } from './config.js';

const SHAPES = 'path, line, polyline, circle, ellipse, rect';

/** Prepara os traços escondidos (dash = comprimento) e torna o SVG visível. */
export function prepDraw(el) {
  const shapes = [...el.querySelectorAll(SHAPES)];
  shapes.forEach((s) => {
    const len = Math.ceil(s.getTotalLength?.() ?? 0) + 1;
    s.style.strokeDasharray = `${len} ${len}`;
    s.style.strokeDashoffset = len;
  });
  gsap.set(el, { visibility: 'visible' });
  return shapes;
}

/** Desenha os traços em sequência. */
export function drawSVG(el, { duration = 1.8, stagger = 0.12, delay = 0, ease = 'power2.inOut', scrollTrigger = true } = {}) {
  const shapes = prepDraw(el);
  return gsap.to(shapes, {
    strokeDashoffset: 0, duration, stagger, delay, ease,
    scrollTrigger: scrollTrigger ? { trigger: el, ...TRIGGER, start: 'top 85%' } : undefined,
  });
}
