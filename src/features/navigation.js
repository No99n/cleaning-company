export function initNavigation() {
  const menuButton = document.querySelector('.menu-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (!menuButton || !mobileMenu) return () => {};

  function closeMenu() {
    mobileMenu.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Открыть меню');
  }

  function toggleMenu() {
    const isOpen = mobileMenu.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
  }

  function onDocumentClick(event) {
    if (!event.target.closest('.site-header')) closeMenu();
  }

  menuButton.addEventListener('click', toggleMenu);
  mobileMenu.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('click', onDocumentClick);

  return () => {
    menuButton.removeEventListener('click', toggleMenu);
    document.removeEventListener('click', onDocumentClick);
  };
}
