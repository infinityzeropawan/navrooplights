import { useEffect, useState } from 'react';
import AnimatedLogo, { LOGO_MODES } from './AnimatedLogo.jsx';

export default function Banner() {
  const [modeIndex, setModeIndex] = useState(0);
  const current = LOGO_MODES[modeIndex];

  useEffect(() => {
    const t = setTimeout(() => {
      setModeIndex((i) => (i + 1) % LOGO_MODES.length);
    }, current.duration);
    return () => clearTimeout(t);
  }, [modeIndex, current.duration]);

  return (
    <section className="hero-banner" aria-label="NavRoop Lights — Architectural Lighting Solutions">
      <div className="hero-banner__backdrop" aria-hidden="true" />
      <div className="hero-banner__beams" aria-hidden="true" />
      <div className="container hero-banner__inner">
        <div className="hero-banner__content">
          <span className="hero-banner__eyebrow">Decorative · Architectural · Commercial</span>

          <h1 className="hero-banner__title">
            <span className="hero-banner__serif hero-stagger-1">Illuminate Every Space.</span>
            <span className="hero-banner__serif hero-stagger-2">Define Every Experience.</span>
          </h1>
          <p className="hero-banner__subtitle hero-stagger-3">NavRoop Lights — Architectural LED</p>

          <p className="hero-banner__desc hero-stagger-4">
            Discover architectural lighting solutions that transform ordinary spaces into extraordinary experiences — from K9 crystal chandeliers and 48V magnetic tracks to commercial linear systems.
          </p>

          <div className="hero-banner__actions hero-stagger-5">
            <a href="#/products" className="btn btn--primary btn--lg">
              Explore Lighting Collection →
            </a>
            <a href="#/showroom" className="btn btn--outline-light btn--lg">
              Open Live Simulator
            </a>
          </div>
        </div>

        <div className="hero-banner__visual">
          <div className="hero-logo-stage">
            <div className="hero-logo-stage__glow" aria-hidden="true" />
            <AnimatedLogo
              mode={current.id}
              size={205}
              showWordmark
              dark
            />
          </div>
        </div>
      </div>
    </section>
  );
}
