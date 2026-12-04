import { site } from '../config/site.js';
import { icon } from '../components/icon.js';
import { formatMoney } from '../utils/html.js';
import { openWhatsApp } from '../utils/whatsapp.js';
import { calculateEstimate } from '../utils/pricing.js';

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function readNumber(input, fallback, min, max) {
  const raw = input.value.trim();
  if (!raw) return fallback;
  const value = Number(raw);
  return Number.isFinite(value) ? clamp(Math.round(value), min, max) : fallback;
}

export function initCalculator(root = document) {
  const form = root.querySelector('#calculator-form');
  if (!form) return () => {};

  const areaSlider = form.querySelector('#calc-area-range');
  const areaInput = form.querySelector('#calc-area');
  const roomsInput = form.querySelector('#calc-rooms');
  const bathroomsInput = form.querySelector('#calc-bathrooms');
  const totalElement = root.querySelector('#estimate-total');
  const currency = site.currency;
  let estimate = null;

  function collectValues() {
    const areaConfig = site.calculator.area;
    const roomsConfig = site.calculator.rooms;
    const bathroomsConfig = site.calculator.bathrooms;

    const area = readNumber(areaInput, areaConfig.default, areaConfig.min, areaConfig.max);
    const rooms = readNumber(roomsInput, roomsConfig.default, roomsConfig.min, roomsConfig.max);
    const bathrooms = readNumber(bathroomsInput, bathroomsConfig.default, bathroomsConfig.min, bathroomsConfig.max);

    areaInput.value = String(area);
    areaSlider.value = String(area);
    roomsInput.value = String(rooms);
    bathroomsInput.value = String(bathrooms);

    return {
      serviceId: form.querySelector('#calc-service').value,
      area,
      rooms,
      bathrooms,
      property: form.querySelector('#calc-property').value,
      frequency: form.querySelector('#calc-frequency').value,
      urgency: form.querySelector('#calc-urgency').value,
      extras: [...form.querySelectorAll('[name="calc-extra"]:checked')].map((input) => input.value),
    };
  }


  function renderEstimate(result) {
    estimate = result;
    totalElement.textContent = `≈ ${formatMoney(result.total, currency)}`;
    totalElement.classList.remove('changed');
    void totalElement.offsetWidth;
    totalElement.classList.add('changed');

    root.querySelector('#estimate-range').textContent =
      `Ориентир: ${formatMoney(result.low, currency)} – ${formatMoney(result.high, currency)}`;

    const lines = [
      ['Базовая стоимость', result.base],
      ['Дополнительные услуги', result.extrasTotal],
      ['Скидка', -result.discount],
      ['Срочность', result.urgentCharge],
    ];

    root.querySelector('#estimate-lines').innerHTML = lines.map(([label, value]) => `
      <div class="estimate-line">
        <span>${label}</span>
        <strong>${value < 0 ? '− ' : '+ '}${formatMoney(Math.abs(value), currency)}</strong>
      </div>`).join('');

    const minHours = Math.max(1, Math.ceil(result.workHours));
    const maxHours = Math.max(minHours + 1, Math.ceil(result.workHours * 1.35));
    root.querySelector('#estimate-time').innerHTML =
      `${icon('clock', 17)} Примерное время: ${minHours}–${maxHours} ч.`;
  }

  function update() {
    renderEstimate(calculateEstimate(collectValues(), site));
  }

  function onAreaSlider() {
    areaInput.value = areaSlider.value;
    update();
  }

  function onAreaInput() {
    if (!areaInput.value.trim()) return;
    const value = Number(areaInput.value);
    if (!Number.isFinite(value) || value < site.calculator.area.min || value > site.calculator.area.max) return;
    areaSlider.value = String(Math.round(value));
    update();
  }

  function normalizeArea() {
    const value = readNumber(areaInput, site.calculator.area.default, site.calculator.area.min, site.calculator.area.max);
    areaInput.value = String(value);
    areaSlider.value = String(value);
    update();
  }

  function updateCountWhileTyping(input, config) {
    if (!input.value.trim()) return;
    const value = Number(input.value);
    if (Number.isFinite(value) && value >= config.min && value <= config.max) update();
  }

  function normalizeCount(input, config) {
    input.value = String(readNumber(input, config.default, config.min, config.max));
    update();
  }

  const onRoomsInput = () => updateCountWhileTyping(roomsInput, site.calculator.rooms);
  const onBathroomsInput = () => updateCountWhileTyping(bathroomsInput, site.calculator.bathrooms);
  const onRoomsChange = () => normalizeCount(roomsInput, site.calculator.rooms);
  const onBathroomsChange = () => normalizeCount(bathroomsInput, site.calculator.bathrooms);

  areaSlider.addEventListener('input', onAreaSlider);
  areaInput.addEventListener('input', onAreaInput);
  areaInput.addEventListener('change', normalizeArea);
  roomsInput.addEventListener('input', onRoomsInput);
  roomsInput.addEventListener('change', onRoomsChange);
  bathroomsInput.addEventListener('input', onBathroomsInput);
  bathroomsInput.addEventListener('change', onBathroomsChange);
  form.querySelectorAll('select, [name="calc-extra"]').forEach((input) => input.addEventListener('change', update));

  root.querySelector('#order-estimate').addEventListener('click', () => {
    if (!estimate) return;

    const propertyNames = { apartment: 'Квартира', house: 'Дом', office: 'Офис' };
    const frequencyName = site.calculator.frequencies.find((item) => item.value === estimate.frequency)?.label || estimate.frequency;
    const extras = site.extras.filter((item) => estimate.extras.includes(item.id)).map((item) => item.name).join(', ') || 'Нет';
    const message = [
      'Здравствуйте! Хочу заказать уборку по расчёту.',
      `Услуга: ${estimate.serviceName}`,
      `Площадь: ${estimate.area} м²`,
      `Комнат: ${estimate.rooms}`,
      `Санузлов: ${estimate.bathrooms}`,
      `Помещение: ${propertyNames[estimate.property] || estimate.property}`,
      `Периодичность: ${frequencyName}`,
      `Срочность: ${estimate.urgency === 'urgent' ? 'На сегодня' : 'Обычная'}`,
      `Допуслуги: ${extras}`,
      `Ориентировочная стоимость: ${formatMoney(estimate.total, currency)}`,
      `Диапазон: ${formatMoney(estimate.low, currency)} – ${formatMoney(estimate.high, currency)}`,
      'Подскажите, пожалуйста, доступное время.',
    ].join('\n');

    openWhatsApp(site.company.whatsapp, message);
  });

  update();

  return () => {
    areaSlider.removeEventListener('input', onAreaSlider);
    areaInput.removeEventListener('input', onAreaInput);
    areaInput.removeEventListener('change', normalizeArea);
    roomsInput.removeEventListener('input', onRoomsInput);
    roomsInput.removeEventListener('change', onRoomsChange);
    bathroomsInput.removeEventListener('input', onBathroomsInput);
    bathroomsInput.removeEventListener('change', onBathroomsChange);
  };
}
