import { calculateWeight } from "./weight-math.mjs?v=lab2";
import {
  amount,
  tr,
  shapeName,
  dimensionLabels,
  alloyName,
  metals,
  handoff,
  readHandoff,
} from "./weight-kit.mjs?v=lab2";

const el = (id) => document.getElementById(id);
const quoteURL = (rows) => "rfq.html#estimate=" + rows.map(handoff).join("|");
const sum = (rows) =>
  rows.reduce((total, row) => total + calculateWeight(row).total, 0);
const pieces = (rows) => rows.reduce((n, v) => n + v.quantity, 0);
function withinLimits(rows) {
  return (
    rows.length <= 40 &&
    Number.isFinite(sum(rows)) &&
    Number.isSafeInteger(pieces(rows))
  );
}
function decode(raw) {
  if (!raw) return [];
  const rows = raw.split("|").map(readHandoff);
  if (!rows.every((v) => v && calculateWeight(v).valid) || !withinLimits(rows))
    return [];
  return rows;
}
function description(v) {
  return [
    shapeName(v.shape),
    alloyName(v.alloy),
    "ρ " + v.density + " g/cm³",
    ...dimensionLabels(v),
    tr("تعداد ", "Qty ") + v.quantity,
  ].join(" · ");
}

export function prepareQuote() {
  if (!location.hash.startsWith("#estimate=")) return false;
  const rows = decode(location.hash.slice(10));
  if (!rows.length) return false;
  const text = rows
    .map(
      (v, i) =>
        i +
        1 +
        ". " +
        description(v) +
        " — " +
        amount(calculateWeight(v).total) +
        " kg",
    )
    .join("\n");
  if (text.length > el("rfqDetails").maxLength) return false;
  const categories = new Set(
    rows.map((v) => metals.find((m) => m[0] === v.alloy)[3]),
  );
  el("rfqCategory").value =
    categories.size === 1 ? [...categories][0] : "other";
  el("rfqGrade").value =
    rows.every((v) => v.alloy === rows[0].alloy) && rows[0].alloy !== "custom"
      ? alloyName(rows[0].alloy)
      : "";
  el("rfqQty").value = pieces(rows);
  el("rfqUnit").value = "pcs";
  el("rfqDetails").value = text;
  el("draftNote").textContent = tr(
    "مشخصات از ماشین‌حساب وارد شد. قبل از ارسال، گرید و ابعاد را بررسی کنید.",
    "Imported from the calculator. Review the grade and dimensions before sending.",
  );
  el("draftNote").hidden = false;
  return true;
}

export function orderList() {
  const key = "bh-weight-lines";
  let rows = [],
    current;
  try {
    rows = decode(sessionStorage.getItem(key));
  } catch {}
  const add = el("addLine"),
    list = el("orderRows");
  add.textContent = tr("＋ افزودن به فهرست سفارش", "＋ Add to order list");
  el("listTitle").textContent = tr("فهرست سفارش", "Order list");
  el("orderExport").textContent = tr("خروجی CSV", "Export CSV");
  el("orderQuote").textContent = tr(
    "استعلام کل فهرست",
    "Request quote for list",
  );
  el("pieceQuote").textContent = tr("استعلام همین قطعه", "Quote this item");
  function paint() {
    const total = sum(rows);
    el("orderList").hidden = !rows.length;
    el("listSum").textContent = amount(total) + " kg";
    el("orderQuote").href = quoteURL(rows);
    list.replaceChildren();
    rows.forEach((v, i) => {
      const line = document.createElement("li"),
        label = document.createElement("span");
      const weight = document.createElement("b"),
        remove = document.createElement("button");
      label.textContent = description(v);
      weight.dir = "ltr";
      weight.textContent = amount(calculateWeight(v).total) + " kg";
      remove.textContent = "×";
      remove.setAttribute(
        "aria-label",
        tr("حذف ردیف ", "Remove line ") + (i + 1),
      );
      remove.onclick = () => {
        rows.splice(i, 1);
        if (current) el("modelError").textContent = "";
        paint();
        (list.children[Math.min(i, rows.length - 1)]?.lastChild || add).focus();
      };
      line.append(label, weight, remove);
      list.append(line);
    });
    try {
      sessionStorage.setItem(key, rows.map(handoff).join("|"));
    } catch {}
  }
  add.onclick = () => {
    if (!current) return;
    if (!withinLimits([...rows, current])) {
      el("modelError").textContent = tr(
        "فهرست را در چند بخش کوچک‌تر ثبت کنید. حداکثر ۴۰ ردیف.",
        "Split the list into smaller batches of up to 40 lines.",
      );
      return;
    }
    rows.push({ ...current });
    paint();
    el("orderList").scrollIntoView({
      block: "nearest",
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  };
  el("orderExport").onclick = () => {
    const lines = [
      [
        "Section",
        "Material",
        "Density (g/cm3)",
        "Dimensions",
        "Quantity",
        "kg/pc",
        "Total kg",
      ],
    ];
    for (const v of rows) {
      const r = calculateWeight(v);
      lines.push([
        shapeName(v.shape),
        alloyName(v.alloy),
        v.density,
        dimensionLabels(v).join(" / "),
        v.quantity,
        r.perPiece,
        r.total,
      ]);
    }
    lines.push(["Total", "", "", "", "", "", sum(rows)]);
    const csv = lines
      .map((row) =>
        row.map((x) => '"' + String(x).replaceAll('"', '""') + '"').join(","),
      )
      .join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" }),
    );
    a.download = "BEHINTECH-weights.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  paint();
  return (v) => {
    current = v;
    add.disabled = !current;
    el("pieceQuote").hidden = !current;
    if (current) el("pieceQuote").href = quoteURL([v]);
  };
}
