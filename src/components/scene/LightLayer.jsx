import { memo, useMemo } from 'react';
import { lightPieces, SPARKLES } from '../../lib/lightGeometry.js';
import { kelvinVar } from '../../lib/color.js';

const pieceStyle = (p) => ({
  '--px': `${p.x}%`,
  '--py': `${p.y}%`,
  '--pw': `${p.w}cqw`,
  '--ph': `${p.h}${p.hu || 'cqw'}`,
  '--a': p.a,
});

function Piece({ p }) {
  if (p.kind === 'sparkles') {
    return (
      <div className="piece piece--sparkles" style={pieceStyle(p)}>
        {SPARKLES.map(([dx, dy, sz], i) => (
          <span
            key={i}
            style={{
              left: `${50 + dx * 50}%`,
              top: `${50 + dy * 50}%`,
              '--sz': `${sz * 0.8 * p.s}cqw`,
              '--d': `${((i * 0.37) % 2.4).toFixed(2)}s`,
            }}
          />
        ))}
      </div>
    );
  }
  return <div className={`piece piece--${p.kind}`} style={pieceStyle(p)} />;
}

/**
 * Each light is drawn as two blended wrappers:
 *  - .light--wash (color-dodge) brightens the surfaces underneath (walls, floor, sofa)
 *  - .light--haze (screen) adds the luminous air and bloom
 * Only the wrapper's opacity and scale change when switching on/off,
 * so the browser can run the transition on the compositor.
 */
function LightLayer({ fixture: f, on, zoom, dimmer = 100, tempOverride = null }) {
  const pieces = useMemo(() => lightPieces(f, zoom), [f, zoom]);
  const activeTemp = tempOverride ?? f.colorTemp;
  const props = {
    'data-on': on,
    'data-type': f.type,
    'data-glow': f.glowStyle,
    style: {
      '--c': kelvinVar(activeTemp),
      '--ox': `${f.position.x}%`,
      '--oy': `${f.position.y}%`,
      opacity: on ? (f.brightness / 100) * (dimmer / 100) : 0,
    },
  };

  return (
    <>
      <div className="light light--wash" {...props}>
        <div className="light__anim">{pieces.wash.map((p, i) => <Piece key={i} p={p} />)}</div>
      </div>
      <div className="light light--haze" {...props}>
        <div className="light__anim">{pieces.haze.map((p, i) => <Piece key={i} p={p} />)}</div>
      </div>
    </>
  );
}

export default memo(LightLayer);
