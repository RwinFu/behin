// All dimensions in mm except length (m). Density in g/cm³.
export const sections = {
  round: {
    fields: ["diameter"],
    formula: "π × D² / 4",
    area: (v) => (Math.PI * v.diameter ** 2) / 4,
  },
  sheet: {
    fields: ["width", "thickness"],
    formula: "W × t",
    area: (v) => v.width * v.thickness,
  },
  tube: {
    fields: ["diameter", "thickness"],
    formula: "π × t × (D − t)",
    area: (v) => Math.PI * v.thickness * (v.diameter - v.thickness),
  },
  square: { fields: ["width"], formula: "W²", area: (v) => v.width ** 2 },
  // W is the distance between two opposite flats, not the corner diameter.
  hex: {
    fields: ["width"],
    formula: "√3 × W² / 2",
    area: (v) => (Math.sqrt(3) * v.width ** 2) / 2,
  },
  box: {
    fields: ["width", "thickness"],
    formula: "4 × t × (W − t)",
    area: (v) => 4 * v.thickness * (v.width - v.thickness),
  },
};

export function calculateWeight(v) {
  if (!Object.hasOwn(sections, v.shape))
    return { valid: false, invalid: ["shape"] };
  const section = sections[v.shape];
  const fields = ["density", "length", "quantity", ...section.fields];
  const invalid = fields.filter((k) => !Number.isFinite(v[k]) || v[k] <= 0);
  if (!Number.isSafeInteger(v.quantity)) invalid.push("quantity");
  if (
    (v.shape === "tube" && v.thickness * 2 >= v.diameter) ||
    (v.shape === "box" && v.thickness * 2 >= v.width)
  )
    invalid.push("thickness");
  if (invalid.length) return { valid: false, invalid: [...new Set(invalid)] };
  const area = section.area(v);
  const perMeter = (area * v.density) / 1000;
  const perPiece = perMeter * v.length;
  const total = perPiece * v.quantity;
  const volume = area * v.length * v.quantity; // mm² × m = cm³
  if (
    ![area, volume, perMeter, perPiece, total].every(
      (n) => Number.isFinite(n) && n > 0,
    )
  )
    return { valid: false, invalid: fields };
  return { valid: true, area, volume, perMeter, perPiece, total };
}
