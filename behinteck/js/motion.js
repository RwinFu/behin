/* ==========================================================================
   BEHINTECK — Advanced Motion Engine
   GitHub-style libraries: Lenis (smooth scroll) · GSAP + ScrollTrigger +
   ScrollTo · AOS · vanilla-tilt-style 3D · SplitText-style text reveal.
   Every feature ships with an offline fallback so nothing breaks without
   network access.
   ========================================================================== */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var canHover = window.matchMedia("(hover: hover)").matches;

  var AOS_MAP = {
    "fade": "reveal-fade", "fade-up": "reveal-up", "fade-down": "reveal-down",
    "fade-left": "reveal-left", "fade-right": "reveal-right",
    "zoom-in": "reveal-scale", "zoom-out": "reveal-scale", "flip-up": "reveal-up"
  };

  /* ---------- AOS integration ---------- */
  function initAOS() {
    if (!window.AOS) return false;
    window.AOS.init({
      offset: 60, duration: 700, easing: "ease-out-quart",
      once: true, disable: reduce
    });
    return true;
  }

  /* ---------- reveal fallback ---------- */
  function applyRevealClass(el) {
    var aos = el.getAttribute("data-aos");
    if (!aos || el.classList.contains("reveal")) return;
    el.classList.add("reveal", AOS_MAP[aos] || "reveal-fade");
  }

  function initReveal() {
    document.querySelectorAll("[data-aos]").forEach(applyRevealClass);

    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll("[data-aos]").forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          var el = e.target;
          var delay = el.getAttribute("data-aos-delay");
          if (delay) el.style.transitionDelay = (parseInt(delay, 10) || 0) + "ms";
          el.classList.add("is-visible");
          io.unobserve(el);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });

    var mo = new MutationObserver(function () {
      document.querySelectorAll("[data-aos]:not(.reveal)").forEach(function (el) {
        applyRevealClass(el);
        io.observe(el);
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });
  }

  /* ---------- stagger & rings ---------- */
  function initStagger() {
    var els = document.querySelectorAll(".stagger, .ring-anim");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("in-view"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in-view"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -5% 0px", threshold: 0.1 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- smooth scroll (Lenis) ---------- */
  function initSmoothScroll() {
    if (reduce || !window.Lenis) return false;
    var lenis = new window.Lenis({ duration: 1.15, smoothWheel: true, smoothTouch: false });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    window.addEventListener("scroll", function () { lenis.emit(); }, { passive: true });
    window.BEHINTECK_LENIS = lenis;
    // anchor links use lenis
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        var id = a.getAttribute("href");
        if (id.length > 1) {
          var t = document.querySelector(id);
          if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -90 }); }
        }
      });
    });
    return true;
  }

  /* ---------- GSAP global (ScrollTrigger registration + ScrollTo) ---------- */
  function initGSAP() {
    var parallax = document.querySelector(".hero-media.parallax");
    if (!parallax) return false;

    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      if (window.ScrollToPlugin) window.gsap.registerPlugin(window.ScrollToPlugin);
      if (!reduce) {
        window.gsap.to(parallax, {
          yPercent: 24, ease: "none",
          scrollTrigger: { trigger: parallax.closest("section") || document.body, start: "top top", end: "bottom top", scrub: true }
        });
        // deep-dive scale on hero inner content
        var heroInner = document.querySelector(".hero-inner");
        if (heroInner) {
          window.gsap.to(heroInner, {
            y: -40, opacity: 0.25, ease: "none",
            scrollTrigger: { trigger: parallax.closest("section"), start: "top top", end: "60% top", scrub: true }
          });
        }
        // depth layers
        document.querySelectorAll("[data-depth]").forEach(function (el) {
          var d = parseFloat(el.getAttribute("data-depth")) || 0.2;
          window.gsap.to(el, {
            y: d * 120, ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true }
          });
        });
      }
      return true;
    }
    // offline rAF fallback
    if (reduce) return false;
    var hero = parallax.closest("section");
    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = window.scrollY;
        if (hero) {
          var max = hero.offsetHeight;
          var p = Math.min(y / Math.max(max, 1), 1);
          parallax.style.transform = "translate3d(0," + (y * 0.2) + "px,0)";
          if (heroInner) heroInner.style.opacity = Math.max(0.25, 1 - p * 1.3);
        }
        ticking = false;
      });
    }
    var heroInner = document.querySelector(".hero-inner");
    window.addEventListener("scroll", onScroll, { passive: true });
    document.querySelectorAll("[data-depth]").forEach(function (el) {
      var d = parseFloat(el.getAttribute("data-depth")) || 0.2;
      el.addEventListener("scroll", function () {}, { passive: true });
      el.style.willChange = "transform";
      // light parallax via scroll
      window.addEventListener("scroll", function () {
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) {
          el.style.transform = "translate3d(0," + ((window.innerHeight - r.top) * d * 0.4) + "px,0)";
        }
      }, { passive: true });
    });
    return true;
  }

  /* ---------- horizontal scroll section (pinned, GSAP + fallback) ---------- */
  function initHorizontal() {
    var sections = document.querySelectorAll(".h-scroll");
    if (!sections.length) return;

    if (window.gsap && window.ScrollTrigger && !reduce) {
      sections.forEach(function (sec) {
        var track = sec.querySelector(".h-track");
        var pin = sec.querySelector(".h-pin");
        var bar = sec.querySelector(".h-progress i");
        if (!track || !pin) return;
        var getDist = function () { return track.scrollWidth - window.innerWidth + 120; };
        window.gsap.to(track, {
          x: function () { return -getDist(); },
          ease: "none",
          scrollTrigger: {
            trigger: sec, start: "top top", end: function () { return "+=" + getDist(); },
            scrub: 1, pin: pin, pinSpacing: false, invalidateOnRefresh: true,
            onUpdate: function (self) { if (bar) bar.style.width = (self.progress * 100) + "%"; }
          }
        });
      });
      return;
    }
    // fallback: native horizontal scroll with progress
    sections.forEach(function (sec) {
      var track = sec.querySelector(".h-track");
      var pin = sec.querySelector(".h-pin");
      var bar = sec.querySelector(".h-progress i");
      if (!track || !pin) return;
      pin.style.height = "auto";
      track.style.overflowX = "auto";
      track.style.scrollSnapType = "x mandatory";
      track.querySelectorAll(".h-panel").forEach(function (p) { p.style.scrollSnapAlign = "start"; });
      track.addEventListener("scroll", function () {
        var max = track.scrollWidth - track.clientWidth;
        if (bar) bar.style.width = (max > 0 ? (track.scrollLeft / max) * 100 : 0) + "%";
      });
    });
  }

  /* ---------- 3D tilt (vanilla-tilt style) ---------- */
  function initTilt() {
    if (!canHover || reduce) return;
    // auto-upgrade every .card to a 3D-tilt card
    document.querySelectorAll(".card:not(.card-3d)").forEach(function (c) { c.classList.add("card-3d"); });
    var cards = document.querySelectorAll(".card-3d");

    function bind(card) {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = "1";
      var media = card.querySelector(".card-media");
      if (media && !media.querySelector(".tilt-glow")) {
        var glow = document.createElement("span");
        glow.className = "tilt-glow";
        media.appendChild(glow);
      }
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width;
        var py = (e.clientY - r.top) / r.height;
        var rx = (0.5 - py) * 12;
        var ry = (px - 0.5) * 16;
        card.style.transform = "perspective(1000px) rotateX(" + rx + "deg) rotateY(" + ry + "deg) translateZ(10px)";
        var glow = card.querySelector(".tilt-glow");
        if (glow) { glow.style.setProperty("--mx", (px * 100) + "%"); glow.style.setProperty("--my", (py * 100) + "%"); }
      });
      card.addEventListener("mouseleave", function () {
        card.style.transform = "perspective(1000px) rotateX(0) rotateY(0) translateZ(0)";
      });
    }
    cards.forEach(bind);
    var mo = new MutationObserver(function () {
      document.querySelectorAll(".card:not(.card-3d)").forEach(function (c) { c.classList.add("card-3d"); });
      document.querySelectorAll(".card-3d:not([data-tilt-bound])").forEach(bind);
    });
    mo.observe(document.body, { childList: true, subtree: true });
  }

  /* ---------- text reveal (SplitText style) ---------- */
  function splitText(el) {
    if (el.dataset.split) return;
    el.dataset.split = "1";
    // Word-level split (NOT char): Persian letters connect to each other,
    // so isolating each char in inline-block breaks the script. Each word
    // stays intact inside one inline-block span -> connections preserved.
    var text = el.textContent;
    el.textContent = "";
    var words = text.split(/\s+/).filter(function (w) { return w.length > 0; });
    words.forEach(function (word, i) {
      var span = document.createElement("span");
      span.className = "word";
      span.textContent = word;
      span.style.setProperty("--i", i);
      el.appendChild(span);
      if (i < words.length - 1) el.appendChild(document.createTextNode(" "));
    });
  }

  function initTextReveal() {
    // auto-eligible: plain text h1/h2 headings (no nested elements like <em>/<br>)
    document.querySelectorAll("h1, h2").forEach(function (el) {
      if (el.children.length === 0 && el.textContent.trim().length > 2 && !el.classList.contains("split-text")) {
        el.classList.add("split-text", "title-shine");
      }
    });
    var els = document.querySelectorAll(".split-text");
    els.forEach(splitText);
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("in-view"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in-view");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.25 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- number scramble ---------- */
  function initScramble() {
    var els = document.querySelectorAll(".scramble[data-to]");
    if (!els.length) return;
    function scrambleTo(el) {
      var target = parseFloat(el.getAttribute("data-to"));
      var dec = (el.getAttribute("data-to").split(".")[1] || "").length;
      var suffix = el.getAttribute("data-suffix") || "";
      var prefix = el.getAttribute("data-prefix") || "";
      if (reduce) { el.textContent = prefix + target.toFixed(dec) + suffix; return; }
      var frames = 28, t0 = null, dur = 1100;
      function step(ts) {
        if (!t0) t0 = ts;
        var p = Math.min((ts - t0) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        var cur = target * eased;
        el.textContent = prefix + cur.toFixed(dec) + suffix;
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = prefix + target.toFixed(dec) + suffix;
      }
      requestAnimationFrame(step);
    }
    if (!("IntersectionObserver" in window)) { els.forEach(scrambleTo); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { scrambleTo(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.5 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- counters ---------- */
  function initCounters() {
    var counters = document.querySelectorAll(".counter[data-to]");
    if (!counters.length) return;
    function run(el) {
      var to = parseFloat(el.getAttribute("data-to"));
      var dec = (el.getAttribute("data-to").split(".")[1] || "").length;
      var prefix = el.getAttribute("data-prefix") || "";
      var suffix = el.getAttribute("data-suffix") || "";
      if (reduce) { el.textContent = prefix + to.toFixed(dec) + suffix; return; }
      var start = 0, dur = 1400, t0 = null;
      el.classList.add("counting");
      function step(ts) {
        if (!t0) t0 = ts;
        var p = Math.min((ts - t0) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = prefix + (start + (to - start) * eased).toFixed(dec) + suffix;
        if (p < 1) requestAnimationFrame(step);
        el.classList.remove("counting");
      }
      requestAnimationFrame(step);
    }
    if (!("IntersectionObserver" in window)) { counters.forEach(run); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { io.observe(el); });
  }

  /* ---------- marquee ---------- */
  function initMarquee() {
    document.querySelectorAll(".marquee-track").forEach(function (track) {
      if (track.dataset.duplicated) return;
      track.dataset.duplicated = "1";
      track.innerHTML += track.innerHTML;
    });
  }

  /* ---------- magnetic buttons ---------- */
  function initMagnetic() {
    if (!canHover || reduce) return;
    document.querySelectorAll(".magnetic").forEach(function (el) {
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect();
        var mx = (e.clientX - r.left - r.width / 2) * 0.35;
        var my = (e.clientY - r.top - r.height / 2) * 0.35;
        el.style.transform = "translate(" + mx + "px," + my + "px)";
      });
      el.addEventListener("mouseleave", function () { el.style.transform = ""; });
    });
  }

  /* ---------- button ripple ---------- */
  function initRipple() {
    document.querySelectorAll(".ripple").forEach(function (btn) {
      if (btn.dataset.ripBound) return;
      btn.dataset.ripBound = "1";
      btn.addEventListener("click", function (e) {
        var r = btn.getBoundingClientRect();
        var span = document.createElement("span");
        span.className = "rip";
        var size = Math.max(r.width, r.height);
        span.style.width = span.style.height = size + "px";
        span.style.left = (e.clientX - r.left - size / 2) + "px";
        span.style.top = (e.clientY - r.top - size / 2) + "px";
        btn.appendChild(span);
        setTimeout(function () { span.remove(); }, 600);
      });
    });
  }

  /* ---------- scroll progress + back-to-top (GSAP-powered if available) ---------- */
  function initScrollUI() {
    var bar = document.querySelector(".scroll-progress");
    var top = document.getElementById("backToTop");
    function update() {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      var pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
      if (bar) bar.style.width = pct + "%";
      if (top) top.classList.toggle("show", h.scrollTop > 600);
    }
    window.addEventListener("scroll", function () { requestAnimationFrame(update); }, { passive: true });
    update();
    if (top) {
      top.addEventListener("click", function () {
        if (window.BEHINTECK_LENIS) window.BEHINTECK_LENIS.scrollTo(0);
        else if (window.gsap && window.ScrollToPlugin && !reduce) window.gsap.to(window, { duration: 1, scrollTo: 0 });
        else window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      });
    }
  }

  /* ---------- run ---------- */
  function init() {
    var aosOn = initAOS();
    if (!aosOn) initReveal();
    initStagger();
    initSmoothScroll();
    initGSAP();
    initHorizontal();
    initTilt();
    initTextReveal();
    initScramble();
    initCounters();
    initMarquee();
    initMagnetic();
    initRipple();
    initScrollUI();
  }

  document.addEventListener("DOMContentLoaded", init);
  window.BEHINTECK_MOTION = {
    refresh: function () {
      initReveal(); initStagger(); initTextReveal(); initScramble(); initCounters();
      initTilt(); initMagnetic();
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    }
  };
})();
