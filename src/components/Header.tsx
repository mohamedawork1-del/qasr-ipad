import { useEffect, useState } from 'react';
import type { Dict } from '../i18n';

type Props = {
  t: Dict;
  onToggleLang: () => void;
  reducedMotion: boolean;
  onToggleMotion: () => void;
};

export default function Header({ t, onToggleLang, reducedMotion, onToggleMotion }: Props) {
  // Solid bar once the page has moved, so the header stays legible over ivory sections.
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.5);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={'site-header' + (solid ? ' is-solid' : '')}>
      <a className="brand" href="#arrival" aria-label="QASR">
        <span className="brand__mark">QASR</span>
        <span className="brand__ar" lang="ar" aria-hidden="true">
          قصر
        </span>
      </a>
      <nav className="site-nav" aria-label={t.navLabel}>
        <a href="#arrival">{t.nav.arrival}</a>
        <a href="#residence">{t.nav.residence}</a>
        <a href="#courtyard">{t.nav.courtyard}</a>
        <a href="#enquire" className="site-nav__cta">
          {t.nav.enquire}
        </a>
      </nav>
      <div className="site-tools">
        <button type="button" className="tool-btn" aria-pressed={reducedMotion} onClick={onToggleMotion}>
          <span className="tool-btn__dot" aria-hidden="true" />
          {t.motionOff}
        </button>
        <button
          type="button"
          className="tool-btn tool-btn--lang"
          onClick={onToggleLang}
          aria-label={t.langSwitchLabel}
          lang={t.langSwitch === 'English' ? 'en' : 'ar'}
        >
          {t.langSwitch}
        </button>
      </div>
    </header>
  );
}
