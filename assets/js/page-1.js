/**
 * main.js — Logistica
 * Unified JS file merging: page-1.js + page-2.js + script-4.js
 *
 * Template originally created by Mohammed Sabry
 * Credit required: github.com/Mohammedsabry13
 * Licensed under the MIT License.
 */
"use strict";

/* ============================================================
   SECTION 2 — 3-IMAGE CAROUSEL (from page-2.js)
   Runs immediately — does NOT need DOMContentLoaded
   because it uses getElementById on elements already parsed
   (wrapped in IIFE to keep scope isolated)
============================================================ */
(function () {
  const lgsSlides = [
    { src: "assets/image/page-1/6.jpeg", alt: "Slide 1", bg: "#b0bec5" },
    { src: "assets/image/page-1/16.jpeg", alt: "Slide 2", bg: "#90a4ae" },
    { src: "assets/image/page-1/11.jpeg", alt: "Slide 3", bg: "#78909c" },
    { src: "assets/image/page-1/15.jpeg", alt: "Slide 4", bg: "#607d8b" },
    { src: "assets/image/page-1/18.jpeg", alt: "Slide 5", bg: "#546e7a" },
  ];

  const total = lgsSlides.length;
  let lgsCarIdx = 0;
  let lgsCarLock = false;

  const strip = document.getElementById("lgsCarStrip");
  const lgsCarPrevBtn = document.querySelector(".lgs-arrow-btn.lgs-arrow-left");
  const lgsCarNextBtn = document.querySelector(
    ".lgs-arrow-btn.lgs-arrow-right",
  );
  const lgsSection = document.querySelector(".lgs-carousel-section");

  if (!strip) return; // guard: exit if section not on this page

  function lgsWrap(i) {
    return ((i % total) + total) % total;
  }

  function lgsSetFrame(prefix, centerIdx) {
    const ids = [prefix + "_L", prefix + "_C", prefix + "_R"];
    const offsets = [-1, 0, 1];
    ids.forEach(function (id, k) {
      const el = document.getElementById(id);
      if (!el) return;
      const s = lgsSlides[lgsWrap(centerIdx + offsets[k])];
      el.style.backgroundColor = s.bg;
      el.style.backgroundImage = s.src ? `url('${s.src}')` : "";
    });
  }

  function lgsFillAll() {
    lgsSetFrame("lgsA", lgsCarIdx - 1);
    lgsSetFrame("lgsB", lgsCarIdx);
    lgsSetFrame("lgsC", lgsCarIdx + 1);
  }

  function lgsResetStrip() {
    strip.style.transition = "none";
    strip.style.transform = "translateX(-33.3333%)";
  }

  lgsFillAll();
  lgsResetStrip();

  function lgsCarGo(dir) {
    if (lgsCarLock) return;
    lgsCarLock = true;

    const targetX = dir === 1 ? "translateX(-66.6666%)" : "translateX(0%)";

    strip.style.transition = "transform 0.65s cubic-bezier(0.77,0,0.175,1)";
    strip.style.transform = targetX;

    strip.addEventListener("transitionend", function onEnd() {
      strip.removeEventListener("transitionend", onEnd);
      lgsCarIdx = lgsWrap(lgsCarIdx + dir);
      lgsFillAll();
      lgsResetStrip();
      lgsCarLock = false;
    });
  }

  lgsCarPrevBtn &&
    lgsCarPrevBtn.addEventListener("click", function () {
      lgsCarGo(-1);
    });
  lgsCarNextBtn &&
    lgsCarNextBtn.addEventListener("click", function () {
      lgsCarGo(+1);
    });

  let lgsCarTimer = setInterval(function () {
    lgsCarGo(+1);
  }, 4000);
  lgsSection &&
    lgsSection.addEventListener("mouseenter", function () {
      clearInterval(lgsCarTimer);
    });
  lgsSection &&
    lgsSection.addEventListener("mouseleave", function () {
      lgsCarTimer = setInterval(function () {
        lgsCarGo(+1);
      }, 4000);
    });
})();

