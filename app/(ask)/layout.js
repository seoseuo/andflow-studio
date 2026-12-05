import '../../styles/global.css';
import '../../styles/footer.css';
import '../../features/ask/ask.css';

export const viewport = { themeColor: '#ffffff', width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function Layout({ children }) {
  return <html lang="ko"><body className="ask-page">{children}</body></html>;
}
