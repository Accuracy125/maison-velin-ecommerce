/**
 * Sign-up form — client validation + POST /api/auth/register
 */
(function () {
  "use strict";

  const form = document.querySelector("[data-signup-form]");
  const statusEl = document.querySelector("[data-auth-status]");
  if (!form) return;

  function show(msg, isError) {
    if (!statusEl) return;
    statusEl.textContent = msg;
    statusEl.hidden = false;
    statusEl.classList.toggle("is-error", !!isError);
  }

  function validateClient(fullName, email, password, confirm) {
    if (!fullName || fullName.trim().length < 2) return "Full name must be at least 2 characters.";
    if (!email) return "Email is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return "Enter a valid email address.";
    if (password.length < 8) return "Password must be at least 8 characters.";
    if (!/[a-zA-Z]/.test(password)) return "Password must include at least one letter.";
    if (!/[0-9]/.test(password)) return "Password must include at least one number.";
    if (password !== confirm) return "Passwords do not match.";
    return null;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (statusEl) statusEl.hidden = true;

    const full_name = (form.querySelector('[name="full_name"]') || {}).value;
    const email = (form.querySelector('[name="email"]') || {}).value.trim();
    const password = (form.querySelector('[name="password"]') || {}).value;
    const confirm_password = (form.querySelector('[name="confirm_password"]') || {}).value;

    const err = validateClient(full_name, email, password, confirm_password);
    if (err) {
      show(err, true);
      return;
    }

    try {
      const r = await fetch("/api/auth/register", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ full_name: full_name.trim(), email, password, confirm_password }),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) {
        show(data.error || "Could not create account.", true);
        return;
      }
      if (typeof window.refreshAuthNav === "function") window.refreshAuthNav();
      window.location.href = "index.html";
    } catch {
      show("Cannot reach the server. Make sure it is running and try again.", true);
    }
  });
})();
