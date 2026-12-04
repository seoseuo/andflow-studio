import '../../styles/global.css';
import '../../styles/shared.css';
import '../../styles/footer.css';
import '../../features/estimate/estimate.css';
export const viewport = { themeColor: '#f8f8f6', width: 'device-width', initialScale: 1, viewportFit: 'cover' };
export default function Layout({ children }) {
  return <html className="estimate-document" lang="ko"><body className="estimate-page">{children}</body></html>;
}
