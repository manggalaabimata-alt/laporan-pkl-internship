// <!-- Terapkan tema tersimpan lebih awal agar tidak berkedip -->
try {
  var t = localStorage.getItem("pkl-theme");
  if (
    !t &&
    window.matchMedia &&
    matchMedia("(prefers-color-scheme: dark)").matches
  )
    t = "dark";
  if (t === "dark") document.documentElement.setAttribute("data-theme", "dark");
} catch (e) {}

(function () {
  "use strict";

  var reduceMotion =
    window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ==================== MENU MOBILE ====================
  var navToggle = document.getElementById("navToggle");
  var mobileMenu = document.getElementById("mobileMenu");

  function closeMobileMenu() {
    if (!mobileMenu || !navToggle) return;
    mobileMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }
  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", function () {
      var isOpen = mobileMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // ==================== SMOOTH SCROLL ====================
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      var targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;
      var targetEl = document.querySelector(targetId);
      if (!targetEl) return;
      event.preventDefault();
      closeMobileMenu();
      var navEl = document.querySelector(".navbar");
      var navH = navEl ? navEl.offsetHeight : 0;
      var y = targetEl.getBoundingClientRect().top + window.pageYOffset - navH;
      window.scrollTo({
        top: y < 0 ? 0 : y,
        behavior: reduceMotion ? "auto" : "smooth",
      });
    });
  });

  // ==================== MENU AKTIF SAAT SCROLL ====================
  var sections = document.querySelectorAll("main section[id]");
  var desktopNavLinks = document.querySelectorAll(".nav-link");
  var mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

  function setActiveLink(sectionId) {
    desktopNavLinks.forEach(function (item) {
      item.classList.toggle(
        "is-active",
        item.getAttribute("href") === "#" + sectionId,
      );
    });
    mobileNavLinks.forEach(function (item) {
      item.classList.toggle(
        "is-active",
        item.getAttribute("href") === "#" + sectionId,
      );
    });
  }
  if ("IntersectionObserver" in window && sections.length > 0) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActiveLink(entry.target.id);
        });
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 },
    );
    sections.forEach(function (section) {
      navObserver.observe(section);
    });
  }

  // ==================== FILTER GALERI ====================
  var filterButtons = document.querySelectorAll(".filter-btn");
  var galleryItems = document.querySelectorAll(".gallery-item");
  var galleryCount = document.getElementById("galleryCount");

  function applyGalleryFilter(selectedType) {
    var visibleCount = 0;
    galleryItems.forEach(function (item) {
      var shouldShow =
        selectedType === "all" ||
        item.getAttribute("data-type") === selectedType;
      item.classList.toggle("is-hidden", !shouldShow);
      if (shouldShow) visibleCount += 1;
    });
    if (galleryCount) {
      var labelMap = { all: "dokumentasi", foto: "foto", video: "video" };
      galleryCount.textContent =
        "Menampilkan " +
        visibleCount +
        " " +
        (labelMap[selectedType] || "media");
    }
  }
  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterButtons.forEach(function (other) {
        other.classList.toggle("is-active", other === btn);
        other.setAttribute("aria-selected", String(other === btn));
      });
      applyGalleryFilter(btn.getAttribute("data-filter") || "all");
    });
  });

  // ==================== DARK MODE ====================
  var themeToggle = document.getElementById("themeToggle");
  function syncThemeIcon() {
    var dark = document.documentElement.getAttribute("data-theme") === "dark";
    themeToggle.textContent = dark ? "☀" : "☾";
  }
  syncThemeIcon();
  themeToggle.addEventListener("click", function () {
    var dark = document.documentElement.getAttribute("data-theme") === "dark";
    if (dark) document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", "dark");
    try {
      localStorage.setItem("pkl-theme", dark ? "light" : "dark");
    } catch (e) {}
    syncThemeIcon();
  });

  // ==================== PROGRESS BAR & TOMBOL KE ATAS ====================
  var progress = document.getElementById("scrollProgress");
  var toTop = document.getElementById("toTop");

  function onScroll() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - doc.clientHeight;
    progress.style.width = (max > 0 ? (doc.scrollTop / max) * 100 : 0) + "%";
    toTop.classList.toggle("is-show", doc.scrollTop > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  });

  // ==================== EFEK MENGETIK ====================
  var typedEl = document.getElementById("typedText");
  var words = [
    "Internship Frontend Developer",
    "Uji Paska PKL",
    "Praktik Kerja Lapangan Semester Gasal",
    "Bismillah Semoga Lulus",
  ];

  if (reduceMotion) {
    typedEl.textContent = words.join(" · ");
  } else {
    var w = 0,
      c = 0,
      deleting = false;
    (function tick() {
      var word = words[w];
      c += deleting ? -1 : 1;
      typedEl.textContent = word.slice(0, c);
      var delay = deleting ? 45 : 90;
      if (!deleting && c === word.length) {
        deleting = true;
        delay = 1400;
      } else if (deleting && c === 0) {
        deleting = false;
        w = (w + 1) % words.length;
        delay = 350;
      }
      setTimeout(tick, delay);
    })();
  }

  // ==================== ANGKA BERHITUNG NAIK ====================
  function animateCount(el) {
    var target = parseInt(el.getAttribute("data-target"), 10) || 0;
    if (reduceMotion) {
      el.textContent = target;
      return;
    }
    var start = null,
      duration = 1400;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll(".stat-number");
  if ("IntersectionObserver" in window) {
    var countObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            countObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 },
    );
    counters.forEach(function (el) {
      countObserver.observe(el);
    });
  } else {
    counters.forEach(animateCount);
  }

  // ==================== SCROLL REVEAL ====================
  if ("IntersectionObserver" in window && !reduceMotion) {
    var revealTargets = document.querySelectorAll(
      ".section-header, .about-photos, .about-bio, .prose, .profile-card, .subsection-block, .competency-box, .timeline-item, .project-card, .closing-card, .gallery-item, .stat-card",
    );
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          el.classList.add("is-visible");
          revealObserver.unobserve(el);
          // Lepas kelas reveal setelah selesai agar efek hover tetap halus
          setTimeout(function () {
            el.classList.remove("reveal", "is-visible");
            el.style.transitionDelay = "";
          }, 1000);
        });
      },
      { threshold: 0.12 },
    );

    revealTargets.forEach(function (el, i) {
      el.classList.add("reveal");
      el.style.transitionDelay = (i % 3) * 90 + "ms";
      revealObserver.observe(el);
    });
  }

  // ==================== LIGHTBOX FOTO ====================
  var lightbox = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");
  var lbCaption = document.getElementById("lbCaption");
  var lbIndex = 0;
  var lbList = [];

  // Tandai item galeri yang sudah berisi gambar asli (bukan placeholder)
  galleryItems.forEach(function (item) {
    var img = item.querySelector(".media-frame img");
    if (img) item.classList.add("has-image");
  });

  function collectImages() {
    lbList = Array.prototype.filter.call(galleryItems, function (item) {
      return (
        item.classList.contains("has-image") &&
        !item.classList.contains("is-hidden")
      );
    });
  }
  function showLightbox(i) {
    if (!lbList.length) return;
    lbIndex = (i + lbList.length) % lbList.length;
    var item = lbList[lbIndex];
    var img = item.querySelector(".media-frame img");
    var cap = item.querySelector(".gallery-caption-text");
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt || "";
    lbCaption.textContent = cap ? cap.textContent : "";
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  galleryItems.forEach(function (item) {
    var frame = item.querySelector(".media-frame");
    frame.addEventListener("click", function () {
      if (!item.classList.contains("has-image")) return;
      collectImages();
      showLightbox(lbList.indexOf(item));
    });
  });
  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  document.getElementById("lbPrev").addEventListener("click", function () {
    showLightbox(lbIndex - 1);
  });
  document.getElementById("lbNext").addEventListener("click", function () {
    showLightbox(lbIndex + 1);
  });
  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", function (e) {
    if (!lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showLightbox(lbIndex - 1);
    if (e.key === "ArrowRight") showLightbox(lbIndex + 1);
  });

  // ==================== SLIDER FOTO PROFIL (geser otomatis) ====================
  var slider = document.getElementById("aboutSlider");
  if (slider) {
    var INTERVAL = 4000; // waktu geser otomatis (milidetik): 4000 = 4 detik
    var sTrack = document.getElementById("sliderTrack");
    var sSlides = sTrack.children;
    var sDots = slider.querySelectorAll(".slider-dot");
    var sCur = 0,
      sTimer = null,
      touchX = null;

    function goTo(i) {
      sCur = (i + sSlides.length) % sSlides.length;
      sTrack.style.transform = "translateX(" + -sCur * 100 + "%)";
      sDots.forEach(function (d, k) {
        d.classList.toggle("is-active", k === sCur);
      });
    }
    function stopAuto() {
      clearInterval(sTimer);
      sTimer = null;
    }
    function startAuto() {
      if (reduceMotion || sTimer) return;
      sTimer = setInterval(function () {
        goTo(sCur + 1);
      }, INTERVAL);
    }
    function restartAuto() {
      stopAuto();
      startAuto();
    }

    document
      .getElementById("sliderPrev")
      .addEventListener("click", function () {
        goTo(sCur - 1);
        restartAuto();
      });
    document
      .getElementById("sliderNext")
      .addEventListener("click", function () {
        goTo(sCur + 1);
        restartAuto();
      });
    sDots.forEach(function (d, k) {
      d.addEventListener("click", function () {
        goTo(k);
        restartAuto();
      });
    });

    slider.addEventListener("mouseenter", stopAuto);
    slider.addEventListener("mouseleave", startAuto);
    slider.addEventListener(
      "touchstart",
      function (e) {
        touchX = e.touches[0].clientX;
        stopAuto();
      },
      { passive: true },
    );
    slider.addEventListener("touchend", function (e) {
      if (touchX !== null) {
        var dx = e.changedTouches[0].clientX - touchX;
        if (Math.abs(dx) > 40) goTo(sCur + (dx < 0 ? 1 : -1));
      }
      touchX = null;
      startAuto();
    });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stopAuto();
      else startAuto();
    });
    startAuto();
  }

  // ==================== TEKS BERJALAN (marquee) ====================
  var mqTrack = document.getElementById("marqueeTrack");
  if (mqTrack) {
    var mqFirst = mqTrack.querySelector(".marquee-group");
    var mqBase = mqFirst.innerHTML;
    var SPEED = 50; // kecepatan dalam piksel per detik (makin besar makin cepat)

    function buildMarquee() {
      while (mqTrack.children.length > 1)
        mqTrack.removeChild(mqTrack.lastChild);
      mqFirst.innerHTML = mqBase;
      var guard = 0;
      while (
        mqFirst.getBoundingClientRect().width < window.innerWidth &&
        guard < 40
      ) {
        mqFirst.innerHTML += mqBase;
        guard += 1;
      }
      var copy = mqFirst.cloneNode(true);
      mqTrack.appendChild(copy);
      var sc =
        parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue(
            "--scale",
          ),
        ) || 1;
      mqTrack.style.animationDuration =
        mqFirst.getBoundingClientRect().width / (SPEED * sc) + "s";
    }
    buildMarquee();
    var mqResize;
    window.addEventListener("resize", function () {
      clearTimeout(mqResize);
      mqResize = setTimeout(buildMarquee, 200);
    });
    if (document.fonts && document.fonts.ready)
      document.fonts.ready.then(buildMarquee);
  }
  // ==================== TAB PROFIL INDUSTRI ====================
  var indTabs = document.querySelectorAll(".ind-tab");
  var indPanels = document.querySelectorAll(".ind-panel");

  function runIndCounters(panel) {
    panel.querySelectorAll("[data-count]").forEach(function (el) {
      var target = parseInt(el.getAttribute("data-count"), 10) || 0;
      if (reduceMotion) {
        el.textContent = target;
        return;
      }
      var start = null,
        duration = 1200;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / duration, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      }
      el.textContent = "0";
      requestAnimationFrame(step);
    });
  }

  function activateIndTab(tab, focus) {
    indTabs.forEach(function (t) {
      var on = t === tab;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
    });
    indPanels.forEach(function (p) {
      var on = p.id === tab.getAttribute("aria-controls");
      p.classList.toggle("is-active", on);
      if (on && p.id === "panel-statistik") runIndCounters(p);
    });
    tab.scrollIntoView({
      block: "nearest",
      inline: "center",
      behavior: reduceMotion ? "auto" : "smooth",
    });
    if (focus) tab.focus();
  }

  indTabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () {
      activateIndTab(tab, false);
    });
    tab.addEventListener("keydown", function (e) {
      var next = null;
      if (e.key === "ArrowRight") next = indTabs[(i + 1) % indTabs.length];
      if (e.key === "ArrowLeft")
        next = indTabs[(i - 1 + indTabs.length) % indTabs.length];
      if (e.key === "Home") next = indTabs[0];
      if (e.key === "End") next = indTabs[indTabs.length - 1];
      if (next) {
        e.preventDefault();
        activateIndTab(next, true);
      }
    });
  });
  // ==================== ANGKA STATISTIK PROFIL INDUSTRI: HITUNG NAIK SAAT TERLIHAT ====================
  var indStatsEl = document.querySelector(".ind-stats");
  if (indStatsEl && "IntersectionObserver" in window) {
    var indObs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            runIndCounters(indStatsEl);
            indObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 },
    );
    indObs.observe(indStatsEl);
  }
})();
