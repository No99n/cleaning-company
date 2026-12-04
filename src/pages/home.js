import { site } from '../config/site.js';
import { icon } from '../components/icon.js';
import { serviceCard, reviewCard } from '../components/cards.js';
import { heroIllustration, beforeAfterIllustration } from '../components/illustrations.js';
import { escapeHtml } from '../utils/html.js';
import { createWhatsAppUrl } from '../utils/whatsapp.js';
import { initHomeEffects } from '../features/home-effects.js';

export function render() {
  const advantages = site.advantages.map((item) => `
    <div class="benefit-item">
      <span class="benefit-icon">${icon(item.icon, 21)}</span>
      <span><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.text)}</small></span>
    </div>`).join('');

  const stats = site.stats.map((item) => `
    <div class="stat-item reveal">
      <span class="stat-number" data-count="${item.value}" data-suffix="${escapeHtml(item.suffix)}">0</span>
      <span class="stat-label">${escapeHtml(item.label)}</span>
    </div>`).join('');

  const steps = site.steps.map((step, index) => `
    <article class="card step-card reveal">
      <span class="step-num">0${index + 1}</span><h3>${escapeHtml(step.title)}</h3><p>${escapeHtml(step.text)}</p>
    </article>`).join('');

  const whatsappUrl = createWhatsAppUrl(site.company.whatsapp,
    `Здравствуйте! Хочу узнать стоимость уборки в ${site.company.city}.`);

  return `
    <section class="hero" id="hero">
      <div class="blob blob-one"></div><div class="blob blob-two"></div>
      <canvas id="bubble-canvas" aria-hidden="true"></canvas>
      <div class="container hero-inner">
        <div class="hero-copy">
          <span class="eyebrow">${escapeHtml(site.content.heroBadge)}</span>
          <h1 id="hero-title">${escapeHtml(site.content.heroTitle).replace(escapeHtml(site.content.heroAccent), `<span class="accent-text">${escapeHtml(site.content.heroAccent)}</span>`)}</h1>
          <p>${escapeHtml(site.content.heroText)}</p>
          <div class="hero-buttons">
            <a class="btn btn-primary magnetic" href="#/calculator">Рассчитать стоимость ${icon('arrow', 17)}</a>
            <a class="btn btn-outline magnetic" href="${whatsappUrl}" target="_blank" rel="noopener noreferrer">${icon('whatsapp', 18)} Написать в WhatsApp</a>
          </div>
          <div class="hero-note"><span class="avatar-stack"><span>А</span><span>М</span><span>Р</span><span>+</span></span>${escapeHtml(site.content.heroTrust)}</div>
        </div>
        <div class="hero-visual">
          <div class="hero-orbit"></div>
          <span class="sparkle sparkle-one">✦</span><span class="sparkle sparkle-two">✦</span><span class="sparkle sparkle-three">✦</span>
          <div class="hero-visual-card"><div class="hero-illustration">${heroIllustration()}</div><div class="visual-caption"><span>Свежесть в каждой детали</span><span class="visual-check">✓</span></div></div>
          <div class="float-chip float-chip-top">${icon('shield', 19)} Безопасная уборка</div>
          <div class="float-chip float-chip-bottom">${icon('sparkles', 19)} Идеальная чистота</div>
        </div>
      </div>
    </section>

    <section class="benefit-strip"><div class="container benefit-row">${advantages}</div></section>

    <section class="section"><div class="container">
      <div class="section-head reveal"><span class="eyebrow">Наш подход</span><h2>${escapeHtml(site.content.servicesTitle)}</h2><p>${escapeHtml(site.content.servicesText)}</p></div>
      <div class="grid service-grid">${site.services.slice(0, 6).map((service) => serviceCard(service, {}, site.currency)).join('')}</div>
      <div class="section-more"><a class="text-link" href="#/services">Все услуги ${icon('arrow', 16)}</a></div>
    </div></section>

    <section class="stats-section"><div class="container">
      <div class="section-head center"><span class="eyebrow">Наш опыт</span><h2>${escapeHtml(site.content.statsTitle)}</h2></div>
      <div class="stats-grid">${stats}</div>
    </div></section>

    <section class="section"><div class="container">
      <div class="section-head center reveal"><span class="eyebrow">Результат работы</span><h2>${escapeHtml(site.content.beforeTitle)}</h2><p>${escapeHtml(site.content.beforeText)}</p></div>
      <div class="card before-after-wrap reveal">
        <div class="ba-stage">
          <div class="ba-scene">${beforeAfterIllustration(false)}</div>
          <div class="ba-scene ba-after" id="before-after-clean">${beforeAfterIllustration(true)}</div>
          <span class="ba-label before">До</span><span class="ba-label after">После</span>
          <div class="ba-divider" id="before-after-divider"><span class="ba-handle">↔</span></div>
          <input class="ba-range" id="before-after-range" type="range" min="0" max="100" value="50" aria-label="Сравнить результат до и после уборки" />
        </div>
        <p class="ba-hint">Передвиньте ползунок, чтобы сравнить результат</p>
      </div>
    </div></section>

    <section class="section section-muted"><div class="container">
      <div class="section-head reveal"><span class="eyebrow">Просто и понятно</span><h2>${escapeHtml(site.content.stepsTitle)}</h2></div>
      <div class="grid steps-grid">${steps}</div>
    </div></section>

    <section class="section"><div class="container">
      <div class="section-head reveal"><span class="eyebrow">Ваше доверие — наша ценность</span><h2>${escapeHtml(site.content.reviewsTitle)}</h2></div>
      <div class="grid review-grid">${site.reviews.slice(0, 3).map(reviewCard).join('')}</div>
      <div class="section-more"><a class="text-link" href="#/reviews">Все отзывы ${icon('arrow', 16)}</a></div>
    </div></section>

    <section class="section"><div class="container"><div class="cta-panel reveal">
      <div><h2>${escapeHtml(site.content.ctaTitle)}</h2><p>${escapeHtml(site.content.ctaText)}</p></div>
      <a class="btn" href="#/contacts">Оставить заявку ${icon('arrow', 17)}</a>
    </div></div></section>`;
}

export function mount(root) {
  return initHomeEffects(root);
}
