import { SITE } from '../content/site';

export function SiteHeader() {
  return (
    <header id="top" className="site-header">
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <div className="container site-header__inner">
        <a className="site-header__wordmark" href="#top">
          {SITE.wordmark}
        </a>
        <nav className="site-header__nav" aria-label="Primary">
          {SITE.nav.map((item) => (
            <a key={item.id} className="site-header__link" href={`#${item.id}`}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
