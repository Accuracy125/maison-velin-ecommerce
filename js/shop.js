/**
 * Shop page: render grid, category filter, sort.
 */
(function () {
  "use strict";

  const grid = document.querySelector("[data-product-grid]");
  const filterWrap = document.querySelector("[data-filter-chips]");
  const sortSelect = document.querySelector("[data-sort]");
  if (!grid || typeof MAISON_PRODUCTS === "undefined") return;

  const categories = ["all", ...new Set(MAISON_PRODUCTS.map((p) => p.category))];

  function renderFilters() {
    if (!filterWrap) return;
    filterWrap.innerHTML = categories
      .map((cat) => {
        const label = CATEGORY_LABELS[cat] || cat;
        const active = cat === "all" ? " is-active" : "";
        return `<button type="button" class="filter-chip${active}" data-category="${cat}" aria-pressed="${cat === "all"}">${label}</button>`;
      })
      .join("");

    filterWrap.querySelectorAll(".filter-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        filterWrap.querySelectorAll(".filter-chip").forEach((b) => {
          b.classList.remove("is-active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");
        currentCategory = btn.getAttribute("data-category") || "all";
        render();
      });
    });
  }

  let currentCategory = "all";

  function sortList(list) {
    const mode = sortSelect ? sortSelect.value : "featured";
    const copy = [...list];
    switch (mode) {
      case "price-asc":
        return copy.sort((a, b) => a.price - b.price);
      case "price-desc":
        return copy.sort((a, b) => b.price - a.price);
      case "name":
        return copy.sort((a, b) => a.name.localeCompare(b.name));
      default:
        return copy;
    }
  }

  function filtered() {
    if (currentCategory === "all") return MAISON_PRODUCTS;
    return MAISON_PRODUCTS.filter((p) => p.category === currentCategory);
  }

  function render() {
    const items = sortList(filtered());
    if (items.length === 0) {
      grid.innerHTML = '<p class="shop-empty">No pieces in this collection yet.</p>';
      return;
    }
    grid.innerHTML = items
      .map((p) => {
        const img = p.images[0];
        const cat = CATEGORY_LABELS[p.category] || p.category;
        return `
        <article class="product-card reveal">
          <a href="product.html?id=${encodeURIComponent(p.id)}" class="product-card__link">
            <div class="product-card__media">
              <img src="${img}" alt="" loading="lazy" width="600" height="750" />
              <span class="product-card__shine" aria-hidden="true"></span>
            </div>
            <div class="product-card__body">
              <span class="product-card__cat">${cat}</span>
              <h3 class="product-card__title">${p.name}</h3>
              <p class="product-card__price">${formatPrice(p.price)}</p>
            </div>
          </a>
        </article>`;
      })
      .join("");
    if (typeof window.maisonObserveReveals === "function") window.maisonObserveReveals(grid);
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", render);
  }

  renderFilters();
  render();
})();
