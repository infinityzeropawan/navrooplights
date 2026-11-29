import { useStore } from '../store/useStore.js';

export default function MobileBar({ currentRoute = '/' }) {
  const cart = useStore((s) => s.cart);
  const openCart = useStore((s) => s.openCart);
  const selection = useStore((s) => s.selection);
  const openQuote = useStore((s) => s.openQuote);

  const cartCount = cart.reduce((n, i) => n + i.qty, 0);

  return (
    <nav className="mobile-bar" aria-label="Mobile navigation">
      <div className="mobile-bar__inner">
        <a href="#/" className={`mobile-bar__link${currentRoute === '/' ? ' is-active' : ''}`}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z" />
          </svg>
          <span>Home</span>
        </a>

        <a href="#/showroom" className={`mobile-bar__link${currentRoute === '/showroom' ? ' is-active' : ''}`}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
          </svg>
          <span>Showroom</span>
        </a>

        <a href="#/products" className={`mobile-bar__link${['/products', '/indoor', '/outdoor', '/profiles'].includes(currentRoute) ? ' is-active' : ''}`}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="14" width="7" height="7" rx="1" />
            <rect x="3" y="14" width="7" height="7" rx="1" />
          </svg>
          <span>Products</span>
        </a>

        {selection.length > 0 && cartCount === 0 ? (
          <button
            type="button"
            className="mobile-bar__btn mobile-bar__btn--accent"
            onClick={() => openQuote(selection.map((id) => ({ id, qty: 1 })))}
          >
            Quote ({selection.length})
          </button>
        ) : (
          <button
            type="button"
            className="mobile-bar__btn"
            onClick={openCart}
            aria-label={`Open cart with ${cartCount} items`}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 7h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 7Zm3 0V6a4 4 0 0 1 8 0v1" />
            </svg>
            <span>Cart</span>
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </button>
        )}
      </div>
    </nav>
  );
}