/* ============================================================
   SECTION 3 — SMOOTH INFINITE NEWS SLIDER (from page-2.js)
============================================================ */
(function () {
  const lgsNewsData = [
    {
      date: "May 15, 2023",
      category: "Insights",
      title: "Blockchain in Supply Chain Management",
      img: "assets/image/page-1/6.jpeg",
      bg: "",
    },
    {
      date: "May 12, 2023",
      category: "Insights",
      title: "Labor Shortages and Automation",
      img: "assets/image/page-1/9.jpeg",
      bg: "",
    },
    {
      date: "May 18, 2023",
      category: "News",
      title: "Last-Mile Delivery Innovations",
      img: "assets/image/page-1/5.jpeg",
      bg: "",
    },
    {
      date: "May 20, 2023",
      category: "Insights",
      title: "AI-Powered Route Optimization",
      img: "assets/image/page-1/13.jpeg",
      bg: "",
    },
    {
      date: "May 22, 2023",
      category: "News",
      title: "Green Logistics Trends 2023",
      img: "assets/image/page-1/12.jpeg",
      bg: "",
    },
    {
      date: "May 25, 2023",
      category: "Insights",
      title: "Cold Chain Technology Advances",
      img: "assets/image/page-1/17.jpeg",
      bg: "",
    },
    {
      date: "May 28, 2023",
      category: "News",
      title: "Port Congestion Solutions",
      img: "assets/image/page-1/6.jpeg",
      bg: "",
    },
    {
      date: "May 30, 2023",
      category: "Insights",
      title: "Digital Twin in Logistics",
      img: "assets/image/page-1/5.jpeg",
      bg: "",
    },
    {
      date: "Jun 01, 2023",
      category: "News",
      title: "Drone Delivery Regulations Update",
      img: "assets/image/page-1/13.jpeg",
      bg: "",
    },
  ];

  const PER_PAGE = 3;
  const lgsNewsPages = [];
  for (let i = 0; i < lgsNewsData.length; i += PER_PAGE) {
    lgsNewsPages.push(lgsNewsData.slice(i, i + PER_PAGE));
  }

  const lgsNewsTrack = document.getElementById("lgsNewsTrack");
  const lgsNewsDotsEl = document.getElementById("lgsNewsDots");
  const lgsNewsPrev = document.querySelector(".lgs-news-prev");
  const lgsNewsNext = document.querySelector(".lgs-news-next");

  if (!lgsNewsTrack) return;

  let lgsNewsIdx = 1;
  let lgsNewsLock = false;

  const lgsAllPages = [
    lgsNewsPages[lgsNewsPages.length - 1],
    ...lgsNewsPages,
    lgsNewsPages[0],
  ];

  function lgsMakePage(items) {
    const page = document.createElement("div");
    page.className = "lgs-news-page";
    items.forEach(function (item) {
      const card = document.createElement("div");
      card.className = "lgs-news-card-wrap";
      const bgStyle = item.img
        ? `background-image:url('${item.img}');background-size:cover;background-position:center;`
        : `background-color:${item.bg || "transparent"};`;
      card.innerHTML = `
        <div class="lgs-news-card-img" style="${bgStyle}"></div>
        <p class="lgs-news-card-meta">${item.date}<span class="lgs-meta-sep"> / </span>${item.category}</p>
        <h5 class="lgs-news-card-title">${item.title}</h5>
      `;
      page.appendChild(card);
    });
    return page;
  }

  lgsAllPages.forEach(function (pg) {
    lgsNewsTrack.appendChild(lgsMakePage(pg));
  });

  function lgsNewsSetPos(idx, animate) {
    lgsNewsTrack.style.transition = animate
      ? "transform 0.7s cubic-bezier(0.77,0,0.175,1)"
      : "none";
    lgsNewsTrack.style.transform = `translateX(-${idx * 100}%)`;
  }
  lgsNewsSetPos(lgsNewsIdx, false);

  lgsNewsTrack.addEventListener("transitionend", function () {
    if (lgsNewsIdx === 0) {
      lgsNewsIdx = lgsNewsPages.length;
      lgsNewsSetPos(lgsNewsIdx, false);
    } else if (lgsNewsIdx === lgsAllPages.length - 1) {
      lgsNewsIdx = 1;
      lgsNewsSetPos(lgsNewsIdx, false);
    }
    lgsNewsLock = false;
    lgsUpdateNewsDots();
  });

  function lgsNewsGo(dir) {
    if (lgsNewsLock) return;
    lgsNewsLock = true;
    lgsNewsIdx += dir;
    lgsNewsSetPos(lgsNewsIdx, true);
    lgsUpdateNewsDots();
  }

  function lgsUpdateNewsDots() {
    if (!lgsNewsDotsEl) return;
    lgsNewsDotsEl.innerHTML = "";
    const activeReal =
      (lgsNewsIdx - 1 + lgsNewsPages.length) % lgsNewsPages.length;
    lgsNewsPages.forEach(function (_, i) {
      const dot = document.createElement("span");
      dot.className = "lgs-dot" + (i === activeReal ? " lgs-dot-active" : "");
      dot.addEventListener("click", function () {
        if (lgsNewsLock) return;
        lgsNewsLock = true;
        lgsNewsIdx = i + 1;
        lgsNewsSetPos(lgsNewsIdx, true);
        lgsUpdateNewsDots();
      });
      lgsNewsDotsEl.appendChild(dot);
    });
  }

  lgsNewsPrev &&
    lgsNewsPrev.addEventListener("click", function () {
      lgsNewsGo(-1);
    });
  lgsNewsNext &&
    lgsNewsNext.addEventListener("click", function () {
      lgsNewsGo(+1);
    });
  lgsUpdateNewsDots();
})();

