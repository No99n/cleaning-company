export function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}

export function formatMoney(value, currency) {
  const amount = Number.isFinite(Number(value)) ? Number(value) : 0;
  return `${Math.round(amount).toLocaleString('ru-RU')} ${currency.symbol}`;
}
