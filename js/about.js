/**
 * Contact form — client-side validation and demo success state (no server).
 */
(function () {
  "use strict";

  const form = document.querySelector("[data-contact-form]");
  if (!form) return;

  const status = form.querySelector("[data-form-status]");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.querySelector("#contact-name");
    const email = form.querySelector("#contact-email");
    const message = form.querySelector("#contact-message");
    if (!name || !email || !message) return;

    if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
      if (status) {
        status.textContent = "Please complete all fields.";
        status.classList.add("is-error");
        status.hidden = false;
      }
      return;
    }

    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
    if (!ok) {
      if (status) {
        status.textContent = "Please enter a valid email address.";
        status.classList.add("is-error");
        status.hidden = false;
      }
      return;
    }

    if (status) {
      status.textContent =
        "Thank you. Your message has been received — our concierge will respond within one business day.";
      status.classList.remove("is-error");
      status.hidden = false;
    }
    form.reset();
  });
})();
