(function () {
  "use strict";

  var key = "anooplab-theme";
  var root = document.documentElement;
  var system = window.matchMedia("(prefers-color-scheme: dark)");
  var button = document.querySelector(".theme-toggle");

  function savedTheme() {
    try {
      var value = localStorage.getItem(key);
      return value === "light" || value === "dark" ? value : null;
    } catch (_) {
      return null;
    }
  }

  function effectiveTheme() {
    return savedTheme() || (system.matches ? "dark" : "light");
  }

  function updateControls() {
    var current = effectiveTheme();
    var next = current === "dark" ? "light" : "dark";
    var label = "Switch to " + next + " theme";
    var meta = document.querySelector('meta[name="theme-color"]');

    if (button) {
      button.setAttribute("aria-label", label);
      button.setAttribute("title", label + "; system theme is used until you choose");
      button.setAttribute("aria-pressed", current === "dark" ? "true" : "false");
      var text = button.querySelector(".theme-toggle-text");
      if (text) text.textContent = current === "dark" ? "Dark" : "Light";
    }

    if (meta) {
      meta.content = current === "dark"
        ? (meta.dataset.dark || "#111713")
        : (meta.dataset.light || "#f2eee5");
    }
  }

  function choose(theme) {
    try { localStorage.setItem(key, theme); } catch (_) {}
    root.dataset.theme = theme;
    updateControls();
  }

  if (button) {
    button.addEventListener("click", function () {
      choose(effectiveTheme() === "dark" ? "light" : "dark");
    });
  }

  system.addEventListener("change", function () {
    if (!savedTheme()) updateControls();
  });

  updateControls();

  var header = document.querySelector('.site-header');
  var headerInner = header && header.querySelector('.header-inner');
  var nav = header && header.querySelector('nav[aria-label="Primary navigation"]');
  if (!headerInner || !nav) return;

  var mobile = window.matchMedia('(max-width: 980px)');
  var menu = document.createElement('button');
  nav.id = 'primary-navigation';
  menu.type = 'button';
  menu.className = 'menu-toggle';
  menu.setAttribute('aria-controls', nav.id);

  function setMenu(open) {
    header.classList.toggle('nav-open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    menu.textContent = open ? 'Close' : 'Menu';
  }

  menu.addEventListener('click', function () {
    setMenu(menu.getAttribute('aria-expanded') !== 'true');
  });
  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      if (mobile.matches) setMenu(false);
    });
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && mobile.matches && menu.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menu.focus();
    }
  });
  mobile.addEventListener('change', function () { setMenu(false); });
  headerInner.insertBefore(menu, nav);
  setMenu(false);
  header.classList.add('nav-ready');
}());
