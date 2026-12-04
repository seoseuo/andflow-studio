import "../../styles/global.css";
import "../../styles/footer.css";
import "../../features/studio/studio.css";

export const viewport = {
  themeColor: "#007f7b",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function Layout({ children }) {
  return (
    <html className="studio-document" lang="ko">
      <body className="studio-page">{children}</body>
    </html>
  );
}
