import { useEffect, useState } from 'react';
import AnimatedLogo, { LOGO_MODES } from './AnimatedLogo.jsx';

export default function Banner() {
  const [modeIndex, setModeIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [replayKey, setReplayKey] = useState(0);

  const current = LOGO_MODES[modeIndex];

  useEffect(() => {
    if (!autoPlay) return;
    const t = setTimeout(() => {
      setModeIndex((i) => (i + 1) % LOGO_MODES.length);
    }, current.duration);
    return () => clearTimeout(t);
  }, [modeIndex, autoPlay, current.duration]);

  const selectMode = (idx) => {
    setAutoPlay(false);
    setModeIndex(idx);
    setReplayKey((k) => k + 1);
  };

  return (
    <section className="hero-banner" aria-label="NavRoop Lights — Architectural Lighting Solutions">
      <div className="hero-banner__beams" aria-hidden="true" />
      <div className="container hero-banner__inner">
        <div className="hero-banner__content">
          <span className="hero-banner__eyebrow">Architectural · Commercial · Statement</span>

          <h1 className="hero-banner__title">
            <span className="hero-banner__serif hero-stagger-1">Illuminate</span>
            <span className="hero-banner__serif hero-stagger-2">Every Space</span>
          </h1>
          <p className="hero-banner__subtitle hero-stagger-3">NavRoop Lights — Architectural LED</p>

          <p className="hero-banner__desc hero-stagger-4">
            Precision recessed downlights, anti-glare COB spotlights, linear architectural profiles, and statement luminaires — engineered to shape light across modern interiors.
          </p>

          <div className="hero-banner__actions hero-stagger-5">
            <a href="#/products" className="btn btn--primary btn--lg">
              Explore Products
            </a>
            <a href="#/showroom" className="btn btn--outline-light btn--lg">
              Interactive Showroom →
            </a>
          </div>
        </div>

        <div className="hero-banner__visual" style={{ flexDirection: 'column', gap: '0.5rem' }}>
          <div
            className="hero-logo-stage"
            onClick={() => setReplayKey((k) => k + 1)}
            title="Click to replay logo animation"
            style={{ cursor: 'pointer' }}
          >
            <div className="hero-logo-stage__glow" aria-hidden="true" />
            <div className="hero-logo-stage__ring" aria-hidden="true" />
            <AnimatedLogo
              mode={current.id}
              size={175}
              showWordmark
              replayKey={replayKey}
            />
          </div>

          <div className="hero-motion-pills" role="group" aria-label="Logo animation styles">
            {LOGO_MODES.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                className={`hero-motion-pill${idx === modeIndex ? ' is-active' : ''}`}
                onClick={() => selectMode(idx)}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
