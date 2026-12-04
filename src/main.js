import './styles/fonts.css';
import './styles/tokens.css';
import './styles/reset.css';
import './styles/base.css';
import './styles/wordmark.css';
import './styles/components.css';
import './styles/sections.css';
import './styles/motion.css';

import { initSmoothScroll } from './js/smooth.js';
import { initMediaFallbacks, refreshWhenReady } from './js/media.js';
import { runPreloader } from './js/preloader.js';
import { initHeader } from './js/header.js';
import { initMenu } from './js/menu.js';
import { initTestimonials } from './js/testimonials.js';
import { initSuitColors } from './js/suit-colors.js';
import { initAnimations } from './animations/index.js';

window.__lamore = true;
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

initMediaFallbacks();
const lenis = initSmoothScroll();
const introReady = runPreloader({ lenis });

initHeader();
initMenu(lenis);
initTestimonials();
initSuitColors();
initAnimations({ lenis, introReady });
refreshWhenReady();
