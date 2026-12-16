import type { Dict } from '../i18n';

export default function Footer({ t }: { t: Dict }) {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p className="site-footer__brand">
          QASR <span lang="ar">قصر</span>
        </p>
        <p className="site-footer__disclaimer">{t.footer.disclaimer}</p>
        <p className="site-footer__meta">
          <span>{t.footer.rights}</span>
          <a href="#arrival">{t.footer.backToTop}</a>
        </p>
      </div>
    </footer>
  );
}
