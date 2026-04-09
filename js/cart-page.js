/**
 * Cart page: list lines, quantity steppers, remove, checkout placeholder.
 */
(function () {
  "use strict";

  const listEl = document.querySelector("[data-cart-lines]");
  const subtotalEls = document.querySelectorAll("[data-cart-subtotal]");
  const emptyEl = document.querySelector("[data-cart-empty]");
  const summaryEl = document.querySelector("[data-cart-summary]");
  const checkoutBtn = document.querySelector("[data-checkout]");

  function render() {
    const lines = getCartLines();
    if (!listEl) return;

    if (lines.length === 0) {
      listEl.innerHTML = "";
      listEl.hidden = true;
      if (emptyEl) emptyEl.hidden = false;
      if (summaryEl) summaryEl.hidden = true;
      return;
    }

    listEl.hidden = false;
    if (emptyEl) emptyEl.hidden = true;
    if (summaryEl) summaryEl.hidden = false;

    listEl.innerHTML = lines
      .map((line) => {
        const p = getProductById(line.id);
        if (!p) return "";
        const img = p.images[0];
        return `
        <li class="cart-line" data-id="${p.id}">
          <a href="product.html?id=${encodeURIComponent(p.id)}" class="cart-line__media">
            <img src="${img}" alt="" width="140" height="175" loading="lazy" />
          </a>
          <div class="cart-line__info">
            <a href="product.html?id=${encodeURIComponent(p.id)}" class="cart-line__name">${p.name}</a>
            <p class="cart-line__meta">${CATEGORY_LABELS[p.category] || p.category}</p>
            <p class="cart-line__price">${formatPrice(p.price)}</p>
          </div>
          <div class="cart-line__qty">
            <label class="visually-hidden" for="qty-${p.id}">Quantity for ${p.name}</label>
            <div class="qty-control">
              <button type="button" class="qty-btn" data-dec="${p.id}" aria-label="Decrease quantity">−</button>
              <input id="qty-${p.id}" type="number" min="1" max="99" value="${line.qty}" data-qty-input="${p.id}" />
              <button type="button" class="qty-btn" data-inc="${p.id}" aria-label="Increase quantity">+</button>
            </div>
          </div>
          <div class="cart-line__total">${formatPrice(p.price * line.qty)}</div>
          <button type="button" class="cart-line__remove" data-remove="${p.id}" aria-label="Remove ${p.name}">Remove</button>
        </li>`;
      })
      .join("");

    const subtotal = formatPrice(getCartSubtotal());
    subtotalEls.forEach((el) => {
      el.textContent = subtotal;
    });

    listEl.querySelectorAll("[data-dec]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pid = btn.getAttribute("data-dec");
        const line = getCartLines().find((l) => l.id === pid);
        if (!line) return;
        setLineQty(pid, line.qty - 1);
        render();
      });
    });

    listEl.querySelectorAll("[data-inc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pid = btn.getAttribute("data-inc");
        const line = getCartLines().find((l) => l.id === pid);
        if (!line) return;
        setLineQty(pid, line.qty + 1);
        render();
      });
    });

    listEl.querySelectorAll("[data-qty-input]").forEach((input) => {
      input.addEventListener("change", () => {
        const pid = input.getAttribute("data-qty-input");
        const v = Math.max(0, Math.min(99, parseInt(input.value, 10) || 0));
        setLineQty(pid, v);
        render();
      });
    });

    listEl.querySelectorAll("[data-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        removeFromCart(btn.getAttribute("data-remove"));
        render();
      });
    });
  }

  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      alert(
        "Thank you for exploring Maison Vélin.\n\nCheckout is a demo: in a production build this would connect to payment and fulfillment."
      );
    });
  }

  window.addEventListener("cartUpdated", render);
  document.addEventListener("DOMContentLoaded", render);
})();
