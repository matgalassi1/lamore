// Depoimentos em slider (só roda quando data-ready="true", com conteúdo real)
export function initTestimonials() {
  const root = document.querySelector('.testimonials[data-ready="true"]');
  if (!root) return;
  const items = [...root.querySelectorAll('.testimonial')];
  if (items.length < 2) return;
  let i = 0;
  let timer;
  const go = (n) => {
    items[i].classList.remove('is-active');
    i = (n + items.length) % items.length;
    items[i].classList.add('is-active');
  };
  const auto = () => { clearInterval(timer); timer = setInterval(() => go(i + 1), 7000); };
  root.querySelectorAll('[data-dir]').forEach((b) => b.addEventListener('click', () => { go(i + Number(b.dataset.dir)); auto(); }));
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) auto();
}
