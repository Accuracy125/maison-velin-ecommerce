/**
 * Product detail: gallery, quantity, add to cart.
 */
(function () {
  "use strict";

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const root = document.querySelector("[data-product-root]");
  if (!root || !id || typeof getProductById !== "function") {
    if (root && !id) {
      root.innerHTML =
        '<p class="product-missing">Select a piece from the <a href="shop.html">collection</a>.</p>';
    }
    return;
  }

  const p = getProductById(id);
  if (!p) {
    root.innerHTML =
      '<p class="product-missing">This piece is no longer available. <a href="shop.html">Return to the collection</a>.</p>';
    return;
  }

  document.title = `${p.name} — Maison Vélin`;

  const mainImg = root.querySelector("[data-product-main]");
  const thumbs = root.querySelector("[data-product-thumbs]");
  const titleEl = root.querySelector("[data-product-title]");
  const taglineEl = root.querySelector("[data-product-tagline]");
  const priceEl = root.querySelector("[data-product-price]");
  const descEl = root.querySelector("[data-product-desc]");
  const catEl = root.querySelector("[data-product-category]");
  const qtyInput = root.querySelector("[data-product-qty]");
  const addBtn = root.querySelector("[data-add-cart]");

  if (titleEl) titleEl.textContent = p.name;
  if (taglineEl) taglineEl.textContent = p.tagline;
  if (priceEl) priceEl.textContent = formatPrice(p.price);
  if (descEl) descEl.textContent = p.description;
  if (catEl) catEl.textContent = CATEGORY_LABELS[p.category] || p.category;

  if (mainImg) {
    mainImg.src = p.images[0];
    mainImg.alt = p.name;
  }

  if (thumbs && p.images.length > 1) {
    thumbs.innerHTML = p.images
      .map(
        (src, i) =>
          `<button type="button" class="product-thumb${i === 0 ? " is-active" : ""}" data-src="${src}" aria-label="View image ${i + 1}">
            <img src="${src}" alt="" loading="lazy" width="120" height="120" />
          </button>`
      )
      .join("");

    thumbs.querySelectorAll(".product-thumb").forEach((btn) => {
      btn.addEventListener("click", () => {
        const src = btn.getAttribute("data-src");
        if (mainImg && src) mainImg.src = src;
        thumbs.querySelectorAll(".product-thumb").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
      });
    });
  } else if (thumbs) {
    thumbs.hidden = true;
  }

  if (addBtn) {
    addBtn.addEventListener("click", () => {
      let q = 1;
      if (qtyInput) {
        q = Math.max(1, Math.min(99, parseInt(qtyInput.value, 10) || 1));
        qtyInput.value = String(q);
      }
      addToCart(p.id, q);
      addBtn.classList.add("is-added");
      addBtn.textContent = "Added to cart";
      setTimeout(() => {
        addBtn.classList.remove("is-added");
        addBtn.textContent = "Add to cart";
      }, 2000);
    });
  }
})();
