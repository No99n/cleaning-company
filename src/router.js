import { render as renderNotFound } from './pages/not-found.js';
import { stopRevealObserver, observeReveals } from './features/reveal.js';

const pageLoaders = {
  '/': () => import('./pages/home.js'),
  '/services': () => import('./pages/services.js'),
  '/prices': () => import('./pages/prices.js'),
  '/calculator': () => import('./pages/calculator.js'),
  '/about': () => import('./pages/about.js'),
  '/reviews': () => import('./pages/reviews.js'),
  '/faq': () => import('./pages/faq.js'),
  '/contacts': () => import('./pages/contacts.js'),
};

const pageTitles = {
  '/': 'Главная',
  '/services': 'Услуги',
  '/prices': 'Цены',
  '/calculator': 'Калькулятор',
  '/about': 'О компании',
  '/reviews': 'Отзывы',
  '/faq': 'Вопросы и ответы',
  '/contacts': 'Контакты',
};

function getPathFromHash() {
  const hash = window.location.hash || '#/';
  if (!hash.startsWith('#/')) return '/not-found';
  const path = hash.slice(1).replace(/\/$/, '') || '/';
  return Object.hasOwn(pageLoaders, path) ? path : '/not-found';
}

function updatePageTitle(path, companyName) {
  const title = pageTitles[path];
  document.title = title
    ? `${title} — ${companyName}`
    : `404 — ${companyName}`;
}

export function createRouter({ outlet, onRouteStart, onRouteEnd, companyName }) {
  let currentPath = null;
  let cleanupPage = null;
  let renderSequence = 0;

  async function renderRoute() {
    const path = getPathFromHash();
    if (path === currentPath) return;

    currentPath = path;
    const sequence = ++renderSequence;

    cleanupPage?.();
    cleanupPage = null;
    stopRevealObserver();
    onRouteStart?.(path);

    outlet.classList.add('page-leaving');
    await new Promise((resolve) => window.setTimeout(resolve, 90));
    if (sequence !== renderSequence) return;

    let page;
    if (path === '/not-found') {
      page = { render: renderNotFound };
    } else {
      page = await pageLoaders[path]();
    }

    // Пока загружался модуль, пользователь мог перейти в другой раздел.
    if (sequence !== renderSequence) return;

    outlet.innerHTML = page.render();
    outlet.classList.remove('page-leaving');
    outlet.classList.add('page-entering');
    updatePageTitle(path, companyName);

    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });

    cleanupPage = page.mount?.(outlet) || null;
    observeReveals(outlet);
    onRouteEnd?.(path);

    window.setTimeout(() => outlet.classList.remove('page-entering'), 360);
  }

  window.addEventListener('hashchange', renderRoute);
  renderRoute();

  return () => {
    window.removeEventListener('hashchange', renderRoute);
    cleanupPage?.();
    stopRevealObserver();
  };
}
