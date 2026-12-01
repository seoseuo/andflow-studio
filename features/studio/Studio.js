import Script from 'next/script';
import { pages, siteUrl } from '../../config/site';
import SiteHeader from './components/SiteHeader';
import ProjectDialog from './components/ProjectDialog';
import { AboutSection, ProductsSection, ServicesSection, ContactSection } from './sections/StudioSections';

export default function Studio({ page }) {
  return <>
    <SiteHeader page={page} />
    <main>
      <AboutSection active={page === 'home'} />
      <ProductsSection active={page === 'products'} />
      <ServicesSection active={page === 'services'} />
      <ContactSection active={page === 'contact'} />
    </main>
    <ProjectDialog />
    <script id="studio-routes" type="application/json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ pages, siteUrl }).replace(/</g, '\\u003c') }} />
    <Script src="/studio.js" strategy="afterInteractive" />
  </>;
}
