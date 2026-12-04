import test from 'node:test';
import assert from 'node:assert/strict';
import { site } from '../src/config/site.js';

const pages = [
  ['главная', '../src/pages/home.js', 'hero-title'],
  ['услуги', '../src/pages/services.js', 'all-services'],
  ['цены', '../src/pages/prices.js', 'price-table'],
  ['калькулятор', '../src/pages/calculator.js', 'calculator-form'],
  ['о компании', '../src/pages/about.js', 'Наша команда'],
  ['отзывы', '../src/pages/reviews.js', 'Средняя оценка'],
  ['FAQ', '../src/pages/faq.js', 'faq-list'],
  ['контакты', '../src/pages/contacts.js', 'contact-form'],
];

test('all eight page modules render their expected content', async () => {
  for (const [name, file, marker] of pages) {
    const module = await import(file);
    const html = module.render();
    assert.equal(typeof html, 'string', `${name}: render() must return a string`);
    assert.ok(html.length > 300, `${name}: page output looks unexpectedly short`);
    assert.ok(html.includes(marker), `${name}: expected marker "${marker}" was not found`);
    assert.ok(!html.includes('undefined'), `${name}: page contains the word undefined`);
  }
});

test('site content includes the complete starter set', () => {
  assert.equal(site.services.length, 8);
  assert.equal(site.faq.length, 12);
  assert.equal(site.reviews.length, 6);
  assert.equal(site.mobileNavigation.length, 5);
});
