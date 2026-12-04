// Coleções: seção fixada com cards correndo na horizontal (desktop),
// parallax interno das fotos, skew pela velocidade e barra de progresso.
// Mobile / reduced: carrossel nativo com scroll-snap (só a barra de progresso).
import { gsap } from './gsap.js';

export function initColecoesPinned() {
  const section = document.querySelector('.colecoes');
  if (!section) return () => {};
  const viewport = section.querySelector('.colecoes__viewport');
  const track = section.querySelector('.colecoes__track');
  const cards = [...track.children];
  const bar = section.querySelector('.progress__bar');
  section.classList.add('is-pinned');

  const dist = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
  const skewTo = gsap.quickTo(cards, 'skewX', { duration: 0.8, ease: 'power3.out' });
  const settle = gsap.delayedCall(0.15, () => skewTo(0)).pause();

  const tween = gsap.to(track, {
    x: () => -dist(),
    ease: 'none',
    scrollTrigger: {
      trigger: section,
      pin: true,
      start: 'top top',
      end: () => `+=${dist()}`,
      scrub: 1,
      invalidateOnRefresh: true,
      onUpdate(self) {
        gsap.set(bar, { scaleX: self.progress });
        skewTo(gsap.utils.clamp(-3, 3, self.getVelocity() / -400));
        settle.restart(true);
      },
    },
  });

  cards.forEach((card) => {
    const img = card.querySelector('.col-card__img');
    gsap.fromTo(img, { xPercent: -7 }, {
      xPercent: 7,
      ease: 'none',
      scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
    });
  });

  return () => { section.classList.remove('is-pinned'); gsap.set(cards, { skewX: 0 }); settle.kill(); };
}

export function initColecoesCarousel() {
  const viewport = document.querySelector('.colecoes__viewport');
  const bar = document.querySelector('.colecoes .progress__bar');
  if (!viewport || !bar) return () => {};
  const update = () => {
    const max = viewport.scrollWidth - viewport.clientWidth;
    gsap.set(bar, { scaleX: max > 0 ? Math.max(0.08, viewport.scrollLeft / max) : 1 });
  };
  viewport.addEventListener('scroll', update, { passive: true });
  update();
  return () => viewport.removeEventListener('scroll', update);
}
