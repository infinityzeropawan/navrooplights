import { useRef } from 'react';
import { FIXTURE_TYPES } from '../../data/schema.js';
import { RoomBackdrop, StudioBackdrop } from './Backdrops.jsx';
import LightLayer from './LightLayer.jsx';
import FixtureButton from './FixtureButton.jsx';

/**
 * Layer stack, bottom to top:
 * 1. base     – fully lit room artwork (SVG)
 * 2. shade    – darkness overlay; its opacity drops as total light output rises
 * 3. lights   – per-fixture gradient layers blended with color-dodge and screen
 * 4. fixtures – the clickable fixture artwork
 */
export default function RoomScene({
  fixtures,
  lit,
  onToggle,
  backdrop = 'room',
  studioSurface,
  daylight = false,
  interactive = true,
  editable = false,
  selectedId,
  onSelect,
  onMove,
  zoom = 1,
  dimmer = 100,
  tempOverride = null,
  hints = false,
  label = 'Interactive lighting scene',
}) {
  const ref = useRef(null);

  // Total light output with diminishing returns: each extra light lifts the room
  // less than the one before, roughly how our eyes perceive it.
  const dimFactor = dimmer / 100;
  const total = fixtures.reduce(
    (sum, f) => sum + (lit[f.id] ? (f.brightness / 100) * dimFactor * FIXTURE_TYPES[f.type].fill : 0),
    0
  );
  const baseShade = daylight ? 0 : backdrop === 'studio' ? 0.62 : 0.9;
  const shade = baseShade * Math.exp(-total * 0.65);

  return (
    <div
      ref={ref}
      className={`scene scene--${backdrop}${daylight ? ' scene--daylight' : ''}${editable ? ' scene--editable' : ''}`}
      role={interactive ? 'group' : undefined}
      aria-label={interactive ? label : undefined}
      aria-hidden={interactive ? undefined : true}
      data-hints={hints}
    >
      <div className="scene__base" aria-hidden="true">
        {backdrop === 'room' ? <RoomBackdrop /> : <StudioBackdrop surface={studioSurface} />}
      </div>
      <div className="scene__shade" style={{ opacity: shade }} aria-hidden="true" />
      <div className="scene__lights" aria-hidden="true">
        {fixtures.map((f) => (
          <LightLayer key={f.id} fixture={f} on={!!lit[f.id]} zoom={zoom} dimmer={dimmer} tempOverride={tempOverride} />
        ))}
      </div>
      <div className="scene__fixtures">
        {fixtures.map((f) => (
          <FixtureButton
            key={f.id}
            fixture={f}
            on={!!lit[f.id]}
            zoom={zoom}
            interactive={interactive}
            editable={editable}
            selected={selectedId === f.id}
            sceneRef={ref}
            onToggle={onToggle}
            onSelect={onSelect}
            onMove={onMove}
          />
        ))}
      </div>
    </div>
  );
}
