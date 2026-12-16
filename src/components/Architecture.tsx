import type { Dict } from '../i18n';
import { media, STILL_SIZE } from '../media';

export default function Architecture({ t }: { t: Dict }) {
  const a = t.architecture;
  return (
    <section className="architecture" aria-labelledby="architecture-title">
      <div className="container">
        <p className="eyebrow eyebrow--dark">{a.eyebrow}</p>
        <h2 id="architecture-title" className="section-title">
          {a.title}
        </h2>
        <div className="architecture__grid">
          <figure className="architecture__fig architecture__fig--wide">
            <img src={media.images.exterior} alt={a.exteriorAlt} width={STILL_SIZE.w} height={STILL_SIZE.h} loading="lazy" decoding="async" />
            <figcaption>{a.exteriorCaption}</figcaption>
          </figure>
          <figure className="architecture__fig">
            <img src={media.images.entrance} alt={a.entranceAlt} width={STILL_SIZE.w} height={STILL_SIZE.h} loading="lazy" decoding="async" />
            <figcaption>{a.entranceCaption}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
