import { site } from '../config/site.js';
import { createWhatsAppUrl, openWhatsApp } from '../utils/whatsapp.js';

function setInvalid(field, invalid) {
  field?.classList.toggle('invalid', invalid);
}

export function initContactForm(root = document) {
  const form = root.querySelector('#contact-form');
  if (!form) return () => {};

  const nameInput = form.querySelector('#form-name');
  const phoneInput = form.querySelector('#form-phone');
  const consentInput = form.querySelector('#form-consent');

  function onPhoneInput() {
    phoneInput.value = phoneInput.value.replace(/[^\d+()\-\s]/g, '').slice(0, 22);
    setInvalid(phoneInput.closest('.field'), false);
  }

  function onSubmit(event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const digits = phone.replace(/\D/g, '');
    const validPhone = digits.length >= 9 && digits.length <= 15;
    const consent = consentInput.checked;
    const spamTrap = form.querySelector('[name="website"]').value.trim();

    setInvalid(nameInput.closest('.field'), !name);
    setInvalid(phoneInput.closest('.field'), !validPhone);
    setInvalid(form.querySelector('#consent-field'), !consent);

    if (spamTrap) return;
    if (!name || !validPhone || !consent) {
      (!name ? nameInput : !validPhone ? phoneInput : consentInput).focus();
      return;
    }

    const serviceId = form.querySelector('#form-service').value;
    const service = site.services.find((item) => item.id === serviceId) || site.services[0];
    const dateValue = form.querySelector('#form-date').value;
    const date = dateValue ? new Date(dateValue).toLocaleString('ru-RU') : 'Не указана';
    const address = form.querySelector('#form-address').value.trim() || 'Не указан';
    const comment = form.querySelector('#form-comment').value.trim() || 'Нет';

    const message = [
      'Здравствуйте! Хочу заказать уборку.',
      `Имя: ${name}`,
      `Телефон: ${phone}`,
      `Услуга: ${service.name}`,
      `Дата: ${date}`,
      `Адрес: ${address}`,
      `Комментарий: ${comment}`,
    ].join('\n');

    const fallbackLink = root.querySelector('#form-fallback');
    fallbackLink.href = createWhatsAppUrl(site.company.whatsapp, message);
    form.hidden = true;
    root.querySelector('#form-success').hidden = false;

    // Открываем WhatsApp непосредственно из submit-события, чтобы браузер не блокировал вкладку.
    openWhatsApp(site.company.whatsapp, message);
  }

  phoneInput.addEventListener('input', onPhoneInput);
  form.addEventListener('submit', onSubmit);

  return () => {
    phoneInput.removeEventListener('input', onPhoneInput);
    form.removeEventListener('submit', onSubmit);
  };
}
