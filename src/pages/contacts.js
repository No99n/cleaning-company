import { site } from '../config/site.js';
import { icon } from '../components/icon.js';
import { pageIntro, ctaBlock } from '../components/cards.js';
import { escapeHtml } from '../utils/html.js';
import { initContactForm } from '../features/contact-form.js';

export function render() {
  const serviceOptions = site.services.map((service) =>
    `<option value="${escapeHtml(service.id)}">${escapeHtml(service.name)}</option>`).join('');
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.company.mapQuery)}`;

  return `
    ${pageIntro(site.content.contactsPageTitle, 'Задайте вопрос или оставьте заявку — мы свяжемся с вами, чтобы уточнить детали.', 'Контакты')}
    <section class="section section-top-small"><div class="container contact-grid">
      <div class="card contact-info">
        <h3>Контактная информация</h3><p>Будем рады помочь подобрать удобный формат уборки.</p>
        <div class="contact-list">
          <div class="contact-item"><span class="benefit-icon">${icon('phone', 19)}</span><div><strong>Телефон</strong><a href="tel:${escapeHtml(site.company.phone)}">${escapeHtml(site.company.phoneDisplay)}</a></div></div>
          <div class="contact-item"><span class="benefit-icon">${icon('mail', 19)}</span><div><strong>Email</strong><a href="mailto:${escapeHtml(site.company.email)}">${escapeHtml(site.company.email)}</a></div></div>
          <div class="contact-item"><span class="benefit-icon">${icon('pin', 19)}</span><div><strong>Адрес</strong><span>${escapeHtml(site.company.address)}</span></div></div>
          <div class="contact-item"><span class="benefit-icon">${icon('clock', 19)}</span><div><strong>График работы</strong><span>${escapeHtml(site.company.workHours)}</span></div></div>
        </div>
        <div class="map-placeholder"><div class="map-grid"></div><span class="map-pin">${icon('pin', 22)}</span><a class="btn btn-outline" href="${mapUrl}" target="_blank" rel="noopener noreferrer">Открыть на карте ${icon('arrow', 14)}</a></div>
        <div class="service-area"><strong>Зона обслуживания</strong><p>${site.company.serviceArea.map(escapeHtml).join(' · ')}</p></div>
      </div>

      <div class="card feedback-form">
        <h3>${escapeHtml(site.forms.title)}</h3><p>${escapeHtml(site.forms.description)}</p>
        <form id="contact-form" novalidate>
          <div class="form-grid">
            <div class="field"><label for="form-name">Ваше имя *</label><input class="control" id="form-name" name="name" autocomplete="name" required><span class="field-error">Укажите, пожалуйста, имя.</span></div>
            <div class="field"><label for="form-phone">Телефон *</label><input class="control" id="form-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+996 700 123 456" required><span class="field-error">Введите корректный номер телефона.</span></div>
            <div class="field full"><label for="form-service">Какая услуга нужна?</label><select class="control" id="form-service" name="service">${serviceOptions}</select></div>
            <div class="field"><label for="form-date">Удобная дата и время</label><input class="control" id="form-date" name="date" type="datetime-local"></div>
            <div class="field"><label for="form-address">Адрес или район</label><input class="control" id="form-address" name="address" autocomplete="street-address"></div>
            <div class="field full"><label for="form-comment">Комментарий</label><textarea class="control" id="form-comment" name="comment" rows="3"></textarea></div>
            <div class="honeypot" aria-hidden="true"><label for="form-website">Не заполняйте это поле</label><input id="form-website" name="website" tabindex="-1" autocomplete="off"></div>
          </div>
          <label class="consent-row"><input type="checkbox" id="form-consent" required><span>${escapeHtml(site.forms.privacy)} <a href="#" id="form-privacy">Подробнее</a></span></label>
          <div class="field" id="consent-field"><span class="field-error">Необходимо согласиться с политикой.</span></div>
          <button class="btn btn-primary" type="submit">${escapeHtml(site.forms.submit)} ${icon('arrow', 16)}</button>
        </form>
        <div class="form-success" id="form-success" role="status" hidden>
          <strong>${escapeHtml(site.forms.successTitle)}</strong><span>${escapeHtml(site.forms.successText)}</span>
          <div class="form-success-link"><a class="text-link" id="form-fallback" href="#" target="_blank" rel="noopener noreferrer">Открыть WhatsApp ${icon('arrow', 15)}</a></div>
        </div>
      </div>
    </div></section>
    ${ctaBlock(site)}`;
}

export function mount(root) {
  return initContactForm(root);
}
