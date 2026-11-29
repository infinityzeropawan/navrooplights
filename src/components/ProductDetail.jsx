import { useEffect, useRef, useState } from 'react';
import { useStore } from '../store/useStore.js';
import { FIXTURE_TYPES, GLOW_STYLES } from '../data/schema.js';
import { formatPrice } from '../lib/format.js';
import Sheet from './ui/Sheet.jsx';
import Qty from './ui/Qty.jsx';
import FixturePreview from './scene/FixturePreview.jsx';

export default function ProductDetail() {
  const detailId = useStore((s) => s.detailId);
  const fixtures = useStore((s) => s.fixtures);
  const closeDetail = useStore((s) => s.closeDetail);
  const addToCart = useStore((s) => s.addToCart);
  const openQuote = useStore((s) => s.openQuote);

  const live = fixtures.find((f) => f.id === detailId);
  const last = useRef(live);
  if (live) last.current = live;
  const f = live ?? last.current; // keep content visible during the close animation

  const [qty, setQty] = useState(1);
  const [on, setOn] = useState(true);
  useEffect(() => {
    if (detailId) { setQty(1); setOn(true); }
  }, [detailId]);

  return (
    <Sheet open={!!live} onClose={closeDetail} side="right" labelledBy="detail-title">
      {f && (
        <div className="detail">
          <button type="button" className="btn btn--icon btn--ghost sheet__close" onClick={closeDetail} aria-label="Close details">×</button>
          <div className="detail__preview">
            <FixturePreview fixture={f} on={on} />
            <button type="button" className="switch switch--overlay" role="switch" aria-checked={on} onClick={() => setOn((v) => !v)}>
              <span className="switch__track"><span className="switch__thumb" /></span>
              <span>{on ? 'Lit' : 'Off'}</span>
            </button>
          </div>

          <div className="detail__body">
            <span className="chip">{FIXTURE_TYPES[f.type].label}</span>
            <h2 id="detail-title" className="detail__title">{f.name}</h2>
            <p className="detail__price">{formatPrice(f.price, f.currency)}</p>
            {f.description && <p className="muted">{f.description}</p>}

            <dl className="specs">
              <div><dt>Colour temperature</dt><dd>{f.colorTemp} K</dd></div>
              <div><dt>Output</dt><dd>{f.specs.lumens} lm · {f.specs.wattage} W</dd></div>
              <div><dt>CRI</dt><dd>{f.specs.cri}</dd></div>
              {f.type !== 'chandelier' && <div><dt>Beam angle</dt><dd>{f.beamAngle}°</dd></div>}
              <div><dt>Glow</dt><dd>{GLOW_STYLES[f.glowStyle]}</dd></div>
              {f.specs.finish && <div><dt>Finish</dt><dd>{f.specs.finish}</dd></div>}
              {f.specs.dimensions && <div><dt>Dimensions</dt><dd>{f.specs.dimensions}</dd></div>}
              {f.sku && <div><dt>SKU</dt><dd>{f.sku}</dd></div>}
            </dl>

            <div className="detail__qty">
              <span>Quantity</span>
              <Qty value={qty} onChange={setQty} label={f.name} />
            </div>
          </div>

          <div className="detail__actions">
            <button type="button" className="btn btn--primary btn--lg btn--block" onClick={() => { addToCart(f.id, qty); closeDetail(); }}>
              Add to cart · {formatPrice(f.price * qty, f.currency)}
            </button>
            <button type="button" className="btn btn--lg btn--block" onClick={() => openQuote([{ id: f.id, qty }])}>
              Request a quote
            </button>
          </div>
        </div>
      )}
    </Sheet>
  );
}