/* ============================================================
   TICKER — pause on hover (from page-2.js)
============================================================ */
(function () {
  const t = document.querySelector(".lgs-ticker-track");
  if (!t) return;
  t.addEventListener("mouseenter", function () {
    t.style.animationPlayState = "paused";
  });
  t.addEventListener("mouseleave", function () {
    t.style.animationPlayState = "running";
  });
})();

/* ============================================================
   MAIN DOMContentLoaded
   Merges: page-1.js + script-4.js (conflicts resolved below)

   CONFLICTS FIXED:
   - `header`   → page-1.js uses id="main-header"   (kept as: mainHeader)
                   script-4.js uses id="site-header" (kept as: siteHeader)
   - `tabBtns`  → page-1.js tabs for Why-Choose section (kept as: whyTabBtns)
                   script-4.js tabs for same section — DUPLICATE removed
   - `mobileMenu` → both files reference it; unified into one block
   - Multiple DOMContentLoaded → merged into ONE handler
============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  /* ══════════════════════════════════════════════════════════
     UTILITY: Convert text to qodef animated structure
  ══════════════════════════════════════════════════════════ */
  function createQodefAnimatedText(textContent) {
    const words = textContent.split(" ");
    let charDelay = 0;
    let htmlResult = "";
    words.forEach((word, wordIdx) => {
      htmlResult += '<span class="qodef-e-word-holder">';
      for (let i = 0; i < word.length; i++) {
        htmlResult += `<span class="qodef-e-character" style="transition-delay: ${charDelay}ms;">${word[i]}</span>`;
        charDelay += 60;
      }
      htmlResult += "</span>";
      if (wordIdx < words.length - 1) {
        htmlResult += " ";
        charDelay += 60;
      }
    });
    return htmlResult;
  }

  /* ══════════════════════════════════════════════════════════
     UTILITY: Animate text characters with transition
  ══════════════════════════════════════════════════════════ */
  function animateTextCharacters(el) {
    if (!el || el.animated) return;
    let lines = [];
    let currentLine = "";
    el.childNodes.forEach((node) => {
      if (node.nodeType === 3) {
        currentLine += node.textContent;
      } else if (node.nodeName === "BR") {
        if (currentLine.trim()) {
          lines.push(currentLine.trim());
          currentLine = "";
        }
      }
    });
    if (currentLine.trim()) lines.push(currentLine.trim());
    el.innerHTML = "";
    el.animated = true;
    let totalDelay = 0;
    lines.forEach((line, lineIdx) => {
      line.split(" ").forEach((word, wordIdx, arr) => {
        const wordSpan = document.createElement("span");
        wordSpan.className = "qodef-e-word-holder";
        for (let i = 0; i < word.length; i++) {
          const charSpan = document.createElement("span");
          charSpan.className = "qodef-e-character";
          charSpan.textContent = word[i];
          charSpan.style.transitionDelay = `${totalDelay}ms`;
          wordSpan.appendChild(charSpan);
          totalDelay += 60;
        }
        el.appendChild(wordSpan);
        if (wordIdx < arr.length - 1)
          el.appendChild(document.createTextNode(" "));
      });
      if (lineIdx < lines.length - 1)
        el.appendChild(document.createElement("br"));
    });
    setTimeout(() => {
      el.classList.add("qodef--appeared");
    }, 50);
  }

  /* ══════════════════════════════════════════════════════════
     UTILITY: Animate process line
  ══════════════════════════════════════════════════════════ */
  function animateProcessLine() {
    const line = document.querySelector(".process-line");
    if (line && !line.lineAnimated) {
      line.lineAnimated = true;
      line.classList.add("animating");
    }
  }

  /* ══════════════════════════════════════════════════════════
     UTILITY: IntersectionObserver trigger (once)
  ══════════════════════════════════════════════════════════ */
  function onVisible(el, cb, threshold = 0.3) {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          cb();
          obs.disconnect();
        }
      },
      { threshold },
    );
    obs.observe(el);
  }

  /* ══════════════════════════════════════════════════════════
     UTILITY: Count-up animation
  ══════════════════════════════════════════════════════════ */
  function countUp(el, target, duration = 1600, suffix = "%", delay = 0) {
    setTimeout(() => {
      let startTime = null;
      function step(ts) {
        if (!startTime) startTime = ts;
        const progress = Math.min((ts - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target) + suffix;
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target + suffix;
      }
      requestAnimationFrame(step);
    }, delay);
  }

  /* ══════════════════════════════════════════════════════════
     ANIMATED TITLES on scroll
  ══════════════════════════════════════════════════════════ */
  ["capabilitiesTitle", "whyTitle", "triumphsTitle", "newsTitle"].forEach(
    (id) => {
      const el = document.getElementById(id);
      if (el) onVisible(el, () => animateTextCharacters(el), 0);
    },
  );

  const processSection = document.getElementById("process");
  if (processSection) onVisible(processSection, animateProcessLine, 0.1);

  /* ══════════════════════════════════════════════════════════
     HEADER — scroll effect
     page-1.js  → id="main-header"   (mainHeader)
     script-4.js → id="site-header"  (siteHeader)
     Both handled safely below.
  ══════════════════════════════════════════════════════════ */
  const mainHeader = document.getElementById("main-header");
  if (mainHeader) {
    window.addEventListener(
      "scroll",
      () => {
        mainHeader.classList.toggle("scrolled", window.scrollY > 60);
      },
      { passive: true },
    );
  }

  const siteHeader = document.getElementById("site-header");
  if (siteHeader) {
    const handleSiteHeaderScroll = () => {
      siteHeader.classList.toggle("scrolled", window.scrollY > 50);
    };
    window.addEventListener("scroll", handleSiteHeaderScroll, {
      passive: true,
    });
    handleSiteHeaderScroll();
  }

  /* ══════════════════════════════════════════════════════════
     MOBILE MENU — unified (covers both id sets)
  ══════════════════════════════════════════════════════════ */
  // page-1.js style
  const mobileToggle = document.getElementById("mobileToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const toggleIcon = document.getElementById("toggleIcon");

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.toggle("open");
      mobileToggle.setAttribute("aria-expanded", String(isOpen));
      if (toggleIcon) toggleIcon.className = isOpen ? "bi bi-x" : "bi bi-list";
      mobileMenu.setAttribute("aria-hidden", String(!isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";
    });
    mobileMenu
      .querySelectorAll(".mobile-nav-item, .mobile-nav-link")
      .forEach((link) => {
        link.addEventListener("click", () => {
          mobileMenu.classList.remove("open");
          mobileToggle.setAttribute("aria-expanded", "false");
          if (toggleIcon) toggleIcon.className = "bi bi-list";
          mobileMenu.setAttribute("aria-hidden", "true");
          document.body.style.overflow = "";
        });
      });
  }

  // script-4.js style (separate toggle button ids)
  const mobileMenuToggle2 = document.getElementById("mobileMenuToggle");
  const mobileMenuClose2 = document.getElementById("mobileMenuClose");

  if (mobileMenuToggle2 && mobileMenu) {
    const openMM = () => {
      mobileMenu.classList.add("open");
      mobileMenu.setAttribute("aria-hidden", "false");
      mobileMenuToggle2.classList.add("open");
      mobileMenuToggle2.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    };
    const closeMM = () => {
      mobileMenu.classList.remove("open");
      mobileMenu.setAttribute("aria-hidden", "true");
      mobileMenuToggle2.classList.remove("open");
      mobileMenuToggle2.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    };
    mobileMenuToggle2.addEventListener("click", openMM);
    if (mobileMenuClose2) mobileMenuClose2.addEventListener("click", closeMM);
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileMenu) {
      mobileMenu.classList.remove("open");
      mobileMenu.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }
  });

  /* ══════════════════════════════════════════════════════════
     HERO SLIDER (from script-4.js — full enhanced version)
  ══════════════════════════════════════════════════════════ */
  const heroSection = document.querySelector(".hero-slider");
  if (heroSection) {
    const heroSlides = heroSection.querySelectorAll(".slide");
    const heroSlideNums = heroSection.querySelectorAll(".slide-num");

    if (heroSlides.length && heroSlideNums.length) {
      const heroState = {
        current: 0,
        prev: -1,
        animating: false,
        timer: null,
        total: heroSlides.length,
      };
      const AUTOPLAY = 4500;
      const LOCK_DURATION = 700;

      // Lazy load images via IntersectionObserver
      const heroImgObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const bg = entry.target;
              if (bg.dataset.bg && !bg.style.backgroundImage) {
                bg.style.backgroundImage = `url('${bg.dataset.bg}')`;
                heroImgObserver.unobserve(bg);
              }
            }
          });
        },
        { rootMargin: "50px" },
      );

      heroSlides.forEach((slide, idx) => {
        const bg = slide.querySelector(".slide-bg");
        if (bg && bg.dataset.bg) {
          if (idx === 0) bg.style.backgroundImage = `url('${bg.dataset.bg}')`;
          else heroImgObserver.observe(bg);
        }
      });

      function heroUpdateUI(newIndex) {
        heroSlides.forEach((s, i) => {
          s.classList.toggle("active", i === newIndex);
          s.classList.toggle("prev", i === heroState.prev && i !== newIndex);
        });
        heroSlideNums.forEach((btn, i) => {
          const isActive = i === newIndex;
          btn.classList.toggle("active", isActive);
          isActive
            ? btn.setAttribute("aria-current", "true")
            : btn.removeAttribute("aria-current");
        });
      }

      function heroGoTo(index) {
        if (heroState.animating || index === heroState.current) return;
        if (index < 0 || index >= heroState.total) return;
        heroState.animating = true;
        heroState.prev = heroState.current;
        heroState.current = index;
        heroUpdateUI(index);
        const nextBg = heroSlides[index].querySelector(".slide-bg");
        if (nextBg && nextBg.dataset.bg && !nextBg.style.backgroundImage) {
          nextBg.style.backgroundImage = `url('${nextBg.dataset.bg}')`;
        }
        setTimeout(() => {
          heroState.animating = false;
        }, LOCK_DURATION);
      }

      const heroGoNext = () =>
        heroGoTo((heroState.current + 1) % heroState.total);
      const heroGoPrev = () =>
        heroGoTo((heroState.current - 1 + heroState.total) % heroState.total);

      const heroStartAP = () => {
        heroStopAP();
        heroState.timer = setInterval(heroGoNext, AUTOPLAY);
      };
      const heroStopAP = () => {
        if (heroState.timer) {
          clearInterval(heroState.timer);
          heroState.timer = null;
        }
      };
      const heroResetAP = () => {
        heroStopAP();
        heroStartAP();
      };

      heroSlideNums.forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.dataset.slide);
          if (!Number.isInteger(idx)) return;
          heroGoTo(idx);
          heroResetAP();
        });
      });

      heroSection.addEventListener("mouseenter", heroStopAP);
      heroSection.addEventListener("mouseleave", heroStartAP);

      document.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") {
          heroGoPrev();
          heroResetAP();
        }
        if (e.key === "ArrowRight") {
          heroGoNext();
          heroResetAP();
        }
      });

      // Touch swipe
      let heroTouchStartX = 0;
      let heroCanSwipe = true;
      heroSection.addEventListener(
        "touchstart",
        (e) => {
          heroTouchStartX = e.changedTouches[0].screenX;
        },
        { passive: true },
      );
      heroSection.addEventListener(
        "touchend",
        (e) => {
          if (!heroCanSwipe) return;
          const diff = heroTouchStartX - e.changedTouches[0].screenX;
          if (Math.abs(diff) > 50) {
            heroCanSwipe = false;
            diff > 0 ? heroGoNext() : heroGoPrev();
            heroResetAP();
            setTimeout(() => {
              heroCanSwipe = true;
            }, 300);
          }
        },
        { passive: true },
      );

      heroUpdateUI(0);
      heroStartAP();
    }
  }

  /* ══════════════════════════════════════════════════════════
     CAPABILITIES — stat count-up on scroll
  ══════════════════════════════════════════════════════════ */
  document.querySelectorAll(".observe-stat").forEach((wrapper, i) => {
    const numEl = wrapper.querySelector(".outline-num");
    const target = parseInt(wrapper.dataset.target, 10);
    if (numEl && !isNaN(target))
      onVisible(wrapper, () => countUp(numEl, target, 1600, "%", i * 200));
  });

  /* ══════════════════════════════════════════════════════════
     WHY CHOOSE US — TABS
     CONFLICT RESOLVED: was `tabBtns` in both files → renamed whyTabBtns
  ══════════════════════════════════════════════════════════ */
  const whyTabBtns = Array.from(document.querySelectorAll(".why-tab-btn"));
  const whyTabPanes = document.querySelectorAll(".why-tab-pane");
  const whyTabMap = {
    history: document.getElementById("tabHistory"),
    mission: document.getElementById("tabMission"),
    vision: document.getElementById("tabVision"),
  };

  if (whyTabBtns.length) {
    whyTabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetTab = btn.dataset.tab;
        whyTabBtns.forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");

        // Handle both id-based panes (page-1) and class-based panes (script-4)
        if (whyTabPanes.length)
          whyTabPanes.forEach((p) => p.classList.remove("active"));
        Object.values(whyTabMap).forEach(
          (el) => el && el.classList.add("d-none"),
        );

        const targetPane = document.getElementById(`tab-${targetTab}`);
        if (targetPane) targetPane.classList.add("active");
        if (whyTabMap[targetTab])
          whyTabMap[targetTab].classList.remove("d-none");
      });
    });
  }

  /* ══════════════════════════════════════════════════════════
     WHY CHOOSE US — metrics count-up + bar animation
  ══════════════════════════════════════════════════════════ */
  const metricsSection = document.getElementById("whyMetrics");
  if (metricsSection) {
    onVisible(metricsSection, () => {
      metricsSection.querySelectorAll(".metric-item").forEach((item, i) => {
        const pctEl = item.querySelector(".metric-pct");
        const bar = item.querySelector(".metric-bar");
        const target = parseInt(pctEl?.dataset.target, 10);
        const width = parseInt(bar?.dataset.width, 10);
        if (pctEl && !isNaN(target)) countUp(pctEl, target, 1400, "%", i * 150);
        if (bar && !isNaN(width))
          setTimeout(() => {
            bar.style.width = width + "%";
          }, i * 150);
      });
    });
  }

  /* ══════════════════════════════════════════════════════════
     WHY CHOOSE US — PROGRESS BARS (from script-4.js)
  ══════════════════════════════════════════════════════════ */
  const progressFills = document.querySelectorAll(".progress-fill");
  const whySectionEl = document.getElementById("why");
  if (progressFills.length && whySectionEl) {
    const progressWidths = [];
    progressFills.forEach((fill, i) => {
      progressWidths[i] = fill.style.width || "0%";
      fill.style.width = "0%";
    });
    const progressObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            progressFills.forEach((fill, i) => {
              fill.style.width = progressWidths[i];
            });
            obs.disconnect();
          }
        });
      },
      { threshold: 0.3 },
    );
    progressObserver.observe(whySectionEl);
  }

  /* ══════════════════════════════════════════════════════════
     WHY CHOOSE US — card stack
  ══════════════════════════════════════════════════════════ */
  const stackEl = document.getElementById("cardStack");
  const stackPrev = document.getElementById("stackPrev");
  const stackNext = document.getElementById("stackNext");
  const stackDotsEl = document.getElementById("stackDots");

  if (stackEl) {
    const VISIBLE = 4;
    const stackCards = Array.from(stackEl.querySelectorAll(".stack-card"));
    const stackTotal = stackCards.length;
    let stackOrder = stackCards.map((_, i) => i);
    let stackAnimating = false;

    function applyStackLayout(exitIdx = null) {
      const shown = stackOrder.slice(0, VISIBLE);
      shown.forEach((imgIdx, pos) => {
        const card = stackCards[imgIdx];
        const isFront = pos === 0;
        const offsetX = (VISIBLE - 1 - pos) * 14;
        const offsetY = (VISIBLE - 1 - pos) * 10;
        const scale = 1 - pos * 0.04;
        const zIndex = isFront ? 40 : VISIBLE - pos;
        const transform = `translateX(${offsetX}px) translateY(-${offsetY}px) scale(${scale})`;
        card.style.setProperty("--st", transform);
        card.style.zIndex = zIndex;
        card.style.outline = !isFront ? "4px solid #29b5d1d5" : "none";
        card.style.outlineOffset = "-5px";
        card.style.boxShadow = isFront ? "0 8px 32px rgba(0,0,0,0.22)" : "none";
        if (card !== stackCards[exitIdx]) card.style.transform = transform;
      });
      if (stackDotsEl) {
        stackDotsEl.innerHTML = "";
        stackCards.forEach((_, i) => {
          const dot = document.createElement("button");
          dot.className = "stack-dot" + (stackOrder[0] === i ? " active" : "");
          dot.style.width = stackOrder[0] === i ? "32px" : "16px";
          dot.setAttribute("aria-label", `Image ${i + 1}`);
          stackDotsEl.appendChild(dot);
        });
      }
    }

    function stackNavigate(dir) {
      if (stackAnimating) return;
      stackAnimating = true;
      if (dir === "next") {
        const frontIdx = stackOrder[0];
        const frontCard = stackCards[frontIdx];
        frontCard.classList.add("card-exit");
        setTimeout(() => {
          frontCard.classList.remove("card-exit");
          stackOrder.push(stackOrder.shift());
          applyStackLayout();
          stackAnimating = false;
        }, 500);
      } else {
        const backCard = stackCards[stackOrder[stackOrder.length - 1]];
        stackOrder.unshift(stackOrder.pop());
        backCard.classList.add("card-enter");
        applyStackLayout();
        setTimeout(() => {
          backCard.classList.remove("card-enter");
          stackAnimating = false;
        }, 500);
      }
    }

    stackPrev?.addEventListener("click", () => stackNavigate("prev"));
    stackNext?.addEventListener("click", () => stackNavigate("next"));
    applyStackLayout();
  }

  /* ══════════════════════════════════════════════════════════
     GALLERY SLIDER
  ══════════════════════════════════════════════════════════ */
  const galleryImages = [
    { src: "assets/image/page-1/11.jpeg", alt: "Shipping containers" },
    { src: "assets/image/page-1/12.jpeg", alt: "Freight containers" },
    { src: "assets/image/page-1/13.jpeg", alt: "Cargo airplane" },
    { src: "assets/image/page-1/14.jpeg", alt: "Logistics warehouse" },
    { src: "assets/image/page-1/15.jpeg", alt: "Cargo ship" },
  ];

  const galLeft = document.getElementById("galLeft");
  const galCenter = document.getElementById("galCenter");
  const galRight = document.getElementById("galRight");
  const galLeftImg = document.getElementById("galLeftImg");
  const galCenterImg = document.getElementById("galCenterImg");
  const galRightImg = document.getElementById("galRightImg");
  const galleryDotsEl = document.getElementById("galleryDots");
  const galleryPrev = document.getElementById("galleryPrev");
  const galleryNext = document.getElementById("galleryNext");

  if (galCenter) {
    let galCurrent = 0;
    let galAnimating = false;
    const galTotal = galleryImages.length;

    function getGalIdx(offset) {
      return (galCurrent + offset + galTotal) % galTotal;
    }

    function renderGallery() {
      galLeftImg.src = galleryImages[getGalIdx(-1)].src;
      galLeftImg.alt = galleryImages[getGalIdx(-1)].alt;
      galCenterImg.src = galleryImages[galCurrent].src;
      galCenterImg.alt = galleryImages[galCurrent].alt;
      galRightImg.src = galleryImages[getGalIdx(1)].src;
      galRightImg.alt = galleryImages[getGalIdx(1)].alt;

      if (galleryDotsEl) {
        galleryDotsEl.innerHTML = "";
        galleryImages.forEach((_, i) => {
          const dot = document.createElement("button");
          dot.className = "gallery-dot" + (i === galCurrent ? " active" : "");
          dot.style.width = i === galCurrent ? "24px" : "8px";
          dot.setAttribute("aria-label", `Gallery slide ${i + 1}`);
          dot.addEventListener("click", () =>
            galGoTo(i, i > galCurrent ? "right" : "left"),
          );
          galleryDotsEl.appendChild(dot);
        });
      }
    }

    function galAnimate(dir) {
      const slideOut = dir === "right" ? "40px" : "-40px";
      [galLeft, galCenter, galRight].forEach((el) => {
        el.style.opacity =
          dir === "right"
            ? el === galLeft
              ? "0.5"
              : "0.85"
            : el === galRight
              ? "0.5"
              : "0.85";
        el.style.transform = `translateX(${slideOut})`;
      });
      galCenter.style.transform = `scale(0.97) translateX(${dir === "right" ? "-20px" : "20px"})`;
    }

    function galReset() {
      [galLeft, galCenter, galRight].forEach((el) => {
        el.style.transform = "";
        el.style.opacity = "";
      });
    }

    function galGoTo(idx, dir = "right") {
      if (galAnimating || idx === galCurrent) return;
      galAnimating = true;
      galAnimate(dir);
      setTimeout(() => {
        galCurrent = (idx + galTotal) % galTotal;
        renderGallery();
        galReset();
        galAnimating = false;
      }, 400);
    }

    galleryPrev?.addEventListener("click", () =>
      galGoTo(galCurrent - 1, "left"),
    );
    galleryNext?.addEventListener("click", () =>
      galGoTo(galCurrent + 1, "right"),
    );
    galLeft?.addEventListener("click", () => galGoTo(galCurrent - 1, "left"));
    galRight?.addEventListener("click", () => galGoTo(galCurrent + 1, "right"));
    renderGallery();
  }

  /* ══════════════════════════════════════════════════════════
     PROJECT HIGHLIGHTS
  ══════════════════════════════════════════════════════════ */
  const projectsData = [
    { title: "Global Reach", image: "assets/image/page-1/20.jpeg" },
    { title: "Supply Chain", image: "assets/image/page-1/19.jpeg" },
    { title: "Transportation Efficiency", image: "assets/image/page-1/2.jpeg" },
    { title: "Inventory Control", image: "assets/image/page-1/3.jpeg" },
    { title: "Movon Logistics", image: "assets/image/page-1/7.jpeg" },
    { title: "Cross-Border Trade", image: "assets/image/page-1/8.jpeg" },
  ];

  const projectBg = document.getElementById("projectBg");
  const projectTitle = document.getElementById("projectTitle");
  const projectContent = document.getElementById("projectContent");
  const projectDots = document.getElementById("projectDots");
  const projectPrev = document.getElementById("projectPrev");
  const projectNext = document.getElementById("projectNext");

  if (projectBg) {
    let projCurrent = 0;
    let projAnimating = false;

    function renderProject() {
      const p = projectsData[projCurrent];
      projectBg.style.backgroundImage = `url('${p.image}')`;
      if (projectTitle) projectTitle.textContent = p.title;
      if (projectDots) {
        projectDots.innerHTML = "";
        projectsData.forEach((_, i) => {
          const dot = document.createElement("button");
          dot.className =
            "project-dot-v" + (i === projCurrent ? " active" : "");
          dot.setAttribute("aria-label", `Project ${i + 1}`);
          dot.addEventListener("click", () => projGoTo(i));
          projectDots.appendChild(dot);
        });
      }
    }

    function projGoTo(idx) {
      if (projAnimating || idx === projCurrent) return;
      projAnimating = true;
      if (projectContent) projectContent.classList.add("animating");
      projectBg.style.transform = "scale(1.04)";
      projectBg.style.opacity = "0.6";
      setTimeout(() => {
        projCurrent = (idx + projectsData.length) % projectsData.length;
        renderProject();
        projectBg.style.transform = "scale(1)";
        projectBg.style.opacity = "1";
        if (projectContent) projectContent.classList.remove("animating");
        projAnimating = false;
      }, 500);
    }

    projectPrev?.addEventListener("click", () => projGoTo(projCurrent - 1));
    projectNext?.addEventListener("click", () => projGoTo(projCurrent + 1));
    renderProject();
  }

  /* ══════════════════════════════════════════════════════════
     NEWS GRID
     External https:// images replaced with local assets
  ══════════════════════════════════════════════════════════ */
  const newsData = [
    {
      image: "assets/image/page-1/17.jpeg",
      date: "May 18, 2023",
      category: "News",
      title: "Supply Chain Disruptions and Resilience",
    },
    {
      image: "assets/image/page-1/18.jpeg",
      date: "May 18, 2023",
      category: "Insights",
      title: "E-commerce Boom and Warehousing Challenges",
    },
    {
      image: "assets/image/page-1/19.jpeg",
      date: "May 18, 2023",
      category: "News",
      title: "Green Logistics and Sustainability Initiatives",
    },
    {
      image: "assets/image/page-1/20.jpeg",
      date: "May 15, 2023",
      category: "Insights",
      title: "Blockchain in Supply Chain Management",
    },
    {
      image: "assets/image/page-1/21.jpeg",
      date: "May 10, 2023",
      category: "News",
      title: "AI-Powered Freight Optimization Trends",
    },
    {
      image: "assets/image/page-1/22.jpeg",
      date: "May 5, 2023",
      category: "Insights",
      title: "Last Mile Delivery: The Future of Urban Logistics",
    },
  ];

  const newsCards = document.getElementById("newsCards");
  const newsDotsEl = document.getElementById("newsDots");
  const newsPrev = document.getElementById("newsPrev");
  const newsNext = document.getElementById("newsNext");

  if (newsCards) {
    const ITEMS_PER_PAGE = 3;
    const totalNewsPages = Math.ceil(newsData.length / ITEMS_PER_PAGE);
    let newsPage = 0;
    let newsAnimating = false;

    function renderNews(dir = "right") {
      const start = newsPage * ITEMS_PER_PAGE;
      const posts = newsData.slice(start, start + ITEMS_PER_PAGE);
      newsCards.innerHTML = "";
      newsCards.className = `row g-4 news-cards news-enter-${dir}`;
      posts.forEach((post) => {
        const col = document.createElement("div");
        col.className = "col-12 col-md-4";
        col.innerHTML = `
          <article class="news-card">
            <div class="news-card-img">
              <img src="${post.image}" alt="${post.title}" loading="lazy" />
            </div>
            <p class="news-meta">${post.date} / ${post.category}</p>
            <h3 class="news-title">${post.title}</h3>
          </article>
        `;
        newsCards.appendChild(col);
      });
      if (newsDotsEl) {
        newsDotsEl.innerHTML = "";
        for (let i = 0; i < totalNewsPages; i++) {
          const dot = document.createElement("button");
          dot.className = "news-dot" + (i === newsPage ? " active" : "");
          dot.setAttribute("aria-label", `News page ${i + 1}`);
          dot.addEventListener("click", () =>
            newsGoTo(i, i > newsPage ? "right" : "left"),
          );
          newsDotsEl.appendChild(dot);
        }
      }
    }

    function newsGoTo(page, dir = "right") {
      if (newsAnimating || page === newsPage) return;
      newsAnimating = true;
      newsCards.style.opacity = "0";
      setTimeout(() => {
        newsPage = (page + totalNewsPages) % totalNewsPages;
        renderNews(dir);
        newsCards.style.opacity = "1";
        newsAnimating = false;
      }, 380);
    }

    newsPrev?.addEventListener("click", () => newsGoTo(newsPage - 1, "left"));
    newsNext?.addEventListener("click", () => newsGoTo(newsPage + 1, "right"));
    newsCards.style.transition = "opacity 0.38s ease";
    renderNews();
  }

  /* ══════════════════════════════════════════════════════════
     NEWS DOTS (standalone — from script-4.js)
  ══════════════════════════════════════════════════════════ */
  const standaloneNewsDots = document.querySelectorAll(".news-dot");
  if (standaloneNewsDots.length) {
    standaloneNewsDots.forEach((dot) => {
      dot.addEventListener("click", () => {
        standaloneNewsDots.forEach((d) => d.classList.remove("active"));
        dot.classList.add("active");
      });
    });
  }

  /* ══════════════════════════════════════════════════════════
     SMOOTH SCROLL
  ══════════════════════════════════════════════════════════ */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}); // end DOMContentLoaded
