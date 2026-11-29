import { memo, useMemo } from 'react';
import { FIXTURE_TYPES } from '../../data/schema.js';
import RoomScene from './RoomScene.jsx';

/** A single fixture in a studio setting, centred and zoomed in. Used in cards, details and admin. */
function FixturePreview({ fixture, on, daylight = false }) {
  const { y, zoom } = FIXTURE_TYPES[fixture.type].preview;
  const f = useMemo(() => ({ ...fixture, position: { x: 50, y } }), [fixture, y]);
  const lit = useMemo(() => ({ [f.id]: on }), [f.id, on]);
  return <RoomScene fixtures={[f]} lit={lit} backdrop="studio" studioSurface={fixture.type} daylight={daylight} interactive={false} zoom={zoom} />;
}

export default memo(FixturePreview);
