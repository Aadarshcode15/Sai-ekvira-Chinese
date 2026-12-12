/**
 * ============================================================================
 * SAI EKVIRA CHINESE — APPLICATION LOGIC (js/main.js)
 * ============================================================================
 * Sections:
 *  1. Utilities, Configuration Helpers & Currency Formatting
 *  2. Business Hydration & SEO JSON-LD Injection (from config.js)
 *  3. Live Open / Closed Status & Weekly Hours Table (Asia/Kolkata IST)
 *  4. Preloader & One-Time Neon Flicker
 *  5. Hash-Based Tabs, View Transitions & Keyboard Navigation
 *  6. Lightweight Canvas Wok Steam (pauses off-screen & on hidden tabs)
 *  7. Home Popular Dishes Strip
 *  8. Menu Rendering, Filters, Search, Scroll-Spy & 3D Card Tilt
 *  9. Order Estimator State, Fly-to-Cart, Count-Up & Mobile Bottom Sheet
 * 10. Gallery Masonry & Focus-Trapped Swipeable Lightbox
 * 11. Lazy Google Maps Embed & Dynamic Google Places Reviews
 * 12. Reveal Animations, Button Ripples & App Initialization
 * ============================================================================
 */

(function () {
  "use strict";

  const CFG = window.SITE_CONFIG || {};
  const MENU_ITEMS = Array.isArray(window.MENU_ITEMS) ? window.MENU_ITEMS : [];
  const MENU_CATEGORIES = Array.isArray(window.MENU_CATEGORIES) ? window.MENU_CATEGORIES : [];
  const GALLERY_ITEMS = Array.isArray(window.GALLERY_ITEMS) ? window.GALLERY_ITEMS : [];

  const VALID_TABS = ["home", "menu", "about", "gallery", "reviews", "contact"];
  const INR_FORMATTER = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  });

  const prefersReducedMotion = () =>
    Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  const isFinePointer = () =>
    Boolean(window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches);

  /**
   * Strips accidental single brackets if someone wraps a pasted value like "[ChIJ...]",
   * while returning "" if the value is empty or an unedited "[[PLACEHOLDER]]".
   */
  function cleanConfigValue(val) {
    if (typeof val !== "string") return "";
    let trimmed = val.trim();
    if (!trimmed || (trimmed.startsWith("[[") && trimmed.endsWith("]]"))) return "";
    if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
      trimmed = trimmed.slice(1, -1).trim();
    }
    if (trimmed.startsWith("[[")) return "";
    return trimmed;
  }

  function isConfigured(val) {
    return cleanConfigValue(val).length > 0;
  }

  function formatINR(amount) {
    return INR_FORMATTER.format(Math.round(Number(amount) || 0));
  }

  /* ==========================================================================
   * 1. SVG HELPERS (Zero Emoji Icons — Crisp Consistent Vector Strokes)
   * ======================================================================== */
  function createDietMark(type, compact) {
    const span = document.createElement("span");
    span.className = `diet-mark ${type === "veg" ? "diet-mark--veg" : "diet-mark--nonveg"}${compact ? " diet-mark--xs" : ""}`;
    span.setAttribute("aria-label", type === "veg" ? "Pure Vegetarian" : "Non-Vegetarian");
    span.title = type === "veg" ? "Pure Veg" : "Non-Veg";
    const dot = document.createElement("span");
    dot.className = "diet-dot";
    span.appendChild(dot);
    return span;
  }

  function createChilliSVG(active) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", "13");
    svg.setAttribute("height", "13");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("class", `chilli-icon${active ? "" : " is-muted"}`);
    svg.innerHTML =
      '<path fill="currentColor" d="M17.5 3c-.9 0-1.7.5-2.1 1.3-.3.6-.1 1.4.4 1.8.4.3.6.8.5 1.3-.3 1.2-1.6 2.8-3.8 4.4-2.1 1.6-4.8 2.8-7.4 3.4-.8.2-1.3 1-.9 1.8.6 1.2 1.9 2.1 3.7 2.1 3.5 0 7.7-2.2 10.2-5.6 1.8-2.5 2.4-5.4 1.4-7.9-.4-1.6-1.2-2.6-2-2.6z"/>';
    return svg;
  }

  function createSpiceMeter(level) {
    const wrap = document.createElement("div");
    wrap.className = "spice-meter";
    const clamped = Math.max(0, Math.min(3, Number(level) || 0));
    const labels = ["Mild", "Medium spice", "Spicy", "Extra fiery"];
    wrap.setAttribute("aria-label", labels[clamped]);

    if (clamped === 0) {
      const lbl = document.createElement("span");
      lbl.className = "spice-label";
      lbl.textContent = "Mild";
      wrap.appendChild(lbl);
      return wrap;
    }

    for (let i = 1; i <= 3; i += 1) {
      wrap.appendChild(createChilliSVG(i <= clamped));
    }
    const lbl = document.createElement("span");
    lbl.className = "spice-label";
    lbl.textContent = labels[clamped];
    wrap.appendChild(lbl);
    return wrap;
  }

  function createFallbackArt(labelText) {
    const box = document.createElement("div");
    box.className = "dish-fallback-art";
    box.innerHTML =
      '<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">' +
      '<path d="M16 14c0-2 2-2.5 2-4.5"/><path d="M24 12c0-2.5 2-3 2-5.5"/><path d="M32 14c0-2 2-2.5 2-4.5"/>' +
      '<path d="M8 22h32c0 9.5-7 16-16 16S8 31.5 8 22Z"/><path d="M5 20l4 2"/><path d="M43 20l-4 2"/></svg>';
    const txt = document.createElement("span");
    txt.textContent = labelText || "Wok-Tossed Fresh";
    box.appendChild(txt);
    return box;
  }

  function createStarSVG() {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", "15");
    svg.setAttribute("height", "15");
    svg.setAttribute("fill", "currentColor");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>';
    return svg;
  }

  /* ==========================================================================
   * 2. HYDRATE BUSINESS DATA & SEO SCHEMA FROM CONFIG.JS
   * ======================================================================== */
  function buildMapsUrls() {
    const encodedQuery = encodeURIComponent(CFG.mapsQuery || `${CFG.name}, ${CFG.fullAddress}`);
    const placeId = cleanConfigValue(CFG.google && CFG.google.placeId);
    const hasPlace = placeId.length > 0;

    return {
      directions: hasPlace
        ? `https://www.google.com/maps/dir/?api=1&destination=${encodedQuery}&destination_place_id=${encodeURIComponent(placeId)}`
        : `https://www.google.com/maps/dir/?api=1&destination=${encodedQuery}`,
      searchPlace: hasPlace
        ? `https://www.google.com/maps/search/?api=1&query=${encodedQuery}&query_place_id=${encodeURIComponent(placeId)}`
        : `https://www.google.com/maps/search/?api=1&query=${encodedQuery}`,
      writeReview: hasPlace
        ? `https://search.google.com/local/writereview?placeid=${encodeURIComponent(placeId)}`
        : `https://www.google.com/maps/search/?api=1&query=${encodedQuery}`
    };
  }

  function hydrateBusinessConfig() {
    // Populate all [data-config="key"] slots without hardcoding details in HTML
    document.querySelectorAll("[data-config]").forEach((el) => {
      const key = el.getAttribute("data-config");
      if (key && CFG[key] !== undefined) {
        el.textContent = CFG[key];
      }
    });

    document.querySelectorAll("[data-config-href]").forEach((el) => {
      const key = el.getAttribute("data-config-href");
      if (key && CFG[key]) {
        el.setAttribute("href", CFG[key]);
      }
    });

    const urls = buildMapsUrls();
    document.querySelectorAll("[data-directions-link]").forEach((el) => {
      el.setAttribute("href", urls.directions);
    });
    document.querySelectorAll("[data-maps-open-link]").forEach((el) => {
      el.setAttribute("href", urls.searchPlace);
    });

    // Hero storefront image with fallback to original assets/hero.jpg
    const heroImg = document.getElementById("hero-storefront-img");
    if (heroImg) {
      heroImg.src = CFG.heroImage || "assets/hero.jpg";
      heroImg.alt = CFG.heroImageAlt || CFG.name || "Sai Ekvira Chinese";
      heroImg.addEventListener("error", function handleHeroErr() {
        if (!heroImg.dataset.fallbackTried && heroImg.src.indexOf("assets/hero.jpg") === -1) {
          heroImg.dataset.fallbackTried = "1";
          heroImg.src = "assets/hero.jpg";
        } else {
          heroImg.replaceWith(createFallbackArt(CFG.name));
        }
      });
    }

    // Fallback rating display on Home trust strip & Reviews tab
    const ratingVal = (CFG.google && CFG.google.fallbackRating) || 4.8;
    const ratingCount = (CFG.google && CFG.google.fallbackReviewCount) || 9;
    const trustRating = document.getElementById("trust-rating-text");
    if (trustRating) {
      trustRating.textContent = `${ratingVal} on Google`;
    }

    const seeAllBtn = document.getElementById("btn-see-all-reviews");
    const writeRevBtn = document.getElementById("btn-write-review");
    if (seeAllBtn) seeAllBtn.href = urls.searchPlace;
    if (writeRevBtn) writeRevBtn.href = urls.writeReview;

    const yearEl = document.getElementById("footer-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    // Sync SEO document title & description from config.js
    if (CFG.seo && CFG.seo.title) document.title = CFG.seo.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && CFG.seo && CFG.seo.description) {
      metaDesc.setAttribute("content", CFG.seo.description);
    }

    // Update initial Reviews score UI to config fallback until live Reviews fetch runs
    updateReviewsScoreUI(ratingVal, ratingCount, false);

    // Inject Restaurant JSON-LD schema dynamically (explicitly omitting aggregateRating)
    const schemaObj = {
      "@context": "https://schema.org",
      "@type": "Restaurant",
      name: CFG.name,
      servesCuisine: CFG.cuisineType || "Indo-Chinese",
      telephone: CFG.phoneDisplay,
      priceRange: "₹",
      address: {
        "@type": "PostalAddress",
        streetAddress: CFG.streetAddress,
        addressLocality: CFG.town,
        addressRegion: CFG.state,
        postalCode: CFG.postalCode,
        addressCountry: CFG.country || "IN"
      },
      openingHours: CFG.schemaOpeningHours || ["Mo-Su 12:00-23:00"]
    };
    const ldScript = document.createElement("script");
    ldScript.type = "application/ld+json";
    ldScript.textContent = JSON.stringify(schemaObj);
    document.head.appendChild(ldScript);
  }

  /* ==========================================================================
   * 3. LIVE OPEN / CLOSED STATUS & HOURS TABLE (Asia/Kolkata IST)
   * ======================================================================== */
  function parseHHMM(hhmm) {
    const parts = String(hhmm || "00:00").split(":");
    return (parseInt(parts[0], 10) || 0) * 60 + (parseInt(parts[1], 10) || 0);
  }

  function formatMinutes12h(totalMins) {
    const h24 = Math.floor(totalMins / 60) % 24;
    const m = totalMins % 60;
    const suffix = h24 >= 12 ? "PM" : "AM";
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
  }

  function getKolkataNow() {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: CFG.timezone || "Asia/Kolkata",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    });
    const parts = formatter.formatToParts(new Date());
    const map = {};
    parts.forEach((p) => {
      map[p.type] = p.value;
    });
    const weekdayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    const hour = parseInt(map.hour, 10) % 24;
    const minute = parseInt(map.minute, 10) || 0;
    return {
      dayIndex: weekdayMap[map.weekday] !== undefined ? weekdayMap[map.weekday] : new Date().getDay(),
      minutes: hour * 60 + minute
    };
  }

  function computeOpenStatus() {
    const hoursList = Array.isArray(CFG.hours) ? CFG.hours : [];
    const now = getKolkataNow();
    const todayEntry = hoursList.find((h) => h.dayIndex === now.dayIndex);

    if (!todayEntry) {
      return { isOpen: false, text: CFG.hoursSummary || "Hours unavailable", dayIndex: now.dayIndex };
    }

    const openMins = parseHHMM(todayEntry.open24);
    const closeMins = parseHHMM(todayEntry.close24);

    if (!todayEntry.closed && now.minutes >= openMins && now.minutes < closeMins) {
      return {
        isOpen: true,
        text: `Open now · closes ${formatMinutes12h(closeMins)}`,
        dayIndex: now.dayIndex
      };
    }

    // Closed right now: check if opening later today, else find next open day
    if (!todayEntry.closed && now.minutes < openMins) {
      return {
        isOpen: false,
        text: `Closed · opens today ${formatMinutes12h(openMins)}`,
        dayIndex: now.dayIndex
      };
    }

    for (let offset = 1; offset <= 7; offset += 1) {
      const nextDayIndex = (now.dayIndex + offset) % 7;
      const nextEntry = hoursList.find((h) => h.dayIndex === nextDayIndex);
      if (nextEntry && !nextEntry.closed) {
        const dayWord = offset === 1 ? "tomorrow" : nextEntry.short;
        return {
          isOpen: false,
          text: `Closed · opens ${dayWord} ${formatMinutes12h(parseHHMM(nextEntry.open24))}`,
          dayIndex: now.dayIndex
        };
      }
    }

    return { isOpen: false, text: "Closed today", dayIndex: now.dayIndex };
  }

  function updateLiveHoursUI() {
    const status = computeOpenStatus();
    document.querySelectorAll("[data-live-status]").forEach((pill) => {
      pill.textContent = status.text;
      pill.classList.toggle("is-open", status.isOpen);
      pill.classList.toggle("is-closed", !status.isOpen);
    });

    const tbody = document.getElementById("hours-table-body");
    if (tbody && Array.isArray(CFG.hours)) {
      tbody.innerHTML = "";
      CFG.hours.forEach((row) => {
        const tr = document.createElement("tr");
        const isToday = row.dayIndex === status.dayIndex;
        if (isToday) tr.className = "is-today";

        const th = document.createElement("th");
        th.scope = "row";
        th.textContent = isToday ? `${row.day} (Today)` : row.day;

        const td = document.createElement("td");
        td.className = "hours-time";
        td.textContent = row.closed ? "Closed" : row.display;

        tr.appendChild(th);
        tr.appendChild(td);
        tbody.appendChild(tr);
      });
    }
  }

  /* ==========================================================================
   * 4. PRELOADER (<= 1s) & ONE-TIME NEON FLICKER
   * ======================================================================== */
  function runPreloaderAndFlicker() {
    const preloader = document.getElementById("preloader");
    const heroMarathi = document.querySelector(".neon-flicker");
    const skipped = document.documentElement.classList.contains("skip-preloader");

    const triggerFlicker = () => {
      if (!heroMarathi || prefersReducedMotion()) return;
      heroMarathi.classList.add("is-flickering");
    };

    if (skipped || !preloader || prefersReducedMotion()) {
      if (preloader) preloader.remove();
      triggerFlicker();
      return;
    }

    // Keep total splash duration comfortably under 1 second (680ms)
    window.setTimeout(() => {
      preloader.classList.add("is-done");
      try {
        sessionStorage.setItem("sec_preloader_seen", "1");
      } catch (e) {}
      triggerFlicker();
      window.setTimeout(() => preloader.remove(), 450);
    }, 680);
  }

  /* ==========================================================================
   * 5. HASH-BASED TABS, VIEW TRANSITIONS & INDICATOR
   * ======================================================================== */
  let activeTab = "home";
  let mapLoaded = false;
  let reviewsInitialized = false;

  function parseTabFromHash() {
    const raw = (window.location.hash || "#home").replace(/^#/, "").toLowerCase();
    return VALID_TABS.includes(raw) ? raw : "home";
  }

  function updateDesktopIndicator() {
    const indicator = document.getElementById("desktop-nav-indicator");
    const activeBtn = document.querySelector(`.desktop-nav .nav-tab[data-tab="${activeTab}"]`);
    if (!indicator || !activeBtn) return;

    // Position sliding underline cleanly beneath the active desktop tab
    const w = activeBtn.offsetWidth;
    const x = activeBtn.offsetLeft;
    if (w > 0) {
      indicator.style.width = `${w}px`;
      indicator.style.transform = `translateX(${x}px)`;
    }
  }

  function applyTabSwitchDOM(nextTab, moveFocus) {
    activeTab = nextTab;

    // Sync desktop & mobile tab button ARIA attributes
    document.querySelectorAll('[role="tab"][data-tab]').forEach((btn) => {
      const selected = btn.getAttribute("data-tab") === nextTab;
      btn.classList.toggle("is-active", selected);
      btn.setAttribute("aria-selected", selected ? "true" : "false");
      btn.setAttribute("tabindex", selected ? "0" : "-1");
    });

    // Show only active panel; keep all panels in DOM for search crawlers
    document.querySelectorAll('[role="tabpanel"][data-panel]').forEach((panel) => {
      const isMatch = panel.getAttribute("data-panel") === nextTab;
      panel.classList.toggle("is-active", isMatch);
      panel.hidden = !isMatch;
    });

    updateDesktopIndicator();
    updateMobileOrderBarVisibility();
    syncSteamState();

    // Trigger LED border draw & scroll reveal on newly revealed tab
    const activePanel = document.getElementById(`panel-${nextTab}`);
    if (activePanel) {
      activePanel.querySelectorAll(".led-frame").forEach((frame) => frame.classList.add("is-traced"));
      activePanel.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-revealed"));
      if (nextTab === "menu") {
        window.requestAnimationFrame(updateDietToggleSlider);
      }
    }

    if (nextTab === "contact" && !mapLoaded) {
      initContactMap();
    }
    if (nextTab === "reviews" && !reviewsInitialized) {
      initReviewsTab();
    }

    window.scrollTo({ top: 0, behavior: "auto" });

    if (moveFocus && activePanel) {
      const heading = activePanel.querySelector("[data-panel-heading]");
      if (heading) {
        heading.focus({ preventScroll: true });
      }
    }
  }

  function switchTab(nextTab, options = {}) {
    const target = VALID_TABS.includes(nextTab) ? nextTab : "home";
    const { updateHash = true, moveFocus = true } = options;

    if (target === activeTab && !options.force) {
      if (moveFocus) {
        const heading = document.querySelector(`#panel-${target} [data-panel-heading]`);
        if (heading) heading.focus({ preventScroll: true });
      }
      return;
    }

    if (updateHash && window.location.hash !== `#${target}`) {
      history.pushState(null, "", `#${target}`);
    }

    const doSwitch = () => applyTabSwitchDOM(target, moveFocus);

    // Use native View Transitions API when supported & motion allowed
    if (typeof document.startViewTransition === "function" && !prefersReducedMotion()) {
      document.startViewTransition(doSwitch);
    } else {
      doSwitch();
    }
  }

  function setupTabNavigation() {
    document.addEventListener("click", (e) => {
      const tabTrigger = e.target.closest("[data-tab], [data-nav-tab]");
      if (!tabTrigger) return;
      const targetTab = tabTrigger.getAttribute("data-tab") || tabTrigger.getAttribute("data-nav-tab");
      if (!targetTab) return;
      if (tabTrigger.tagName === "A") e.preventDefault();
      switchTab(targetTab, { updateHash: true, moveFocus: true });
    });

    // Keyboard Left/Right/Home/End navigation inside tablists
    document.querySelectorAll('[role="tablist"]').forEach((tablist) => {
      tablist.addEventListener("keydown", (e) => {
        const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
        const idx = tabs.indexOf(document.activeElement);
        if (idx === -1) return;

        let nextIdx = null;
        if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
        else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
        else if (e.key === "Home") nextIdx = 0;
        else if (e.key === "End") nextIdx = tabs.length - 1;

        if (nextIdx !== null) {
          e.preventDefault();
          const nextBtn = tabs[nextIdx];
          nextBtn.focus();
          switchTab(nextBtn.getAttribute("data-tab"), { updateHash: true, moveFocus: false });
        }
      });
    });

    // Support browser back/forward and manual hash links
    window.addEventListener("hashchange", () => {
      switchTab(parseTabFromHash(), { updateHash: false, moveFocus: true });
    });

    window.addEventListener("resize", () => {
      updateDesktopIndicator();
      updateDietToggleSlider();
    });

    // Re-align sliding underline once web fonts finish loading
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(updateDesktopIndicator);
    }

    // Initial route from URL hash
    applyTabSwitchDOM(parseTabFromHash(), false);
  }

  /* ==========================================================================
   * 6. LIGHTWEIGHT CANVAS STEAM PARTICLES (Pauses off-screen / hidden tabs)
   * ======================================================================== */
  let steamRAF = null;
  let heroInView = true;

  function setupSteamCanvas() {
    const canvas = document.getElementById("steam-canvas");
    const heroStage = document.getElementById("hero-stage");
    if (!canvas || !heroStage) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const particles = [];
    const COUNT = 20;

    function resizeCanvas() {
      const rect = heroStage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function spawnParticle(randomY) {
      const w = heroStage.clientWidth || 360;
      const h = heroStage.clientHeight || 540;
      return {
        x: w * (0.12 + Math.random() * 0.76),
        y: randomY ? h * (0.25 + Math.random() * 0.7) : h * (0.78 + Math.random() * 0.2),
        vy: 0.35 + Math.random() * 0.55,
        vx: (Math.random() - 0.5) * 0.3,
        r: 12 + Math.random() * 24,
        alpha: 0.04 + Math.random() * 0.09,
        phase: Math.random() * Math.PI * 2
      };
    }

    for (let i = 0; i < COUNT; i += 1) {
      particles.push(spawnParticle(true));
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          heroInView = entries[0] ? entries[0].isIntersecting : false;
          syncSteamState();
        },
        { threshold: 0.05 }
      );
      obs.observe(heroStage);
    }

    document.addEventListener("visibilitychange", syncSteamState);

    function drawFrame() {
      if (prefersReducedMotion() || document.hidden || activeTab !== "home" || !heroInView) {
        steamRAF = null;
        return;
      }
      const w = heroStage.clientWidth || 360;
      const h = heroStage.clientHeight || 540;
      ctx.clearRect(0, 0, w, h);

      particles.forEach((p, idx) => {
        p.phase += 0.018;
        p.y -= p.vy;
        p.x += p.vx + Math.sin(p.phase) * 0.25;

        const lifeRatio = Math.max(0, Math.min(1, p.y / h));
        const fade = p.alpha * Math.sin(lifeRatio * Math.PI);

        const grad = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, p.r);
        grad.addColorStop(0, `rgba(255, 232, 176, ${fade})`);
        grad.addColorStop(1, "rgba(255, 232, 176, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        if (p.y < -p.r) {
          particles[idx] = spawnParticle(false);
        }
      });

      steamRAF = window.requestAnimationFrame(drawFrame);
    }

    window.__startSteamLoop = function () {
      if (!steamRAF && !prefersReducedMotion() && !document.hidden && activeTab === "home" && heroInView) {
        steamRAF = window.requestAnimationFrame(drawFrame);
      }
    };

    window.__stopSteamLoop = function () {
      if (steamRAF) {
        window.cancelAnimationFrame(steamRAF);
        steamRAF = null;
      }
    };

    syncSteamState();
  }

  function syncSteamState() {
    if (prefersReducedMotion() || document.hidden || activeTab !== "home" || !heroInView) {
      if (window.__stopSteamLoop) window.__stopSteamLoop();
    } else if (window.__startSteamLoop) {
      window.__startSteamLoop();
    }
  }

  /* ==========================================================================
   * 7. HERO DISH SPOTLIGHT & DIRECT-ORDER POPULAR DISHES ROW
   * ======================================================================== */
  function renderHeroDishSpotlight() {
    const slot = document.getElementById("hero-dish-spotlight");
    if (!slot) return;
    const featured = MENU_ITEMS.find((item) => item.topPick && item.img) || MENU_ITEMS[0];
    if (!featured) {
      slot.hidden = true;
      return;
    }

    slot.innerHTML = "";
    if (featured.img) {
      const thumb = document.createElement("img");
      thumb.className = "spotlight-thumb";
      thumb.src = featured.img;
      thumb.alt = featured.name;
      thumb.width = 124;
      thumb.height = 96;
      thumb.decoding = "async";
      slot.appendChild(thumb);
    }

    const info = document.createElement("div");
    info.className = "spotlight-info";

    const title = document.createElement("div");
    title.className = "spotlight-title";
    title.appendChild(createDietMark(featured.type, true));
    const nameSpan = document.createElement("span");
    nameSpan.textContent = featured.name;
    title.appendChild(nameSpan);

    const price = document.createElement("p");
    price.className = "spotlight-price";
    price.textContent = featured.prices.half !== null
      ? `Half ${formatINR(featured.prices.half)} · Full ${formatINR(featured.prices.full)}`
      : formatINR(featured.prices.full);

    info.appendChild(title);
    info.appendChild(price);

    const cta = document.createElement("span");
    cta.className = "spotlight-cta";
    cta.textContent = "Top Pick →";

    slot.appendChild(info);
    slot.appendChild(cta);
  }

  function renderHomePopularRow() {
    const row = document.getElementById("home-popular-row");
    if (!row) return;

    const popular = MENU_ITEMS.filter((item) => item.popular).slice(0, 8);
    row.innerHTML = "";

    popular.forEach((item) => {
      const card = document.createElement("article");
      card.className = "popular-card";
      card.setAttribute("data-dish-id", item.id);

      let currentPortion = getDefaultPortion(item);

      const media = document.createElement("div");
      media.className = "popular-card-media";
      if (item.img) {
        const img = document.createElement("img");
        img.src = item.img;
        img.alt = item.name;
        img.width = 480;
        img.height = 360;
        img.loading = "lazy";
        img.decoding = "async";
        img.addEventListener("error", () => img.replaceWith(createFallbackArt(item.name)));
        media.appendChild(img);
      } else {
        media.appendChild(createFallbackArt(item.name));
      }

      const body = document.createElement("div");
      body.className = "popular-card-body";

      const top = document.createElement("div");
      top.className = "popular-card-top";

      const title = document.createElement("h3");
      title.className = "popular-card-title";
      title.textContent = item.name;

      top.appendChild(title);
      top.appendChild(createDietMark(item.type, true));

      const desc = document.createElement("p");
      desc.className = "popular-card-desc";
      desc.textContent = item.description;

      const foot = document.createElement("div");
      foot.className = "popular-card-foot";

      const priceGroup = document.createElement("div");
      priceGroup.className = "portion-price-group";

      const price = document.createElement("span");
      price.className = "popular-card-price";
      price.textContent = formatINR(item.prices[currentPortion]);

      function refreshPopularAction() {
        const oldSlot = foot.querySelector(".dish-action-slot");
        const newSlot = buildDishActionControl(item, currentPortion, syncAllDishCards);
        if (oldSlot) oldSlot.replaceWith(newSlot);
        else foot.appendChild(newSlot);
      }

      if (item.prices.half !== null) {
        const toggle = document.createElement("div");
        toggle.className = "portion-toggle";
        toggle.setAttribute("role", "group");
        toggle.setAttribute("aria-label", `Portion size for ${item.name}`);

        ["half", "full"].forEach((pKey) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = `portion-btn${currentPortion === pKey ? " is-active" : ""}`;
          btn.textContent = pKey === "half" ? "H" : "F";
          btn.title = pKey === "half" ? "Half portion" : "Full portion";
          btn.setAttribute("aria-pressed", currentPortion === pKey ? "true" : "false");
          btn.addEventListener("click", () => {
            currentPortion = pKey;
            selectedPortions.set(item.id, pKey);
            toggle.querySelectorAll(".portion-btn").forEach((b) => {
              const active = b === btn;
              b.classList.toggle("is-active", active);
              b.setAttribute("aria-pressed", active ? "true" : "false");
            });
            price.textContent = formatINR(item.prices[currentPortion]);
            refreshPopularAction();
          });
          toggle.appendChild(btn);
        });
        priceGroup.appendChild(toggle);
      }

      priceGroup.appendChild(price);
      foot.appendChild(priceGroup);
      refreshPopularAction();

      body.appendChild(top);
      body.appendChild(desc);
      body.appendChild(createSpiceMeter(item.spice));
      body.appendChild(foot);

      card.appendChild(media);
      card.appendChild(body);
      row.appendChild(card);
    });
  }

  /* ==========================================================================
   * 8. MENU TAB: DATA-DRIVEN CARDS, TOP PICKS, FILTERS, SEARCH & SCROLL-SPY
   * ======================================================================== */
  const filterState = {
    diet: "all",
    search: ""
  };

  // Track which portion ("half" or "full") is currently toggled on each card
  const selectedPortions = new Map();

  // Order map keyed by "${dishId}::${portion}" so Half & Full stay separate lines
  const orderLines = new Map();

  let scrollSpyObserver = null;
  let searchDebounceTimer = null;

  function getOrderedCategories() {
    const catMap = new Map();
    MENU_CATEGORIES.forEach((c) => catMap.set(c.id, c));

    // Automatically support any extra category someone adds in menu-data.js
    MENU_ITEMS.forEach((item) => {
      if (!catMap.has(item.category)) {
        catMap.set(item.category, {
          id: item.category,
          title: item.category,
          subtitle: "",
          img: null
        });
      }
    });

    return Array.from(catMap.values());
  }

  function getDefaultPortion(item) {
    if (selectedPortions.has(item.id)) return selectedPortions.get(item.id);
    const initial = item.prices.half !== null ? "half" : "full";
    selectedPortions.set(item.id, initial);
    return initial;
  }

  function getLineKey(dishId, portion) {
    return `${dishId}::${portion}`;
  }

  function getLineQty(dishId, portion) {
    const entry = orderLines.get(getLineKey(dishId, portion));
    return entry ? entry.qty : 0;
  }

  function matchesFilters(item) {
    if (filterState.diet !== "all" && item.type !== filterState.diet) {
      return false;
    }
    if (filterState.search) {
      const q = filterState.search.toLowerCase();
      const hay = `${item.name} ${item.category} ${item.description}`.toLowerCase();
      return hay.includes(q);
    }
    return true;
  }

  function attachCardTilt(card) {
    if (!isFinePointer() || prefersReducedMotion()) return;
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * 5;
      const ry = (px - 0.5) * 5;
      card.style.setProperty("--mx", `${Math.round(px * 100)}%`);
      card.style.setProperty("--my", `${Math.round(py * 100)}%`);
      card.style.transform = `perspective(760px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  }

  function buildDishActionControl(item, portion, onAfterChange) {
    const slot = document.createElement("div");
    slot.className = "dish-action-slot";

    const qty = getLineQty(item.id, portion);

    if (qty === 0) {
      const addBtn = document.createElement("button");
      addBtn.type = "button";
      addBtn.className = "btn-add-dish ripple-btn";
      addBtn.textContent = "Add";
      addBtn.setAttribute("aria-label", `Add ${item.name} (${portion}) to order`);
      addBtn.addEventListener("click", (e) => {
        changeOrderQty(item, portion, 1, e.currentTarget);
        if (onAfterChange) onAfterChange();
      });
      slot.appendChild(addBtn);
    } else {
      const stepper = document.createElement("div");
      stepper.className = "qty-stepper";

      const minusBtn = document.createElement("button");
      minusBtn.type = "button";
      minusBtn.className = "qty-btn";
      minusBtn.textContent = "−";
      minusBtn.setAttribute("aria-label", `Decrease ${item.name} (${portion}) quantity`);
      minusBtn.addEventListener("click", () => {
        changeOrderQty(item, portion, -1);
        if (onAfterChange) onAfterChange();
      });

      const val = document.createElement("span");
      val.className = "qty-value";
      val.textContent = String(qty);

      const plusBtn = document.createElement("button");
      plusBtn.type = "button";
      plusBtn.className = "qty-btn";
      plusBtn.textContent = "+";
      plusBtn.setAttribute("aria-label", `Increase ${item.name} (${portion}) quantity`);
      plusBtn.addEventListener("click", (e) => {
        changeOrderQty(item, portion, 1, e.currentTarget);
        if (onAfterChange) onAfterChange();
      });

      stepper.appendChild(minusBtn);
      stepper.appendChild(val);
      stepper.appendChild(plusBtn);
      slot.appendChild(stepper);
    }

    return slot;
  }

  function createDishCard(item, featuredMode) {
    const card = document.createElement("article");
    card.className = `dish-card is-entering${featuredMode ? " dish-card--featured" : ""}`;
    card.setAttribute("data-dish-id", item.id);
    card.tabIndex = -1;

    let currentPortion = getDefaultPortion(item);

    const priceEl = document.createElement("span");
    priceEl.className = "dish-price";
    priceEl.textContent = formatINR(item.prices[currentPortion]);

    let controlsRow = document.createElement("div");
    controlsRow.className = "dish-controls-row";

    const portionPriceGroup = document.createElement("div");
    portionPriceGroup.className = "portion-price-group";

    if (item.prices.half !== null) {
      const toggle = document.createElement("div");
      toggle.className = "portion-toggle";
      toggle.setAttribute("role", "group");
      toggle.setAttribute("aria-label", `Portion size for ${item.name}`);

      ["half", "full"].forEach((pKey) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `portion-btn${currentPortion === pKey ? " is-active" : ""}`;
        btn.textContent = pKey === "half" ? "Half" : "Full";
        btn.setAttribute("aria-pressed", currentPortion === pKey ? "true" : "false");
        btn.addEventListener("click", () => {
          currentPortion = pKey;
          selectedPortions.set(item.id, pKey);
          toggle.querySelectorAll(".portion-btn").forEach((b) => {
            const active = b === btn;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-pressed", active ? "true" : "false");
          });
          priceEl.textContent = formatINR(item.prices[currentPortion]);
          refreshActionSlot();
        });
        toggle.appendChild(btn);
      });
      portionPriceGroup.appendChild(toggle);
    } else {
      const tag = document.createElement("span");
      tag.className = "portion-single-tag";
      tag.textContent = "Plate";
      portionPriceGroup.appendChild(tag);
    }

    portionPriceGroup.appendChild(priceEl);
    controlsRow.appendChild(portionPriceGroup);

    function refreshActionSlot() {
      const oldSlot = controlsRow.querySelector(".dish-action-slot");
      const newSlot = buildDishActionControl(item, currentPortion, syncAllDishCards);
      if (oldSlot) {
        oldSlot.replaceWith(newSlot);
      } else {
        controlsRow.appendChild(newSlot);
      }
    }
    refreshActionSlot();

    if (featuredMode) {
      const media = document.createElement("div");
      media.className = "dish-featured-media";
      if (item.img) {
        const img = document.createElement("img");
        img.src = item.img;
        img.alt = item.name;
        img.width = 720;
        img.height = 540;
        img.loading = "lazy";
        img.decoding = "async";
        img.addEventListener("error", () => img.replaceWith(createFallbackArt(item.name)));
        media.appendChild(img);
      } else {
        media.appendChild(createFallbackArt(item.name));
      }

      const tag = document.createElement("span");
      tag.className = "dish-featured-tag";
      tag.textContent = item.type === "veg" ? "Pure Veg Pick" : "House Special";
      media.appendChild(tag);

      const inner = document.createElement("div");
      inner.className = "dish-card-inner";

      const titleLine = document.createElement("div");
      titleLine.className = "dish-title-line";
      titleLine.appendChild(createDietMark(item.type, false));
      const h4 = document.createElement("h4");
      h4.className = "dish-name";
      h4.textContent = item.name;
      titleLine.appendChild(h4);

      const desc = document.createElement("p");
      desc.className = "dish-desc";
      desc.textContent = item.description;

      inner.appendChild(titleLine);
      inner.appendChild(desc);
      inner.appendChild(createSpiceMeter(item.spice));
      inner.appendChild(controlsRow);

      card.appendChild(media);
      card.appendChild(inner);
    } else {
      const main = document.createElement("div");
      main.className = "dish-card-main";

      const info = document.createElement("div");
      info.className = "dish-card-info";

      const titleLine = document.createElement("div");
      titleLine.className = "dish-title-line";
      titleLine.appendChild(createDietMark(item.type, false));
      const h4 = document.createElement("h4");
      h4.className = "dish-name";
      h4.textContent = item.name;
      titleLine.appendChild(h4);

      const desc = document.createElement("p");
      desc.className = "dish-desc";
      desc.textContent = item.description;

      info.appendChild(titleLine);
      info.appendChild(desc);
      info.appendChild(createSpiceMeter(item.spice));
      main.appendChild(info);

      // Show a clean thumbnail ONLY when dish.img is set (no empty boxes for text-only items)
      if (item.img) {
        const thumb = document.createElement("div");
        thumb.className = "dish-thumb";
        const img = document.createElement("img");
        img.src = item.img;
        img.alt = item.name;
        img.width = 160;
        img.height = 160;
        img.loading = "lazy";
        img.decoding = "async";
        img.addEventListener("error", () => thumb.replaceWith(createFallbackArt(item.name)));
        thumb.appendChild(img);
        main.appendChild(thumb);
      }

      card.appendChild(main);
      card.appendChild(controlsRow);
    }

    attachCardTilt(card);
    return card;
  }

  /**
   * Re-syncs all visible Add/Stepper slots whenever quantities change from either
   * the Order Summary panel OR a dish card (so Top Picks & regular sections stay synced).
   */
  function syncAllDishCards() {
    document.querySelectorAll("[data-dish-id]").forEach((card) => {
      const id = card.getAttribute("data-dish-id");
      const item = MENU_ITEMS.find((d) => d.id === id);
      if (!item) return;
      const portion = getDefaultPortion(item);

      // Sync portion toggle buttons and displayed price across Home Popular & Menu cards
      const priceEl = card.querySelector(".dish-price, .popular-card-price");
      if (priceEl) {
        priceEl.textContent = formatINR(item.prices[portion]);
      }
      const pBtns = card.querySelectorAll(".portion-btn");
      if (pBtns.length === 2) {
        pBtns.forEach((b, idx) => {
          const isMatch = (idx === 0 && portion === "half") || (idx === 1 && portion === "full");
          b.classList.toggle("is-active", isMatch);
          b.setAttribute("aria-pressed", isMatch ? "true" : "false");
        });
      }

      const oldSlot = card.querySelector(".dish-action-slot");
      if (oldSlot) {
        oldSlot.replaceWith(buildDishActionControl(item, portion, syncAllDishCards));
      }
    });
  }

  function slugify(str) {
    return String(str).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  function renderMenu() {
    const topPicksSec = document.getElementById("menu-top-picks-section");
    const topPicksGrid = document.getElementById("top-picks-grid");
    const catRoot = document.getElementById("menu-categories-root");
    const chipsRoot = document.getElementById("category-chips");
    const emptyState = document.getElementById("menu-empty-state");
    if (!topPicksGrid || !catRoot || !chipsRoot) return;

    // 1. Render Top Picks (3-4 signature dishes with photos)
    const topPicks = MENU_ITEMS.filter((item) => item.topPick && matchesFilters(item));
    topPicksGrid.innerHTML = "";
    if (topPicks.length > 0) {
      topPicksSec.hidden = false;
      topPicks.forEach((dish) => topPicksGrid.appendChild(createDishCard(dish, true)));
    } else {
      topPicksSec.hidden = true;
    }

    // 2. Render All Category Sections
    const categories = getOrderedCategories();
    catRoot.innerHTML = "";
    chipsRoot.innerHTML = "";

    const spyTargets = [];
    if (!topPicksSec.hidden) {
      chipsRoot.appendChild(createCategoryChip("menu-top-picks-section", "Top Picks", true));
      spyTargets.push(topPicksSec);
    }

    let visibleDishCount = topPicks.length;

    categories.forEach((cat) => {
      const dishes = MENU_ITEMS.filter((d) => d.category === cat.id && matchesFilters(d));
      if (dishes.length === 0) return;

      visibleDishCount += dishes.length;

      const secId = `cat-${slugify(cat.id)}`;
      const section = document.createElement("section");
      section.id = secId;
      section.className = "menu-category-section";
      section.setAttribute("aria-labelledby", `${secId}-title`);

      const banner = document.createElement("div");
      banner.className = `category-banner${cat.img ? " has-photo" : ""}`;

      const bannerInfo = document.createElement("div");
      const title = document.createElement("h3");
      title.id = `${secId}-title`;
      title.className = "category-banner-title";
      title.textContent = cat.title;

      const countPill = document.createElement("span");
      countPill.className = "category-count-pill";
      countPill.textContent = `${dishes.length}`;
      title.appendChild(countPill);
      bannerInfo.appendChild(title);

      if (cat.subtitle) {
        const sub = document.createElement("p");
        sub.className = "category-banner-sub";
        sub.textContent = cat.subtitle;
        bannerInfo.appendChild(sub);
      }
      banner.appendChild(bannerInfo);

      if (cat.img) {
        const photoBox = document.createElement("div");
        photoBox.className = "category-banner-photo";
        const img = document.createElement("img");
        img.src = cat.img;
        img.alt = "";
        img.width = 224;
        img.height = 152;
        img.loading = "lazy";
        img.decoding = "async";
        img.addEventListener("error", () => photoBox.remove());
        photoBox.appendChild(img);
        banner.appendChild(photoBox);
      }

      const grid = document.createElement("div");
      grid.className = "dishes-grid";
      dishes.forEach((dish) => grid.appendChild(createDishCard(dish, false)));

      section.appendChild(banner);
      section.appendChild(grid);
      catRoot.appendChild(section);

      chipsRoot.appendChild(createCategoryChip(secId, cat.title, spyTargets.length === 0));
      spyTargets.push(section);
    });

    if (emptyState) {
      emptyState.hidden = visibleDishCount > 0;
    }

    setupCategoryScrollSpy(spyTargets);
  }

  function createCategoryChip(targetId, label, isActive) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `category-chip${isActive ? " is-active" : ""}`;
    btn.setAttribute("data-target-section", targetId);
    btn.textContent = label;
    btn.addEventListener("click", () => {
      const target = document.getElementById(targetId);
      if (!target) return;
      setActiveChip(targetId);
      target.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start"
      });
    });
    return btn;
  }

  function setActiveChip(targetId) {
    const chips = document.querySelectorAll("#category-chips .category-chip");
    chips.forEach((chip) => {
      const active = chip.getAttribute("data-target-section") === targetId;
      chip.classList.toggle("is-active", active);
      if (active) {
        chip.scrollIntoView({ behavior: "auto", inline: "nearest", block: "nearest" });
      }
    });
  }

  function setupCategoryScrollSpy(sections) {
    if (scrollSpyObserver) scrollSpyObserver.disconnect();
    if (!("IntersectionObserver" in window) || sections.length === 0) return;

    scrollSpyObserver = new IntersectionObserver(
      (entries) => {
        if (activeTab !== "menu") return;
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveChip(visible[0].target.id);
        }
      },
      { rootMargin: "-22% 0px -60% 0px", threshold: 0.01 }
    );

    sections.forEach((sec) => scrollSpyObserver.observe(sec));
  }

  function updateDietToggleSlider() {
    const group = document.getElementById("diet-toggle");
    if (!group) return;
    group.setAttribute("data-active-diet", filterState.diet);
  }

  function setupMenuControls() {
    const dietGroup = document.getElementById("diet-toggle");
    const searchInput = document.getElementById("menu-search");
    const clearBtn = document.getElementById("menu-search-clear");
    const resetBtn = document.getElementById("reset-menu-filters");

    if (dietGroup) {
      dietGroup.addEventListener("click", (e) => {
        const btn = e.target.closest(".diet-btn");
        if (!btn) return;
        filterState.diet = btn.getAttribute("data-diet") || "all";
        dietGroup.querySelectorAll(".diet-btn").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
        updateDietToggleSlider();
        renderMenu();
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        const val = searchInput.value.trim();
        if (clearBtn) clearBtn.hidden = val.length === 0;
        window.clearTimeout(searchDebounceTimer);
        searchDebounceTimer = window.setTimeout(() => {
          filterState.search = val;
          renderMenu();
        }, 180);
      });
    }

    if (clearBtn && searchInput) {
      clearBtn.addEventListener("click", () => {
        searchInput.value = "";
        clearBtn.hidden = true;
        filterState.search = "";
        renderMenu();
        searchInput.focus();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        filterState.diet = "all";
        filterState.search = "";
        if (searchInput) searchInput.value = "";
        if (clearBtn) clearBtn.hidden = true;
        if (dietGroup) {
          dietGroup.querySelectorAll(".diet-btn").forEach((b) => {
            const active = b.getAttribute("data-diet") === "all";
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-pressed", active ? "true" : "false");
          });
          updateDietToggleSlider();
        }
        renderMenu();
      });
    }
  }

  /* ==========================================================================
   * 9. ORDER ESTIMATOR: LINES, COUNT-UP TOTAL, FLY-TO-CART & BOTTOM SHEET
   * ======================================================================== */
  let lastAnimatedTotal = 0;
  let totalAnimRAF = null;
  let clearConfirmTimer = null;

  function launchFlyDot(sourceEl) {
    if (!sourceEl || prefersReducedMotion()) return;
    const isMobileLayout = window.innerWidth < 1024;
    const targetEl = isMobileLayout
      ? document.getElementById("mobile-order-trigger")
      : (activeTab === "menu"
          ? document.getElementById("desktop-order-badge")
          : document.getElementById("header-order-pill"));
    if (!targetEl) return;

    const srcRect = sourceEl.getBoundingClientRect();
    const dstRect = targetEl.getBoundingClientRect();
    if (dstRect.width === 0 && dstRect.height === 0) return;

    const dot = document.createElement("span");
    dot.className = "fly-dot";
    const startX = srcRect.left + srcRect.width / 2 - 6;
    const startY = srcRect.top + srcRect.height / 2 - 6;
    const dx = dstRect.left + dstRect.width / 2 - startX - 6;
    const dy = dstRect.top + dstRect.height / 2 - startY - 6;

    dot.style.left = `${startX}px`;
    dot.style.top = `${startY}px`;
    document.body.appendChild(dot);

    window.requestAnimationFrame(() => {
      dot.style.transform = `translate(${dx}px, ${dy}px) scale(0.55)`;
      dot.style.opacity = "0.25";
    });

    window.setTimeout(() => dot.remove(), 520);
  }

  function animateTotalValue(targetTotal) {
    const targets = [
      document.getElementById("desktop-grand-total"),
      document.getElementById("mobile-order-bar-total"),
      document.getElementById("mobile-grand-total")
    ].filter(Boolean);

    if (prefersReducedMotion()) {
      lastAnimatedTotal = targetTotal;
      targets.forEach((el) => {
        el.textContent = formatINR(targetTotal);
      });
      return;
    }

    if (totalAnimRAF) window.cancelAnimationFrame(totalAnimRAF);
    const startVal = lastAnimatedTotal;
    const startTime = performance.now();
    const duration = 280;

    function tick(now) {
      const p = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const current = Math.round(startVal + (targetTotal - startVal) * eased);
      targets.forEach((el) => {
        el.textContent = formatINR(current);
      });
      if (p < 1) {
        totalAnimRAF = window.requestAnimationFrame(tick);
      } else {
        lastAnimatedTotal = targetTotal;
        totalAnimRAF = null;
      }
    }

    totalAnimRAF = window.requestAnimationFrame(tick);
  }

  function changeOrderQty(item, portion, delta, sourceBtn) {
    const key = getLineKey(item.id, portion);
    const existing = orderLines.get(key);
    const unitPrice = item.prices[portion];

    if (!existing && delta > 0) {
      orderLines.set(key, {
        key,
        item,
        portion,
        unitPrice,
        qty: delta
      });
    } else if (existing) {
      const nextQty = existing.qty + delta;
      if (nextQty <= 0) {
        orderLines.delete(key);
      } else {
        existing.qty = nextQty;
      }
    }

    if (delta > 0 && sourceBtn) {
      launchFlyDot(sourceBtn);
    }

    resetClearConfirmState();
    renderOrderSummary();
    syncAllDishCards();
  }

  function computeOrderTotals() {
    let totalCount = 0;
    let totalAmount = 0;
    orderLines.forEach((line) => {
      totalCount += line.qty;
      totalAmount += line.unitPrice * line.qty;
    });
    return { totalCount, totalAmount };
  }

  function populateOrderLinesContainer(container) {
    if (!container) return;
    container.innerHTML = "";

    if (orderLines.size === 0) {
      const empty = document.createElement("div");
      empty.className = "order-empty-state";
      empty.innerHTML =
        '<svg viewBox="0 0 48 48" width="42" height="42" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">' +
        '<path d="M16 14c0-2 2-2.5 2-4.5"/><path d="M24 12c0-2.5 2-3 2-5.5"/><path d="M32 14c0-2 2-2.5 2-4.5"/>' +
        '<path d="M8 22h32c0 9.5-7 16-16 16S8 31.5 8 22Z"/><path d="M5 20l4 2"/><path d="M43 20l-4 2"/></svg>' +
        '<p>Pick dishes from the menu to calculate your counter order total.</p>';
      container.appendChild(empty);
      return;
    }

    orderLines.forEach((line) => {
      const row = document.createElement("div");
      row.className = "order-line";

      const meta = document.createElement("div");
      meta.className = "order-line-meta";

      const titleRow = document.createElement("div");
      titleRow.className = "order-line-title";
      titleRow.appendChild(createDietMark(line.item.type, true));
      const nameSpan = document.createElement("span");
      nameSpan.textContent = line.item.name;
      titleRow.appendChild(nameSpan);

      const sub = document.createElement("p");
      sub.className = "order-line-sub";
      const portionLabel = line.item.prices.half !== null
        ? (line.portion === "half" ? "Half" : "Full")
        : "Plate";
      sub.textContent = `${portionLabel} · ${formatINR(line.unitPrice)} each`;

      meta.appendChild(titleRow);
      meta.appendChild(sub);

      const controls = document.createElement("div");
      controls.className = "order-line-controls";

      const stepper = document.createElement("div");
      stepper.className = "qty-stepper qty-stepper--sm";

      const minus = document.createElement("button");
      minus.type = "button";
      minus.className = "qty-btn";
      minus.textContent = "−";
      minus.setAttribute("aria-label", `Remove one ${line.item.name} ${portionLabel}`);
      minus.addEventListener("click", () => changeOrderQty(line.item, line.portion, -1));

      const qtyText = document.createElement("span");
      qtyText.className = "qty-value";
      qtyText.textContent = String(line.qty);

      const plus = document.createElement("button");
      plus.type = "button";
      plus.className = "qty-btn";
      plus.textContent = "+";
      plus.setAttribute("aria-label", `Add one ${line.item.name} ${portionLabel}`);
      plus.addEventListener("click", () => changeOrderQty(line.item, line.portion, 1));

      stepper.appendChild(minus);
      stepper.appendChild(qtyText);
      stepper.appendChild(plus);

      const lineTotal = document.createElement("span");
      lineTotal.className = "order-line-total";
      lineTotal.textContent = formatINR(line.unitPrice * line.qty);

      controls.appendChild(stepper);
      controls.appendChild(lineTotal);

      row.appendChild(meta);
      row.appendChild(controls);
      container.appendChild(row);
    });
  }

  function updateMobileOrderBarVisibility() {
    const bar = document.getElementById("mobile-order-bar");
    if (!bar) return;
    const { totalCount } = computeOrderTotals();
    bar.hidden = totalCount === 0;
  }

  function renderOrderSummary() {
    const { totalCount, totalAmount } = computeOrderTotals();

    populateOrderLinesContainer(document.getElementById("desktop-order-lines"));
    populateOrderLinesContainer(document.getElementById("mobile-order-lines"));

    const desktopBadge = document.getElementById("desktop-order-badge");
    if (desktopBadge) {
      desktopBadge.textContent = String(totalCount);
      if (!prefersReducedMotion() && totalCount > 0) {
        desktopBadge.classList.remove("is-bouncing");
        void desktopBadge.offsetWidth;
        desktopBadge.classList.add("is-bouncing");
      }
    }

    const mobileBadge = document.getElementById("mobile-order-badge");
    if (mobileBadge) {
      mobileBadge.textContent = `${totalCount} ${totalCount === 1 ? "item" : "items"}`;
    }

    const headerPill = document.getElementById("header-order-pill");
    const headerPillText = document.getElementById("header-order-text");
    if (headerPill && headerPillText) {
      headerPill.classList.toggle("has-items", totalCount > 0);
      headerPillText.textContent = totalCount > 0
        ? `${totalCount} · ${formatINR(totalAmount)}`
        : "Order · ₹0";
    }

    document.querySelectorAll("[data-clear-order]").forEach((btn) => {
      btn.disabled = totalCount === 0;
    });

    animateTotalValue(totalAmount);
    updateMobileOrderBarVisibility();

    if (totalCount === 0) {
      closeOrderSheet();
    }
  }

  function resetClearConfirmState() {
    window.clearTimeout(clearConfirmTimer);
    document.querySelectorAll("[data-clear-order]").forEach((btn) => {
      btn.classList.remove("is-confirming");
      btn.textContent = "Clear all";
    });
  }

  function setupOrderActionsAndSheet() {
    document.querySelectorAll("[data-clear-order]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (orderLines.size === 0) return;
        if (!btn.classList.contains("is-confirming")) {
          document.querySelectorAll("[data-clear-order]").forEach((b) => {
            b.classList.add("is-confirming");
            b.textContent = "Tap to confirm clear";
          });
          clearConfirmTimer = window.setTimeout(resetClearConfirmState, 3500);
        } else {
          orderLines.clear();
          resetClearConfirmState();
          renderOrderSummary();
          syncAllDishCards();
        }
      });
    });

    const trigger = document.getElementById("mobile-order-trigger");
    const sheet = document.getElementById("mobile-order-sheet");
    const backdrop = document.getElementById("sheet-backdrop");
    const closeBtn = document.getElementById("sheet-close-btn");
    const dragZone = document.getElementById("sheet-drag-zone");

    if (trigger) trigger.addEventListener("click", openOrderSheet);
    if (closeBtn) closeBtn.addEventListener("click", closeOrderSheet);
    if (backdrop) backdrop.addEventListener("click", closeOrderSheet);

    // Swipe-down gesture on mobile bottom sheet drag handle
    if (dragZone && sheet) {
      let startY = 0;
      let deltaY = 0;
      let dragging = false;

      dragZone.addEventListener("touchstart", (e) => {
        if (!e.touches[0]) return;
        dragging = true;
        startY = e.touches[0].clientY;
        deltaY = 0;
        sheet.style.transition = "none";
      }, { passive: true });

      dragZone.addEventListener("touchmove", (e) => {
        if (!dragging || !e.touches[0]) return;
        deltaY = Math.max(0, e.touches[0].clientY - startY);
        sheet.style.transform = `translateY(${deltaY}px)`;
      }, { passive: true });

      dragZone.addEventListener("touchend", () => {
        if (!dragging) return;
        dragging = false;
        sheet.style.transition = "";
        sheet.style.transform = "";
        if (deltaY > 85) {
          closeOrderSheet();
        }
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && sheet && sheet.classList.contains("is-open")) {
        closeOrderSheet();
      }
    });
  }

  function openOrderSheet() {
    const sheet = document.getElementById("mobile-order-sheet");
    const backdrop = document.getElementById("sheet-backdrop");
    const trigger = document.getElementById("mobile-order-trigger");
    const closeBtn = document.getElementById("sheet-close-btn");
    if (!sheet || !backdrop) return;

    backdrop.hidden = false;
    sheet.hidden = false;
    window.requestAnimationFrame(() => {
      backdrop.classList.add("is-open");
      sheet.classList.add("is-open");
    });
    if (trigger) trigger.setAttribute("aria-expanded", "true");
    if (closeBtn) closeBtn.focus();
  }

  function closeOrderSheet() {
    const sheet = document.getElementById("mobile-order-sheet");
    const backdrop = document.getElementById("sheet-backdrop");
    const trigger = document.getElementById("mobile-order-trigger");
    if (!sheet || !backdrop || sheet.hidden) return;

    backdrop.classList.remove("is-open");
    sheet.classList.remove("is-open");
    if (trigger) trigger.setAttribute("aria-expanded", "false");

    window.setTimeout(() => {
      sheet.hidden = true;
      backdrop.hidden = true;
    }, prefersReducedMotion() ? 10 : 300);
  }

  /* ==========================================================================
   * 10. GALLERY MASONRY & FOCUS-TRAPPED SWIPEABLE LIGHTBOX
   * ======================================================================== */
  let lightboxIndex = 0;
  let lastFocusedGalleryTrigger = null;

  function renderGallery() {
    const grid = document.getElementById("gallery-masonry");
    if (!grid) return;
    grid.innerHTML = "";

    GALLERY_ITEMS.forEach((item, idx) => {
      const fig = document.createElement("figure");
      fig.className = `gallery-card${item.aspect === "tall" ? " gallery-item--tall" : ""}`;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gallery-trigger";
      btn.setAttribute("aria-label", `Open photo: ${item.caption}`);
      btn.addEventListener("click", () => openLightbox(idx, btn));

      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.alt;
      img.width = item.width || 900;
      img.height = item.height || 700;
      img.loading = "lazy";
      img.decoding = "async";
      img.addEventListener("error", () => {
        if (item.fallbackSrc && !img.dataset.fallbackTried) {
          img.dataset.fallbackTried = "1";
          img.src = item.fallbackSrc;
        } else {
          img.replaceWith(createFallbackArt(item.caption));
        }
      });

      const overlay = document.createElement("div");
      overlay.className = "gallery-overlay";

      if (item.tag) {
        const tag = document.createElement("span");
        tag.className = "gallery-tag";
        tag.textContent = item.tag;
        overlay.appendChild(tag);
      }

      const cap = document.createElement("figcaption");
      cap.className = "gallery-caption";
      cap.textContent = item.caption;
      overlay.appendChild(cap);

      btn.appendChild(img);
      btn.appendChild(overlay);
      fig.appendChild(btn);
      grid.appendChild(fig);
    });
  }

  function updateLightboxFrame() {
    const item = GALLERY_ITEMS[lightboxIndex];
    if (!item) return;

    const imgEl = document.getElementById("lightbox-img");
    const capEl = document.getElementById("lightbox-caption");
    const counterEl = document.getElementById("lightbox-counter");

    if (imgEl) {
      imgEl.src = item.fallbackSrc && item.id === "storefront-dusk" ? item.src : item.src;
      imgEl.alt = item.alt;
      imgEl.onerror = () => {
        if (item.fallbackSrc) imgEl.src = item.fallbackSrc;
      };
    }
    if (capEl) capEl.textContent = item.caption;
    if (counterEl) counterEl.textContent = `${lightboxIndex + 1} / ${GALLERY_ITEMS.length}`;
  }

  function openLightbox(index, triggerEl) {
    const lb = document.getElementById("lightbox");
    const closeBtn = document.getElementById("lightbox-close");
    if (!lb || GALLERY_ITEMS.length === 0) return;

    lastFocusedGalleryTrigger = triggerEl || document.activeElement;
    lightboxIndex = (index + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    updateLightboxFrame();

    lb.hidden = false;
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    if (!lb || lb.hidden) return;

    lb.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedGalleryTrigger && typeof lastFocusedGalleryTrigger.focus === "function") {
      lastFocusedGalleryTrigger.focus();
    }
  }

  function setupLightbox() {
    const lb = document.getElementById("lightbox");
    const backdrop = document.getElementById("lightbox-backdrop");
    const closeBtn = document.getElementById("lightbox-close");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");
    const stage = document.getElementById("lightbox-stage");
    if (!lb) return;

    const goPrev = () => {
      lightboxIndex = (lightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
      updateLightboxFrame();
    };
    const goNext = () => {
      lightboxIndex = (lightboxIndex + 1) % GALLERY_ITEMS.length;
      updateLightboxFrame();
    };

    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (backdrop) backdrop.addEventListener("click", closeLightbox);
    if (prevBtn) prevBtn.addEventListener("click", goPrev);
    if (nextBtn) nextBtn.addEventListener("click", goNext);

    // Keyboard navigation + Focus Trap while lightbox is open
    document.addEventListener("keydown", (e) => {
      if (lb.hidden) return;

      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      } else if (e.key === "Tab") {
        const focusable = Array.from(
          lb.querySelectorAll('button:not([disabled]):not([hidden])')
        ).filter((el) => el.offsetParent !== null);
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    // Touch swipe left / right on mobile lightbox
    if (stage) {
      let touchStartX = 0;
      stage.addEventListener("touchstart", (e) => {
        if (e.touches[0]) touchStartX = e.touches[0].clientX;
      }, { passive: true });
      stage.addEventListener("touchend", (e) => {
        if (!e.changedTouches[0]) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 45) {
          if (dx > 0) goPrev();
          else goNext();
        }
      });
    }
  }

  /* ==========================================================================
   * 11. LAZY GOOGLE MAPS EMBED & DYNAMIC GOOGLE PLACES REVIEWS
   * ======================================================================== */
  function initContactMap() {
    mapLoaded = true;
    const container = document.getElementById("map-container");
    if (!container) return;

    const embedSrc = cleanConfigValue(CFG.google && CFG.google.mapEmbedSrc);
    if (embedSrc) {
      const iframe = document.createElement("iframe");
      iframe.className = "map-iframe";
      iframe.src = embedSrc;
      iframe.loading = "lazy";
      iframe.referrerPolicy = "no-referrer-when-downgrade";
      iframe.allowFullscreen = true;
      iframe.title = `${CFG.name} location map`;
      container.innerHTML = "";
      container.appendChild(iframe);
      return;
    }

    // Boilerplate card shown cleanly until user pastes real Google Maps embed src
    const urls = buildMapsUrls();
    const card = document.createElement("div");
    card.className = "map-placeholder-card";

    const pin = document.createElement("span");
    pin.className = "map-placeholder-pin";
    pin.setAttribute("aria-hidden", "true");
    pin.innerHTML =
      '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>';

    const title = document.createElement("h3");
    title.textContent = `Find Us in ${CFG.town || "Pen"}`;

    const addr = document.createElement("p");
    addr.textContent = CFG.fullAddress;

    const hint = document.createElement("p");
    hint.textContent = "Interactive map embed will appear right here once your Google Maps Embed URL is pasted into js/config.js.";

    const cta = document.createElement("a");
    cta.className = "btn btn-saffron-outline btn-sm";
    cta.href = urls.directions;
    cta.target = "_blank";
    cta.rel = "noopener noreferrer";
    cta.textContent = "Open Location in Google Maps";

    card.appendChild(pin);
    card.appendChild(title);
    card.appendChild(addr);
    card.appendChild(hint);
    card.appendChild(cta);
    container.innerHTML = "";
    container.appendChild(card);
  }

  function updateReviewsScoreUI(rating, count, animateScore) {
    const scoreEl = document.getElementById("reviews-score-value");
    const fillEl = document.getElementById("reviews-stars-fill");
    const starsDisplay = document.getElementById("reviews-stars-display");
    const countEl = document.getElementById("reviews-count-text");
    const trustRating = document.getElementById("trust-rating-text");

    const numericRating = Math.max(0, Math.min(5, Number(rating) || 4.8));
    const numericCount = Math.max(0, Number(count) || 0);

    if (starsDisplay) {
      starsDisplay.setAttribute("aria-label", `Rated ${numericRating.toFixed(1)} out of 5 stars`);
    }
    if (fillEl) {
      const pct = (numericRating / 5) * 100;
      if (animateScore && !prefersReducedMotion()) {
        fillEl.style.width = "0%";
        window.requestAnimationFrame(() => {
          fillEl.style.width = `${pct}%`;
        });
      } else {
        fillEl.style.width = `${pct}%`;
      }
    }
    if (countEl) {
      countEl.textContent = `Based on ${numericCount} Google ${numericCount === 1 ? "review" : "reviews"}`;
    }
    if (trustRating) {
      trustRating.textContent = `${numericRating.toFixed(1)} on Google`;
    }

    if (scoreEl) {
      if (!animateScore || prefersReducedMotion()) {
        scoreEl.textContent = numericRating.toFixed(1);
      } else {
        const start = performance.now();
        const dur = 650;
        const step = (now) => {
          const t = Math.min(1, (now - start) / dur);
          scoreEl.textContent = (numericRating * (1 - Math.pow(1 - t, 3))).toFixed(1);
          if (t < 1) window.requestAnimationFrame(step);
          else scoreEl.textContent = numericRating.toFixed(1);
        };
        window.requestAnimationFrame(step);
      }
    }
  }

  /**
   * Loads the Maps JavaScript API lazily when the Reviews tab first opens.
   * Uses Google's async callback parameter so google.maps.importLibrary is
   * guaranteed to be attached before resolving.
   */
  function loadGoogleMapsBootstrap(apiKey) {
    if (window.google && window.google.maps && typeof window.google.maps.importLibrary === "function") {
      return Promise.resolve(window.google.maps);
    }

    return new Promise((resolve, reject) => {
      const cbName = "__saiEkviraGmapsReady";
      window[cbName] = () => {
        delete window[cbName];
        if (window.google && window.google.maps && typeof window.google.maps.importLibrary === "function") {
          resolve(window.google.maps);
        } else {
          reject(new Error("Google Maps importLibrary unavailable"));
        }
      };

      const params = new URLSearchParams({
        key: apiKey,
        v: "weekly",
        loading: "async",
        callback: cbName
      });
      const script = document.createElement("script");
      script.src = `https://maps.googleapis.com/maps/api/js?${params.toString()}`;
      script.async = true;
      script.onerror = () => {
        delete window[cbName];
        reject(new Error("Failed to load Google Maps API"));
      };
      document.head.appendChild(script);
    });
  }

  let reviewAutoScrollTimer = null;

  function renderLiveReviewCards(reviews) {
    const track = document.getElementById("reviews-track");
    const dotsWrap = document.getElementById("reviews-dots");
    const carouselWrap = document.getElementById("reviews-carousel-wrap");
    if (!track || !dotsWrap || !carouselWrap) return;

    track.innerHTML = "";
    dotsWrap.innerHTML = "";

    reviews.forEach((rev, i) => {
      const card = document.createElement("article");
      card.className = "review-card";

      const authorRow = document.createElement("div");
      authorRow.className = "review-author-row";

      const attr = rev.authorAttribution || {};
      const displayName = attr.displayName || "Google User";
      const makeInitialAvatar = () => {
        const badge = document.createElement("span");
        badge.className = "review-avatar review-avatar--fallback";
        badge.setAttribute("aria-hidden", "true");
        badge.textContent = displayName.trim().charAt(0).toUpperCase() || "G";
        return badge;
      };

      if (attr.photoURI) {
        const avatar = document.createElement("img");
        avatar.className = "review-avatar";
        avatar.src = attr.photoURI;
        avatar.alt = displayName;
        avatar.width = 42;
        avatar.height = 42;
        avatar.decoding = "async";
        avatar.referrerPolicy = "no-referrer";
        avatar.addEventListener("error", () => avatar.replaceWith(makeInitialAvatar()));
        authorRow.appendChild(avatar);
      } else {
        authorRow.appendChild(makeInitialAvatar());
      }

      const authorMeta = document.createElement("div");
      const authorLink = document.createElement("a");
      authorLink.className = "review-author-link";
      authorLink.textContent = displayName;
      if (attr.uri) {
        authorLink.href = attr.uri;
        authorLink.target = "_blank";
        authorLink.rel = "noopener noreferrer";
      }

      const timeP = document.createElement("p");
      timeP.className = "review-time";
      timeP.textContent = rev.relativePublishTimeDescription || "";

      authorMeta.appendChild(authorLink);
      authorMeta.appendChild(timeP);
      authorRow.appendChild(authorMeta);

      const starsRow = document.createElement("div");
      starsRow.style.display = "flex";
      starsRow.style.gap = "2px";
      starsRow.style.color = "var(--saffron)";
      const rVal = Math.round(Number(rev.rating) || 5);
      starsRow.setAttribute("aria-label", `${rVal} out of 5 stars`);
      for (let s = 0; s < rVal; s += 1) {
        starsRow.appendChild(createStarSVG());
      }

      // Safely insert review text using textContent (never innerHTML)
      const fullText = (rev.text && (rev.text.text || rev.text)) || (rev.originalText && rev.originalText.text) || "";
      const textP = document.createElement("p");
      textP.className = "review-text";
      const TRUNC = 170;
      let expanded = false;
      const isLong = fullText.length > TRUNC;
      textP.textContent = isLong ? `${fullText.slice(0, TRUNC).trim()}...` : fullText;

      card.appendChild(authorRow);
      card.appendChild(starsRow);
      if (fullText) card.appendChild(textP);

      if (isLong) {
        const moreBtn = document.createElement("button");
        moreBtn.type = "button";
        moreBtn.className = "review-read-more";
        moreBtn.textContent = "Read more";
        moreBtn.addEventListener("click", () => {
          expanded = !expanded;
          textP.textContent = expanded ? fullText : `${fullText.slice(0, TRUNC).trim()}...`;
          moreBtn.textContent = expanded ? "Show less" : "Read more";
        });
        card.appendChild(moreBtn);
      }

      track.appendChild(card);

      const dotBtn = document.createElement("button");
      dotBtn.type = "button";
      dotBtn.className = `review-dot-btn${i === 0 ? " is-active" : ""}`;
      dotBtn.setAttribute("aria-label", `Show review ${i + 1}`);
      dotBtn.addEventListener("click", () => {
        card.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", inline: "start", block: "nearest" });
      });
      dotsWrap.appendChild(dotBtn);
    });

    carouselWrap.hidden = false;
    setupReviewsCarouselControls(track, dotsWrap);
  }

  function setupReviewsCarouselControls(track, dotsWrap) {
    const prevBtn = document.getElementById("reviews-prev");
    const nextBtn = document.getElementById("reviews-next");

    const stepWidth = () => {
      const firstCard = track.querySelector(".review-card");
      return firstCard ? firstCard.offsetWidth + 16 : 300;
    };

    if (prevBtn) {
      prevBtn.onclick = () => {
        track.scrollBy({ left: -stepWidth(), behavior: prefersReducedMotion() ? "auto" : "smooth" });
      };
    }
    if (nextBtn) {
      nextBtn.onclick = () => {
        track.scrollBy({ left: stepWidth(), behavior: prefersReducedMotion() ? "auto" : "smooth" });
      };
    }

    // Highlight active pagination dot on scroll
    track.addEventListener("scroll", () => {
      const idx = Math.round(track.scrollLeft / stepWidth());
      dotsWrap.querySelectorAll(".review-dot-btn").forEach((dot, i) => {
        dot.classList.toggle("is-active", i === idx);
      });
    }, { passive: true });

    // Auto-scroll gently on desktop, pausing on hover/focus/reduced-motion
    let paused = false;
    track.addEventListener("mouseenter", () => { paused = true; });
    track.addEventListener("mouseleave", () => { paused = false; });
    track.addEventListener("focusin", () => { paused = true; });
    track.addEventListener("focusout", () => { paused = false; });

    window.clearInterval(reviewAutoScrollTimer);
    if (!prefersReducedMotion() && window.innerWidth >= 768) {
      reviewAutoScrollTimer = window.setInterval(() => {
        if (paused || activeTab !== "reviews" || document.hidden) return;
        const maxScroll = track.scrollWidth - track.clientWidth;
        if (track.scrollLeft >= maxScroll - 10) {
          track.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          track.scrollBy({ left: stepWidth(), behavior: "smooth" });
        }
      }, 4500);
    }
  }

  async function resolveGoogleApiKey(configKey) {
    if (configKey) return configKey;
    const host = window.location.hostname;
    const isLocal = host === "localhost" || host === "127.0.0.1";
    if (!isLocal) return "";

    try {
      const res = await fetch(".env", { cache: "no-store" });
      if (!res.ok) return "";
      const text = await res.text();
      const match = text.match(/^\s*GOOGLE_MAPS_API_KEY\s*=\s*(.+)\s*$/m);
      if (!match) return "";
      let val = match[1].trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1).trim();
      }
      return cleanConfigValue(val);
    } catch (e) {
      return "";
    }
  }

  async function initReviewsTab() {
    reviewsInitialized = true;
    const g = CFG.google || {};
    const fallbackRating = g.fallbackRating || 4.8;
    const fallbackCount = g.fallbackReviewCount || 9;

    updateReviewsScoreUI(fallbackRating, fallbackCount, true);

    const loadingEl = document.getElementById("reviews-loading");
    const fallbackEl = document.getElementById("reviews-fallback");

    const apiKey = await resolveGoogleApiKey(cleanConfigValue(g.apiKey));
    const placeId = cleanConfigValue(g.placeId);

    // Empty API key or unconfigured Place ID -> immediately show clean fallback
    if (!apiKey || !placeId) {
      if (fallbackEl) fallbackEl.hidden = false;
      return;
    }

    if (loadingEl) loadingEl.hidden = false;
    if (fallbackEl) fallbackEl.hidden = true;

    const timeoutPromise = new Promise((_, reject) =>
      window.setTimeout(() => reject(new Error("Places request timeout (8s)")), 8000)
    );

    try {
      const maps = await Promise.race([loadGoogleMapsBootstrap(apiKey), timeoutPromise]);
      const { Place } = await Promise.race([maps.importLibrary("places"), timeoutPromise]);
      const place = new Place({ id: placeId });

      await Promise.race([
        place.fetchFields({ fields: ["rating", "userRatingCount", "reviews", "googleMapsURI"] }),
        timeoutPromise
      ]);

      if (loadingEl) loadingEl.hidden = true;

      updateReviewsScoreUI(
        place.rating || fallbackRating,
        place.userRatingCount || fallbackCount,
        true
      );

      if (place.googleMapsURI) {
        const seeAllBtn = document.getElementById("btn-see-all-reviews");
        if (seeAllBtn) seeAllBtn.href = place.googleMapsURI;
      }

      if (Array.isArray(place.reviews) && place.reviews.length > 0) {
        renderLiveReviewCards(place.reviews);
      } else if (fallbackEl) {
        fallbackEl.hidden = false;
      }
    } catch (err) {
      if (loadingEl) loadingEl.hidden = true;
      if (fallbackEl) fallbackEl.hidden = false;
    }
  }

  /* ==========================================================================
   * 12. REVEAL ANIMATIONS, BUTTON RIPPLES, MAGNETIC HOVER & BOOT
   * ======================================================================== */
  function setupMicroInteractions() {
    // Material-inspired tap ripple on buttons
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".ripple-btn");
      if (!btn || prefersReducedMotion()) return;

      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement("span");
      ripple.className = "tap-ripple";
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${(e.clientX || rect.left + rect.width / 2) - rect.left - size / 2}px`;
      ripple.style.top = `${(e.clientY || rect.top + rect.height / 2) - rect.top - size / 2}px`;

      btn.appendChild(ripple);
      window.setTimeout(() => ripple.remove(), 550);
    });

    // Subtle magnetic hover on desktop CTAs
    if (isFinePointer() && !prefersReducedMotion()) {
      document.querySelectorAll(".btn-magnetic").forEach((btn) => {
        btn.addEventListener("pointermove", (e) => {
          const r = btn.getBoundingClientRect();
          const dx = (e.clientX - (r.left + r.width / 2)) * 0.14;
          const dy = (e.clientY - (r.top + r.height / 2)) * 0.14;
          btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
        });
        btn.addEventListener("pointerleave", () => {
          btn.style.transform = "";
        });
      });
    }

    // IntersectionObserver scroll reveal with staggered timing
    const reveals = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || prefersReducedMotion()) {
      reveals.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    reveals.forEach((el) => revealObserver.observe(el));
  }

  document.addEventListener("DOMContentLoaded", () => {
    hydrateBusinessConfig();
    updateLiveHoursUI();
    window.setInterval(updateLiveHoursUI, 60000);

    setupSteamCanvas();
    renderHeroDishSpotlight();
    renderHomePopularRow();
    setupMenuControls();
    renderMenu();
    renderOrderSummary();
    setupOrderActionsAndSheet();
    renderGallery();
    setupLightbox();
    setupMicroInteractions();
    setupTabNavigation();
    runPreloaderAndFlicker();
  });
})();
