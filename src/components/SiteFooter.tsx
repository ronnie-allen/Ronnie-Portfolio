import { SITE } from '../content/site';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p className="site-footer__owner">{SITE.footer.owner}</p>
        <a className="site-footer__top" href="#top">
          {SITE.footer.backToTopLabel}
        </a>
      </div>
    </footer>
  );
}
