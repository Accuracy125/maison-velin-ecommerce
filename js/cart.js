/**
 * Cart state — localStorage persistence, add/remove/update quantities.
 * Storage key kept namespaced for this demo project.
 */
const CART_STORAGE_KEY = "maisonVelinCart_v1";

function cartRead() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function cartWrite(lines) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(lines));
  window.dispatchEvent(new CustomEvent("cartUpdated"));
}

/**
 * @typedef {{ id: string, qty: number }} CartLine
 */

/** @returns {CartLine[]} */
function getCartLines() {
  return cartRead();
}

function getCartCount() {
  return getCartLines().reduce((sum, line) => sum + line.qty, 0);
}

function addToCart(productId, qty = 1) {
  const lines = cartRead();
  const existing = lines.find((l) => l.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    lines.push({ id: productId, qty: Math.max(1, qty) });
  }
  cartWrite(lines);
}

function setLineQty(productId, qty) {
  let lines = cartRead();
  if (qty <= 0) {
    lines = lines.filter((l) => l.id !== productId);
  } else {
    const line = lines.find((l) => l.id === productId);
    if (line) line.qty = qty;
    else lines.push({ id: productId, qty });
  }
  cartWrite(lines);
}

function removeFromCart(productId) {
  cartWrite(cartRead().filter((l) => l.id !== productId));
}

function clearCart() {
  cartWrite([]);
}

/** Subtotal in dollars */
function getCartSubtotal() {
  return getCartLines().reduce((sum, line) => {
    const p = typeof getProductById === "function" ? getProductById(line.id) : null;
    if (!p) return sum;
    return sum + p.price * line.qty;
  }, 0);
}

/**
 * Updates header badge count if [data-cart-count] exists.
 */
function refreshCartBadge() {
  const el = document.querySelector("[data-cart-count]");
  if (!el) return;
  const n = getCartCount();
  el.textContent = String(n);
  el.classList.toggle("is-empty", n === 0);
  el.setAttribute("aria-label", n === 0 ? "Cart empty" : `${n} items in cart`);
}

document.addEventListener("DOMContentLoaded", refreshCartBadge);
window.addEventListener("cartUpdated", refreshCartBadge);
