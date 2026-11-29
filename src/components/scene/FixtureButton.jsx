import { memo, useRef } from 'react';
import { FIXTURE_TYPES } from '../../data/schema.js';
import { kelvinVar } from '../../lib/color.js';
import FixtureArt from './FixtureArt.jsx';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const round = (p) => ({ x: Math.round(p.x * 10) / 10, y: Math.round(p.y * 10) / 10 });

function FixtureButton({ fixture: f, on, zoom, interactive, editable, selected, sceneRef, onToggle, onSelect, onMove }) {
  const T = FIXTURE_TYPES[f.type];
  const drag = useRef(null);
  const justDragged = useRef(false);

  const style = {
    left: `${f.position.x}%`,
    top: `${f.position.y}%`,
    '--c': kelvinVar(f.colorTemp),
    '--fs': `${T.baseSize * f.size * zoom}cqw`,
  };

  const cords = T.cords.map((p) => (
    <span key={p} className="fixture__cord" style={{ left: `${p}%`, height: `${f.position.y}cqh` }} />
  ));

  // Non-interactive previews (product cards) render purely decorative markup.
  if (!interactive) {
    return (
      <span className="fixture" data-type={f.type} data-on={on} style={style}>
        {cords}
        <FixtureArt type={f.type} />
        <span className="fixture__glow" />
      </span>
    );
  }

  /* ---- Admin drag: read layout once, write position at most once per frame ---- */
  const onPointerDown = (e) => {
    if (!editable) return;
    onSelect?.(f.id);
    drag.current = {
      rect: sceneRef.current.getBoundingClientRect(), // single layout read → no thrashing
      sx: e.clientX,
      sy: e.clientY,
      moved: false,
      frame: 0,
      next: null,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d) return;
    if (!d.moved && Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 4) return;
    d.moved = true;
    d.next = {
      x: clamp(((e.clientX - d.rect.left) / d.rect.width) * 100, 1, 99),
      y: clamp(((e.clientY - d.rect.top) / d.rect.height) * 100, 1, 96),
    };
    if (!d.frame) {
      d.frame = requestAnimationFrame(() => {
        d.frame = 0;
        onMove?.(f.id, round(d.next));
      });
    }
  };

  const onPointerUp = () => {
    const d = drag.current;
    if (!d) return;
    if (d.frame) cancelAnimationFrame(d.frame);
    if (d.moved && d.next) onMove?.(f.id, round(d.next));
    justDragged.current = d.moved;
    drag.current = null;
  };

  const onClick = () => {
    if (justDragged.current) {
      justDragged.current = false;
      return;
    }
    editable ? onSelect?.(f.id) : onToggle?.(f.id);
  };

  // Keyboard positioning in the admin (arrow keys, Shift = bigger steps)
  const onKeyDown = (e) => {
    if (!editable) return;
    const step = e.shiftKey ? 2 : 0.5;
    const delta = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
    if (!delta) return;
    e.preventDefault();
    onMove?.(f.id, round({ x: clamp(f.position.x + delta[0], 1, 99), y: clamp(f.position.y + delta[1], 1, 96) }));
  };

  return (
    <button
      type="button"
      className="fixture"
      data-type={f.type}
      data-on={on}
      data-selected={selected}
      style={style}
      aria-pressed={editable ? undefined : on}
      aria-label={editable ? `${f.name}. Use arrow keys to move.` : `${f.name}, ${T.label} light`}
      onClick={onClick}
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      {cords}
      <span className="fixture__hint" />
      <FixtureArt type={f.type} />
      <span className="fixture__glow" />
      <span className="fixture__label">{on && !editable ? `${f.name} · On` : f.name}</span>
    </button>
  );
}

export default memo(FixtureButton);
