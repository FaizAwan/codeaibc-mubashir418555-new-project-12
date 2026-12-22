// Home page: featured products grid.
const featured = PRODUCTS.slice(0, 8);
document.getElementById("featuredGrid").innerHTML = featured.map(productCardHTML).join("");