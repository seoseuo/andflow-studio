import '../../styles/global.css';
import '../../styles/shared.css';
import '../../features/studio/studio.css';
export const viewport = { themeColor: '#f8f8f6', width: 'device-width', initialScale: 1, viewportFit: 'cover' };
export default function Layout({ children }) {
  return <html className="studio-document" lang="ko"><body className="studio-page">{children}</body></html>;
}
