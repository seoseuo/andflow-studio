import pricing from './pricing.json';

export const formatWon = amount => `${new Intl.NumberFormat('ko-KR').format(amount)}원`;
export const { prices, maintenance } = pricing;
const toOption = ([value, feature]) => ({
  value,
  ...feature,
  price: feature.consultation ? '별도 문의' : `+${formatWon(prices[value])}${feature.startingAt ? '부터' : ''}`,
});
export const features = Object.entries(pricing.features).filter(([value]) => ['threeD', 'seo', 'db'].includes(value)).map(toOption);
export const additionalFeatures = Object.entries(pricing.features).filter(([value]) => ['auth', 'socialLogin', 'cms', 'pg', 'other'].includes(value)).map(toOption);
