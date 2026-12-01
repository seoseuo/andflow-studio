// 견적 화면과 계산이 같은 가격표를 사용합니다.
const pricing = typeof module !== 'undefined' && module.exports
  ? require('../features/estimate/pricing.json')
  : JSON.parse(document.getElementById('estimate-pricing').textContent);
const ESTIMATE_PRICES = pricing.prices;
const MAINTENANCE_PRICES = pricing.maintenance;
const FEATURE_LABELS = Object.fromEntries(Object.entries(pricing.features).map(([key, feature]) => [key, feature.breakdownLabel || feature.title]));
const CONSULTATION_FEATURES = Object.keys(pricing.features).filter(key => pricing.features[key].consultation);
const FUNCTIONAL_FEATURES = ['db', 'auth', 'socialLogin', 'cms', 'pg', 'other'];

const formatWon = amount => `${new Intl.NumberFormat('ko-KR').format(amount)}원`;

function calculateEstimate(selection = {}) {
  const pages = Math.max(0, Math.trunc(Number(selection.pages) || 0));
  const animation = Math.max(0, Math.trunc(Number(selection.animation) || 0));
  const interaction = Math.max(0, Math.trunc(Number(selection.interaction) || 0));
  const design = ['base', 'provided', 'custom'].includes(selection.design) ? selection.design : 'base';
  const features = new Set(selection.features || []);
  const plan = Object.hasOwn(MAINTENANCE_PRICES, selection.maintenance) ? selection.maintenance : 'standard';
  const maintenanceType = FUNCTIONAL_FEATURES.some(key => features.has(key)) ? 'functional' : 'introduction';
  const items = [{ label: '기본형 웹사이트', amount: ESTIMATE_PRICES.base }];

  if (pages) items.push({ label: `추가 페이지 ${pages}p`, amount: pages * ESTIMATE_PRICES.page });
  if (design === 'provided') items.push({ label: '다른 디자인 적용', amount: ESTIMATE_PRICES.providedDesign });
  if (design === 'custom') items.push({ label: '맞춤 디자인', amount: ESTIMATE_PRICES.customDesign + pages * ESTIMATE_PRICES.customExtraPage });
  if (animation) items.push({ label: `애니메이션 ${animation}건`, amount: animation * ESTIMATE_PRICES.animation });
  if (interaction) items.push({ label: `인터랙션 ${interaction}건`, amount: interaction * ESTIMATE_PRICES.interaction });
  for (const key of Object.keys(FEATURE_LABELS)) {
    if (features.has(key) && !CONSULTATION_FEATURES.includes(key)) items.push({ label: FEATURE_LABELS[key], amount: ESTIMATE_PRICES[key], startingAt: Boolean(pricing.features[key].startingAt) });
  }

  const consultation = CONSULTATION_FEATURES.filter(key => features.has(key)).map(key => FEATURE_LABELS[key]);
  return {
    total: items.reduce((sum, item) => sum + item.amount, 0),
    monthly: MAINTENANCE_PRICES[plan],
    maintenanceType,
    selectedMonthly: MAINTENANCE_PRICES[plan][maintenanceType],
    plan,
    items,
    consultation,
  };
}

if (typeof module !== 'undefined' && module.exports) module.exports = { calculateEstimate, formatWon };

if (typeof document !== 'undefined') {
  const form = document.getElementById('estimate-form');
  const counts = { pages: 0, animation: 0, interaction: 0 };
  const planNames = { basic: 'Basic', standard: 'Standard', pro: 'Pro' };

  function render() {
    const selection = {
      ...counts,
      design: form.elements.design.value,
      maintenance: form.elements.maintenance.value,
      features: [...form.querySelectorAll('input[name="feature"]:checked')].map(input => input.value),
    };
    const hasFunctionalFeature = selection.features.some(key => FUNCTIONAL_FEATURES.includes(key));
    const estimate = calculateEstimate(selection);
    document.getElementById('estimate-total').textContent = formatWon(estimate.total);
    document.getElementById('estimate-monthly').textContent = `${estimate.maintenanceType === 'functional' ? '기능형 웹 사이트' : '소개형 웹 사이트'} · ${planNames[estimate.plan]}`;
    document.getElementById('estimate-selected-monthly').textContent = `월 ${formatWon(estimate.selectedMonthly)}`;
    document.querySelectorAll('[data-maintenance-plan]').forEach(card => {
      const plan = card.dataset.maintenancePlan;
      card.querySelector('[data-maintenance-type-label]').textContent = estimate.maintenanceType === 'functional' ? '기능형 웹 사이트' : '소개형 웹 사이트';
      card.querySelector('[data-maintenance-price]').textContent = `${formatWon(MAINTENANCE_PRICES[plan][estimate.maintenanceType])} / 월`;
    });
    document.getElementById('estimate-breakdown').textContent = [
      ...estimate.items.map(item => `${item.label} ${formatWon(item.amount)}${item.startingAt ? '부터' : ''}`),
      ...estimate.consultation.map(label => `${label}: 스펙 문의 후 진행`),
    ].join(' · ');
    document.getElementById('estimate-consultation').hidden = estimate.consultation.length === 0;

    for (const key of Object.keys(counts)) {
      document.getElementById(`count-${key}`).textContent = String(counts[key]);
      const card = form.querySelector(`[data-counter="${key}"]`).closest('.counter-card');
      card.classList.toggle('is-selected', counts[key] > 0);
      form.querySelector(`[data-counter="${key}"][data-delta="-1"]`).disabled = counts[key] === 0;
      form.querySelector(`[data-counter="${key}"][data-delta="1"]`).disabled = counts[key] === 99;
    }
  }

  form.addEventListener('click', event => {
    const button = event.target.closest('button[data-counter]');
    if (!button) return;
    const key = button.dataset.counter;
    counts[key] = Math.max(0, Math.min(99, counts[key] + Number(button.dataset.delta)));
    render();
  });
  form.addEventListener('change', render);
  render();
}
