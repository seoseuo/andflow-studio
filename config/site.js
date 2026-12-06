export const contact = {
  email: "andflow.studio.dev@gmail.com",
  instagramUrl: "https://www.instagram.com/andflow.studio/",
  instagramHandle: "@andflow.studio",
};
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://andflow-studio.onrender.com"
).replace(/\/$/, "");
export const shareTitle = "하나의 결과에서 멈추지 않고, 다음 시도로 이어지는 흐름.";
const sharedDescription =
  "기획부터 개발, 출시 후 개선까지 전 아이디어를 직접 서비스로 구현하는 과정을 주도하며 사용자에게 다채로운 DX(Digital Experience)를 전하는 프로덕트를 제작합니다. 클라이언트의 목적과 비즈니스의 맥락을 정확히 이해하고 설계하는 것에서 출발해, 불필요한 과정과 비용은 덜어내고 필요한 기능과 완성도에 집중합니다.";
export const pages = {
  home: { title: "ANDFLOW.studio", description: sharedDescription, path: "/" },
  inHouseServices: {
    title: "In—House Services — ANDFLOW.studio",
    description: sharedDescription,
    path: "/products/",
  },
  customWorks: {
    title: "Custom Works — ANDFLOW.studio",
    description: sharedDescription,
    path: "/services/",
  },
  contact: {
    title: "Contact — ANDFLOW.studio",
    description: sharedDescription,
    path: "/contact/",
  },
  estimate: {
    title: "견적 계산 — ANDFLOW.studio",
    description: sharedDescription,
    path: "/estimate/",
  },
  ask: {
    title: "맞춤 제작 문의 — ANDFLOW.studio",
    description: "아이디어를 편하게 들려주세요. 기획과 필요한 기능은 ANDFLOW가 함께 정리합니다.",
    path: "/ask/",
  },
};
export function metadataFor(key) {
  const { title, description, path } = pages[key];
  const url = `${siteUrl}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    ...(key === "estimate" ? { robots: { index: false, follow: false } } : {}),
    openGraph: {
      title: shareTitle,
      description,
      url,
      images: [{ url: `${siteUrl}/og-image.png`, width: 1200, height: 630 }],
      siteName: "ANDFLOW",
      locale: "ko_KR",
      type: "website",
    },
  };
}
