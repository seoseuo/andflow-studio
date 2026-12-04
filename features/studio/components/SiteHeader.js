import { navigation } from "../data";

export default function SiteHeader({ page }) {
  return (
    <header className="studio-header" data-page={page}>
      <a href="/" aria-label="ANDFLOW.studio 처음으로">
        <img
          className="header-logo"
          src="/andflow-logo.svg"
          alt="ANDFLOW.studio"
        />
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded="false"
        aria-controls="site-menu"
        aria-label="전체 메뉴 열기"
      >
        <span />
        <span />
      </button>
      <nav id="site-menu" aria-label="주 메뉴">
        {navigation.map((item) => (
          <a
            key={item.id}
            data-page={item.id}
            href={item.href}
            aria-current={item.id === page ? "page" : undefined}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
