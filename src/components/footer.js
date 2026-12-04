import { site } from '../config/site.js';
import { icon } from './icon.js';
import { escapeHtml } from '../utils/html.js';

export function renderFooter() {
  const socialLinks = site.company.socials.map((social) => `
    <a class="social-link" href="${escapeHtml(social.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(social.name)}">
      ${escapeHtml(social.label)}
    </a>`).join('');

  const sectionLinks = site.navigation.slice(0, 4).map((item) =>
    `<a href="#${item.path}">${escapeHtml(item.label)}</a>`).join('');
  const infoLinks = site.navigation.slice(4).map((item) =>
    `<a href="#${item.path}">${escapeHtml(item.label)}</a>`).join('');

  return `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a class="brand" href="#/"><span class="brand-mark-icon">${icon('sparkles', 23)}</span><span>${escapeHtml(site.company.name)}</span></a>
            <p>${escapeHtml(site.company.slogan)}. Клининг квартир, домов и офисов в ${escapeHtml(site.company.city)}.</p>
            <div class="social-links">${socialLinks}</div>
          </div>
          <div><div class="footer-title">Разделы</div><div class="footer-links">${sectionLinks}</div></div>
          <div><div class="footer-title">Информация</div><div class="footer-links">${infoLinks}<a href="#/calculator">Калькулятор</a></div></div>
          <div>
            <div class="footer-title">Контакты</div>
            <div class="footer-links">
              <a href="tel:${escapeHtml(site.company.phone)}">${escapeHtml(site.company.phoneDisplay)}</a>
              <a href="mailto:${escapeHtml(site.company.email)}">${escapeHtml(site.company.email)}</a>
              <span>${escapeHtml(site.company.workHours)}</span>
              <span>${escapeHtml(site.company.address)}</span>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} ${escapeHtml(site.company.name)}. Все права защищены.</span>
          <button class="text-link privacy-open" type="button">Политика конфиденциальности</button>
        </div>
      </div>
    </footer>`;
}
