import { site } from '../config/site.js';
import { icon } from './icon.js';
import { escapeHtml } from '../utils/html.js';
import { createWhatsAppUrl } from '../utils/whatsapp.js';

function brandMark() {
  return `<span class="brand-mark">${icon('sparkles', 23)}</span>`;
}

function navItems(items, activePath, className = '') {
  return items.map((item) => `
    <a class="${className} ${activePath === item.path ? 'active' : ''}" href="#${item.path}"
       ${activePath === item.path ? 'aria-current="page"' : ''}>
      ${escapeHtml(item.label)}
    </a>`).join('');
}

export function renderHeader(activePath = '/') {
  const whatsappUrl = createWhatsAppUrl(site.company.whatsapp, `Здравствуйте! Хочу узнать об услугах компании ${site.company.name}.`);

  return `
    <header class="site-header">
      <div class="container header-inner">
        <a class="brand" href="#/" aria-label="На главную">
          ${brandMark()}<span>${escapeHtml(site.company.name)}</span>
        </a>
        <nav class="desktop-nav" aria-label="Основная навигация">
          ${navItems(site.navigation, activePath, 'nav-link')}
        </nav>
        <div class="header-actions">
          <a class="header-phone" href="tel:${escapeHtml(site.company.phone)}">${escapeHtml(site.company.phoneDisplay)}</a>
          <button class="theme-toggle" type="button" aria-label="Переключить тему" title="Переключить тему"></button>
          <a class="btn btn-primary header-whatsapp" href="${whatsappUrl}" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
          <button class="menu-toggle" type="button" aria-label="Открыть меню" aria-expanded="false">${icon('menu', 21)}</button>
        </div>
      </div>
      <nav class="mobile-menu" aria-label="Мобильная навигация">
        ${navItems(site.navigation, activePath, 'nav-link')}
      </nav>
    </header>`;
}

export function renderMobileNavigation(activePath = '/') {
  return site.mobileNavigation.map((item) => `
    <a href="#${item.path}" class="${activePath === item.path ? 'active' : ''}"
       ${activePath === item.path ? 'aria-current="page"' : ''}>
      ${icon(item.icon, 19)}<span>${escapeHtml(item.label)}</span>
    </a>`).join('');
}
