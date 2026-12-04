// Menu móvel em tela cheia: links em stagger, ramo dourado se desenhando,
// navegável por teclado (Esc fecha, foco preso no diálogo).
import { gsap } from './gsap.js';
import { prepDraw } from '../animations/draw.js';
import { EASE } from '../animations/config.js';

export function initMenu(lenis) {
  const menu = document.getElementById('menu');
  const burger = document.querySelector('.burger');
  if (!menu || !burger) return;
  const html = document.documentElement;
  const links = [...menu.querySelectorAll('.menu__link span')];
  const foot = menu.querySelector('.menu__foot');
  const ramo = menu.querySelector('.menu__ramo');
  const motion = () => html.classList.contains('motion');
  let open = false;
  let tl;

  const focusables = () => [burger, ...menu.querySelectorAll('a, button')];

  function show() {
    open = true;
    menu.hidden = false;
    html.classList.add('menu-open');
    document.querySelector('[data-header]')?.classList.remove('is-hidden');
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', 'Fechar menu');
    lenis?.stop();
    tl?.kill();
    if (motion()) {
      const paths = prepDraw(ramo);
      tl = gsap.timeline()
        .fromTo(menu, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'power2.out' })
        .fromTo(links, { yPercent: 110 }, { yPercent: 0, duration: 1.1, ease: EASE.in, stagger: 0.08 }, 0.1)
        .fromTo(foot, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: EASE.in }, 0.45)
        .to(paths, { strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut', stagger: 0.08 }, 0.2);
    }
    menu.querySelector('.menu__link')?.focus({ preventScroll: true });
  }

  function hide({ restoreFocus = true } = {}) {
    if (!open) return;
    open = false;
    html.classList.remove('menu-open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Abrir menu');
    lenis?.start();
    tl?.kill();
    const done = () => { menu.hidden = true; };
    if (motion()) gsap.to(menu, { opacity: 0, duration: 0.45, ease: 'power2.inOut', onComplete: done });
    else done();
    if (restoreFocus) burger.focus({ preventScroll: true });
  }

  burger.addEventListener('click', () => (open ? hide() : show()));
  menu.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener('click', () => hide({ restoreFocus: false })));

  document.addEventListener('keydown', (e) => {
    if (!open) return;
    if (e.key === 'Escape') { e.preventDefault(); hide(); return; }
    if (e.key !== 'Tab') return;
    const f = focusables();
    const i = f.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0) { e.preventDefault(); f.at(-1).focus(); }
    else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
  });

  matchMedia('(min-width: 1101px)').addEventListener('change', (e) => e.matches && hide({ restoreFocus: false }));
}
