// Checkout: validate form, compute totals, save a demo order, show confirmation.
const FREE_SHIP_OVER = 30000;
const SHIPPING_FEE = 1500;

const lines = getCart()
  .map(i => ({ ...i, product: PRODUCTS.find(p => p.id === i.id) }))
  .filter(i => i.product);

const layout = document.getElementById("checkoutLayout");
const confirmSection = document.getElementById("confirmSection");

if (lines.length === 0) {
  layout.innerHTML = `
    <div class="cart-empty" style="grid-column: 1 / -1;">
      <h2>Nothing to check out</h2>
      <p>Your cart is empty. Add a piece or two first.</p>
      <a class="btn btn-primary" href="products.html">Browse the shop</a>
    </div>`;
} else {
  const subtotal = lines.reduce((s, i) => s + i.product.price * i.qty, 0);
  const discount = store.get("pith_promo", "") === "PITH10" ? Math.round(subtotal * 0.1) : 0;
  const shipping = subtotal >= FREE_SHIP_OVER ? 0 : SHIPPING_FEE;
  const total = subtotal - discount + shipping;

  document.getElementById("orderLines").innerHTML = lines.map(i => `
    <div class="summary-row"><span>${i.product.name} × ${i.qty}</span><span>${formatINR(i.product.price * i.qty)}</span></div>`).join("");
  document.getElementById("ckSubtotal").textContent = formatINR(subtotal);
  document.getElementById("ckShipping").textContent = shipping === 0 ? "Free" : formatINR(shipping);
  document.getElementById("ckDiscountRow").hidden = discount === 0;
  document.getElementById("ckDiscount").textContent = "−" + formatINR(discount);
  document.getElementById("ckTotal").textContent = formatINR(total);

  document.getElementById("checkoutForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const form = e.target;
    let valid = true;
    form.querySelectorAll(".field input").forEach(input => {
      const field = input.closest(".field");
      let ok = input.value.trim().length > 0;
      if (input.type === "email") ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
      if (input.id === "pincode") ok = /^\d{5,6}$/.test(input.value.trim());
      field.classList.toggle("invalid", !ok);
      if (!ok) valid = false;
    });
    const msg = document.getElementById("checkoutMsg");
    if (!valid) {
      msg.textContent = "Please fix the highlighted fields.";
      msg.className = "form-msg err";
      return;
    }
    const order = {
      ref: "PITH-" + Date.now().toString(36).toUpperCase(),
      placedAt: new Date().toISOString(),
      items: lines.map(i => ({ id: i.id, name: i.product.name, qty: i.qty, price: i.product.price })),
      total
    };
    const orders = store.get("pith_orders", []);
    orders.push(order);
    store.set("pith_orders", orders);
    store.set("pith_cart", []);
    store.set("pith_promo", "");
    updateCartCount();
    document.getElementById("orderRef").textContent = "Order ref: " + order.ref;
    layout.hidden = true;
    confirmSection.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}