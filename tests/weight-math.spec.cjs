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
const calculate = async (values) =>
  (await import("../behinteck/js/weight-math.mjs")).calculateWeight({
    ...base,
    ...values,
  });
test("round bar converts mm area, metre length and g/cm³ into kg", async () => {
  const result = await calculate({ length: 2, quantity: 3 });
  assert.ok(result.valid);
  assert.ok(Math.abs(result.perMeter - Math.PI * 0.451) < 1e-10);
  assert.equal(result.perPiece, result.perMeter * 2);
  assert.equal(result.total, result.perMeter * 6);
});
test("plate and tube use net cross-section, not solid outer volume", async () => {
  assert.equal((await calculate({ shape: "sheet" })).perMeter, 0.902);
  assert.ok(
    Math.abs(
      (await calculate({ shape: "tube" })).perMeter -
        (Math.PI * 2 * 18 * 4.51) / 1000,
    ) < 1e-10,
  );
});
test("reject invalid geometry, non-positive or non-finite values and fractional quantity", async () => {
  for (const values of [
    { length: 0 },
    { density: -1 },
    { diameter: NaN },
    { length: Infinity },
    { quantity: 1.5 },
    { quantity: 0 },
    { shape: "tube", thickness: 10 },
    { shape: "tube", thickness: 12 },
    { shape: "sheet", width: 0 },
    { shape: "unsupported" },
    { shape: "box", width: 20, thickness: 10 },
    { shape: "hex", width: 0 },
    { quantity: Number.MAX_SAFE_INTEGER + 1 },
    { length: 1e300, density: 1e300 },
  ]) {
    assert.equal(
      (await calculate(values)).valid,
      false,
      JSON.stringify(values),
    );
  }
});
test("square, hex across flats, and square tube use net area and total volume", async () => {
  const square = await calculate({
    shape: "square",
    width: 20,
    length: 2,
    quantity: 3,
  });
  assert.equal(square.area, 400);
  assert.equal(square.volume, 2400);
  assert.ok(Math.abs(square.total - 10.824) < 1e-10);
  assert.ok(
    Math.abs(
      (await calculate({ shape: "hex", width: 20 })).area - 346.41016151377545,
    ) < 1e-10,
  );
  assert.equal(
    (await calculate({ shape: "box", width: 20, thickness: 2 })).area,
    20 ** 2 - 16 ** 2,
  );
});
test("ignore inactive dimensions and preserve tiny valid weights", async () => {
  assert.equal((await calculate({ thickness: 0, width: NaN })).valid, true);
  assert.equal(
    (await calculate({ shape: "sheet", diameter: NaN })).valid,
    true,
  );
  const tiny = await calculate({ diameter: 0.001, length: 0.001 });
  assert.ok(tiny.valid && tiny.total > 0 && tiny.total < 0.0001);
});
