export const contact = { email: 'andflow.studio.dev@gmail.com', instagramUrl: 'https://instagram.com/andflow.studio', instagramHandle: '@andflow.studio' };
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://andflow-studio-portfolio.beadedcricket64.chatgpt.site').replace(/\/$/, '');
export const pages = {
  home: { title: 'ANDFLOW.studio — About', description: '일상의 아이디어와 사람의 이야기를 디지털 서비스로 만드는 독립 개발 스튜디오.', path: '/' },
  products: { title: 'Products — ANDFLOW.studio', description: 'ANDFLOW.studio가 직접 기획하고 운영하는 자체 서비스를 소개합니다.', path: '/products/' },
  services: { title: 'Services — ANDFLOW.studio', description: '개인과 브랜드의 목적에 맞춰 함께 만드는 웹과 앱 서비스를 소개합니다.', path: '/services/' },
  contact: { title: 'Contact — ANDFLOW.studio', description: 'ANDFLOW.studio에 이메일 또는 인스타그램으로 연락하세요.', path: '/contact/' },
  estimate: { title: 'Estimate — ANDFLOW.studio', description: 'ANDFLOW.studio의 웹사이트 제작 비용을 선택하고 예상 견적을 계산해 보세요.', path: '/estimate/' },
};
export function metadataFor(key) {
  const { title, description, path } = pages[key];
  const url = `${siteUrl}${path}`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, siteName: 'ANDFLOW.studio', locale: 'ko_KR', type: 'website' } };
}
