export const contact = {
  email: "andflow.studio.dev@gmail.com",
  instagramUrl: "https://www.instagram.com/andflow.studio/",
  instagramHandle: "@andflow.studio",
};
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://andflow-studio-portfolio.beadedcricket64.chatgpt.site"
).replace(/\/$/, "");
export const shareTitle = "하나의 시도를 넘어 다음으로 이어지는 흐름";
const sharedDescription =
  "ANDFLOW는 하나의 결과물에 머무르지 않고, 또 다른 시도와 서비스로 이어진다는 의미를 담고 있습니다.";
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
