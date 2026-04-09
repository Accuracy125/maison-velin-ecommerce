/**
 * Header account area: Log in / Sign up or name + log out (calls /api/auth/me).
 */
(function () {
  "use strict";

  function escapeHtml(s) {
    const div = document.createElement("div");
    div.textContent = s;
    return div.innerHTML;
  }

  function htmlGuest() {
    return (
      '<a href="login.html" class="nav-auth__link">Log in</a>' +
      '<a href="signup.html" class="nav-auth__link nav-auth__link--accent">Sign up</a>'
    );
  }

  function htmlUser(u) {
    const name = u.fullName || u.full_name || "Member";
    return (
      '<span class="nav-auth__name" title="' +
      escapeHtml(name) +
      '">' +
      escapeHtml(name.split(" ")[0] || name) +
      "</span>" +
      '<button type="button" class="nav-auth__btn" data-logout>Log out</button>'
    );
  }

  function bindLogout() {
    document.querySelectorAll("[data-logout]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        try {
          await fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" });
        } catch (_) {}
        refreshAuthNav();
        window.dispatchEvent(new CustomEvent("authChanged"));
      });
    });
  }

  async function refreshAuthNav() {
    const desktop = document.querySelector("[data-auth-slot]");
    const mobile = document.querySelector("[data-auth-slot-mobile]");
    let inner = htmlGuest();
    try {
      const r = await fetch("/api/auth/me", { credentials: "same-origin" });
      const data = await r.json().catch(() => ({}));
      if (r.ok && data.user) inner = htmlUser(data.user);
    } catch (_) {
      /* offline or file:// — keep guest links */
    }
    if (desktop) desktop.innerHTML = inner;
    if (mobile) mobile.innerHTML = inner;
    bindLogout();
  }

  document.addEventListener("DOMContentLoaded", refreshAuthNav);
  window.refreshAuthNav = refreshAuthNav;
})();
