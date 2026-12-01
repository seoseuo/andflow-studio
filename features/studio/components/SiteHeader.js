import { navigation } from '../data';

export default function SiteHeader({ page }) {
  return <header>
    <a href="/" aria-label="ANDFLOW.studio 처음으로"><img className="header-logo" src="/andflow-logo.svg" alt="ANDFLOW.studio" /></a>
    <nav aria-label="주 메뉴">
      {navigation.map(item => <a key={item.id} href={item.href} aria-current={item.id === page ? 'page' : undefined}>{item.label}</a>)}
      <span className="nav-indicator" aria-hidden="true" />
    </nav>
  </header>;
}
