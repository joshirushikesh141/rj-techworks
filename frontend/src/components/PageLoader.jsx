import React, { useEffect, useState } from 'react';
import BrandLogo from './BrandLogo';
import './PageLoader.css';

export default function PageLoader({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const reducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      setProgress(100);
      const exitTimer = setTimeout(() => setIsExiting(true), 150);
      const doneTimer = setTimeout(() => onFinish(), 350);
      return () => {
        clearTimeout(exitTimer);
        clearTimeout(doneTimer);
      };
    }

    const duration = 1100;
    const start = performance.now();
    let rafId;
    let exitTimer;
    let doneTimer;

    const tick = (now) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      // Smooth ease-out cubic progression
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        exitTimer = setTimeout(() => setIsExiting(true), 120);
        doneTimer = setTimeout(() => onFinish(), 560);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [onFinish]);

  return (
    <div
      className={`page-loader ${isExiting ? 'loader-exit' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading RJ-TechWorks"
    >
      <div className="loader-grid-bg" aria-hidden="true" />
      <div className="loader-glow loader-glow-1" aria-hidden="true" />
      <div className="loader-glow loader-glow-2" aria-hidden="true" />

      <div className="loader-center">
        <div className="loader-emblem">
          <div className="loader-ring" aria-hidden="true" />
          <div className="loader-ring-inner" aria-hidden="true" />
          <div className="loader-logo-box">
            <BrandLogo size={46} />
          </div>
        </div>

        <p className="loader-tagline">Engineering Next-Gen Digital Solutions</p>

        <div className="loader-progress-wrap">
          <div className="loader-progress-track">
            <div className="loader-progress-bar" style={{ width: `${progress}%` }} />
          </div>
          <span className="loader-progress-pct">{progress}%</span>
        </div>
      </div>
    </div>
  );
}
