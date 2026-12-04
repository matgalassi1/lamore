// Header: vira bordô translúcido após 80px, encolhe, esconde ao descer e
// reaparece ao subir. Marca o link da seção atual (aria-current).
import { ScrollTrigger } from './gsap.js';

export function initHeader() {
  const header = document.querySelector('[data-header]');
  if (!header) return;
  const html = document.documentElement;

  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate(self) {
      const y = self.scroll();
      header.classList.toggle('is-scrolled', y > 80);
      if (html.classList.contains('menu-open') || header.matches(':focus-within')) return;
      if (self.direction === 1 && y > window.innerHeight * 0.6) header.classList.add('is-hidden');
      else if (self.direction === -1) header.classList.remove('is-hidden');
    },
  });

  const links = [...header.querySelectorAll('.nav-link')];
  const map = new Map();
  links.forEach((a) => {
    const id = a.getAttribute('href');
    if (!map.has(id)) map.set(id, a);
  });
  map.forEach((a, id) => {
    const sec = document.querySelector(id);
    if (!sec) return;
    ScrollTrigger.create({
      trigger: sec,
      start: 'top 50%',
      end: 'bottom 50%',
      onToggle: (s) => {
        links.forEach((l) => l.removeAttribute('aria-current'));
        if (s.isActive) a.setAttribute('aria-current', 'true');
      },
    });
  });
}
