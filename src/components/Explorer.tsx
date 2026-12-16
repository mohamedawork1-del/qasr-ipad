import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import type { Dict, RoomId } from '../i18n';
import { CUTAWAY_SIZE, hotspots, media } from '../media';
import RoomDialog from './RoomDialog';

export default function Explorer({ t, reducedMotion }: { t: Dict; reducedMotion: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [openRoom, setOpenRoom] = useState<RoomId | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const open = (id: RoomId, el: HTMLElement) => {
    openerRef.current = el;
    setOpenRoom(id);
  };

  useLayoutEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.explorer__intro > *', {
        opacity: 0,
        y: 28,
        stagger: 0.1,
        duration: 0.9,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.explorer__intro', start: 'top 80%' },
      });
      // Animate the inner dot: the button itself is centred with a CSS translate.
      gsap.from('.hotspot__dot', {
        opacity: 0,
        scale: 0.6,
        stagger: 0.15,
        duration: 0.6,
        ease: 'back.out(2)',
        clearProps: 'opacity,transform',
        scrollTrigger: { trigger: '.explorer__figure', start: 'top 65%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section ref={sectionRef} id="residence" className="explorer" aria-labelledby="explorer-title">
      <div className="container explorer__grid">
        <div className="explorer__intro">
          <p className="eyebrow eyebrow--dark">{t.explorer.eyebrow}</p>
          <h2 id="explorer-title" className="section-title" tabIndex={-1}>
            {t.explorer.title}
          </h2>
          <p className="explorer__body">{t.explorer.body}</p>
          <ul className="explorer__list" aria-label={t.explorer.listLabel}>
            {hotspots.map((h, i) => (
              <li key={h.id}>
                <button
                  type="button"
                  className="room-link"
                  aria-haspopup="dialog"
                  onClick={(e) => open(h.id, e.currentTarget)}
                >
                  <span className="room-link__num" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <span className="room-link__name">{t.rooms[h.id].name}</span>
                  <span className="room-link__arrow" aria-hidden="true">
                    →
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <figure className="explorer__figure">
          <div className="explorer__frame" style={{ aspectRatio: `${CUTAWAY_SIZE.w} / ${CUTAWAY_SIZE.h}` }}>
            <img
              src={media.images.cutaway}
              alt={t.explorer.cutawayAlt}
              width={CUTAWAY_SIZE.w}
              height={CUTAWAY_SIZE.h}
              loading="lazy"
              decoding="async"
            />
            {hotspots.map((h, i) => (
              <button
                key={h.id}
                type="button"
                className="hotspot"
                style={{ left: `${h.x}%`, top: `${h.y}%` }}
                aria-haspopup="dialog"
                aria-label={`${t.explorer.hotspotHint}: ${t.rooms[h.id].name}`}
                onClick={(e) => open(h.id, e.currentTarget)}
              >
                <span className="hotspot__dot" aria-hidden="true">
                  {i + 1}
                </span>
                <span className="hotspot__label" aria-hidden="true">
                  {t.rooms[h.id].name}
                </span>
              </button>
            ))}
            <span className="badge explorer__badge">{t.conceptBadge}</span>
          </div>
        </figure>
      </div>

      <RoomDialog
        t={t}
        room={openRoom}
        onChange={setOpenRoom}
        onClose={() => {
          setOpenRoom(null);
          // Return focus to whatever opened the dialog.
          requestAnimationFrame(() => openerRef.current?.focus());
        }}
      />
    </section>
  );
}
