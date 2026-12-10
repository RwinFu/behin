// Dimensions: diameter/width/thickness in mm, length in m, density in g/cm³.
// Return kg/m, kg/piece and kg total. Only active dimensions affect validation.
export function calculateWeight({
  shape,
  diameter,
  width,
  thickness,
  length,
  density,
  quantity,
}) {
  const fields = { density, length, quantity };
  if (shape === "round" || shape === "tube") fields.diameter = diameter;
  if (shape === "sheet") fields.width = width;
  if (shape === "sheet" || shape === "tube") fields.thickness = thickness;
  const invalid = Object.keys(fields).filter(
    (k) => !Number.isFinite(fields[k]) || fields[k] <= 0,
  );
  if (!Number.isInteger(quantity) && !invalid.includes("quantity"))
    invalid.push("quantity");
  if (!["round", "sheet", "tube"].includes(shape)) invalid.push("shape");
  if (shape === "tube" && thickness * 2 >= diameter) invalid.push("thickness");
  if (invalid.length) return { valid: false, invalid: [...new Set(invalid)] };
  const area =
    shape === "sheet"
      ? width * thickness
      : shape === "round"
        ? (Math.PI * diameter ** 2) / 4
        : Math.PI * thickness * (diameter - thickness);
  const perMeter = (area * density) / 1000;
  const perPiece = perMeter * length;
  const total = perPiece * quantity;
  if (![perMeter, perPiece, total].every((v) => Number.isFinite(v) && v > 0))
    return { valid: false, invalid: Object.keys(fields) };
  return { valid: true, area, perMeter, perPiece, total };
}
