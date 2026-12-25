/* Spotlight hover effect, theme toggle, and IntersectionObserver scroll reveals */
(function () {
  // 1. Theme toggle with localStorage + system preference
  const root = document.documentElement;
  const saved = localStorage.getItem("nmh-theme");
  if (saved) root.setAttribute("data-theme", saved);

  const toggleBtn = document.getElementById("theme-toggle");
  function syncThemeIcon() {
    if (!toggleBtn) return;
    const isLight = root.getAttribute("data-theme") === "light";
    toggleBtn.textContent = isLight ? "☾" : "☀";
    toggleBtn.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
  }
  syncThemeIcon();

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      localStorage.setItem("nmh-theme", next);
      syncThemeIcon();
    });
  }

  // 2. Subtle Linear/Vercel radial spotlight tracking on Bento cards
  document.querySelectorAll(".bento-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

  // 3. Smooth scroll reveal respecting prefers-reduced-motion
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }
})();
