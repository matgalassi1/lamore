// Coleção de ternos por cor: abas acessíveis (setas, Home/End).
// Sem JS, todos os painéis ficam visíveis empilhados, cada um com seu título.
import { ScrollTrigger } from './gsap.js';

export function initSuitColors() {
  const root = document.querySelector('[data-suit-colors]');
  if (!root) return;
  const tabs = [...root.querySelectorAll('[role="tab"]')];
  const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls')));
  if (!tabs.length || panels.some((p) => !p)) return;

  const select = (i, focus = false) => {
    tabs.forEach((t, n) => {
      const on = n === i;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      panels[n].hidden = !on;
    });
    if (focus) tabs[i].focus();
    ScrollTrigger.refresh();
  };

  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(i));
    t.addEventListener('keydown', (e) => {
      const last = tabs.length - 1;
      const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: last }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      select((next + tabs.length) % tabs.length, true);
    });
  });

  root.classList.add('is-tabs');
  select(Math.max(0, tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true')));
}
