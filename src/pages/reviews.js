import { site } from '../config/site.js';
import { pageIntro, ctaBlock, reviewCard } from '../components/cards.js';

export function render() {
  const average = site.reviews.reduce((total, review) => total + review.rating, 0) / Math.max(1, site.reviews.length);

  return `
    ${pageIntro(site.content.reviewsPageTitle, 'Каждый отзыв помогает нам становиться внимательнее к вашим ожиданиям.', 'Репутация')}
    <section class="section section-top-small"><div class="container">
      <div class="card rating-summary reveal">
        <div class="rating-score">${average.toFixed(1)}</div>
        <div><div class="stars" aria-label="Средний рейтинг ${average.toFixed(1)} из 5">★★★★★</div><p>Средняя оценка по ${site.reviews.length} отзывам</p></div>
      </div>
      <div class="grid review-grid">${site.reviews.map(reviewCard).join('')}</div>
    </div></section>
    ${ctaBlock(site)}`;
}
