import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Dict } from '../i18n';
import { media } from '../media';

const FALLBACK_DURATION = 9.4; // seconds, measured from the approved file
// Timeline units: video occupies [0, VIDEO_END]; cutaway reveal follows.
const VIDEO_END = 7;
const TOTAL = 10;

type VideoState = 'loading' | 'ready' | 'failed';

/**
 * Scroll-controlled opening: native scroll progress → video.currentTime (forward and
 * reverse). The video never plays on its own; when scrolling stops it holds on the
 * current frame. The approved internal blend is shown exactly as encoded — no
 * transition is added at the join. After the final entrance frame, the conceptual
 * cutaway is revealed with a scroll-driven aperture.
 */
export default function OpeningSequence({ t }: { t: Dict }) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoState, setVideoState] = useState<VideoState>('loading');
  const [introDone, setIntroDone] = useState(false);

  // Seek coordination: only one seek in flight; the latest target wins.
  const targetRef = useRef(0);
  const pendingRef = useRef(false);
  const readyRef = useRef(false);

  const applySeek = () => {
    const v = videoRef.current;
    if (!v || !readyRef.current) return;
    if (v.seeking) {
      pendingRef.current = true;
      return;
    }
    const dur = Number.isFinite(v.duration) && v.duration > 0 ? v.duration : FALLBACK_DURATION;
    // Stay a hair inside the end so Safari keeps showing the last frame.
    const target = Math.min(Math.max(targetRef.current * dur, 0), dur - 0.04);
    if (Math.abs(v.currentTime - target) > 0.012) {
      v.currentTime = target;
    }
  };

  // ---- Load the video. Fetch as a Blob so the whole file is local before scrubbing:
  // this gives reliable, fast random access on iOS Safari (which otherwise may only
  // partially buffer a muted inline video that is never played).
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    let objectUrl: string | null = null;
    let cancelled = false;
    const sources = [media.video.scrub, media.video.original];
    let srcIndex = 0;
    let watchdog = 0;

    const markReady = () => {
      if (cancelled) return;
      readyRef.current = true;
      setVideoState('ready');
      applySeek();
    };
    const onSeeked = () => {
      if (pendingRef.current) {
        pendingRef.current = false;
        applySeek();
      }
    };
    const onError = () => {
      if (cancelled) return;
      srcIndex += 1;
      if (srcIndex < sources.length) {
        v.src = sources[srcIndex];
        v.load();
      } else {
        readyRef.current = false;
        setVideoState('failed');
      }
    };

    v.addEventListener('loadeddata', markReady);
    v.addEventListener('seeked', onSeeked);
    v.addEventListener('error', onError);

    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    fetch(sources[0], { signal: ctrl?.signal })
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.blob();
      })
      .then((blob) => {
        if (cancelled) return;
        objectUrl = URL.createObjectURL(blob);
        v.src = objectUrl;
        v.load();
        // Watchdog: some WebKit builds stall on large blob: media. If no frame has
        // decoded shortly after, stream the same file by URL instead.
        watchdog = window.setTimeout(() => {
          if (cancelled || readyRef.current) return;
          v.src = sources[srcIndex];
          v.load();
        }, 3500);
      })
      .catch(() => {
        if (cancelled) return;
        // Network/blob path failed — let the element stream it directly.
        v.src = sources[0];
        v.load();
      });

    // iOS fallback: if Safari has metadata but refuses to decode a frame before any user
    // gesture, a muted play()+pause() on the first touch primes the decoder. It is paused
    // in the same tick and never advances on its own.
    const prime = () => {
      if (v.readyState >= 2 || cancelled) return;
      const p = v.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          v.pause();
          applySeek();
        }).catch(() => {});
      } else {
        v.pause();
      }
    };
    window.addEventListener('touchstart', prime, { once: true, passive: true });

    return () => {
      cancelled = true;
      window.clearTimeout(watchdog);
      ctrl?.abort();
      window.removeEventListener('touchstart', prime);
      v.removeEventListener('loadeddata', markReady);
      v.removeEventListener('seeked', onSeeked);
      v.removeEventListener('error', onError);
      v.removeAttribute('src');
      v.load();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---- Scroll choreography
  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const ctx = gsap.context(() => {
      const proxy = { p: 0 };
      const q = gsap.utils.selector(stage);

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          // ~1 viewport of scroll per second of film, plus room for the reveal.
          end: () => '+=' + Math.round(window.innerHeight * 6.5),
          pin: stage,
          pinSpacing: true,
          scrub: 0.6, // gentle smoothing; holds when scrolling stops
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            gsap.set(q('.opening__progress-bar'), { scaleX: self.progress });
            setIntroDone(self.progress > 0.985);
          },
          onLeave: () => setIntroDone(true),
          onEnterBack: () => setIntroDone(false),
        },
      });

      // Film: progress 0→1 maps linearly to currentTime 0→duration.
      tl.to(
        proxy,
        {
          p: 1,
          duration: VIDEO_END,
          onUpdate: () => {
            targetRef.current = proxy.p;
            applySeek();
          },
        },
        0,
      );
      // Image fallback (only visible if the video cannot load): aerial → entrance frame.
      tl.fromTo(q('.opening__fallback-end'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 2 }, VIDEO_END - 2.5);

      // Copy beats
      tl.to(q('.opening__hero'), { autoAlpha: 0, y: -30, duration: 0.9 }, 0.5)
        .to(q('.opening__hint'), { autoAlpha: 0, duration: 0.4 }, 0.2)
        .fromTo(q('.opening__beat--1'), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.6 }, 2.0)
        .to(q('.opening__beat--1'), { autoAlpha: 0, y: -24, duration: 0.6 }, 3.4)
        .fromTo(q('.opening__beat--2'), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.6 }, 4.8)
        .to(q('.opening__beat--2'), { autoAlpha: 0, y: -24, duration: 0.5 }, 6.4);

      // Cutaway reveal — a deliberate scroll-driven aperture that opens like the entrance
      // doors, after the film has fully arrived at the threshold.
      tl.fromTo(
        q('.opening__reveal'),
        { clipPath: 'inset(16% 50% 16% 50% round 2px)' }, // zero width → fully hidden until the reveal
        { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 2.2, ease: 'power2.inOut' },
        VIDEO_END + 0.2,
      )
        .fromTo(
          q('.opening__reveal img'),
          { scale: 1.25 },
          { scale: 1, duration: 2.2, ease: 'power2.out' },
          VIDEO_END + 0.2,
        )
        .to(q('.opening__media'), { scale: 1.06, filter: 'brightness(0.55)', duration: 2.2 }, VIDEO_END + 0.2)
        .fromTo(
          q('.opening__reveal-copy'),
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, duration: 0.6 },
          VIDEO_END + 1.6,
        )
        .to({}, { duration: TOTAL - (VIDEO_END + 2.4) }); // hold

      ScrollTrigger.sort();
    }, section);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const skipIntro = () => {
    const target = document.getElementById('residence');
    if (!target) return;
    target.scrollIntoView({ behavior: 'auto', block: 'start' });
    // Move focus so keyboard and screen-reader users land in the next section.
    requestAnimationFrame(() => {
      ScrollTrigger.update();
      target.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true });
    });
  };

  return (
    <section ref={sectionRef} id="arrival" className="opening" aria-labelledby="opening-title">
      <div ref={stageRef} className="opening__stage">
        <div className="opening__media">
          {/* Image fallback: shown until the first video frame decodes, and permanently if it fails. */}
          <img
            className="opening__fallback"
            src={media.images.estateAerial}
            alt=""
            decoding="async"
            {...{ fetchpriority: "high" }}
          />
          <img
            className="opening__fallback-end"
            src={media.images.entranceFinal}
            alt=""
            decoding="async"
            data-active={videoState === 'failed' ? 'true' : 'false'}
          />
          <video
            ref={videoRef}
            className={'opening__video' + (videoState === 'ready' ? ' is-ready' : '')}
            muted
            playsInline
            preload="auto"
            poster={media.images.estateAerial}
            disablePictureInPicture
            disableRemotePlayback
            tabIndex={-1}
            aria-label={t.videoAlt}
            // Attributes React doesn't forward for us on older iOS builds:
            {...{ 'webkit-playsinline': 'true', 'x-webkit-airplay': 'deny' }}
          />
        </div>

        <div className="opening__reveal" aria-hidden="true">
          <img src={media.images.cutaway} alt="" decoding="async" />
        </div>
        <div className="opening__shade" aria-hidden="true" />

        <div className="opening__copy">
          <div className="opening__hero">
            <p className="eyebrow">{t.hero.eyebrow}</p>
            <h1 id="opening-title" className="opening__title">
              {t.hero.title}
            </h1>
            <p className="opening__line">{t.hero.line}</p>
          </div>
          <p className="opening__beat opening__beat--1">{t.beats[0]}</p>
          <p className="opening__beat opening__beat--2">{t.beats[1]}</p>
          <div className="opening__reveal-copy">
            <p className="eyebrow">{t.reveal.eyebrow}</p>
            <p className="opening__reveal-title">{t.reveal.title}</p>
            <p className="opening__reveal-body">{t.reveal.body}</p>
          </div>
        </div>

        <p className="opening__hint" aria-hidden="true">
          <span>{t.hero.scrollHint}</span>
          <span className="opening__hint-line" />
        </p>

        {videoState === 'loading' && (
          <p className="opening__status" role="status">
            {t.videoLoading}
          </p>
        )}

        <div className="opening__controls" data-hidden={introDone ? 'true' : 'false'}>
          <div className="opening__progress" aria-hidden="true" title={t.introProgress}>
            <span className="opening__progress-bar" />
          </div>
          <button type="button" className="btn btn--ghost" onClick={skipIntro} tabIndex={introDone ? -1 : 0}>
            {t.skipIntro}
          </button>
        </div>
      </div>
    </section>
  );
}
