(() => {
  const qs = (selector, scope = document) => scope.querySelector(selector);
  const qsa = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const loader = qs('.loader');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const toast = qs('.toast');
  let toastTimer;

  const dismissLoader = () => setTimeout(() => loader?.classList.add('done'), reducedMotion ? 0 : 700);
  if (document.readyState === 'complete') dismissLoader();
  else window.addEventListener('load', dismissLoader, { once: true });
  setTimeout(dismissLoader, 1800);

  const header = qs('.site-header');
  const updateHeader = () => header?.classList.toggle('scrolled', window.scrollY > 30);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  const toggle = qs('.menu-toggle');
  const mobileNav = qs('.mobile-nav');
  const setMenu = (open) => {
    toggle?.setAttribute('aria-expanded', String(open));
    toggle?.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    mobileNav?.classList.toggle('open', open);
    mobileNav?.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('no-scroll', open);
  };
  toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  qsa('.mobile-nav a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') setMenu(false); });

  const revealItems = qsa('.reveal');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }), { threshold: 0.14, rootMargin: '0px 0px -30px 0px' });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add('visible'));

  qsa('.filter-chip').forEach(chip => chip.addEventListener('click', () => {
    const filter = chip.dataset.filter;
    qsa('.filter-chip').forEach(item => {
      const active = item === chip;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    qsa('.product-card').forEach(card => card.classList.toggle('is-hidden', filter !== 'Todos' && card.dataset.category !== filter));
  }));

  const productModal = qs('.product-modal');
  const modalImg = qs('.modal-photo img');
  const openProduct = card => {
    const image = qs('.product-image img', card);
    modalImg.src = image.currentSrc || image.src;
    modalImg.alt = image.alt;
    qs('#modal-title').textContent = card.dataset.name;
    qs('.modal-description').textContent = card.dataset.description;
    const price = Number(card.dataset.price);
    qs('.modal-price').textContent = Number.isFinite(price) ? `R$ ${price.toFixed(2).replace('.', ',')}` : '';
    if (typeof productModal.showModal === 'function') productModal.showModal();
    else productModal.setAttribute('open', '');
  };
  qsa('.product-card').forEach(card => {
    qs('.product-image', card)?.addEventListener('click', () => openProduct(card));
    card.addEventListener('keydown', event => {
      if ((event.key === 'Enter' || event.key === ' ') && event.target === card) { event.preventDefault(); openProduct(card); }
    });
  });
  qs('.modal-close')?.addEventListener('click', () => productModal.close());
  productModal?.addEventListener('click', event => { if (event.target === productModal) productModal.close(); });
  qsa('[data-product-link]').forEach(link => link.addEventListener('click', () => {
    const card = qsa('.product-card').find(item => item.dataset.name === link.dataset.productLink);
    if (card) openProduct(card);
  }));

  const lightbox = qs('.lightbox');
  const lightboxImg = qs('.lightbox img');
  qsa('.gallery-item').forEach(item => item.addEventListener('click', () => {
    const image = qs('img', item);
    lightboxImg.src = item.dataset.image;
    lightboxImg.alt = image.alt;
    if (typeof lightbox.showModal === 'function') lightbox.showModal();
    else lightbox.setAttribute('open', '');
  }));
  qs('.lightbox-close')?.addEventListener('click', () => lightbox.close());
  lightbox?.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });

  const showToast = message => {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3400);
  };
  // Add the restaurant's WhatsApp number in international format before publishing.
  const whatsappNumber = '';
  qsa('[data-whatsapp]').forEach(link => link.addEventListener('click', event => {
    event.preventDefault();
    if (!/^\d{10,15}$/.test(whatsappNumber)) {
      showToast('Adicione o WhatsApp oficial da Galassi para ativar este canal.');
      return;
    }
    const message = encodeURIComponent('Oi, Galassi! Quero fazer um pedido.');
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank', 'noopener,noreferrer');
  }));
})();
