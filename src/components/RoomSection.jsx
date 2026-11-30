import { useEffect, useMemo, useRef, useState } from 'react';
import { useStore } from '../store/useStore.js';
import { kelvinVar } from '../lib/color.js';
import RoomScene from './scene/RoomScene.jsx';

const CCT_PRESETS = [
  { label: 'Fixture Default', value: null },
  { label: '2700K Warm', value: 2700 },
  { label: '3000K Soft', value: 3000 },
  { label: '4000K Neutral', value: 4000 },
  { label: '6000K Daylight', value: 6000 },
];

const SHOWROOM_SECTIONS = [
  { id: 'all', label: 'All Showroom', sub: 'Complete Studio' },
  { id: 'decorative', label: 'Decorative Lighting', sub: 'Chandeliers, Pendant & Wall Lights' },
  { id: 'architectural', label: 'Architectural Lighting', sub: 'COB, Magnetic, Track, Linear & Profiles' },
  { id: 'commercial', label: 'Commercial Lighting', sub: 'Panel, Office, Retail & Industrial Lights' },
];

export default function RoomSection() {
  const fixtures = useStore((s) => s.fixtures);
  const lit = useStore((s) => s.lit);
  const toggleLight = useStore((s) => s.toggleLight);
  const setAll = useStore((s) => s.setAll);
  const [dimmer, setDimmer] = useState(100);
  const [tempOverride, setTempOverride] = useState(null);
  const [pillar, setPillar] = useState('all');
  const allScene = useMemo(() => fixtures.filter((f) => f.published && f.inScene !== false), [fixtures]);
  const published = useMemo(
    () => (pillar === 'all' ? allScene : allScene.filter((f) => f.pillar === pillar)),
    [allScene, pillar]
  );
  const anyOn = published.some((f) => lit[f.id]);
  const viewportRef = useRef(null);

  // On phones the room is wider than the screen, so start scrolled to the centre.
  useEffect(() => {
    const v = viewportRef.current;
    if (v && v.scrollWidth > v.clientWidth) v.scrollLeft = (v.scrollWidth - v.clientWidth) / 2;
  }, []);

  return (
    <section id="scene" className="room-section" aria-labelledby="scene-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Interactive 3-Zone Showroom</p>
          <h2 id="scene-title">Test Fixtures &amp; Optics in Real-Time</h2>
          <p className="lead">
            Switch between Decorative, Architectural, and Commercial lighting zones. Click any fixture to illuminate it and tune dimming &amp; colour temperature (CCT).
          </p>
        </div>

        <div className="showroom-pillars" role="tablist" aria-label="Showroom sections">
          {SHOWROOM_SECTIONS.map((sec) => (
            <button
              key={sec.id}
              type="button"
              role="tab"
              aria-selected={pillar === sec.id}
              className={`showroom-pillar-btn${pillar === sec.id ? ' is-active' : ''}`}
              onClick={() => setPillar(sec.id)}
            >
              <strong>{sec.label}</strong>
              <span>{sec.sub}</span>
            </button>
          ))}
        </div>

        <div className="room-frame">
          <div className="room-viewport" ref={viewportRef}>
            <RoomScene
              fixtures={published}
              lit={lit}
              onToggle={toggleLight}
              dimmer={dimmer}
              tempOverride={tempOverride}
              hints={!anyOn}
              label="Showroom. Each fixture is a toggle button."
            />
          </div>
          <p className="swipe-hint" aria-hidden="true">← Swipe to explore the room →</p>
        </div>

        <div className="room-tuner">
          <div className="room-tuner__group">
            <label htmlFor="master-dimmer" className="room-tuner__label">
              Master Dimmer: <strong>{dimmer}%</strong>
            </label>
            <input
              id="master-dimmer"
              type="range"
              min="15"
              max="100"
              step="5"
              value={dimmer}
              onChange={(e) => setDimmer(Number(e.target.value))}
              className="room-tuner__slider"
            />
          </div>

          <div className="room-tuner__group">
            <span className="room-tuner__label">Colour Temperature (CCT):</span>
            <div className="cct-pills" role="group" aria-label="Colour temperature presets">
              {CCT_PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  className={`cct-pill${tempOverride === p.value ? ' is-active' : ''}`}
                  onClick={() => setTempOverride(p.value)}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="room-controls">
          <div className="chips" role="group" aria-label="Switch fixtures">
            {published.map((f) => (
              <button
                key={f.id}
                type="button"
                role="switch"
                aria-checked={!!lit[f.id]}
                className="light-chip"
                style={{ '--c': kelvinVar(tempOverride ?? f.colorTemp) }}
                onClick={() => toggleLight(f.id)}
              >
                <span className="light-chip__dot" aria-hidden="true" />
                {f.name}
              </button>
            ))}
          </div>
          <div className="room-controls__all">
            <button type="button" className="btn btn--ghost" onClick={() => setAll(true)}>All on</button>
            <button type="button" className="btn btn--ghost" onClick={() => setAll(false)}>All off</button>
          </div>
        </div>
      </div>
    </section>
  );
}
