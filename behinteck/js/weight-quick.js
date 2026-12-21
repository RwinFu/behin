import { calculateWeight, sections } from "./weight-math.mjs?v=lab2";
import {
  amount,
  shapes,
  shapeName,
  alloyOptions,
  handoff,
  sectionArt,
  tr,
  widthLabel,
} from "./weight-kit.mjs?v=lab2";

function mount() {
  const { t } = window.BEHINTECK_I18N;
  const panel = document.createElement("details");
  panel.className = "optional-calculator floating-calculator";
  panel.id = "floatingCalculator";
  panel.setAttribute("data-lenis-prevent", "");
  panel.innerHTML = `
    <summary><span class="calculator-3d-badge" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.6"><path d="M12 2 22 7.5V17L12 22 2 17V7.5ZM2 7.5 12 13l10-5.5M12 13v9M7 5l10 5.5"/></svg></span>${t("toolCalculator")}</summary>
    <div class="quick-report">
      <div class="quick-section"></div>
      <div><small>${t("calc3dTotal")}</small><output id="weightResult" aria-live="polite"></output><div class="quick-piece"></div></div>
    </div>
    <div class="calculator-grid">
      <label>${t("toolShape")}<select id="weightShape"></select></label>
      <label>${tr("جنس قطعه", "Material")}<select id="weightAlloy"></select></label>
    </div>
    <div class="quick-actions">
      <a class="btn btn-primary btn-sm calculator-open-3d" href="calculator.html">${t("calc3dOpen")}<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 13 13 3M4 3H13V12"/></svg></a>
      <button type="button" class="btn btn-outline btn-sm calculator-close">${tr("بستن", "Close")}</button>
    </div>
    <p>${tr("وزن نظری بر اساس ابعاد اسمی، بدون تلرانس و پرت.", "Theoretical mass excludes tolerances and offcuts.")}</p>`;
  const get = (selector) => panel.querySelector(selector);
  const shape = get("#weightShape"),
    alloy = get("#weightAlloy"),
    link = get(".calculator-open-3d");
  for (const key of Object.keys(shapes))
    shape.add(new Option(shapeName(key), key));
  alloyOptions(alloy);
  const fields = {};
  for (const [key, label, value] of [
    ["diameter", tr("قطر D (mm)", "Diameter D (mm)"), 20],
    ["width", t("toolWidth"), 100],
    ["thickness", t("toolThickness"), 1],
    ["length", t("toolLength"), 1000],
    ["quantity", t("toolQuantity"), 1],
    ["density", t("toolDensity"), 4.51],
  ]) {
    const row = document.createElement("label");
    row.dataset.dimension = key[0].toUpperCase() + key.slice(1);
    row.innerHTML =
      "<span>" +
      label +
      '</span><input type="number" dir="ltr" id="weight' +
      row.dataset.dimension +
      '">';
    const input = row.lastElementChild;
    input.inputMode = key === "quantity" ? "numeric" : "decimal";
    input.step = key === "quantity" ? "1" : "any";
    input.min = key === "quantity" ? "1" : "0.001";
    input.value = value;
    fields[key] = input;
    get(".calculator-grid").append(row);
  }
  let artwork;
  function update(event) {
    if (event?.target === alloy && alloy.value !== "custom")
      fields.density.value = alloy.value;
    if (event?.target === fields.density) alloy.value = "custom";
    const v = { shape: shape.value, alloy: alloy.value };
    const active = [
      ...sections[v.shape].fields,
      "density",
      "length",
      "quantity",
    ];
    for (const [key, input] of Object.entries(fields)) {
      input.parentElement.hidden = input.disabled = !active.includes(key);
      v[key] = Number(input.value);
    }
    v.length /= 1000;
    fields.width.previousElementSibling.textContent =
      widthLabel(v.shape) + " W (mm)";
    const result = calculateWeight(v);
    for (const [key, input] of Object.entries(fields))
      input.setAttribute(
        "aria-invalid",
        String(!!result.invalid?.includes(key)),
      );
    const output = get("#weightResult");
    output.classList.toggle("quick-invalid", !result.valid);
    output.textContent = result.valid
      ? amount(result.total, 3) + " kg"
      : result.invalid.includes("thickness") &&
          ["tube", "box"].includes(v.shape)
        ? tr(
            "ضخامت باید مثبت و کمتر از نصف اندازهٔ بیرونی باشد.",
            "Enter positive dimensions with a wall thinner than half the outside size.",
          )
        : tr(
            "ابعاد و چگالی مثبت و تعداد صحیح وارد کنید.",
            "Enter positive dimensions, density and a whole quantity.",
          );
    get(".quick-piece").textContent = result.valid
      ? t("calc3dPerPiece") + "  " + amount(result.perPiece, 3) + " kg"
      : "";
    const art = result.valid ? sectionArt(v) : "";
    if (art !== artwork) {
      get(".quick-section").innerHTML = art;
      artwork = art;
    }
    if (!result.valid) {
      link.removeAttribute("href");
      link.setAttribute("aria-disabled", "true");
    } else {
      link.removeAttribute("aria-disabled");
      link.href = "calculator.html" + (event ? "?" + handoff(v) : "");
    }
  }
  function close() {
    panel.open = false;
    get("summary").focus();
  }
  panel.addEventListener("input", update);
  panel.addEventListener("change", update);
  get(".calculator-close").onclick = close;
  document.addEventListener("keydown", (event) => {
    if (panel.open && event.key === "Escape") close();
  });
  document.addEventListener("click", (event) => {
    if (panel.open && !panel.contains(event.target)) panel.open = false;
  });
  document.body.append(panel);
  update();
}
document.addEventListener("DOMContentLoaded", mount, { once: true });
