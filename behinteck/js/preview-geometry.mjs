// Schematic display dimensions, NOT physical dimensions and NEVER used for mass.
// Independent smooth mappings let ordinary edits change the actual mesh instead
// of hitting a hard minimum or being cancelled by normalizing length to a constant.
const displaySize = (value, reference, nominal, ceiling) => {
  if (!(Number.isFinite(value) && value > 0)) return 0;
  return (
    -ceiling *
    Math.expm1(Math.log1p(-nominal / ceiling) * Math.sqrt(value / reference))
  );
};
export function previewGeometry(values) {
  const length = displaySize(values.length, 1, 5.4, 7);
  const diameter = displaySize(values.diameter, 20, 1.05, 3);
  const width = displaySize(values.width, 100, 1.8, 3);
  const thickness = displaySize(values.thickness, 2, 0.18, 1.4);
  const radius = diameter / 2;
  // Preserve a genuine hollow section; smoothly exaggerate very thin walls.
  const wallFraction =
    values.shape === "tube"
      ? Math.pow((2 * values.thickness) / values.diameter, 0.7)
      : 0;
  const boxWall = values.shape === "box"
    ? width / 2 * ((2 * values.thickness) / values.width) ** 0.7
    : 0;
  return {
    length,
    diameter,
    width,
    thickness,
    boxWall,
    innerRadius: radius * (1 - wallFraction),
  };
}
