const pricing = require("./pricing.json");
const formatWon = (amount) =>
  `${new Intl.NumberFormat("ko-KR").format(amount)}원`;
const quantity = (value) =>
  Math.min(99, Math.max(0, Math.trunc(Number(value) || 0)));
function calculateEstimate(selection = {}) {
  const packageKey = Object.hasOwn(pricing.packages, selection.package)
    ? selection.package
    : "introduction";
  const pkg = pricing.packages[packageKey];
  if (packageKey === "business")
    return {
      packageKey,
      total: null,
      monthly: 0,
      plan: "none",
      items: [],
      consultation: ["맞춤형 비즈니스: 상담 후 견적"],
    };
  const items = [
    { label: pkg.title, quantity: 1, unitPrice: pkg.price, amount: pkg.price },
  ];
  const add = (label, count, unitPrice, startingAt = false) => {
    if (count)
      items.push({
        label,
        quantity: count,
        unitPrice,
        amount: count * unitPrice,
        startingAt,
      });
  };
  add("일반 화면 추가", quantity(selection.pages), pricing.prices.page);
  if (selection.design === "provided")
    add("고객 제공 디자인 적용", 1, pricing.prices.providedDesign);
  if (selection.design === "custom")
    add("맞춤 디자인 제작", 1, pricing.prices.customDesign);
  add(
    "애니메이션",
    quantity(selection.animation),
    pricing.prices.animation,
    true,
  );
  add(
    "인터랙션",
    quantity(selection.interaction),
    pricing.prices.interaction,
    true,
  );
  if (selection.threeD) add("3D 효과", 1, pricing.prices.threeD, true);
  for (const key of new Set(
    Array.isArray(selection.features) ? selection.features : [],
  )) {
    const feature = pricing.features[key];
    if (feature?.packages.includes(packageKey))
      add(feature.title, 1, feature.price, feature.startingAt);
  }
  const plan = Object.hasOwn(pricing.maintenance, selection.maintenance)
    ? selection.maintenance
    : "none";
  return {
    packageKey,
    total: items.reduce((sum, item) => sum + item.amount, 0),
    monthly: pricing.maintenance[plan][packageKey],
    plan,
    items,
    consultation: selection.additionalRequest?.trim()
      ? ["추가 기능 문의: 내용 확인 후 별도 견적 (자동 합산 제외)"]
      : [],
  };
}
module.exports = { calculateEstimate, formatWon };
