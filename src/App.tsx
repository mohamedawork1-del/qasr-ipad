import { useCallback, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { dict, type Lang } from './i18n';
import Header from './components/Header';
import OpeningSequence from './components/OpeningSequence';
import ReducedOpening from './components/ReducedOpening';
import Explorer from './components/Explorer';
import CourtyardPan from './components/CourtyardPan';
import Architecture from './components/Architecture';
import Enquiry from './components/Enquiry';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);
// Avoid re-layout when the iOS Safari toolbar collapses/expands mid-scroll.
ScrollTrigger.config({ ignoreMobileResize: true });

function readStored<T extends string>(key: string, allowed: readonly T[]): T | null {
  try {
    const v = localStorage.getItem(key);
    return v && (allowed as readonly string[]).includes(v) ? (v as T) : null;
  } catch {
    return null;
  }
}
function store(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage unavailable (private mode etc.) — preference simply isn't remembered */
  }
}

const RM_QUERY = '(prefers-reduced-motion: reduce)';

export default function App() {
  const [lang, setLang] = useState<Lang>(() => readStored('qasr-lang', ['en', 'ar'] as const) ?? 'en');
  const [systemReduced, setSystemReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(RM_QUERY).matches,
  );
  // null = follow the system setting; true/false = explicit user choice in the header.
  const [motionChoice, setMotionChoice] = useState<'reduce' | 'full' | null>(() =>
    readStored('qasr-motion', ['reduce', 'full'] as const),
  );
  const reducedMotion = motionChoice ? motionChoice === 'reduce' : systemReduced;
  const t = dict[lang];

  useEffect(() => {
    const mq = window.matchMedia(RM_QUERY);
    const onChange = () => setSystemReduced(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = lang === 'ar' ? 'قصر — مساكن خاصة في الرياض' : 'QASR — Riyadh Private Residences';
    store('qasr-lang', lang);
    // Text length differs between languages, which changes section heights.
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle('reduce-motion', reducedMotion);
  }, [reducedMotion]);

  const toggleLang = useCallback(() => setLang((l) => (l === 'en' ? 'ar' : 'en')), []);
  const toggleMotion = useCallback(() => {
    const next = reducedMotion ? 'full' : 'reduce';
    store('qasr-motion', next);
    setMotionChoice(next);
  }, [reducedMotion]);

  return (
    <>
      <a className="skip-link" href="#main">
        {t.skipToContent}
      </a>
      <a className="skip-link" href="#enquire">
        {t.skipToEnquiry}
      </a>
      <Header t={t} onToggleLang={toggleLang} reducedMotion={reducedMotion} onToggleMotion={toggleMotion} />
      <main id="main" tabIndex={-1}>
        {reducedMotion ? <ReducedOpening t={t} /> : <OpeningSequence t={t} />}
        <Explorer t={t} reducedMotion={reducedMotion} />
        <CourtyardPan t={t} reducedMotion={reducedMotion} />
        <Architecture t={t} />
        <Enquiry t={t} lang={lang} />
      </main>
      <Footer t={t} />
    </>
  );
}
