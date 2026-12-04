import { icon } from '../components/icon.js';

export function render() {
  return `
    <section class="not-found">
      <div>
        <div class="not-found-number">404</div>
        <h1>Такой страницы нет</h1>
        <p>Возможно, ссылка устарела или раздел был перемещён.</p>
        <a class="btn btn-primary" href="#/">На главную ${icon('arrow', 16)}</a>
      </div>
    </section>`;
}
