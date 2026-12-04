import { site } from '../config/site.js';
import { pageIntro, ctaBlock } from '../components/cards.js';
import { escapeHtml } from '../utils/html.js';
import { initAccordion } from '../features/page-interactions.js';

export function render() {
  const questions = site.faq.map((item) => `
    <article class="faq-item reveal">
      <button class="faq-question" type="button" aria-expanded="false">
        <span>${escapeHtml(item.question)}</span><span class="faq-plus" aria-hidden="true">＋</span>
      </button>
      <div class="faq-answer"><div><p>${escapeHtml(item.answer)}</p></div></div>
    </article>`).join('');

  return `
    ${pageIntro(site.content.faqPageTitle, 'Собрали ответы на вопросы, которые чаще всего возникают перед заказом уборки.', 'Поможем разобраться')}
    <section class="section section-top-small"><div class="container"><div class="faq-list">${questions}</div></div></section>
    ${ctaBlock(site)}`;
}

export function mount(root) {
  initAccordion(root);
}
