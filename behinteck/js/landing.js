/* BEHINTECK Material Explorer — native scroll, event-driven canvas, local RFQ. */
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    var D = window.BEHINTECK,
      H = window.BEHINTECK_HELP,
      RFQ = window.BEHINTECK_RFQ;
    if (!D || !H || !RFQ) return;
    var $ = function (id) {
      return document.getElementById(id);
    };
    var t = H.t,
      fa = document.documentElement.lang === "fa";
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    var picks = [
      "PRD-001",
      "PRD-004",
      "PRD-006",
      "PRD-010",
      "PRD-011",
      "PRD-012",
    ].map(function (id) {
      return D.products.find(function (p) {
        return p.id === id;
      });
    });
    var name = function (p) {
      return fa ? p.fa : p.name;
    };
    var category = function (p) {
      return fa ? p.cat_fa : p.cat;
    };
    var esc = function (s) {
      return String(s).replace(/[&<>"']/g, function (c) {
        return {
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        }[c];
      });
    };
    var pad = function (n) {
      return String(n).padStart(2, "0");
    };
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.dataset.i18nAria));
    });
    $("materialDial").setAttribute("aria-label", t("alDialAria"));
    $("dialDots").setAttribute("aria-label", t("alProductsAria"));
    $("catalogFilters").setAttribute("aria-label", t("alCategoriesAria"));
    $("productLightbox").setAttribute("aria-label", t("alPhotoAria"));
    var menu = $("menuBtn"),
      navigation = document.querySelector(".main-nav");
    if (menu && navigation) {
      navigation.id = "landingNavigation";
      menu.setAttribute("aria-label", t("alMenu"));
      menu.setAttribute("aria-controls", navigation.id);
      menu.setAttribute("aria-expanded", "false");
      menu.addEventListener("click", function () {
        menu.setAttribute(
          "aria-expanded",
          String(document.body.classList.contains("menu-open")),
        );
      });
      document.addEventListener("keydown", function (e) {
        if (
          e.key === "Escape" &&
          document.body.classList.contains("menu-open")
        ) {
          document.body.classList.remove("menu-open");
          menu.setAttribute("aria-expanded", "false");
          menu.focus();
        }
      });
    }

    // Canvas geometry is cached on resize, never read inside animation frames.
    var explorer = $("explorer"),
      dial = $("materialDial"),
      ring = $("ringCanvas"),
      disc = $("discCanvas");
    var ctx = ring.getContext("2d"),
      bg = disc.getContext("2d");
    var size = 500,
      heroStart = 0,
      heroTravel = 1,
      pinEnabled = true,
      visible = true;
    var selected = 0,
      angle = 0,
      target = 0,
      frame = 0,
      settleTimer = 0,
      swapTimer = 0;
    var dots = [];
    picks.forEach(function (p, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", name(p));
      b.setAttribute("aria-pressed", String(i === 0));
      b.addEventListener("click", function () {
        go(i);
      });
      $("dialDots").appendChild(b);
      dots.push(b);
    });
    function resize() {
      size = dial.clientWidth || 500;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      [ring, disc].forEach(function (c) {
        c.width = Math.round(size * dpr);
        c.height = Math.round(size * dpr);
        c.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0);
      });
      var rect = explorer.getBoundingClientRect(),
        pin = explorer.firstElementChild;
      heroStart =
        rect.top + window.scrollY - parseFloat(getComputedStyle(pin).top || 0);
      heroTravel = Math.max(1, explorer.offsetHeight - pin.offsetHeight);
      pinEnabled =
        getComputedStyle(pin).position === "sticky" && heroTravel > 100;
      drawDisc();
      drawRing();
      onScroll();
    }
    function circle(c, r, color, width) {
      c.beginPath();
      c.arc(size / 2, size / 2, r, 0, Math.PI * 2);
      c.strokeStyle = color;
      c.lineWidth = width || 1;
      c.stroke();
    }
    function drawDisc() {
      if (!bg) return;
      bg.clearRect(0, 0, size, size);
      var gradient = bg.createRadialGradient(
        size / 2,
        size / 2,
        size * 0.24,
        size / 2,
        size / 2,
        size * 0.45,
      );
      gradient.addColorStop(0, "#121a25");
      gradient.addColorStop(0.55, "#1a2532");
      gradient.addColorStop(0.7, "#303e4b");
      gradient.addColorStop(0.78, "#111924");
      gradient.addColorStop(1, "#0c131d");
      bg.beginPath();
      bg.arc(size / 2, size / 2, size * 0.44, 0, Math.PI * 2);
      bg.fillStyle = gradient;
      bg.fill();
      [0.275, 0.294, 0.32, 0.375, 0.433, 0.443, 0.48].forEach(function (r, i) {
        circle(bg, size * r, i % 2 ? "#68778755" : "#aeb8c233");
      });
      for (var i = 0; i < 180; i++) {
        var a = (i / 180) * Math.PI * 2;
        bg.beginPath();
        bg.moveTo(
          size / 2 + Math.cos(a) * size * 0.434,
          size / 2 + Math.sin(a) * size * 0.434,
        );
        bg.lineTo(
          size / 2 + Math.cos(a) * size * 0.44,
          size / 2 + Math.sin(a) * size * 0.44,
        );
        bg.strokeStyle = "#aeb8c233";
        bg.stroke();
      }
    }
    function drawRing() {
      if (!ctx) return;
      ctx.clearRect(0, 0, size, size);
      ctx.save();
      ctx.translate(size / 2, size / 2);
      ctx.rotate((-angle * Math.PI) / 180);
      for (var i = 0; i < 120; i++) {
        var a = (i / 120) * Math.PI * 2,
          major = i % 20 === 0,
          medium = i % 5 === 0;
        var r = size * 0.409,
          inner = r - ((major ? 19 : medium ? 11 : 5) * size) / 500;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * inner, Math.sin(a) * inner);
        ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        ctx.strokeStyle = major ? "#cbd4dd" : medium ? "#738391" : "#506171";
        ctx.lineWidth = major ? 1.5 : 1;
        ctx.stroke();
      }
      picks.forEach(function (p, i) {
        var a = (i * Math.PI) / 3;
        ctx.save();
        ctx.rotate(a);
        ctx.translate(size * 0.35, 0);
        ctx.rotate(Math.PI / 2);
        ctx.font = "500 " + Math.max(8, size * 0.019) + "px monospace";
        ctx.textAlign = "center";
        ctx.fillStyle = selected === i ? "#e6b1b8" : "#9daab7";
        ctx.fillText(pad(i + 1) + " / " + p.cat.toUpperCase(), 0, 0);
        ctx.restore();
      });
      ctx.restore();
    }
    function tick() {
      frame = 0;
      if (!visible || document.hidden) return;
      var diff = target - angle;
      angle = reduced.matches
        ? target
        : Math.abs(diff) < 0.04
          ? target
          : angle + diff * 0.13;
      drawRing();
      ring.style.filter =
        !reduced.matches && Math.abs(diff) > 8
          ? "blur(" + Math.min(1.3, Math.abs(diff) / 80) + "px)"
          : "";
      if (Math.abs(target - angle) > 0.01) frame = requestAnimationFrame(tick);
    }
    function wake() {
      if (!frame && visible && !document.hidden)
        frame = requestAnimationFrame(tick);
    }
    function update(index, initial) {
      if (index === selected && !initial) return;
      selected = index;
      var p = picks[index];
      $("productIndex").textContent = pad(index + 1);
      $("heroProductName").textContent = name(p);
      $("heroProductCategory").textContent = category(p);
      $("heroProductStd").textContent = p.std;
      $("heroProductDims").textContent = p.dims;
      $("orbitLabel").textContent = p.std;
      $("orbitCode").textContent = pad(index + 1) + " / 06";
      dots.forEach(function (b, i) {
        b.setAttribute("aria-pressed", String(i === index));
      });
      $("dialPrev").disabled = index === 0;
      $("dialNext").disabled = index === picks.length - 1;
      dial.parentElement.style.setProperty("--al-spin", index);
      var image = $("heroProductImage"),
        photo = $("dialPhoto");
      clearTimeout(swapTimer);
      function swap() {
        image.src = "images/" + p.img;
        image.alt = name(p);
        photo.classList.remove("swapping");
      }
      if (initial || reduced.matches) swap();
      else {
        photo.classList.add("swapping");
        swapTimer = setTimeout(swap, 140);
      }
      if (!pinEnabled) {
        target = index * 60;
        wake();
      }
    }
    function onScroll() {
      if (visible && pinEnabled) {
        var progress = Math.max(
          0,
          Math.min(1, (window.scrollY - heroStart) / heroTravel),
        );
        target = progress * 300;
        update(Math.round(progress * 5));
        wake();
        clearTimeout(settleTimer);
        settleTimer = setTimeout(function () {
          target = selected * 60;
          wake();
        }, 180);
      }
      if (benchVisible) updateIris();
    }
    function go(i) {
      i = Math.max(0, Math.min(picks.length - 1, i));
      if (pinEnabled && !reduced.matches)
        window.scrollTo({
          top: heroStart + (i / 5) * heroTravel,
          behavior: "smooth",
        });
      else {
        update(i);
        target = i * 60;
        wake();
      }
    }
    $("dialPrev").addEventListener("click", function () {
      go(selected - 1);
    });
    $("dialNext").addEventListener("click", function () {
      go(selected + 1);
    });
    dial.addEventListener("keydown", function (e) {
      if (["ArrowRight", "ArrowLeft", "Home", "End"].indexOf(e.key) < 0) return;
      e.preventDefault();
      go(
        e.key === "Home"
          ? 0
          : e.key === "End"
            ? 5
            : selected + (e.key === "ArrowRight" ? 1 : -1),
      );
    });
    var drag = null;
    dial.addEventListener("dragstart", function (e) {
      e.preventDefault();
    });
    dial.addEventListener("pointerdown", function (e) {
      if (e.button !== 0) return;
      drag = { x: e.clientX, y: e.clientY, start: selected, moved: false };
      dial.setPointerCapture(e.pointerId);
    });
    dial.addEventListener("pointermove", function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x;
      if (
        Math.abs(dx) < 12 ||
        Math.abs(e.clientY - drag.y) > Math.abs(dx) * 1.3
      )
        return;
      drag.moved = true;
      var amount = Math.max(0, Math.min(5, drag.start - dx / (size / 5)));
      if (pinEnabled && !reduced.matches)
        window.scrollTo({
          top: heroStart + (amount / 5) * heroTravel,
          behavior: "instant",
        });
      else {
        update(Math.round(amount));
        target = amount * 60;
        wake();
      }
    });
    function endDrag() {
      if (drag && drag.moved) {
        target = selected * 60;
        wake();
      }
      drag = null;
    }
    dial.addEventListener("pointerup", endDrag);
    dial.addEventListener("pointercancel", endDrag);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", resize, { passive: true });
    reduced.addEventListener("change", resize);
    var heroObserver = new IntersectionObserver(
      function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) onScroll();
        else {
          cancelAnimationFrame(frame);
          frame = 0;
        }
      },
      { rootMargin: "-75px 0px 0px 0px" },
    );
    heroObserver.observe(explorer);
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) {
        if (visible) onScroll();
        if (benchVisible) updateIris();
      }
    });

    // Nine metal blades. Only the visible bench responds to scrolling.
    var blades = [],
      benchVisible = false,
      benchStart = 0,
      benchHeight = 1,
      viewport = window.innerHeight;
    for (var b = 0; b < 9; b++) {
      var group = document.createElementNS("http://www.w3.org/2000/svg", "g");
      group.setAttribute("transform", "rotate(" + b * 40 + " 250 250)");
      var blade = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "path",
      );
      blade.setAttribute(
        "d",
        "M250 165 Q342 130 452 35 L570 350 Q404 465 250 335 L220 240Z",
      );
      blade.setAttribute("fill", "url(#irisMetal)");
      blade.setAttribute("stroke", "#8897a6");
      blade.setAttribute("stroke-opacity", ".4");
      blade.setAttribute("stroke-width", ".8");
      group.appendChild(blade);
      $("irisBlades").appendChild(group);
      blades.push(blade);
    }
    var aperture = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "polygon",
    );
    aperture.setAttribute("fill", "#080e16");
    aperture.setAttribute("stroke", "#8897a6");
    aperture.setAttribute("stroke-opacity", ".45");
    $("irisSvg").appendChild(aperture);
    function benchMetrics() {
      var r = $("bench").getBoundingClientRect();
      benchStart = r.top + window.scrollY;
      benchHeight = r.height;
      viewport = window.innerHeight;
    }
    function updateIris() {
      if (document.hidden) return;
      var p = reduced.matches
        ? 0.65
        : Math.max(
            0,
            Math.min(
              1,
              (window.scrollY + viewport - benchStart) /
                (viewport + benchHeight * 0.45),
            ),
          );
      blades.forEach(function (blade) {
        blade.setAttribute(
          "transform",
          "rotate(" + (-15 + p * 38) + " 250 180) translate(" + p * 35 + " 0)",
        );
      });
      var points = [];
      for (var i = 0; i < 9; i++) {
        var a = ((i * 40 + p * 30) * Math.PI) / 180,
          r = 49 + p * 54;
        points.push(250 + Math.cos(a) * r + "," + (250 + Math.sin(a) * r));
      }
      aperture.setAttribute("points", points.join(" "));
    }
    var statsStarted = false;
    function countStats() {
      if (statsStarted) return;
      statsStarted = true;
      var start = performance.now(),
        stats = Array.from(document.querySelectorAll("[data-count]"));
      function count(now) {
        var progress = reduced.matches ? 1 : Math.min(1, (now - start) / 1100),
          ease = 1 - Math.pow(1 - progress, 3);
        stats.forEach(function (el) {
          el.textContent = Math.round(
            D[el.dataset.count].length * ease,
          ).toLocaleString(fa ? "fa-IR" : "en-US");
        });
        if (progress < 1) requestAnimationFrame(count);
      }
      requestAnimationFrame(count);
    }
    var benchObserver = new IntersectionObserver(function (entries) {
      benchVisible = entries[0].isIntersecting;
      if (benchVisible) {
        benchMetrics();
        updateIris();
      }
    });
    benchObserver.observe($("bench"));
    var statsObserver = new IntersectionObserver(
      function (entries) {
        if (entries[0].isIntersecting) {
          countStats();
          statsObserver.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    statsObserver.observe(document.querySelector(".al-stats"));
    window.addEventListener("resize", benchMetrics, { passive: true });

    // Catalog uses the same source of truth as the technical product pages.
    var filters = [
      { key: "all", label: t("alFilterAll") },
      { key: "solid", label: t("alFilterSolid") },
      { key: "flat", label: t("alFilterFlat") },
      { key: "hollow", label: t("alFilterHollow") },
      { key: "special", label: t("alFilterSpecial") },
    ];
    function groupOf(p) {
      var n = Number(p.id.slice(-3));
      return n <= 3 ? "solid" : n <= 5 ? "flat" : n <= 9 ? "hollow" : "special";
    }
    function renderCatalog(filter) {
      var grid = $("catalogGrid");
      grid.innerHTML = "";
      D.products
        .filter(function (p) {
          return filter === "all" || groupOf(p) === filter;
        })
        .forEach(function (p, i) {
          var card = document.createElement("article");
          card.className = "al-card";
          card.style.animationDelay = Math.min(i * 30, 180) + "ms";
          card.innerHTML =
            '<button class="al-card-image" type="button" aria-label="' +
            esc(t("alInspect") + ": " + name(p)) +
            '"><img src="images/' +
            esc(p.img) +
            '" alt="' +
            esc(name(p)) +
            '" loading="lazy" decoding="async" width="600" height="450"><span class="al-card-id al-mono">' +
            esc(p.id) +
            '</span><span class="al-card-inspect" aria-hidden="true">↗</span></button><div class="al-card-info"><div class="al-card-head"><h3>' +
            esc(name(p)) +
            '</h3><button class="al-card-add" type="button" aria-label="' +
            esc(t("alConfigure") + ": " + name(p)) +
            '">+</button></div><p class="al-mono">' +
            esc(p.std) +
            " · " +
            p.grades.length +
            " " +
            esc(t("alGradesUnit")) +
            "</p></div>";
          card.querySelectorAll("button").forEach(function (btn) {
            btn.addEventListener("click", function () {
              openProduct(p, btn);
            });
          });
          grid.appendChild(card);
        });
      $("catalogFilters")
        .querySelectorAll("button")
        .forEach(function (btn) {
          btn.setAttribute(
            "aria-pressed",
            String(btn.dataset.filter === filter),
          );
        });
      benchMetrics();
    }
    filters.forEach(function (f) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = f.label;
      btn.dataset.filter = f.key;
      btn.addEventListener("click", function () {
        renderCatalog(f.key);
      });
      $("catalogFilters").appendChild(btn);
    });
    renderCatalog("all");

    // Native dialogs provide focus trapping, Escape, and inert background.
    var activeProduct = picks[0],
      returnFocus = null;
    var scrollLocks = 0,
      savedOverflow = "";
    function showDialog(dialog) {
      if (dialog.open) return;
      if (!scrollLocks) {
        savedOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
      }
      scrollLocks++;
      dialog.showModal();
    }
    function openProduct(p, trigger) {
      activeProduct = p;
      returnFocus = trigger;
      $("drawerId").textContent = p.id + " / TITANIUM";
      $("drawerCat").textContent = category(p);
      $("drawerTitle").textContent = name(p);
      $("drawerDescription").textContent = fa ? p.desc_fa : p.desc_en;
      $("drawerStd").textContent = p.std;
      $("drawerDims").textContent = p.dims;
      $("drawerImage").src = "images/" + p.img;
      $("drawerImage").alt = name(p);
      $("drawerInspection").checked = false;
      $("drawerFullPage").href = "product.html?id=" + encodeURIComponent(p.id);
      var select = $("drawerGrade");
      select.innerHTML = "";
      p.grades.forEach(function (id) {
        var g = D.grades.find(function (g) {
          return g.id === id;
        });
        if (!g) return;
        var o = document.createElement("option");
        o.value = id;
        o.textContent = (fa ? g.fa : g.code) + " / " + g.uns;
        select.appendChild(o);
      });
      showDialog($("productDrawer"));
    }
    $("heroDetails").addEventListener("click", function () {
      openProduct(picks[selected], this);
    });
    document.querySelectorAll("dialog").forEach(function (dialog) {
      dialog.addEventListener("close", function () {
        scrollLocks = Math.max(0, scrollLocks - 1);
        if (!scrollLocks) document.body.style.overflow = savedOverflow;
        if (dialog.id === "productDrawer" && returnFocus)
          returnFocus.focus({ preventScroll: true });
      });
      dialog.addEventListener("click", function (e) {
        if (e.target === dialog) {
          var r = dialog.getBoundingClientRect();
          if (
            e.clientX < r.left ||
            e.clientX > r.right ||
            e.clientY < r.top ||
            e.clientY > r.bottom
          )
            dialog.close();
        }
      });
    });
    document.querySelectorAll("[data-close]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        $(btn.dataset.close).close();
      });
    });
    $("detailImageButton").addEventListener("click", function () {
      $("lightboxImage").src = "images/" + activeProduct.img;
      $("lightboxImage").alt = name(activeProduct);
      showDialog($("productLightbox"));
    });
    if (fine) {
      var tiltX = 0.5,
        tiltY = 0.5;
      $("detailImageButton").addEventListener("pointerenter", function () {
        var r = this.getBoundingClientRect();
        this._tiltBounds = { x: r.left, y: r.top, w: r.width, h: r.height };
      });
      $("detailImageButton").addEventListener("pointermove", function (e) {
        if (reduced.matches || !this._tiltBounds) return;
        var r = this._tiltBounds;
        tiltX = (e.clientX - r.x) / r.w - 0.5;
        tiltY = (e.clientY - r.y) / r.h - 0.5;
        this.style.transform =
          "perspective(800px) rotateX(" +
          -tiltY * 8 +
          "deg) rotateY(" +
          tiltX * 8 +
          "deg)";
      });
      $("detailImageButton").addEventListener("pointerleave", function () {
        this.style.transform = "";
      });
    }

    var toastTimer;
    function toast(message) {
      clearTimeout(toastTimer);
      $("quoteToast").textContent = message;
      $("quoteToast").classList.add("show");
      toastTimer = setTimeout(function () {
        $("quoteToast").classList.remove("show");
      }, 3200);
    }
    function safeItems() {
      try {
        var items = RFQ.items();
        return Array.isArray(items) ? items : [];
      } catch (e) {
        return [];
      }
    }
    function renderQuote() {
      var items = safeItems(),
        box = $("quoteItems");
      box.innerHTML = "";
      box.className = "al-quote-items";
      $("quoteCount").textContent = items.reduce(function (sum, it) {
        return sum + (Number(it.qty) || 1);
      }, 0);
      if (!items.length) {
        var empty = document.createElement("p");
        empty.className = "al-quote-empty";
        empty.textContent = t("alQuoteEmpty");
        box.appendChild(empty);
      }
      items.forEach(function (it) {
        var row = document.createElement("div");
        row.className = "al-quote-line";
        var text = document.createElement("span");
        text.textContent = it.name || "";
        var spec = document.createElement("small");
        spec.textContent = (it.spec || "") + " × " + (it.qty || 1);
        text.appendChild(spec);
        var remove = document.createElement("button");
        remove.type = "button";
        remove.textContent = "×";
        remove.setAttribute(
          "aria-label",
          t("alRemove") + ": " + (it.name || ""),
        );
        remove.addEventListener("click", function () {
          try {
            RFQ.remove(it.key);
            renderQuote();
            $("quoteToggle").focus();
          } catch (e) {
            toast(t("alStorageError"));
          }
        });
        row.appendChild(text);
        row.appendChild(remove);
        box.appendChild(row);
      });
    }
    $("quoteToggle").addEventListener("click", function () {
      var open = $("quoteDropdown").hidden;
      $("quoteDropdown").hidden = !open;
      this.setAttribute("aria-expanded", String(open));
      if (open) renderQuote();
    });
    document.addEventListener("click", function (e) {
      if (!$("quoteWidget").contains(e.target)) {
        $("quoteDropdown").hidden = true;
        $("quoteToggle").setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !$("quoteDropdown").hidden) {
        $("quoteDropdown").hidden = true;
        $("quoteToggle").setAttribute("aria-expanded", "false");
        $("quoteToggle").focus();
      }
    });
    window.addEventListener("storage", function (e) {
      if (e.key === "bh-rfq-draft") renderQuote();
    });
    function fly(image, from) {
      if (reduced.matches) return;
      var to = $("quoteToggle").getBoundingClientRect();
      var el = document.createElement("img");
      el.src = image;
      el.alt = "";
      el.className = "al-fly";
      el.style.left = from.left + from.width / 2 - 32 + "px";
      el.style.top = from.top + from.height / 2 - 32 + "px";
      document.body.appendChild(el);
      var x = to.left + to.width / 2 - (from.left + from.width / 2),
        y = to.top + to.height / 2 - (from.top + from.height / 2);
      if (!el.animate) {
        el.remove();
        return;
      }
      var anim = el.animate(
        [
          { transform: "translate(0,0) scale(1)", opacity: 1 },
          {
            transform:
              "translate(" +
              x * 0.45 +
              "px," +
              (y * 0.45 - 130) +
              "px) scale(.8)",
            opacity: 0.9,
            offset: 0.5,
          },
          {
            transform: "translate(" + x + "px," + y + "px) scale(.15)",
            opacity: 0,
          },
        ],
        { duration: 800, easing: "cubic-bezier(.3,.05,.4,1)" },
      );
      anim.onfinish = function () {
        el.remove();
      };
      $("quoteFlash").classList.remove("flash");
      requestAnimationFrame(function () {
        $("quoteFlash").classList.add("flash");
      });
    }
    $("drawerAdd").addEventListener("click", function () {
      var p = activeProduct,
        g = D.grades.find(function (g) {
          return g.id === $("drawerGrade").value;
        }),
        extra = $("drawerInspection").checked;
      if (!g) return;
      var spec =
        g.code +
        " · " +
        p.std +
        " · " +
        p.dims +
        (extra ? " · PMI/XRF requested" : "");
      try {
        RFQ.add({
          id: p.id + "-" + g.id + (extra ? "-pmi" : ""),
          name: name(p),
          grade: g.code,
          form: p.cat,
          spec: spec,
          qty: 1,
        });
      } catch (e) {
        toast(t("alStorageError"));
        return;
      }
      var rect = $("drawerImage").getBoundingClientRect();
      $("productDrawer").close();
      renderQuote();
      fly("images/" + p.img, rect);
      toast(t("addedToQuote"));
    });
    renderQuote();

    // Honest, local-only consultation handoff to the existing RFQ draft.
    var today = new Date(),
      localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
        .toISOString()
        .slice(0, 10);
    $("consultDate").min = localDate;
    $("consultForm").addEventListener("submit", function (e) {
      e.preventDefault();
      if (!this.reportValidity()) return;
      var topic = $("consultTopic").selectedOptions[0].textContent;
      var spec = [
        t("alName") + ": " + $("consultName").value.trim(),
        t("alEmail") + ": " + $("consultEmail").value.trim(),
        topic,
        $("consultDate").value,
        $("consultBrief").value.trim(),
      ]
        .filter(Boolean)
        .join(" · ");
      try {
        RFQ.remove("consultation-brief");
        RFQ.add({
          id: "consultation-brief",
          name: t("alConsultDraftName"),
          spec: spec,
          qty: 1,
        });
      } catch (err) {
        toast(t("alStorageError"));
        return;
      }
      renderQuote();
      showDialog($("consultSuccess"));
    });
    // ResizeObserver catches font/layout changes without a per-frame layout read.
    if (window.ResizeObserver) {
      var observer = new ResizeObserver(function () {
        resize();
        benchMetrics();
      });
      observer.observe(explorer.firstElementChild);
    }
    if (document.fonts)
      document.fonts.ready.then(function () {
        resize();
        benchMetrics();
      });
    update(0, true);
    resize();
    benchMetrics();
    updateIris();
  });
})();
