import { site } from '../config/site.js';
import { escapeHtml } from '../utils/html.js';

export function renderOverlays() {
  return `
    <div class="modal-backdrop" id="privacy-modal" role="dialog" aria-modal="true" aria-labelledby="privacy-title" aria-hidden="true">
      <div class="modal">
        <button class="modal-close" type="button" aria-label="Закрыть">✕</button>
        <h2 id="privacy-title">Политика конфиденциальности</h2>
        <p>${escapeHtml(site.forms.privacyText)}</p>
      </div>
    </div>`;
}

export function initPrivacyModal() {
  const modal = document.querySelector('#privacy-modal');
  if (!modal) return () => {};

  const closeButton = modal.querySelector('.modal-close');
  let previouslyFocused = null;

  function openModal() {
    previouslyFocused = document.activeElement;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    closeButton.focus();
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    previouslyFocused?.focus();
  }

  function onClick(event) {
    if (event.target.closest('.privacy-open, #form-privacy')) {
      event.preventDefault();
      openModal();
      return;
    }

    if (event.target === modal || event.target.closest('.modal-close')) {
      closeModal();
    }
  }

  function onKeydown(event) {
    if (event.key === 'Escape' && modal.classList.contains('open')) closeModal();
  }

  document.addEventListener('click', onClick);
  document.addEventListener('keydown', onKeydown);

  return () => {
    document.removeEventListener('click', onClick);
    document.removeEventListener('keydown', onKeydown);
  };
}
