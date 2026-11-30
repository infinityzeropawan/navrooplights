import { memo, useState } from 'react';
import { useStore } from '../store/useStore.js';
import { kelvinVar } from '../lib/color.js';
import { formatPrice } from '../lib/format.js';

function getOpticalMode(f) {
  if (f.category === 'chandeliers') return 'crystal';
  if (f.category === 'linear') return 'linear';
  if (f.category === 'outdoor') return 'outdoor';
  if (f.category === 'commercial') return 'commercial';
  return 'beam';
}

function ProductCard({ fixture: f, index, inSelection }) {
  const [hover, setHover] = useState(false);
  const [forced, setForced] = useState(false);
  const roomLit = useStore((s) => !!s.lit[f.id]);
  const addToCart = useStore((s) => s.addToCart);
  const removeFromSelection = useStore((s) => s.removeFromSelection);
  const on = hover || forced || roomLit;
  const productUrl = `#/product/${encodeURIComponent(f.id)}`;
  const opticalMode = getOpticalMode(f);

  return (
    <article className="card" style={{ '--i': Math.min(index, 8) }}>
      <div
        className={`card__preview card__preview--photo${on ? ' is-lit' : ''} optical-${opticalMode}`}
        style={{ '--beam-color': kelvinVar(f.colorTemp) }}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(true)}
        onPointerLeave={() => setHover(false)}
      >
        <a href={productUrl} className="card__preview-link" aria-label={`View specifications for ${f.name}`}>
          <img
            src={f.image}
            alt={f.name}
            loading="lazy"
            className="card__photo"
          />
          <span className="card__optical-overlay" aria-hidden="true" />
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
          <span className="chip">{f.subCategory}</span>
          <span className="muted small">{f.specs.wattage}W · {f.colorTemp}K · {f.specs.ipRating || 'IP20'}</span>
        </div>
        <h3 className="card__title">
          <a href={productUrl} className="card__title-link">{f.name}</a>
        </h3>
        {f.description && <p className="card__desc">{f.description}</p>}
        <p className="muted small" style={{ margin: '0.35rem 0 0.45rem' }}>
          {f.specs.dimensions} · {f.specs.lumens} lm · CRI {f.specs.cri}+
        </p>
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
