import { memo, useState } from 'react';
import { useStore } from '../store/useStore.js';
import { FIXTURE_TYPES, GLOW_STYLES } from '../data/schema.js';
import { formatPrice } from '../lib/format.js';
import FixturePreview from './scene/FixturePreview.jsx';

function ProductCard({ fixture: f, index, inSelection }) {
  const [hover, setHover] = useState(false);
  const [forced, setForced] = useState(false);
  const roomLit = useStore((s) => !!s.lit[f.id]);
  const addToCart = useStore((s) => s.addToCart);
  const removeFromSelection = useStore((s) => s.removeFromSelection);
  const on = hover || forced || roomLit;
  const productUrl = `#/product/${encodeURIComponent(f.id)}`;

  return (
    <article className="card" style={{ '--i': Math.min(index, 8) }}>
      <div
        className="card__preview"
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(true)}
        onPointerLeave={() => setHover(false)}
      >
        <a href={productUrl} className="card__preview-link" aria-label={`View specifications for ${f.name}`}>
          <FixturePreview fixture={f} on={on} />
        </a>
        <button
          type="button"
          className="switch switch--overlay"
          role="switch"
          aria-checked={on}
          aria-label={`Preview ${f.name} lit`}
          onClick={() => setForced((v) => !v)}
        >
          <span className="switch__track"><span className="switch__thumb" /></span>
          <span>{on ? 'Lit' : 'Off'}</span>
        </button>
      </div>

      <div className="card__body">
        <div className="card__meta">
          <span className="chip">{FIXTURE_TYPES[f.type].label}</span>
          <span className="muted small">{f.colorTemp}K · {f.specs.lumens} lm · {GLOW_STYLES[f.glowStyle]}</span>
        </div>
        <h3 className="card__title">
          <a href={productUrl} className="card__title-link">{f.name}</a>
        </h3>
        <p className="card__price">{formatPrice(f.price, f.currency)}</p>
      </div>

      <div className="card__actions">
        <a href={productUrl} className="btn btn--ghost">Specs</a>
        <button type="button" className="btn btn--primary" onClick={() => addToCart(f.id)}>Add to cart</button>
      </div>
      {inSelection && (
        <button type="button" className="card__remove" onClick={() => removeFromSelection(f.id)} aria-label={`Remove ${f.name} from selection`}>
          ×
        </button>
      )}
    </article>
  );
}

export default memo(ProductCard);
