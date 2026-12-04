import { site } from '../config/site.js';
import { pageIntro, ctaBlock, serviceCard } from '../components/cards.js';
import { initServiceCards, initServiceFilters } from '../features/page-interactions.js';

export function render() {
  const filters = [
    { value: 'all', label: 'Все' },
    { value: 'home', label: 'Дом' },
    { value: 'office', label: 'Офис' },
    { value: 'special', label: 'Спецуслуги' },
  ];

  return `
    ${pageIntro(site.content.servicesPageTitle, 'Выберите подходящий формат — мы уточним детали и подскажем оптимальное решение.', 'Услуги')}
    <section class="section section-top-small"><div class="container">
      <div class="filter-tabs" role="group" aria-label="Фильтр услуг">
        ${filters.map((filter, index) => `<button class="filter-tab ${index === 0 ? 'active' : ''}" data-filter="${filter.value}" type="button">${filter.label}</button>`).join('')}
      </div>
      <div class="grid service-grid" id="all-services">${site.services.map((service) => serviceCard(service, { full: true }, site.currency)).join('')}</div>
    </div></section>
    ${ctaBlock(site)}`;
}

export function mount(root) {
  initServiceFilters(root);
  initServiceCards(root);
}
