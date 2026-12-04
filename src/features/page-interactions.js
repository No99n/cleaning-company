import { site } from '../config/site.js';
import { openWhatsApp } from '../utils/whatsapp.js';

export function initServiceCards(root = document) {
  root.querySelectorAll('.checklist-toggle').forEach((button) => {
    button.addEventListener('click', () => {
      const checklist = button.nextElementSibling;
      const isOpen = checklist.classList.toggle('open');
      button.setAttribute('aria-expanded', String(isOpen));
      button.querySelector('span').textContent = isOpen ? '−' : '＋';
    });
  });

  root.querySelectorAll('.order-service').forEach((button) => {
    button.addEventListener('click', () => {
      const service = site.services.find((item) => item.id === button.dataset.service);
      if (!service) return;
      openWhatsApp(site.company.whatsapp,
        `Здравствуйте! Хочу заказать услугу: ${service.name}. Подскажите, пожалуйста, доступное время и точную стоимость.`);
    });
  });
}

export function initServiceFilters(root = document) {
  const tabs = root.querySelectorAll('.filter-tab');
  const cards = root.querySelectorAll('.service-full-card');

  tabs.forEach((button) => {
    button.addEventListener('click', () => {
      tabs.forEach((tab) => tab.classList.toggle('active', tab === button));
      const selectedCategory = button.dataset.filter;
      cards.forEach((card) => {
        card.hidden = selectedCategory !== 'all' && card.dataset.category !== selectedCategory;
      });
    });
  });
}

export function initAccordion(root = document) {
  root.querySelectorAll('.faq-question').forEach((button, index, buttons) => {
    button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      const isOpen = item.classList.toggle('open');
      button.setAttribute('aria-expanded', String(isOpen));
    });

    button.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
      event.preventDefault();
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      buttons[(index + direction + buttons.length) % buttons.length].focus();
    });
  });
}
