// Shop page: search, category chips, sorting, empty state.
const grid = document.getElementById("shopGrid");
const countEl = document.getElementById("resultCount");
const emptyEl = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const chipRow = document.getElementById("catChips");

const params = new URLSearchParams(location.search);
let state = { q: "", cat: params.get("cat") || "all", sort: "featured" };
if (params.get("cat") === "search") state.q = params.get("q") || "";

function renderChips() {
  const cats = ["all", "sofas", "tables", "chairs", "storage"];
  chipRow.innerHTML = cats.map(c =>
    `<button class="chip" data-cat="${c}" aria-pressed="${state.cat === c}">${c === "all" ? "All" : catLabel(c)}</button>`
  ).join("");
}

function filtered() {
  let list = PRODUCTS.slice();
  if (state.cat !== "all") list = list.filter(p => p.cat === state.cat);
  if (state.q) {
    const q = state.q.toLowerCase();
    list = list.filter(p => (p.name + " " + catLabel(p.cat) + " " + p.desc).toLowerCase().includes(q));
  }
  if (state.sort === "price-asc") list.sort((a, b) => a.price - b.price);
  else if (state.sort === "price-desc") list.sort((a, b) => b.price - a.price);
  else if (state.sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  return list;
}

function render() {
  const list = filtered();
  grid.innerHTML = list.map(productCardHTML).join("");
  countEl.textContent = `${list.length} piece${list.length === 1 ? "" : "s"}`;
  emptyEl.hidden = list.length > 0;
  grid.hidden = list.length === 0;
  renderChips();
}

searchInput.addEventListener("input", () => { state.q = searchInput.value.trim(); render(); });
sortSelect.addEventListener("change", () => { state.sort = sortSelect.value; render(); });
chipRow.addEventListener("click", (e) => {
  const chip = e.target.closest("[data-cat]");
  if (!chip) return;
  state.cat = chip.dataset.cat;
  render();
});
document.getElementById("clearFilters").addEventListener("click", () => {
  state = { q: "", cat: "all", sort: "featured" };
  searchInput.value = ""; sortSelect.value = "featured";
  render();
});

if (state.q) searchInput.value = state.q;
render();