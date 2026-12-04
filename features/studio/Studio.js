import Script from "next/script";
import { pages, siteUrl } from "../../config/site";
import SiteHeader from "./components/SiteHeader";
import {
  HomeSection,
  InHouseServicesSection,
  CustomWorksSection,
  ContactSection,
} from "./sections/StudioSections";

export default function Studio({ page }) {
  return (
    <>
      <SiteHeader page={page} />
      <main>
        <HomeSection active={page === "home"} />
        <InHouseServicesSection active={page === "inHouseServices"} />
        <CustomWorksSection active={page === "customWorks"} />
        <ContactSection active={page === "contact"} />
      </main>
      <script
        id="studio-routes"
        type="application/json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ pages, siteUrl }).replace(/</g, "\\u003c"),
        }}
      />
      <Script src="/studio.js" strategy="afterInteractive" />
    </>
  );
}
