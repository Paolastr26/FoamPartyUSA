import { CSSProperties, useEffect, useState } from 'react';
import logo from '../assets/img/Logo-transparent.png';

export default function SplashIntro() {
  const [isVisible, setIsVisible] = useState(true);
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      const hideTimer = window.setTimeout(() => setIsVisible(false), 250);
      return () => window.clearTimeout(hideTimer);
    }

    const leaveTimer = window.setTimeout(() => setIsLeaving(true), 1850);
    const hideTimer = window.setTimeout(() => setIsVisible(false), 2350);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className={`splash-intro ${isLeaving ? 'is-leaving' : ''}`}
      aria-hidden="true"
    >
      <div className="splash-bubbles">
        {Array.from({ length: 14 }).map((_, index) => (
          <span
            key={index}
            style={
              {
                left: `${8 + index * 7}%`,
                width: `${18 + (index % 5) * 9}px`,
                animationDelay: `${index * 85}ms`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <div className="splash-logo-wrap">
        <img
          src={logo}
          alt=""
          className="splash-logo"
          draggable="false"
        />
      </div>
    </div>
  );
}
