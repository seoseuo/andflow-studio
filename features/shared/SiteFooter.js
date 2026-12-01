import { contact } from '../../config/site';

export default function SiteFooter() {
  return <footer className="site-footer"><div className="footer-inner">
    <div className="footer-brand">
      <img className="footer-logo" src="/andflow-logo-white.svg" alt="ANDFLOW.studio" />
      <p className="footer-name">ANDFLOW.studio</p>
      <p className="footer-description">Web &amp; App - Service • Custom Development</p>
    </div>
    <address className="footer-contact">
      <strong>서승권 | Director • Dev</strong>
      <a href="tel:+821072703173">010.7270.3173</a>
      <a href={contact.instagramUrl}>{contact.instagramHandle}</a>
      <a href={`mailto:${contact.email}`}>{contact.email}</a>
    </address>
    <p className="footer-copyright">Copyright © ANDFLOW.studio 2026</p>
  </div></footer>;
}
