const { test } = require("node:test");
const assert = require("node:assert/strict");
const base = {
  shape: "round",
  diameter: 20,
  width: 100,
  thickness: 2,
  length: 1,
  density: 4.51,
  quantity: 1,
};
const preview = async (values) =>
  (await import("../behinteck/js/preview-geometry.mjs")).previewGeometry({
    ...base,
    ...values,
  });
test("ordinary length, diameter, width and thickness edits each change the mesh size", async () => {
  const original = await preview({});
  for (const [field, value] of [
    ["length", 2],
    ["diameter", 40],
    ["width", 200],
    ["thickness", 4],
  ]) {
    const larger = await preview({ [field]: value });
    const smaller = await preview({ [field]: base[field] / 2 });
    assert.ok(
      larger[field] > original[field] * 1.1,
      field + " must visibly grow",
    );
    assert.ok(
      smaller[field] < original[field] * 0.9,
      field + " must visibly shrink",
    );
    for (const other of ["length", "diameter", "width", "thickness"].filter(
      (x) => x !== field,
    ))
      assert.equal(larger[other], original[other]);
  }
});
test("tube wall edits change the hollow section without a hard minimum plateau", async () => {
  const thin = await preview({ shape: "tube", thickness: 0.01 });
  const thicker = await preview({ shape: "tube", thickness: 0.02 });
  assert.ok(thin.innerRadius > thicker.innerRadius);
  assert.ok(thin.innerRadius < thin.diameter / 2);
  assert.ok(thicker.innerRadius > 0);
});
test("preview stays bounded and independent of density/quantity", async () => {
  assert.deepEqual(
    await preview({ density: 7.85, quantity: 100 }),
    await preview({}),
  );
  const extreme = await preview({
    length: 1e100,
    diameter: 1e100,
    width: 1e100,
    thickness: 1e100,
  });
  assert.ok(
    extreme.length <= 7 &&
      extreme.diameter <= 3 &&
      extreme.width <= 3 &&
      extreme.thickness <= 1.4,
  );
});
