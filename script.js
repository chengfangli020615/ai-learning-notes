(() => {
  "use strict";

  const root = document.documentElement;
  const progress = document.getElementById("readingProgress");
  const themeButton = document.getElementById("themeButton");
  const printButton = document.getElementById("printButton");
  const resetButton = document.getElementById("resetChecklist");
  const toast = document.getElementById("toast");
  const checkboxes = [...document.querySelectorAll("[data-check]")];
  const scoreValue = document.getElementById("scoreValue");
  const scoreRing = document.getElementById("scoreRing");
  const navLinks = [...document.querySelectorAll(".site-nav a")];
  const observedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const storage = {
    get(key, fallback = null) {
      try {
        return localStorage.getItem(key) ?? fallback;
      } catch {
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, value);
      } catch {
        // The page still works when storage is unavailable.
      }
    },
    remove(key) {
      try {
        localStorage.removeItem(key);
      } catch {
        // Ignore storage restrictions.
      }
    }
  };

  function setTheme(theme) {
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    storage.set("ai-notes-theme", theme);
  }

  const requestedTheme = new URLSearchParams(window.location.search).get("theme");
  const savedTheme = storage.get("ai-notes-theme");
  if (requestedTheme === "light" || requestedTheme === "dark") {
    setTheme(requestedTheme);
  } else if (savedTheme === "light" || savedTheme === "dark") {
    setTheme(savedTheme);
  } else if (window.matchMedia("(prefers-color-scheme: light)").matches) {
    setTheme("light");
  }

  themeButton?.addEventListener("click", () => {
    setTheme(root.dataset.theme === "light" ? "dark" : "light");
  });

  printButton?.addEventListener("click", () => window.print());

  function updateProgress() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const value = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progress.style.width = `${Math.min(100, Math.max(0, value))}%`;
  }

  function updateActiveSection(entries) {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

    if (!visible.length) return;

    navLinks.forEach((link) => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === `#${visible[0].target.id}`
      );
    });
  }

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(updateActiveSection, {
      rootMargin: "-20% 0px -55% 0px",
      threshold: [0, 0.15, 0.35, 0.6]
    });
    observedSections.forEach((section) => sectionObserver.observe(section));
  }

  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => {
      toast.classList.remove("show");
    }, 1800);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }
    showToast("已复制，可以粘贴到你的工具中");
  }

  document.querySelectorAll("[data-copy-target]").forEach((button) => {
    button.addEventListener("click", () => {
      const target = document.getElementById(button.dataset.copyTarget);
      if (!target) return;
      const text = target.innerText.trim();
      copyText(text);
    });
  });

  function updateScore() {
    const complete = checkboxes.filter((checkbox) => checkbox.checked).length;
    const percent = checkboxes.length ? Math.round((complete / checkboxes.length) * 100) : 0;
    scoreValue.textContent = `${percent}%`;
    scoreRing.style.background = `conic-gradient(var(--accent) ${percent}%, var(--line) ${percent}%)`;
    scoreRing.setAttribute(
      "aria-label",
      `作品交付清单已完成 ${percent}%，共 ${checkboxes.length} 项中完成 ${complete} 项`
    );
  }

  checkboxes.forEach((checkbox) => {
    checkbox.checked = storage.get(`ai-notes-${checkbox.dataset.check}`) === "true";
    checkbox.addEventListener("change", () => {
      storage.set(`ai-notes-${checkbox.dataset.check}`, String(checkbox.checked));
      updateScore();
    });
  });
  updateScore();

  resetButton?.addEventListener("click", () => {
    checkboxes.forEach((checkbox) => {
      checkbox.checked = false;
      storage.remove(`ai-notes-${checkbox.dataset.check}`);
    });
    updateScore();
    showToast("清单已重置");
  });
})();
