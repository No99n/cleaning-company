import './styles/index.css';

import { site } from './config/site.js';
import { renderHeader, renderMobileNavigation } from './components/header.js';
import { renderFooter } from './components/footer.js';
import { renderOverlays, initPrivacyModal } from './components/overlays.js';
import { icon } from './components/icon.js';
import { createRouter } from './router.js';
import { initTheme } from './features/theme.js';
import { initNavigation } from './features/navigation.js';
import { createWhatsAppUrl } from './utils/whatsapp.js';

const app = document.querySelector('#app');
const headerRoot = document.querySelector('#site-header');
const footerRoot = document.querySelector('#site-footer');
const overlaysRoot = document.querySelector('#site-overlays');
const mobileNavigationRoot = document.querySelector('#mobile-nav');
const floatingWhatsApp = document.querySelector('#floating-whatsapp');

function updateMetadata() {
  document.title = `${site.company.name} — профессиональный клининг`;
  document.querySelector('meta[name="description"]')?.setAttribute('content', site.content.heroText);
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', `${site.company.name} — профессиональный клининг`);
  document.querySelector('meta[property="og:description"]')?.setAttribute('content', site.content.heroText);
  document.documentElement.style.setProperty('--accent', site.theme.accent);
  document.documentElement.style.setProperty('--accent-dark', site.theme.accentDark);
}

function addStructuredData() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'CleaningService',
    name: site.company.name,
    description: site.content.heroText,
    telephone: site.company.phone,
    email: site.company.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.company.address,
      addressLocality: site.company.city,
      addressCountry: 'KG',
    },
    areaServed: site.company.serviceArea,
  };

  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(structuredData);
  document.head.append(script);
}

let cleanupHeader = null;

function renderSharedLayout(path) {
  cleanupHeader?.();
  headerRoot.innerHTML = renderHeader(path);
  mobileNavigationRoot.innerHTML = renderMobileNavigation(path);
  floatingWhatsApp.href = createWhatsAppUrl(
    site.company.whatsapp,
    `Здравствуйте! Хочу заказать уборку в ${site.company.city}.`,
  );
  floatingWhatsApp.innerHTML = icon('whatsapp', 26);

  initTheme();
  cleanupHeader = initNavigation();
}

function boot() {
  updateMetadata();
  footerRoot.innerHTML = renderFooter();
  overlaysRoot.innerHTML = renderOverlays();
  initPrivacyModal();
  addStructuredData();

  createRouter({
    outlet: app,
    companyName: site.company.name,
    onRouteStart: renderSharedLayout,
  });
}

boot();
