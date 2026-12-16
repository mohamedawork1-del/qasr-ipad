import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Dict } from '../i18n';
import { media, STILL_SIZE } from '../media';

/**
 * Courtyard exploration using the existing villa-courtyard.png only.
 * Motion: the section pins and vertical scroll pans across an enlarged view of the image
 * (start edge → end edge, following reading direction).
 * Reduced motion: the image sits in a horizontally scrollable, keyboard-focusable frame.
 */
export default function CourtyardPan({ t, reducedMotion }: { t: Dict; reducedMotion: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (reducedMotion) return;
    const section = sectionRef.current;
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!section || !stage || !track) return;

    const ctx = gsap.context(() => {
      const rtl = document.documentElement.dir === 'rtl';
      const distance = () => Math.max(0, track.offsetWidth - stage.clientWidth);

      gsap.fromTo(
        track,
        { x: 0 },
        {
          x: () => (rtl ? distance() : -distance()),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => '+=' + Math.max(window.innerHeight * 1.2, distance() * 1.6),
            pin: stage,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        },
      );
      gsap.from(stage.querySelectorAll('.courtyard__copy > *'), {
        opacity: 0,
        y: 24,
        stagger: 0.1,
        duration: 0.8,
        scrollTrigger: { trigger: section, start: 'top 70%' },
      });
    }, section);
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [reducedMotion, t]);

  return (
    <section
      ref={sectionRef}
      id="courtyard"
      className={'courtyard' + (reducedMotion ? ' courtyard--static' : '')}
      aria-labelledby="courtyard-title"
    >
      <div ref={stageRef} className="courtyard__stage">
        <div
          className="courtyard__viewport"
          {...(reducedMotion
            ? { tabIndex: 0, role: 'region', 'aria-label': t.courtyard.panLabel }
            : {})}
        >
          <div ref={trackRef} className="courtyard__track">
            <img
              src={media.images.courtyard}
              alt={t.rooms.courtyard.alt}
              width={STILL_SIZE.w}
              height={STILL_SIZE.h}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
        <div className="courtyard__shade" aria-hidden="true" />
        <div className="courtyard__copy">
          <p className="eyebrow">{t.courtyard.eyebrow}</p>
          <h2 id="courtyard-title" className="section-title section-title--light">
            {t.courtyard.title}
          </h2>
          <p>{reducedMotion ? t.rooms.courtyard.desc : t.courtyard.body}</p>
          <span className="badge">{t.conceptBadge}</span>
        </div>
      </div>
    </section>
  );
}
