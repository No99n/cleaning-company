import { icon } from './icon.js';
import { escapeHtml, formatMoney } from '../utils/html.js';

export function serviceCard(service, { full = false } = {}, currency) {
  if (!full) {
    return `
      <a href="#/services" class="card service-card reveal">
        <span class="service-icon">${icon(service.icon, 26)}</span>
        <h3>${escapeHtml(service.name)}</h3>
        <p>${escapeHtml(service.description)}</p>
        <div class="service-card-bottom">
          <span class="price-from">от ${formatMoney(service.priceFrom, currency)}</span>
          <span class="text-link">Подробнее ${icon('arrow', 15)}</span>
        </div>
      </a>`;
  }

  return `
    <article class="card service-full-card reveal" data-category="${escapeHtml(service.category)}">
      <div class="service-full-top">
        <span class="service-icon">${icon(service.icon, 26)}</span>
        <div><h3>${escapeHtml(service.name)}</h3><p>${escapeHtml(service.description)}</p></div>
      </div>
      <div class="service-meta">
        <span>${icon('clock', 15)} ${escapeHtml(service.duration)}</span>
        <span>${icon('tag', 15)} от ${formatMoney(service.priceFrom, currency)}</span>
      </div>
      <button class="checklist-toggle" type="button" aria-expanded="false">
        Что входит в уборку <span aria-hidden="true">＋</span>
      </button>
      <div class="checklist">
        ${service.included.map((item) => `<span>${escapeHtml(item)}</span>`).join('')}
      </div>
      <div class="service-full-bottom">
        <strong class="price-from">от ${formatMoney(service.priceFrom, currency)}</strong>
        <button class="btn btn-primary order-service" type="button" data-service="${escapeHtml(service.id)}">
          Заказать ${icon('arrow', 15)}
        </button>
      </div>
    </article>`;
}

export function reviewCard(review) {
  const stars = Math.max(0, Math.min(5, Number(review.rating) || 0));
  return `
    <article class="card review-card reveal">
      <div class="stars" aria-label="Оценка ${stars} из 5">${'★'.repeat(stars)}${'☆'.repeat(5 - stars)}</div>
      <blockquote>«${escapeHtml(review.text)}»</blockquote>
      <div class="review-author">
        <span class="review-avatar">${escapeHtml(review.name.slice(0, 1))}</span>
        <span><strong>${escapeHtml(review.name)}</strong><small>${escapeHtml(review.service)}</small></span>
      </div>
    </article>`;
}

export function pageIntro(title, text, eyebrow = 'Чистота начинается здесь') {
  return `
    <section class="page-intro">
      <div class="container">
        <span class="eyebrow">${escapeHtml(eyebrow)}</span>
        <h1>${escapeHtml(title)}</h1>
        <p>${escapeHtml(text)}</p>
      </div>
    </section>`;
}

export function ctaBlock(site) {
  return `
    <section class="section">
      <div class="container">
        <div class="cta-panel reveal">
          <div><h2>${escapeHtml(site.content.ctaTitle)}</h2><p>${escapeHtml(site.content.ctaText)}</p></div>
          <a class="btn" href="#/contacts">Оставить заявку ${icon('arrow', 17)}</a>
        </div>
      </div>
    </section>`;
}
