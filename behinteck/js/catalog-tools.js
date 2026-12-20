/* Product selection tools. No supplier dossiers, external plugins or tracking. */
(function () {
  "use strict";
  function init() {
    var I = window.BEHINTECK_I18N,
      D = window.BEHINTECK || { products: [], grades: [] };
    if (!I) return;
    var fa = I.lang() === "fa",
      t = I.t,
      products = D.products || [];
    var esc = function (s) {
      return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
        return {
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        }[c];
      });
    };
    var label = function (p) {
      return fa ? p.fa : p.name;
    };
    var category = function (p) {
      return fa ? p.cat_fa : p.cat;
    };
    var byId = function (id) {
      return products.find(function (p) {
        return p.id === id;
      });
    };
    var selected = [];
    try {
      var stored = JSON.parse(localStorage.getItem("bh-compare") || "[]");
      if (Array.isArray(stored))
        selected = stored
          .filter(function (id, i) {
            return byId(id) && stored.indexOf(id) === i;
          })
          .slice(0, 4);
    } catch (e) {}
    var status = document.createElement("div");
    status.className = "tool-toast";
    status.setAttribute("role", "status");
    document.body.appendChild(status);
    var timer;
    function notify(msg) {
      clearTimeout(timer);
      status.textContent = msg;
      status.classList.add("show");
      timer = setTimeout(function () {
        status.classList.remove("show");
      }, 2800);
    }
    function save() {
      try {
        localStorage.setItem("bh-compare", JSON.stringify(selected));
      } catch (e) {
        notify(t("toolStorage"));
      }
      refresh();
    }
    function toggle(id) {
      if (selected.indexOf(id) >= 0)
        selected = selected.filter(function (v) {
          return v !== id;
        });
      else {
        if (selected.length >= 4) {
          notify(t("toolLimit"));
          return;
        }
        selected.push(id);
      }
      save();
      renderComparison();
    }
    function button(p) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "btn btn-outline btn-sm compare-select";
      b.dataset.compare = p.id;
      b.addEventListener("click", function () {
        toggle(p.id);
      });
      return b;
    }
    function refresh() {
      document.querySelectorAll("[data-compare]").forEach(function (b) {
        var yes = selected.indexOf(b.dataset.compare) >= 0;
        b.setAttribute("aria-pressed", String(yes));
        b.textContent = t(yes ? "toolRemove" : "toolAddCompare");
      });
      var count = document.getElementById("compareCount");
      if (count) count.textContent = selected.length;
      var tray = document.querySelector(".compare-tray");
      if (tray) tray.hidden = selected.length === 0;
    }
    var path = location.pathname.split("/").pop() || "index.html";
    document
      .querySelectorAll('#industriesHome a[href*="industry.html?id="]')
      .forEach(function (a) {
        var id = new URL(a.href).searchParams.get("id"),
          i = (D.industries || []).find(function (i) {
            return i.id === id;
          }),
          span = a.querySelector(".fc-label");
        if (i && span && span.firstChild)
          span.firstChild.textContent = fa ? i.fa : i.name;
      });

    if (products.length && !["catalog.html", "datasheet.html", "calculator.html"].includes(path)) {
      var tray = document.createElement("aside");
      tray.className = "compare-tray";
      tray.innerHTML =
        '<a href="compare.html">' +
        esc(t("toolCompare")) +
        ' <strong id="compareCount">0</strong></a><button type="button" aria-label="' +
        esc(t("toolClear")) +
        '">×</button>';
      tray.querySelector("button").addEventListener("click", function () {
        selected = [];
        save();
        renderComparison();
      });
      document.body.appendChild(tray);
    }
    function formLinks() {
      return (
        '<div class="supply-links family-links">' +
        (D.families || [])
          .map(function (f) {
            return (
              '<a href="products.html?category=' +
              encodeURIComponent(f.name) +
              '"><img src="images/' +
              esc(f.image) +
              '" alt="" loading="lazy" decoding="async"><span>' +
              esc(fa ? f.fa : f.name) +
              '<span aria-hidden="true"><svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 16 16 4M5 4h11v11"/></svg></span></span></a>'
            );
          })
          .join("") +
        "</div>"
      );
    }
    function toolLinks(p) {
      return (
        '<a class="btn btn-outline" href="catalog.html">' +
        esc(t("toolCatalog")) +
        "</a>" +
        (p
          ? '<a class="btn btn-outline" href="datasheet.html?id=' +
            encodeURIComponent(p.id) +
            '">' +
            esc(t("toolSheet")) +
            "</a>"
          : "") +
        '<a class="btn btn-outline" href="compare.html">' +
        esc(t("toolCompare")) +
        "</a>"
      );
    }
    var home = document.querySelector("body > .ti-stage, body > .hero");
    if (home) {
      var forms = document.createElement("section");
      forms.id = "supply-forms";
      forms.className = "section white supply-feature";
      forms.innerHTML =
        '<div class="wrap"><span class="eyebrow">SUPPLY FORMS</span><h2>' +
        esc(t("toolForms")) +
        '</h2><p class="lead">' +
        esc(t("toolFormsLead")) +
        "</p>" +
        formLinks() +
        "</div>";
      (document.getElementById("applications") || home).after(forms);
    }
    document
      .querySelectorAll(".supply-feature .supply-links:not(.family-links)")
      .forEach(function (links) {
        links.outerHTML = formLinks();
      });
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const cards = document.querySelectorAll(".supply-feature .family-links a");
    if (cards.length && "IntersectionObserver" in window) {
      const visibility = new IntersectionObserver(entries => {
        entries.forEach(entry => entry.target.classList.toggle("cards-visible", entry.isIntersecting));
      }, { rootMargin: "-12% 0px -14%" });
      document.querySelectorAll(".supply-feature .family-links").forEach(list => visibility.observe(list));
      const reveal = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("arrived");
          reveal.unobserve(entry.target);
        }
      }, { threshold: .12 });
      cards.forEach((card, index) => {
        card.style.setProperty("--order", index % 4);
        card.dataset.number = String(index + 1).padStart(2, "0");
        reveal.observe(card);
        card.addEventListener("pointermove", e => {
          if (motion.matches || e.pointerType !== "mouse") return;
          const box = card.getBoundingClientRect();
          const x = (e.clientX - box.left) / box.width;
          const y = (e.clientY - box.top) / box.height;
          card.style.setProperty("--pitch", (0.5 - y) * 11 + "deg");
          card.style.setProperty("--yaw", (x - 0.5) * 13 + "deg");
          card.style.setProperty("--glint", x * 100 + "%");
        });
      });
    }
    document.querySelectorAll(".supply-feature .family-links").forEach(list => {
      const links = Array.from(list.children);
      if (links.length < 6) return;
      const controls = document.createElement("div");
      controls.className = "supply-controls";
      list.after(controls);
      const dir = fa ? -1 : 1;
      let current = 0, gridMode = false, auto = !motion.matches;
      let visible = false, timer, start, dragged = false;
      function button(label, content, action) {
        const el = document.createElement("button");
        el.type = "button";
        el.textContent = content;
        el.setAttribute("aria-label", label);
        el.onclick = action;
        controls.append(el);
        return el;
      }
      const prev = button(fa ? "قبلی" : "Previous", fa ? "→" : "←", () => move(-1));
      const count = document.createElement("output");
      count.dir = "ltr";
      controls.append(count);
      const next = button(fa ? "بعدی" : "Next", fa ? "←" : "→", () => move(1));
      const play = button("", "", () => { auto = !auto; render(); });
      const mode = button("", "", () => { gridMode = !gridMode; render(); });
      function schedule() {
        clearTimeout(timer);
        if (auto && visible && !document.hidden && !gridMode && !start)
          timer = setTimeout(() => { current = (current + 1) % links.length; render(); }, 3500);
      }
      function move(delta) {
        auto = false;
        current = (current + delta + links.length) % links.length;
        render();
      }
      function render() {
        list.classList.toggle("orbit", !gridMode);
        links.forEach((a,i) => {
          let offset = (i-current+links.length) % links.length;
          if (offset > links.length/2) offset -= links.length;
          a.dataset.slot = String(Math.abs(offset));
          a.style.setProperty("--side", Math.sign(offset)*dir);
          a.inert = !gridMode && Math.abs(offset)>2;
          a.tabIndex = gridMode || !offset ? 0 : -1;
        });
        count.textContent = String(current+1).padStart(2,"0")+" / "+String(links.length).padStart(2,"0");
        count.setAttribute("aria-live",auto ? "off" : "polite");
        play.innerHTML = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="' +
          (auto ? "M3 2h3v12H3zM10 2h3v12h-3z" : "M3 1l11 7-11 7z") + '"/></svg>';
        play.setAttribute("aria-label",auto ? (fa?"مکث":"Pause") : (fa?"پخش":"Play"));
        mode.textContent = gridMode ? (fa?"نمای چرخشی":"Carousel") : (fa?"نمایش همه":"View all");
        mode.setAttribute("aria-label",mode.textContent);
        for (const el of [prev,next,count,play]) el.hidden=gridMode;
        schedule();
      }
      list.addEventListener("focusin",()=>{ if(auto) { auto=false; render(); } });
      list.addEventListener("pointerenter",e=>{ if(e.pointerType==="mouse") clearTimeout(timer); });
      list.addEventListener("pointerleave",schedule);
      list.addEventListener("keydown",e=>{
        if(gridMode || !["ArrowLeft","ArrowRight"].includes(e.key)) return;
        e.preventDefault();
        move(e.key==="ArrowRight"?dir:-dir);
        links[current].focus({preventScroll:true});
      });
      list.addEventListener("dragstart",e=>{ if(!gridMode) e.preventDefault(); });
      list.addEventListener("pointerdown",e=>{
        dragged=false;
        if(gridMode || !e.isPrimary || e.button!==0) return;
        start=e.clientX;
        e.target.closest("a")?.setPointerCapture(e.pointerId);
        clearTimeout(timer);
      });
      list.addEventListener("pointerup",e=>{
        if(start==null) return;
        const dx=e.clientX-start;
        start=null;
        dragged=Math.abs(dx)>32;
        if(dragged) move(-Math.sign(dx)*dir);
        else schedule();
      });
      list.addEventListener("pointercancel",()=>{start=null;schedule()});
      list.addEventListener("click",e=>{if(dragged && e.detail){e.preventDefault();dragged=false;}},true);
      document.addEventListener("visibilitychange",schedule);
      motion.addEventListener("change",()=>{auto=false;render()});
      render();
      new IntersectionObserver(([entry])=>{
        visible=entry.isIntersecting;
        schedule();
      },{threshold:.35}).observe(list);
    });
    var grid = document.getElementById("productGrid");
    if (grid) {
      function addButtons() {
        grid.querySelectorAll("article").forEach(function (card) {
          if (card.querySelector("[data-compare]")) return;
          var link = card.querySelector('a[href*="product.html?id="]');
          if (!link) return;
          var p = byId(new URL(link.href).searchParams.get("id"));
          if (p) card.querySelector(".card-body").appendChild(button(p));
        });
        refresh();
      }
      new MutationObserver(addButtons).observe(grid, { childList: true });
      addButtons();
    }
    var active =
      path === "product.html"
        ? byId(new URLSearchParams(location.search).get("id") || "PRD-001")
        : null;
    if (active) {
      var actions = document.createElement("div");
      actions.className = "wrap tool-actions detail-tools";
      actions.innerHTML = toolLinks(active);
      actions.appendChild(button(active));
      actions.setAttribute("role", "region");
      actions.setAttribute("aria-label", t("toolQuickActions"));
      var productHead = document.querySelector("#app .page-head");
      if (productHead) productHead.after(actions);
      else document.getElementById("app").prepend(actions);
    }
    function gradeNames(p) {
      return p.grades
        .map(function (id) {
          var g = (D.grades || []).find(function (g) {
            return g.id === id;
          });
          return g ? (fa ? g.fa : g.code) : id;
        })
        .join(" · ");
    }
    function renderComparison() {
      var app = document.getElementById("comparisonApp");
      if (!app) return;
      app.innerHTML = "";
      if (!selected.length) {
        var empty = document.createElement("p");
        empty.textContent = t("toolEmpty");
        app.appendChild(empty);
        return;
      }
      var table = document.createElement("table");
      table.className = "ttable comparison-table";
      var rows = [
        [
          "products",
          function (p) {
            return label(p);
          },
        ],
        ["category", category],
        ["grade", gradeNames],
        [
          "dimensions",
          function (p) {
            return p.dims;
          },
        ],
        [
          "governingStandard",
          function (p) {
            return p.std;
          },
        ],
        [
          "sourcingStatus",
          function () {
            return t("toolMissing");
          },
        ],
      ];
      var ps = selected.map(byId);
      table.innerHTML =
        "<thead><tr><th>" +
        esc(t("toolCompare")) +
        "</th>" +
        ps
          .map(function (p) {
            return (
              '<th><img src="images/' +
              esc(p.img) +
              '" alt="' +
              esc(label(p)) +
              '" width="220" height="164"><a href="product.html?id=' +
              esc(p.id) +
              '">' +
              esc(label(p)) +
              "</a></th>"
            );
          })
          .join("") +
        "</tr></thead><tbody>" +
        rows
          .map(function (row) {
            return (
              '<tr><th scope="row">' +
              esc(t(row[0])) +
              "</th>" +
              ps
                .map(function (p) {
                  return "<td><bdi>" + esc(row[1](p)) + "</bdi></td>";
                })
                .join("") +
              "</tr>"
            );
          })
          .join("") +
        "</tbody>";
      app.appendChild(table);
      var controls = document.createElement("div");
      controls.className = "tool-actions";
      ps.forEach(function (p) {
        controls.appendChild(button(p));
      });
      app.appendChild(controls);
      refresh();
    }
    renderComparison();
    function documentProduct(p) {
      var grades = p.grades
        .map(function (id) {
          return (D.grades || []).find(function (g) {
            return g.id === id;
          });
        })
        .filter(Boolean);
      return (
        '<article class="sheet-page" id="' +
        esc(p.id) +
        '"><div class="sheet-top"><strong>BEHINTECH</strong><span>' +
        esc(p.id) +
        ' · REV 01</span></div><div class="sheet-heading"><div><p class="eyebrow">' +
        esc(category(p)) +
        "</p><h2>" +
        esc(label(p)) +
        "</h2><p>" +
        esc(fa ? p.desc_fa : p.desc_en) +
        '</p></div><img src="images/' +
        esc(p.img) +
        '" alt="' +
        esc(label(p)) +
        '" width="300" height="224"></div><dl class="sheet-specs">' +
        [
          ["category", category(p)],
          ["dimensions", p.dims],
          ["governingStandard", p.std],
          ["grade", gradeNames(p)],
          ["sourcingStatus", t("toolMissing")],
        ]
          .map(function (r) {
            return (
              "<div><dt>" +
              esc(t(r[0])) +
              "</dt><dd>" +
              esc(r[1] || t("toolMissing")) +
              "</dd></div>"
            );
          })
          .join("") +
        "</dl>" +
        (grades.length
          ? "<h3>" +
            esc(t("typicalGrades")) +
            "</h3><table><thead><tr><th>" +
            esc(t("grade")) +
            "</th><th>UNS</th><th>ρ g/cm³</th><th>UTS MPa</th><th>YS MPa</th></tr></thead><tbody>" +
            grades
              .map(function (g) {
                return (
                  "<tr><td>" +
                  esc(fa ? g.fa : g.code) +
                  "</td><td>" +
                  esc(g.uns) +
                  "</td><td>" +
                  g.density +
                  "</td><td>" +
                  g.uts +
                  "</td><td>" +
                  g.ys +
                  "</td></tr>"
                );
              })
              .join("") +
            "</tbody></table>"
          : "") +
        '<p class="sheet-note">' +
        esc(t("toolReference")) +
        '</p><div class="sheet-footer">BEHINTECH · ' +
        esc(p.id) +
        '<a class="no-print" href="product.html?id=' +
        esc(p.id) +
        '">' +
        esc(t("viewDetail")) +
        "</a></div></article>"
      );
    }
    var docApp = document.getElementById("documentApp");
    if (docApp) {
      var id = new URLSearchParams(location.search).get("id"),
        single = path === "datasheet.html",
        p = byId(id);
      if (single && !p) {
        docApp.textContent = t("toolNotFound");
        document.getElementById("downloadPDF").hidden = true;
      } else {
        var list = single ? [p] : products;
        docApp.innerHTML = list.map(documentProduct).join("");
        if (single) document.title = label(p) + " — BEHINTECH";
        var pdf = document.getElementById("downloadPDF");
        pdf.href =
          "downloads/" +
          (single ? p.id : "BEHINTECH-Catalog") +
          (fa ? "" : "-en") +
          ".pdf";
      }
      document
        .getElementById("printDocument")
        .addEventListener("click", function () {
          window.print();
        });
    }
    // Explicit optional estimator with millimetre inputs, no pricing claims.
    if (products.length && !["catalog.html", "datasheet.html", "calculator.html"].includes(path)) {
      var calc = document.createElement("details");
      calc.className = "optional-calculator floating-calculator";
      calc.id = "floatingCalculator";
      calc.innerHTML =
        "<summary>" +
        esc(t("toolCalculator")) +
        ' <span class="calculator-3d-badge">3D</span></summary><div class="calculator-grid"><label>' +
        esc(t("toolShape")) +
        '<select id="weightShape"><option value="round">' +
        esc(t("toolRound")) +
        '</option><option value="sheet">' +
        esc(t("toolSheetShape")) +
        '</option><option value="tube">' +
        esc(t("toolTubeShape")) +
        "</option></select></label>" +
        [
          ["Density", "toolDensity", "4.51"],
          ["Diameter", "toolDiameter", "20"],
          ["Thickness", "toolThickness", "1"],
          ["Width", "toolWidth", "100"],
          ["Length", "toolLength", "1000"],
          ["Quantity", "toolQuantity", "1"],
        ]
          .map(function (f) {
            return (
              '<label data-dimension="' +
              f[0] +
              '">' +
              esc(t(f[1])) +
              '<input id="weight' +
              f[0] +
              '" type="number" min="0.001" step="any" value="' +
              f[2] +
              '" ' +
              (f[0] === "Quantity"
                ? 'inputmode="numeric"'
                : 'inputmode="decimal"') +
              "></label>"
            );
          })
          .join("") +
        '</div><output id="weightResult" aria-live="polite"></output><p>' +
        esc(t("toolCalcNote")) +
        "</p>";
      document.body.appendChild(calc);
      var calcSummary = calc.querySelector("summary");
      var closeCalc = document.createElement("button");
      closeCalc.type = "button";
      closeCalc.className = "btn btn-outline btn-sm calculator-close";
      closeCalc.textContent = fa ? "بستن ماشین‌حساب" : "Close calculator";
      function dismissCalc() {
        calc.open = false;
        calcSummary.focus();
      }
      closeCalc.addEventListener("click", dismissCalc);
      var fullCalc = document.createElement("a");
      fullCalc.href = "calculator.html";
      fullCalc.className = "btn btn-primary btn-sm calculator-open-3d";
      fullCalc.textContent = t("calc3dOpen");
      calcSummary.insertAdjacentElement("afterend", fullCalc);
      calc.appendChild(closeCalc);
      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && calc.open) dismissCalc();
      });
      document.addEventListener("click", function (event) {
        if (calc.open && !calc.contains(event.target)) calc.open = false;
      });
      function runCalc() {
        var val = function (id) {
            return Number(document.getElementById("weight" + id).value);
          },
          shape = document.getElementById("weightShape").value,
          d = val("Diameter"),
          w = val("Width"),
          th = val("Thickness"),
          l = val("Length"),
          q = val("Quantity"),
          rho = val("Density");
        calc.querySelector('[data-dimension="Diameter"]').hidden =
          shape === "sheet";
        calc.querySelector('[data-dimension="Width"]').hidden =
          shape !== "sheet";
        calc.querySelector('[data-dimension="Thickness"]').hidden =
          shape === "round";
        var dims = [rho, l, q].concat(
          shape === "round" ? [d] : shape === "sheet" ? [w, th] : [d, th],
        );
        var valid =
          dims.every(function (v) {
            return Number.isFinite(v) && v > 0;
          }) &&
          Number.isInteger(q) &&
          (shape !== "tube" || th < d / 2);
        var volume =
          shape === "round"
            ? ((Math.PI * d * d) / 4) * l
            : shape === "sheet"
              ? w * th * l
              : ((Math.PI * (d * d - Math.pow(d - 2 * th, 2))) / 4) * l;
        document.getElementById("weightResult").textContent = valid
          ? t("toolWeight") +
            ": " +
            ((volume * rho * q) / 1000000).toLocaleString(
              fa ? "fa-IR" : "en-US",
              { maximumFractionDigits: 3 },
            )
          : t("toolInvalid");
      }
      calc.addEventListener("input", runCalc);
      calc.addEventListener("change", runCalc);
      runCalc();
    }
    refresh();
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", init);
  else init();
})();
