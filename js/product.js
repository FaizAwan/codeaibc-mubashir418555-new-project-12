// Product detail page: gallery, quantity, add to cart, related items.
const id = new URLSearchParams(location.search).get("id");
const product = PRODUCTS.find(p => p.id === id);

if (!product) {
  document.getElementById("pdp").innerHTML =
    `<div class="empty-state" style="grid-column: 1 / -1;">
       <h3>Product not found</h3>
       <p>That piece may have been moved or retired.</p>
       <a class="btn btn-primary" href="products.html">Back to shop</a>
     </div>`;
} else {
  document.title = product.name + " — Pith";
  document.getElementById("crumbCat").textContent = catLabel(product.cat);
  document.getElementById("pdpCat").textContent = catLabel(product.cat);
  document.getElementById("pdpName").textContent = product.name;
  document.getElementById("pdpPrice").textContent = formatINR(product.price);
  document.getElementById("pdpDesc").textContent = product.desc;

  const mainImg = document.getElementById("pdpMain");
  mainImg.src = product.images[0];
  mainImg.alt = product.name;

  const thumbs = document.getElementById("pdpThumbs");
  thumbs.innerHTML = product.images.map((src, i) =>
    `<button type="button" data-idx="${i}" aria-current="${i === 0}" aria-label="Show image ${i + 1} of ${product.name}">
       <img src="${src}" alt="" width="120" height="120" loading="lazy">
     </button>`).join("");
  thumbs.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-idx]");
    if (!btn) return;
    mainImg.src = product.images[btn.dataset.idx];
    thumbs.querySelectorAll("button").forEach(b => b.setAttribute("aria-current", String(b === btn)));
  });

  let qty = 1;
  const qtyOut = document.getElementById("qtyOut");
  document.getElementById("qtyMinus").addEventListener("click", () => { qty = Math.max(1, qty - 1); qtyOut.textContent = qty; });
  document.getElementById("qtyPlus").addEventListener("click", () => { qty = Math.min(10, qty + 1); qtyOut.textContent = qty; });

  document.getElementById("pdpAdd").addEventListener("click", () => {
    if (addToCart(product.id, qty)) {
      showToast(qty > 1 ? `${qty} × ${product.name} added to cart` : `${product.name} added to cart`);
      document.getElementById("pdpAdd").textContent = "Added ✓";
      setTimeout(() => { document.getElementById("pdpAdd").textContent = "Add to cart"; }, 1400);
    }
  });

  const specs = document.getElementById("pdpSpecs");
  specs.innerHTML = Object.entries(product.specs)
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");

  const related = PRODUCTS.filter(p => p.cat === product.cat && p.id !== product.id)
    .concat(PRODUCTS.filter(p => p.cat !== product.cat))
    .slice(0, 4);
  document.getElementById("relatedGrid").innerHTML = related.map(productCardHTML).join("");
}