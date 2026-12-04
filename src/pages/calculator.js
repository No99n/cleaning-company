import { site } from '../config/site.js';
import { icon } from '../components/icon.js';
import { escapeHtml, formatMoney } from '../utils/html.js';
import { pageIntro, ctaBlock } from '../components/cards.js';
import { initCalculator } from '../features/calculator.js';

export function render() {
  const services = site.services.map((service) =>
    `<option value="${escapeHtml(service.id)}">${escapeHtml(service.name)}</option>`).join('');
  const propertyTypes = [
    { value: 'apartment', label: 'Квартира' },
    { value: 'house', label: 'Дом' },
    { value: 'office', label: 'Офис' },
  ].map((option) => `<option value="${option.value}">${option.label}</option>`).join('');
  const frequencyOptions = site.calculator.frequencies.map((frequency) => `
    <option value="${frequency.value}">${escapeHtml(frequency.label)}${frequency.discount ? ` — скидка ${Math.round(frequency.discount * 100)}%` : ''}</option>`).join('');
  const extras = site.extras.map((extra) => `
    <label class="addon-check">
      <span><input type="checkbox" name="calc-extra" value="${escapeHtml(extra.id)}">${escapeHtml(extra.name)}</span>
      <b>+ ${formatMoney(extra.price, site.currency)}</b>
    </label>`).join('');
  const area = site.calculator.area;

  return `
    ${pageIntro(site.content.calculatorPageTitle, 'Укажите параметры помещения — сумма и примерное время появятся автоматически.', 'Онлайн-калькулятор')}
    <section class="section section-top-small"><div class="container calculator-layout">
      <form class="card calculator-form" id="calculator-form" autocomplete="off">
        <h2 class="form-section-title">Параметры уборки</h2>
        <div class="form-grid">
          <div class="field full"><label for="calc-service">Тип услуги</label><select class="control" id="calc-service">${services}</select></div>
          <div class="field full">
            <label for="calc-area">Площадь помещения</label>
            <div class="range-line">
              <input id="calc-area-range" type="range" min="${area.min}" max="${area.max}" step="1" value="${area.default}">
              <input class="control range-number" id="calc-area" type="number" min="${area.min}" max="${area.max}" value="${area.default}" inputmode="numeric" aria-label="Площадь в квадратных метрах">
            </div>
            <div class="range-hint"><span>${area.min} м²</span><span>${area.max} м²</span></div>
          </div>
          <div class="field"><label for="calc-rooms">Количество комнат</label><input class="control" id="calc-rooms" type="number" min="${site.calculator.rooms.min}" max="${site.calculator.rooms.max}" value="${site.calculator.rooms.default}" inputmode="numeric"></div>
          <div class="field"><label for="calc-bathrooms">Количество санузлов</label><input class="control" id="calc-bathrooms" type="number" min="${site.calculator.bathrooms.min}" max="${site.calculator.bathrooms.max}" value="${site.calculator.bathrooms.default}" inputmode="numeric"></div>
          <div class="field"><label for="calc-property">Тип помещения</label><select class="control" id="calc-property">${propertyTypes}</select></div>
          <div class="field"><label for="calc-frequency">Периодичность</label><select class="control" id="calc-frequency">${frequencyOptions}</select></div>
          <div class="field full"><label for="calc-urgency">Срочность</label><select class="control" id="calc-urgency"><option value="normal">Обычная</option><option value="urgent">На сегодня — срочный выезд</option></select></div>
          <div class="field full"><span class="field-label">Дополнительные услуги</span><div class="addon-list">${extras}</div></div>
        </div>
      </form>
      <aside class="card estimate-card" aria-live="polite">
        <span class="estimate-label">Предварительная стоимость</span>
        <strong class="estimate-total" id="estimate-total">≈ ${formatMoney(0, site.currency)}</strong>
        <span class="estimate-range" id="estimate-range">Ориентир: ${formatMoney(0, site.currency)} – ${formatMoney(0, site.currency)}</span>
        <div class="estimate-divider"></div>
        <div class="estimate-lines" id="estimate-lines"></div>
        <div class="estimate-time" id="estimate-time">${icon('clock', 17)} Примерное время: —</div>
        <button class="btn" id="order-estimate" type="button">Заказать по этому расчёту ${icon('arrow', 16)}</button>
        <p class="estimate-disclaimer">Расчёт ориентировочный и уточняется после согласования деталей.</p>
      </aside>
    </div></section>
    ${ctaBlock(site)}`;
}

export function mount(root) {
  return initCalculator(root);
}
