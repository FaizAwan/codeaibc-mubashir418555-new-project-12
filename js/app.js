// Shared helpers: currency, storage, cart state, toasts, header behaviour, preloader.
const store = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch { return false; }
  }
};

const formatINR = (n) => "₹" + n.toLocaleString("en-IN");

function getCart() { return store.get("pith_cart", []); }
function saveCart(items) { store.set("pith_cart", items); updateCartCount(); }
function cartItemCount() { return getCart().reduce((sum, i) => sum + i.qty, 0); }

function addToCart(id, qty = 1) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return false;
  const cart = getCart();
  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty = Math.min(existing.qty + qty, 10);
  else cart.push({ id, qty: Math.min(qty, 10) });
  saveCart(cart);
  return true;
}

function updateCartCount() {
  const el = document.getElementById("cartCount");
  if (!el) return;
  const count = cartItemCount();
  el.textContent = String(count);
  el.hidden = count === 0;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("show"), 2600);
}

function productCardHTML(p) {
  const tag = p.tag ? `<span class="product-tag">${p.tag}</span>` : "";
  return `
    <article class="product-card">
      <a class="product-media" href="product.html?id=${p.id}">
        <img src="${p.images[0]}" alt="${p.name}" width="480" height="400" loading="lazy">
        ${tag}
      </a>
      <p class="product-cat">${catLabel(p.cat)}</p>
      <h3 class="product-name"><a href="product.html?id=${p.id}">${p.name}</a></h3>
      <div class="product-foot">
        <span class="product-price">${formatINR(p.price)}</span>
        <button class="add-btn" data-add="${p.id}" aria-label="Add ${p.name} to cart">Add to cart</button>
      </div>
    </article>`;
}

const CAT_NAMES = { sofas: "Sofas", tables: "Tables", chairs: "Chairs", storage: "Storage" };
function catLabel(cat) { return CAT_NAMES[cat] || cat; }

function money(n) { return Math.round(n); }

// Delegated "Add to cart" clicks across all pages.
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-add]");
  if (!btn) return;
  if (addToCart(btn.dataset.add)) {
    showToast("Added to cart");
    btn.classList.add("added");
    btn.textContent = "Added ✓";
    setTimeout(() => { btn.classList.remove("added"); btn.textContent = "Add to cart"; }, 1400);
  }
});

// Mobile menu.
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  mainNav.addEventListener("click", (e) => {
    if (e.target.tagName === "A") { mainNav.classList.remove("open"); menuToggle.setAttribute("aria-expanded", "false"); }
  });
}

// Newsletter (home page only).
const nlForm = document.getElementById("newsletterForm");
if (nlForm) {
  nlForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = document.getElementById("nlMsg");
    const email = document.getElementById("nlEmail").value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      msg.textContent = "Please enter a valid email address.";
      msg.className = "form-msg err";
      return;
    }
    store.set("pith_newsletter", email);
    msg.textContent = "You're on the list. See you next season.";
    msg.className = "form-msg ok";
    nlForm.reset();
  });
}

// Preloader: fade out once the page has loaded (with a safety timeout so it
// can never get stuck if an image or CDN is slow).
document.body.classList.add("loading");
let preloaderDone = false;
function hidePreloader() {
  if (preloaderDone) return;
  preloaderDone = true;
  const pre = document.getElementById("preloader");
  if (pre) pre.classList.add("done");
  document.body.classList.remove("loading");
}
window.addEventListener("load", () => setTimeout(hidePreloader, 350));
setTimeout(hidePreloader, 3000); // safety net

updateCartCount();