document.documentElement.classList.remove('no-js');
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('main-nav');
function closeMenu(restoreFocus = false) {
  if (!toggle || !nav) return;
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', toggle.dataset.openLabel);
  nav.removeAttribute('data-open');
  if (restoreFocus) toggle.focus();
}
toggle?.addEventListener('click', () => {
  const isOpen = toggle.getAttribute('aria-expanded') === 'true';
  if (isOpen) closeMenu();
  else {
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', toggle.dataset.closeLabel);
    nav?.setAttribute('data-open', '');
    nav?.querySelector('a')?.focus();
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') closeMenu(true);
});
document.addEventListener('click', event => {
  if (toggle?.getAttribute('aria-expanded') === 'true' && !event.target.closest('.site-header')) closeMenu();
});
document.addEventListener('focusin', event => {
  if (toggle?.getAttribute('aria-expanded') === 'true' && !event.target.closest('.site-header')) closeMenu();
});
matchMedia('(min-width: 761px)').addEventListener('change', event => {
  if (event.matches) closeMenu();
});
document.querySelectorAll('[data-language]').forEach(link => {
  link.addEventListener('click', () => {
    try { localStorage.setItem('lns-language', link.dataset.language); } catch { /* Navigation still works without browser storage. */ }
  });
});
