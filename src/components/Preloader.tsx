import { useEffect, useState } from 'react';
import { brand } from '@/data/content';

const SESSION_KEY = 'metro-intro-seen';
const AUTO_DISMISS_MS = 2600;

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [closing, setClosing] = useState(false);
  const [skip, setSkip] = useState(false);

  useEffect(() => {
    const seen = sessionStorage.getItem(SESSION_KEY);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (seen || reduceMotion) {
      setSkip(true);
      setVisible(false);
      return;
    }
    document.documentElement.style.overflow = 'hidden';
    const timer = window.setTimeout(close, AUTO_DISMISS_MS);
    return () => window.clearTimeout(timer);
  }, []);

  function close() {
    setClosing(true);
    sessionStorage.setItem(SESSION_KEY, '1');
    document.documentElement.style.overflow = '';
    window.setTimeout(() => setVisible(false), 850);
  }

  if (!visible) return null;

  return (
    <div
      className={`preloader ${closing ? 'is-closing' : ''} ${skip ? 'is-skip' : ''}`}
      role="presentation"
      onClick={close}
    >
      <div className="preloader__content">
        <span className="preloader__title">{brand.name}</span>
        <span className="preloader__since">Since {brand.since}</span>
        <span className="preloader__line" aria-hidden="true" />
        <span className="preloader__tag">An Icon Since {brand.since}. Reimagined for Today.</span>
      </div>
      <button className="preloader__skip" onClick={close} aria-label="Skip intro">
        Skip
      </button>

      <style>{`
        .preloader {
          position: fixed; inset: 0; z-index: 300;
          background: var(--color-obsidian);
          color: var(--color-ivory);
          display: flex; align-items: center; justify-content: center;
          transition: opacity 0.8s var(--ease-luxury), visibility 0.8s var(--ease-luxury);
        }
        .preloader.is-skip { display: none; }
        .preloader.is-closing { opacity: 0; visibility: hidden; pointer-events: none; }
        .preloader__content {
          display: flex; flex-direction: column; align-items: center; text-align: center; gap: 0.9rem;
          animation: preloaderIn 1s var(--ease-luxury) both;
        }
        .preloader__title {
          font-family: var(--font-display);
          font-size: clamp(2.4rem, 9vw, 5rem);
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }
        .preloader__since {
          font-size: 0.75rem; letter-spacing: 0.3em; text-transform: uppercase; color: var(--color-gold);
        }
        .preloader__line { width: 1px; height: 32px; background: rgba(245,241,233,0.3); margin-block: 0.4rem; }
        .preloader__tag { font-size: 0.85rem; letter-spacing: 0.04em; color: rgba(245,241,233,0.65); max-width: 26ch; }
        .preloader__skip {
          position: absolute; bottom: 2.2rem; right: 2.2rem;
          background: none; border: 1px solid rgba(245,241,233,0.3); color: inherit;
          font-size: 0.7rem; letter-spacing: 0.14em; text-transform: uppercase;
          padding: 0.6em 1.2em;
        }
        @keyframes preloaderIn {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
