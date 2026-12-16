import { useState } from 'react';
import type { Dict } from '../i18n';
import { media } from '../media';

/**
 * Reduced-motion opening: no scroll-scrubbing, no pinning. Static stills from the
 * approved set, and the arrival film is available only on explicit request, with
 * native controls (it still does not autoplay).
 */
export default function ReducedOpening({ t }: { t: Dict }) {
  const [showFilm, setShowFilm] = useState(false);

  return (
    <section id="arrival" className="ropening" aria-labelledby="opening-title">
      <div className="ropening__hero">
        <img className="ropening__bg" src={media.images.estateAerial} alt={t.reduced.aerialAlt} />
        <div className="ropening__shade" aria-hidden="true" />
        <div className="ropening__copy">
          <p className="eyebrow">{t.hero.eyebrow}</p>
          <h1 id="opening-title" className="opening__title">
            {t.hero.title}
          </h1>
          <p className="opening__line">{t.hero.line}</p>
        </div>
      </div>

      <div className="ropening__body container">
        <p className="ropening__note">{t.reduced.note}</p>
        <button
          type="button"
          className="btn btn--ghost-dark"
          aria-expanded={showFilm}
          aria-controls="arrival-film"
          onClick={() => setShowFilm((s) => !s)}
        >
          {showFilm ? t.reduced.hide : t.reduced.play}
        </button>
        <div id="arrival-film" className="ropening__film" hidden={!showFilm}>
          {showFilm && (
            <video
              controls
              muted
              playsInline
              preload="metadata"
              poster={media.images.estateAerial}
              aria-label={t.reduced.filmLabel}
            >
              <source src={media.video.original} type="video/mp4" />
            </video>
          )}
        </div>
        <figure className="ropening__figure">
          <img src={media.images.entranceFinal} alt={t.reduced.entranceAlt} loading="lazy" decoding="async" />
        </figure>
      </div>
    </section>
  );
}
