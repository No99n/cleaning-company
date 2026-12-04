import { site } from '../config/site.js';

function getSavedTheme() {
  try {
    return localStorage.getItem('cleanhome-theme');
  } catch {
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem('cleanhome-theme', theme);
  } catch {
    // В приватном режиме браузер может запрещать localStorage.
  }
}

export function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.setProperty('--accent', site.theme.accent);
  document.documentElement.style.setProperty('--accent-dark', site.theme.accentDark);
  document.documentElement.style.setProperty('--accent-soft', theme === 'dark' ? site.theme.accentSoftDark : site.theme.accentSoft);
  const button = document.querySelector('.theme-toggle');
  if (!button) return;

  button.innerHTML = theme === 'dark'
    ? '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
    : '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20.2 15.2A8.5 8.5 0 0 1 8.8 3.8 8.5 8.5 0 1 0 20.2 15.2Z"/></svg>';
  button.setAttribute('aria-label', theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему');
}

export function initTheme() {
  const savedTheme = getSavedTheme();
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  applyTheme(savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : systemTheme);

  const button = document.querySelector('.theme-toggle');
  button?.addEventListener('click', () => {
    const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
    saveTheme(nextTheme);
  });
}
