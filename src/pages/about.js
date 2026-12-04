import { site } from '../config/site.js';
import { icon } from '../components/icon.js';
import { teamAvatar } from '../components/illustrations.js';
import { pageIntro, ctaBlock } from '../components/cards.js';
import { escapeHtml } from '../utils/html.js';

export function render() {
  const team = site.team.map((person) => `
    <article class="card team-card reveal">
      <div class="team-avatar">${teamAvatar(escapeHtml(person.initials))}</div>
      <h3>${escapeHtml(person.name)}</h3><p>${escapeHtml(person.role)}</p>
    </article>`).join('');

  const guarantees = site.about.guarantees.map((item) => `
    <article class="card guarantee-card reveal">
      <span class="benefit-icon">${icon(item.icon, 23)}</span>
      <h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.text)}</p>
    </article>`).join('');

  const credentials = site.about.credentials.map((item) => `
    <article class="card guarantee-card reveal">
      <span class="benefit-icon">${icon('check', 22)}</span>
      <h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.text)}</p>
    </article>`).join('');

  return `
    ${pageIntro(site.content.aboutPageTitle, 'Мы создали сервис, в котором качество уборки начинается с уважения к человеку и его дому.', 'О компании')}
    <section class="section section-top-small"><div class="container about-grid">
      <div class="card about-visual reveal">
        <svg viewBox="0 0 340 300" role="img" aria-label="Светлая чистая комната">
          <rect width="340" height="215" fill="#e7f7ef"/><path d="M0 215 340 180v120H0z" fill="#c6e1d4"/>
          <rect x="30" y="30" width="110" height="130" fill="#d7f0e8" stroke="#98cfc0" stroke-width="5"/><path d="M85 30v130M30 95h110" stroke="#a9d9cb" stroke-width="4"/>
          <rect x="185" y="178" width="135" height="15" rx="6" fill="#8dcab6"/><rect x="202" y="193" width="96" height="60" fill="#6caf98"/>
          <path d="M160 215c-10-26 6-40 20-41 14 1 26 15 20 41" fill="#5d9e84"/><path d="M171 207c-2-17 4-31 10-36 8 9 12 22 8 36" fill="#77b89b"/>
        </svg>
      </div>
      <div class="about-copy reveal">
        <span class="eyebrow">Наша миссия</span><h2>${escapeHtml(site.about.mission)}</h2>
        <p>${escapeHtml(site.about.story)}</p>
        <p>Перед каждым заказом уточняем пожелания, подбираем подходящий формат работ и объясняем, что входит в стоимость. Для нас важны пунктуальность, деликатное отношение к вещам и честная обратная связь.</p>
        <span class="pill">${escapeHtml(site.company.slogan)}</span>
      </div>
    </div></section>

    <section class="section section-muted"><div class="container">
      <div class="section-head center reveal"><span class="eyebrow">Люди за чистотой</span><h2>Наша команда</h2><p>Сотрудники, которые внимательно относятся к деталям и любят хорошо выполненную работу.</p></div>
      <div class="grid team-grid">${team}</div>
    </div></section>

    <section class="section"><div class="container">
      <div class="section-head reveal"><span class="eyebrow">Наши стандарты</span><h2>Продумываем каждую деталь</h2><p>Подбираем инвентарь и средства под тип покрытия, задачу и пожелания клиента.</p></div>
      <div class="grid guarantee-grid">
        <article class="card guarantee-card reveal"><span class="benefit-icon">${icon('leaf', 23)}</span><h3>Средства и оборудование</h3><p>${escapeHtml(site.about.equipment)}</p></article>
        ${guarantees}
      </div>
      <div class="credentials-section">
        <div class="section-head"><span class="eyebrow">Прозрачность</span><h2 class="section-title-small">Документы и подтверждения</h2><p>Информационные блоки для заполнения подтверждёнными документами компании.</p></div>
        <div class="grid guarantee-grid">${credentials}</div>
      </div>
    </div></section>
    ${ctaBlock(site)}`;
}
