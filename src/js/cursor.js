// Cursor customizado (desktop): círculo dourado com atraso (lerp).
// Sobre fotos cresce e mostra "Ver"; sobre botões/links se expande.
import { gsap } from './gsap.js';

export function initCursor() {
  const el = document.querySelector('.cursor');
  if (!el || !matchMedia('(hover: hover) and (pointer: fine)').matches) return () => {};
  const html = document.documentElement;
  const label = el.querySelector('.cursor__label');
  const setX = gsap.quickSetter(el, 'x', 'px');
  const setY = gsap.quickSetter(el, 'y', 'px');
  let x = -100, y = -100, tx = -100, ty = -100;

  const move = (e) => { tx = e.clientX; ty = e.clientY; el.classList.remove('is-hidden'); };
  const over = (e) => {
    const view = e.target.closest('[data-cursor]');
    const link = e.target.closest('a, button, [data-magnetic]');
    el.classList.toggle('is-view', !!view);
    el.classList.toggle('is-link', !view && !!link);
    if (view) label.textContent = view.dataset.cursor || 'Ver';
    el.classList.toggle('is-hidden', !!e.target.closest('iframe'));
  };
  const leave = () => el.classList.add('is-hidden');
  const tick = (_, dt) => {
    const k = 1 - Math.pow(1 - 0.2, Math.min(dt / 16.7, 3));
    x += (tx - x) * k;
    y += (ty - y) * k;
    setX(x); setY(y);
  };

  html.classList.add('has-cursor');
  window.addEventListener('pointermove', move, { passive: true });
  document.addEventListener('pointerover', over);
  document.documentElement.addEventListener('pointerleave', leave);
  gsap.ticker.add(tick);

  return () => {
    html.classList.remove('has-cursor');
    window.removeEventListener('pointermove', move);
    document.removeEventListener('pointerover', over);
    document.documentElement.removeEventListener('pointerleave', leave);
    gsap.ticker.remove(tick);
  };
}
