/**
 * Login form — client validation + POST /api/auth/login
 */
(function () {
  "use strict";

  const form = document.querySelector("[data-login-form]");
  const statusEl = document.querySelector("[data-auth-status]");
  if (!form) return;

  function show(msg, isError) {
    if (!statusEl) return;
    statusEl.textContent = msg;
    statusEl.hidden = false;
    statusEl.classList.toggle("is-error", !!isError);
  }

  function validateClient(email, password) {
    if (!email) return "Email is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Enter a valid email address.";
    if (!password) return "Password is required.";
    return null;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (statusEl) statusEl.hidden = true;

    const email = (form.querySelector('[name="email"]') || {}).value.trim();
    const password = (form.querySelector('[name="password"]') || {}).value;

    const err = validateClient(email, password);
    if (err) {
      show(err, true);
      return;
    }

    try {
      const r = await fetch("/api/auth/login", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) {
        show(data.error || "Could not sign in.", true);
        return;
      }
      if (typeof window.refreshAuthNav === "function") window.refreshAuthNav();
      window.location.href = "index.html";
    } catch {
      show("Cannot reach the server. Make sure it is running and try again.", true);
    }
  });
})();
