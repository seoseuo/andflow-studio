export const contact = { email: 'andflow.studio.dev@gmail.com', instagramUrl: 'https://instagram.com/andflow.studio', instagramHandle: '@andflow.studio' };
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://andflow-studio-portfolio.beadedcricket64.chatgpt.site').replace(/\/$/, '');
const sharedDescription = '하나의 결과물에 머무르지 않고 또 다른 시도와 서비스로 이어질 수 있도록, 새로운 시작이 누군가의 기억에 닿기까지 여정을 함께하겠습니다.';
export const pages = {
  home: { title: 'ANDFLOW.studio — About', description: sharedDescription, path: '/' },
  products: { title: 'Products — ANDFLOW.studio', description: sharedDescription, path: '/products/' },
  services: { title: 'Services — ANDFLOW.studio', description: sharedDescription, path: '/services/' },
  contact: { title: 'Contact — ANDFLOW.studio', description: sharedDescription, path: '/contact/' },
  estimate: { title: 'Estimate — ANDFLOW.studio', description: sharedDescription, path: '/estimate/' },
};
export function metadataFor(key) {
  const { title, description, path } = pages[key];
  const url = `${siteUrl}${path}`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, siteName: 'ANDFLOW.studio', locale: 'ko_KR', type: 'website' } };
}
