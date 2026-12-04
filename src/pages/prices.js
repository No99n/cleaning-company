import { site } from '../config/site.js';
import { formatMoney, escapeHtml } from '../utils/html.js';
import { pageIntro, ctaBlock } from '../components/cards.js';

export function render() {
  const mainPrices = site.priceList.map((item) => `
    <tr><td>${escapeHtml(item.name)}</td><td>${escapeHtml(item.unit)}</td><td><strong>${escapeHtml(item.price)} ${escapeHtml(site.currency.symbol)}</strong></td></tr>`).join('');

  const extras = site.extras.map((item) => `
    <div class="extra-row"><span>${escapeHtml(item.name)}</span><strong>${formatMoney(item.price, site.currency)}</strong></div>`).join('');

  const propertyPrices = site.propertyPrices.map((item) => `
    <article class="card property-price-card">
      <span class="eyebrow">${escapeHtml(item.type)}</span><h3>${escapeHtml(item.service)}</h3>
      <p>${escapeHtml(item.unit)}</p><strong>${escapeHtml(item.price)} ${escapeHtml(site.currency.symbol)}</strong>
    </article>`).join('');

  return `
    ${pageIntro(site.content.pricesPageTitle, site.content.currencyNote, 'Стоимость услуг')}
    <section class="section section-top-small"><div class="container">
      <div class="price-layout">
        <div class="card price-card">
          <h3>Основные услуги</h3>
          <table class="price-table"><thead><tr><th>Услуга</th><th>Объём</th><th>Стоимость</th></tr></thead><tbody>${mainPrices}</tbody></table>
          <p class="price-note">${escapeHtml(site.content.currencyNote)}</p>
        </div>
        <div class="card price-card"><h3>Дополнительные услуги</h3><div class="extra-list">${extras}</div></div>
      </div>
      <div class="grid property-price-grid">${propertyPrices}</div>
      <div class="grid discount-grid">
        ${site.discounts.map((discount) => `
          <article class="card discount-card"><span class="discount-mark">${escapeHtml(discount.badge)}</span><div><h3>${escapeHtml(discount.title)}</h3><p>${escapeHtml(discount.description)}</p></div></article>
        `).join('')}
      </div>
      <div class="center-action"><a class="btn btn-primary" href="#/calculator">Посчитать точнее <span aria-hidden="true">→</span></a></div>
    </div></section>
    ${ctaBlock(site)}`;
}
