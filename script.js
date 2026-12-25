(function () {
  var root = document.documentElement;
  var header = document.getElementById("site-header");
  var themeToggle = document.getElementById("theme-toggle");
  var copyBtn = document.getElementById("copy-email");
  var yearEl = document.getElementById("year");

  // Keep footer year current
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Subtle bottom border on header after scrolling
  if (header) {
    var onScroll = function () {
      header.classList.toggle("scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Theme toggle (defaults to light)
  function updateToggleLabel() {
    if (!themeToggle) return;
    var isDark = root.getAttribute("data-theme") === "dark";
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light theme" : "Switch to dark theme"
    );
    themeToggle.setAttribute("aria-pressed", String(isDark));
  }

  if (themeToggle) {
    updateToggleLabel();
    themeToggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
      updateToggleLabel();
    });
  }

  // One-click copy email
  if (copyBtn) {
    var resetTimer = null;
    copyBtn.addEventListener("click", function () {
      var email = copyBtn.getAttribute("data-email");
      if (!email || !navigator.clipboard) return;

      navigator.clipboard.writeText(email).then(function () {
        copyBtn.textContent = "Copied";
        copyBtn.classList.add("copied");
        if (resetTimer) clearTimeout(resetTimer);
        resetTimer = setTimeout(function () {
          copyBtn.textContent = "Copy email";
          copyBtn.classList.remove("copied");
        }, 1800);
      });
    });
  }
})();
