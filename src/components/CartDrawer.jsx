import { useMemo } from 'react';
import { useStore } from '../store/useStore.js';
import { kelvinVar } from '../lib/color.js';
import { formatPrice } from '../lib/format.js';
import Sheet from './ui/Sheet.jsx';
import Qty from './ui/Qty.jsx';

export default function CartDrawer() {
  const open = useStore((s) => s.cartOpen);
  const cart = useStore((s) => s.cart);
  const fixtures = useStore((s) => s.fixtures);
  const { closeCart, setQty, removeFromCart, openQuote } = useStore.getState();

  const rows = useMemo(
    () => cart.map((i) => ({ ...i, f: fixtures.find((f) => f.id === i.id) })).filter((r) => r.f),
    [cart, fixtures]
  );
  const subtotal = rows.reduce((sum, r) => sum + r.f.price * r.qty, 0);

  return (
    <Sheet open={open} onClose={closeCart} side="right" labelledBy="cart-title">
      <div className="drawer">
        <div className="drawer__head">
          <h2 id="cart-title">Your cart</h2>
          <button type="button" className="btn btn--icon btn--ghost" onClick={closeCart} aria-label="Close cart">×</button>
        </div>

        {rows.length === 0 ? (
          <div className="empty">
            <p className="empty__title">Your cart is empty</p>
            <p className="muted">Add fixtures from the showroom or collection.</p>
            <div className="empty__actions">
              <button type="button" className="btn btn--primary" onClick={closeCart}>Browse collection</button>
            </div>
          </div>
        ) : (
          <>
            <div className="drawer__body">
              <ul className="cart-list">
                {rows.map(({ id, qty, f }) => (
                  <li key={id} className="cart-item">
                    <div className="cart-item__info">
                      <h3 className="cart-item__name">{f.name}</h3>
                      <p className="muted small">
                        {f.colorTemp}K · {formatPrice(f.price, f.currency)} each
                      </p>
                      <div className="cart-item__qty">
                        <Qty value={qty} onChange={(q) => setQty(id, q)} label={f.name} />
                      </div>
                    </div>
                    <div className="cart-item__side">
                      <span className="cart-item__price">{formatPrice(f.price * qty, f.currency)}</span>
                      <button
                        type="button"
                        className="btn btn--icon btn--ghost cart-item__remove"
                        onClick={() => removeFromCart(id)}
                        aria-label={`Remove ${f.name} from cart`}
                      >
                        ×
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="drawer__foot">
              <div className="drawer__subtotal">
                <span>Subtotal</span>
                <strong>{formatPrice(subtotal, rows[0]?.f.currency || 'USD')}</strong>
              </div>
              <p className="muted small">Shipping and commercial volume discounts calculated at quote.</p>
              <button
                type="button"
                className="btn btn--primary btn--lg btn--block"
                onClick={() => openQuote(cart)}
              >
                Request a quote · {rows.reduce((sum, r) => sum + r.qty, 0)} {rows.reduce((sum, r) => sum + r.qty, 0) === 1 ? 'item' : 'items'}
              </button>
            </div>
          </>
        )}
      </div>
    </Sheet>
  );
}

