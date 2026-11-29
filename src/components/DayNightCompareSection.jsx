import { useMemo, useRef, useState } from 'react';
import { useStore } from '../store/useStore.js';
import FixturePreview from './scene/FixturePreview.jsx';

const SHOWCASE_IDS = [
  'fx-ribbon-inara-01',
  'fx-sconce-brass-01',
  'fx-arch-halo-01',
  'fx-prof-skyline-01',
];

export default function DayNightCompareSection() {
  const fixtures = useStore((s) => s.fixtures);
  const [selectedId, setSelectedId] = useState(SHOWCASE_IDS[0]);
  const [pos, setPos] = useState(50);
  const stageRef = useRef(null);
  const dragging = useRef(false);

  const showcase = useMemo(
    () => SHOWCASE_IDS.map((id) => fixtures.find((f) => f.id === id)).filter(Boolean),
    [fixtures]
  );
  const active = showcase.find((f) => f.id === selectedId) || fixtures[0];

  const updatePos = (clientX) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(96, Math.max(4, Math.round(pct * 10) / 10)));
  };

  const onPointerDown = (e) => {
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePos(e.clientX);
  };

  const onPointerMove = (e) => {
    if (!dragging.current) return;
    updatePos(e.clientX);
  };

  const onPointerUp = () => {
    dragging.current = false;
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPos((p) => Math.max(4, p - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPos((p) => Math.min(96, p + 5));
    }
  };

  if (!active) return null;

  return (
    <section className="daynight-section" aria-labelledby="daynight-title">
      <div className="container daynight-grid">
        <div className="daynight-content">
          <p className="eyebrow">Lighting Done Right</p>
          <h2 id="daynight-title">
            Beautiful by day.<br />Extraordinary at night.
          </h2>
          <p className="lead">
            Every piece is chosen twice: as a sculpture for the daylit room, and as light for the evening. Drag across to switch it on.
          </p>

          <div className="daynight-switcher" role="group" aria-label="Select fixture to compare">
            {showcase.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`cat-pill${active.id === f.id ? ' is-selected' : ''}`}
                aria-selected={active.id === f.id}
                onClick={() => setSelectedId(f.id)}
              >
                {f.name.split(' ').slice(0, 2).join(' ')}
              </button>
            ))}
          </div>

          <div className="daynight-actions">
            <a href={`#/product/${encodeURIComponent(active.id)}`} className="btn btn--primary">
              View Specs · {active.name.split(' ').slice(0, 2).join(' ')}
            </a>
            <button type="button" className="btn btn--ghost" onClick={() => setPos((p) => (p < 50 ? 85 : 15))}>
              {pos < 50 ? 'Switch Lights On →' : '← Switch Lights Off'}
            </button>
          </div>
        </div>

        <div
          ref={stageRef}
          className="daynight-stage"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          {/* Bottom Layer: LIGHTS ON (Night / Evening) */}
          <div className="daynight-layer daynight-layer--on">
            {active.id === 'fx-ribbon-inara-01' ? (
              <img src="/images/chandelier-on.jpg" alt={`${active.name} — Lights On`} className="daynight-photo" />
            ) : (
              <FixturePreview fixture={active} on={true} daylight={false} />
            )}
            <span className="daynight-tag daynight-tag--on">Lights On</span>
          </div>

          {/* Top Clipped Layer: LIGHTS OFF (Daylight) */}
          <div
            className="daynight-layer daynight-layer--off"
            style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          >
            {active.id === 'fx-ribbon-inara-01' ? (
              <img src="/images/chandelier-off.jpg" alt={`${active.name} — Lights Off`} className="daynight-photo" />
            ) : (
              <FixturePreview fixture={active} on={false} daylight={true} />
            )}
            <span className="daynight-tag daynight-tag--off">Lights Off</span>
          </div>

          {/* Draggable Divider Handle */}
          <div
            className="daynight-divider"
            style={{ left: `${pos}%` }}
            role="slider"
            tabIndex={0}
            aria-label="Compare lights off and lights on"
            aria-valuemin={4}
            aria-valuemax={96}
            aria-valuenow={Math.round(pos)}
            onKeyDown={onKeyDown}
          >
            <span className="daynight-handle" aria-hidden="true">‹ ›</span>
          </div>
        </div>
      </div>
    </section>
  );
}

