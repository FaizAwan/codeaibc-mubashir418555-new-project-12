/* -------------------------------------------------
   Global app helpers
   ------------------------------------------------- */
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

/* -------------------------------------------------
   Preloader handling
   ------------------------------------------------- */
window.addEventListener('load', () => {
  hidePreloader();
});
/* Safety timeout – ensures the loader never blocks forever */
setTimeout(() => {
  hidePreloader();
}, 3000);

/**
 * Fade out the preloader and then remove it from the DOM.
 */
function hidePreloader() {
  const pre = $('#preloader');
  if (!pre) return;
  pre.style.opacity = '0';
  pre.setAttribute('aria-hidden', 'true');
  // after transition, fully hide to free up focus
  setTimeout(() => {
    pre.classList.add('hidden');
    document.body.classList.remove('loading');
  }, 400);
}

/* -------------------------------------------------
   Mobile menu toggle (kept from original code)
   ------------------------------------------------- */
const menuToggle = $('#menuToggle');
const mainNav = $('#mainNav');
if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    mainNav.classList.toggle('open');
  });
}

/* -------------------------------------------------
   Cart count (example – reads from localStorage)
   ------------------------------------------------- */
function updateCartCount() {
  const countEl = $('#cartCount');
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const total = cart.reduce((sum, item) => sum + (item.qty || 0), 0);
  if (total > 0) {
    countEl.textContent = total;
    countEl.hidden = false;
  } else {
    countEl.hidden = true;
  }
}
updateCartCount();

/* -------------------------------------------------
   Footer year
   ------------------------------------------------- */
$('#year').textContent = new Date().getFullYear();