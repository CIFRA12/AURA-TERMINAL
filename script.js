(function () {
  "use strict";

  const THEME_KEY = "aura_theme";
  const WAITLIST_KEY = "aura_waitlist_emails";

  function getPreferredTheme() {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === "light" || stored === "dark") return stored;
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    return prefersDark ? "dark" : "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || getPreferredTheme();
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem(THEME_KEY, next);
  }

  function initTheme() {
    applyTheme(getPreferredTheme());
    const toggle = document.getElementById("theme-toggle");
    if (toggle) toggle.addEventListener("click", toggleTheme);
  }

  function readWaitlist() {
    try {
      const raw = localStorage.getItem(WAITLIST_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function writeWaitlist(list) {
    localStorage.setItem(WAITLIST_KEY, JSON.stringify(list));
  }

  function isValidEmail(email) {
    return /^(?:[A-Z0-9_'^&%+-]+\.)*[A-Z0-9_'^&%+-]+@(?:(?:[A-Z0-9-]+\.)+[A-Z]{2,}|\[(?:\d{1,3}\.){3}\d{1,3}\])$/i.test(email);
  }

  function initWaitlist() {
    const form = document.getElementById("waitlist-form");
    const input = document.getElementById("email");
    const help = document.getElementById("form-help");
    if (!form || !input || !help) return;

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      const email = String(input.value || "").trim();
      if (!isValidEmail(email)) {
        help.textContent = "Enter a valid email to join the waitlist.";
        input.setAttribute("aria-invalid", "true");
        input.focus();
        return;
      }
      input.removeAttribute("aria-invalid");

      const list = readWaitlist();
      if (!list.includes(email)) {
        list.push(email);
        writeWaitlist(list);
      }
      form.reset();
      help.textContent = "You're on the list. We'll reach out soon.";
    });
  }

  function initYear() {
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  // Kick off
  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    initWaitlist();
    initYear();
  });
})();
