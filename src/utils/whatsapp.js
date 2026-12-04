export function createWhatsAppUrl(phone, message) {
  return `https://wa.me/${encodeURIComponent(phone)}?text=${encodeURIComponent(message)}`;
}

export function openWhatsApp(phone, message) {
  const url = createWhatsAppUrl(phone, message);
  // Не передаём noopener в features: тогда браузер возвращает ссылку на новое окно,
  // и можно отличить заблокированное всплывающее окно от успешно открытого.
  const openedWindow = window.open(url, '_blank');

  if (openedWindow) {
    openedWindow.opener = null;
  } else {
    window.location.assign(url);
  }

  return url;
}
