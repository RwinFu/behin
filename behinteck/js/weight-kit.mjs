import { sections } from "./weight-math.mjs?v=lab2";

export const tr = (fa, en) => (window.BEHINTECK_I18N.lang() === "fa" ? fa : en);
export const shapes = {
  round: ["میلگرد گرد", "Round bar"],
  sheet: ["ورق و پلیت", "Sheet / plate"],
  tube: ["لوله گرد", "Round tube"],
  square: ["چهارگوش", "Square bar"],
  hex: ["شش‌گوش", "Hex bar"],
  box: ["قوطی مربعی", "Square tube"],
};
export const metals = [
  ["4.51", "تیتانیوم خالص", "Pure titanium", "ti"],
  ["4.43", "Ti-6Al-4V", "Ti-6Al-4V", "ti"],
  ["7.85", "فولاد کربنی", "Carbon steel", "other"],
  ["7.93", "استنلس ۳۰۴", "Stainless 304", "ss"],
  ["7.98", "استنلس ۳۱۶", "Stainless 316", "ss"],
  ["2.7", "آلومینیوم", "Aluminium", "al"],
  ["8.96", "مس", "Copper", "cu"],
  ["8.9", "نیکل", "Nickel", "ni"],
  ["custom", "چگالی دلخواه", "Custom density", "other"],
];
export const shapeName = (shape) => tr(...shapes[shape]);
export const alloyName = (key) => {
  const [, fa, en] = metals.find(([id]) => id === key) || metals.at(-1);
  return tr(fa, en);
};
export function alloyOptions(select) {
  select.replaceChildren(
    ...metals.map(([key]) => new Option(alloyName(key), key)),
  );
  select.options[0].defaultSelected = true;
}
export function widthLabel(shape) {
  return shape === "hex"
    ? tr("فاصله دو وجه", "Across flats")
    : shape === "sheet"
      ? tr("عرض", "Width")
      : tr("ضلع بیرونی", "Side");
}
export function amount(n, digits = 4) {
  if (n > 0 && (n < 10 ** -digits || n >= 1e9)) return n.toExponential(3);
  return n.toLocaleString(tr("fa-IR", "en-GB"), {
    maximumFractionDigits: digits,
  });
}
export function dimensionLabels(v) {
  return ["length", ...sections[v.shape].fields].map(
    (k) =>
      ({ length: "L", width: "W", thickness: "t", diameter: "D" })[k] +
      " = " +
      v[k] +
      (k === "length" ? " m" : " mm"),
  );
}
export function handoff(v) {
  const params = new URLSearchParams({ shape: v.shape, alloy: v.alloy });
  for (const key of [
    ...sections[v.shape].fields,
    "density",
    "length",
    "quantity",
  ])
    params.set(key, v[key]);
  return params.toString();
}
export function readHandoff(search) {
  const params = new URLSearchParams(search);
  const shape = params.get("shape");
  if (!Object.hasOwn(sections, shape)) return null;
  const v = { shape, alloy: params.get("alloy") };
  for (const key of [
    ...sections[shape].fields,
    "density",
    "length",
    "quantity",
  ])
    v[key] = Number(params.get(key));
  if (!metals.some(([key]) => key === v.alloy && Number(key) === v.density))
    v.alloy = "custom";
  return v;
}

// Orthographic section for the compact tool and the non-WebGL viewer.
export function sectionArt(v) {
  const r = 32,
    multi = ["round", "tube"].includes(v.shape);
  const wall = multi ? v.thickness / v.diameter : v.thickness / v.width;
  const inner = ["tube", "box"].includes(v.shape)
    ? Math.max(1, r - Math.max(2, 2 * r * wall))
    : 0;
  function outline(a) {
    if (multi)
      return (
        "M0 " +
        -a +
        "a" +
        a +
        " " +
        a +
        " 0 1 1 0 " +
        2 * a +
        "a" +
        a +
        " " +
        a +
        " 0 1 1 0 " +
        -2 * a +
        "Z"
      );
    if (v.shape === "hex") return "M-36 0 -18 -31 18 -31 36 0 18 31 -18 31Z";
    const b = v.shape === "sheet" ? Math.max(3, Math.min(a, a * wall)) : a;
    const w = v.shape === "sheet" ? Math.max(3, Math.min(a, a / wall)) : a;
    return "M-" + w + " -" + b + "H" + w + "V" + b + "H-" + w + "Z";
  }
  return (
    '<svg viewBox="-48 -48 96 96" fill="none" aria-hidden="true"><path d="' +
    outline(r) +
    (inner ? outline(inner) : "") +
    '" fill="currentColor" fill-rule="evenodd" stroke="currentColor" stroke-width=".8"/>' +
    '<path d="M-43 0H43M0 -43V43" stroke="#719ac4" stroke-width=".85" stroke-dasharray="6 3 1 3"/>' +
    '<path d="M-32 -36V-44M32 -36V-44M-32 -40H32" stroke="#6997c8" stroke-width="1"/></svg>'
  );
}
