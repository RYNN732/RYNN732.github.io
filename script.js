const resetScrollIfNoHash = () => {
  if (!window.location.hash) {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }
};

window.addEventListener("pageshow", resetScrollIfNoHash);
window.addEventListener("load", resetScrollIfNoHash);

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Telif yılı
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobil menü kontrolü (tıklama, dışarı tıklama, Esc, ekran boyutlandırma)
  const navShell = document.querySelector(".nav-shell");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  const closeMenu = () => {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (e) => {
      if (navMenu.classList.contains("open") && navShell && !navShell.contains(e.target)) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 720) closeMenu();
    });
  }

  // Başa dön & logo linkleri (tekrarlı tıklamalarda da kesin çalışır)
  document.querySelectorAll('a[href="#top"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      closeMenu();
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
      if (window.location.hash) {
        history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    });
  });

  // Sayfa içi menü/bölüm tıklamalarında yumuşak kaydırma (ilk yüklemede animasyon yok)
  document.querySelectorAll('a[href^="#"]:not([href="#"]):not([href="#top"])').forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      const targetEl = targetId ? document.querySelector(targetId) : null;
      if (!targetEl) return;
      e.preventDefault();
      closeMenu();
      targetEl.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
      if (window.location.hash !== targetId) {
        history.pushState(null, "", targetId);
      }
    });
  });

  // Aktif menü linki (en üst ve en alt sınır durumları dahil)
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const setActiveLink = (activeId) => {
    navLinks.forEach((link) => {
      link.classList.toggle("active", activeId ? link.getAttribute("href") === `#${activeId}` : false);
    });
  };

  const updateActiveSection = () => {
    const scrollPos = window.scrollY;
    const viewportBottom = scrollPos + window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;

    if (scrollPos < 160) {
      setActiveLink(null);
      return;
    }

    if (viewportBottom >= docHeight - 24 && sections.length > 0) {
      setActiveLink(sections[sections.length - 1].id);
      return;
    }

    let currentId = null;
    for (const section of sections) {
      const top = section.offsetTop - 160;
      if (scrollPos >= top) {
        currentId = section.id;
      }
    }
    setActiveLink(currentId);
  };

  let scrollTicking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (scrollTicking) return;
      scrollTicking = true;
      window.requestAnimationFrame(() => {
        updateActiveSection();
        scrollTicking = false;
      });
    },
    { passive: true }
  );
  updateActiveSection();

  // Bölümleri yumuşak görünür yapma
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length > 0 && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px -30px 0px" }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // Fareyi takip eden hafif kart ışığı (sadece masaüstü/hover destekli cihazlar)
  if (window.matchMedia("(hover: hover)").matches) {
    document.querySelectorAll(".spotlight-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
      });
    });
  }

  // E-posta kopyalama (HTTPS + yerel file:// yedekli)
  const copyBtn = document.getElementById("copyEmailBtn");
  if (copyBtn) {
    let copyTimer = null;

    const fallbackCopy = (text) => {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      document.body.removeChild(textarea);
      return ok;
    };

    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email");
      if (!email) return;

      let copied = false;
      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(email);
          copied = true;
        } catch {
          copied = fallbackCopy(email);
        }
      } else {
        copied = fallbackCopy(email);
      }

      copyBtn.textContent = copied ? "Kopyalandı ✓" : email;
      if (copyTimer) clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copyBtn.textContent = "Kopyala";
      }, 1800);
    });
  }
});