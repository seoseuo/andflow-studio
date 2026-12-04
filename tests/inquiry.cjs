const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculateEstimate } = require("../features/estimate/calculate.cjs");
const {
  validateInquiry,
  createRequestDocument,
} = require("../features/inquiry/request.cjs");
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
const valid = () => ({
  requestId: "12345678-1234-1234-1234-123456789012",
  submittedAt: "2026-12-02T00:00:00.000Z",
  fields: {
    type: "individual",
    name: "<script>alert(1)</script>",
    email: "user@example.com",
    purpose: "랜딩 페이지",
    consent: "yes",
  },
  selection: { package: "cms", features: ["search"], total: 1 },
});
test("server validates consent and business requirements; never trusts browser total", () => {
  const body = valid();
  assert.equal(validateInquiry(body).quote.total, 990000);
  body.fields.consent = "no";
  assert.throws(() => validateInquiry(body));
  body.fields.consent = "yes";
  body.fields.email = "a@example.com\r\nBcc:b@example.com";
  assert.throws(() => validateInquiry(body));
  body.fields.email = "user@example.com";
  body.selection.package = "business";
  assert.throws(() => validateInquiry(body));
});
test("generated request document escapes user content and includes accounting details", () => {
  const html = createRequestDocument(
    validateInquiry(valid()),
    "AF-123",
    "2026-12-02",
  );
  assert.ok(!html.includes("<script>"));
  assert.ok(html.includes("&lt;script&gt;"));
  assert.ok(html.includes("확정 견적서가 아닙니다"));
  assert.ok(html.includes("990,000원"));
  assert.ok(html.includes("단가"));
  assert.ok(html.includes("부가세"));
});
