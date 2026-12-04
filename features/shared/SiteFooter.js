import { contact } from "../../config/site";

export default function SiteFooter({ theme = "brand" }) {
  const logo = theme === "light" ? "/andflow-logo.svg" : "/andflow-logo-white.svg";

  return (
    <footer className={`site-footer footer-${theme}`}>
      <div className="footer-inner">
        <div className="footer-identity">
          <img className="footer-logo" src={logo} alt="ANDFLOW.studio" loading="lazy" />
          <p className="footer-name">ANDFLOW.studio</p>
          <p className="footer-description">Web &amp; App - Service • Custom Development</p>
        </div>
        <address className="footer-contact">
          <span className="footer-row"><span>Instagram : </span><a href={contact.instagramUrl}>{contact.instagramHandle}</a></span>
          <span className="footer-row"><span>E-mail : </span><a href={`mailto:${contact.email}`}>{contact.email}</a></span>
        </address>
        <p className="footer-copyright">Copyright © ANDFLOW.studio 2026</p>
      </div>
    </footer>
  );
}
