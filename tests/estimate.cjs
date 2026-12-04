const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculateEstimate } = require("../features/estimate/calculate.cjs");
test("latest package prices, fixed design fee and separate monthly costs", () => {
  assert.equal(calculateEstimate().total, 290000);
  const result = calculateEstimate({
    package: "cms",
    pages: 2,
    design: "custom",
    animation: 1,
    interaction: 1,
    threeD: true,
    features: ["search", "form"],
    maintenance: "pro",
  });
  assert.equal(result.total, 1560000);
  assert.equal(result.monthly, 129000);
  assert.equal(calculateEstimate({ design: "custom", pages: 3 }).total, 650000);
});
test("package boundaries reject stale and duplicate features and clamp quantities", () => {
  const result = calculateEstimate({
    features: ["search", "auth", "form", "form"],
    pages: -10,
    maintenance: "basic",
  });
  assert.equal(result.total, 390000);
  assert.equal(result.monthly, 29000);
  assert.equal(
    calculateEstimate({ pages: Infinity }).total,
    290000 + 99 * 70000,
  );
  assert.equal(
    calculateEstimate({ additionalRequest: "예약 기능" }).total,
    290000,
  );
  assert.equal(
    calculateEstimate({ additionalRequest: "예약 기능" }).consultation.length,
    1,
  );
});
test("business bypasses all automatic prices and maintenance", () => {
  const result = calculateEstimate({
    package: "business",
    pages: 10,
    features: ["form"],
    maintenance: "pro",
  });
  assert.equal(result.total, null);
  assert.equal(result.monthly, 0);
  assert.deepEqual(result.items, []);
});
