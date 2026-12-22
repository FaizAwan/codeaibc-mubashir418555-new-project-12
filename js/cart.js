// Cart page: render items, quantity, remove, promo code, totals.
const itemsEl = document.getElementById("cartItems");
const layout = document.getElementById("cartLayout");
const FREE_SHIP_OVER = 30000;
const SHIPPING_FEE = 1500;

function totals() {
  const lines = getCart()
    .map(i => ({ ...i, product: PRODUCTS.find(p => p.id === i.id) }))
    .filter(i => i.product);
  const subtotal = lines.reduce((s, i) => s + i.product.price * i.qty, 0);
  const discount = store.get("pith_promo", "") === "PITH10" ? Math.round(subtotal * 0.1) : 0;
  const shipping = subtotal === 0 ? 0 : subtotal >= FREE_SHIP_OVER ? 0 : SHIPPING_FEE;
  return { lines, subtotal, discount, shipping, total: subtotal - discount + shipping };
}

function render() {
  const { lines, subtotal, discount, shipping, total } = totals();
  if (lines.length === 0) {
    layout.innerHTML = `
      <div class="cart-empty" style="grid-column: 1 / -1;">
        <h2>Your cart is empty</h2>
        <p>Good furniture is worth browsing for. Start with the collection.</p>
        <a class="btn btn-primary" href="products.html">Browse the shop</a>
      </div>`;
    return;
  }
  itemsEl.innerHTML = lines.map(i => `
    <div class="cart-item">
      <a href="product.html?id=${i.id}"><img src="${i.product.images[0]}" alt="${i.product.name}" width="96" height="84" loading="lazy"></a>
      <div>
        <p class="cart-item-name">${i.product.name}</p>
        <p class="cart-item-cat">${catLabel(i.product.cat)}</p>
        <div class="cart-item-controls">
          <div class="qty" style="transform: scale(0.92); transform-origin: left center;">
            <button type="button" data-dec="${i.id}" aria-label="Decrease quantity of ${i.product.name}">−</button>
            <output>${i.qty}</output>
            <button type="button" data-inc="${i.id}" aria-label="Increase quantity of ${i.product.name}">+</button>
          </div>
          <button class="link-danger" data-remove="${i.id}">Remove</button>
        </div>
      </div>
      <p class="cart-item-price">${formatINR(i.product.price * i.qty)}</p>
    </div>`).join("");

  document.getElementById("sumSubtotal").textContent = formatINR(subtotal);
  document.getElementById("sumShipping").textContent = shipping === 0 ? "Free" : formatINR(shipping);
  document.getElementById("discountRow").hidden = discount === 0;
  document.getElementById("sumDiscount").textContent = "−" + formatINR(discount);
  document.getElementById("sumTotal").textContent = formatINR(total);
  document.getElementById("checkoutBtn").href = "checkout.html";
}

itemsEl.addEventListener("click", (e) => {
  const inc = e.target.closest("[data-inc]");
  const dec = e.target.closest("[data-dec]");
  const rem = e.target.closest("[data-remove]");
  const cart = getCart();
  if (inc) {
    const item = cart.find(i => i.id === inc.dataset.inc);
    if (item && item.qty < 10) item.qty++;
    saveCart(cart);
  } else if (dec) {
    const item = cart.find(i => i.id === dec.dataset.dec);
    if (item) { item.qty--; if (item.qty <= 0) cart.splice(cart.indexOf(item), 1); }
    saveCart(cart);
  } else if (rem && confirm("Remove this item from your cart?")) {
    saveCart(cart.filter(i => i.id !== rem.dataset.remove));
    showToast("Item removed");
  }
  render();
});

document.getElementById("promoApply").addEventListener("click", () => {
  const code = document.getElementById("promoInput").value.trim().toUpperCase();
  if (code === "PITH10") {
    store.set("pith_promo", "PITH10");
    showToast("PITH10 applied — 10% off");
    render();
  } else {
    showToast("That code isn't valid. Try PITH10.");
  }
});

render();