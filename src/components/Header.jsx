import { useState } from 'react';
import { useStore } from '../store/useStore.js';
import BrandLogo from './BrandLogo.jsx';

const PRODUCT_OPTIONS = [
  { href: '#/products', label: 'All Products', match: '/products' },
  { href: '#/chandeliers', label: 'Chandeliers & Decorative', match: '/chandeliers' },
  { href: '#/indoor', label: 'Indoor Lights', match: '/indoor' },
  { href: '#/track', label: 'Track & Magnetic', match: '/track' },
  { href: '#/linear', label: 'Linear & Profiles', match: '/linear' },
  { href: '#/outdoor', label: 'Outdoor Lights', match: '/outdoor' },
  { href: '#/commercial', label: 'Commercial & Industrial', match: '/commercial' },
];

const PRODUCT_MATCHES = new Set(PRODUCT_OPTIONS.map((p) => p.match));

export default function Header({ currentRoute = '/' }) {
  const count = useStore((s) => s.cart.reduce((n, i) => n + i.qty, 0));
  const openCart = useStore((s) => s.openCart);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a href="#/" className="brand" aria-label="NavRoop Lights home">
          <BrandLogo size={36} />
        </a>

        <nav className="site-nav" aria-label="Primary">
          <a
            href="#/"
            aria-current={currentRoute === '/' ? 'page' : undefined}
            className={currentRoute === '/' ? 'is-active' : undefined}
          >
            Home
          </a>

          <div className="nav-dropdown">
            <a
              href="#/products"
              className={`nav-dropdown__trigger${PRODUCT_MATCHES.has(currentRoute) ? ' is-active' : ''}`}
              aria-haspopup="true"
            >
              Our Products
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </a>
            <div className="nav-dropdown__menu" role="menu">
              {PRODUCT_OPTIONS.map((opt) => (
                <a
                  key={opt.match}
                  href={opt.href}
                  role="menuitem"
                  className={currentRoute === opt.match ? 'is-active' : undefined}
                >
                  {opt.label}
                </a>
              ))}
            </div>
          </div>

          <a
            href="#/projects"
            aria-current={currentRoute === '/projects' ? 'page' : undefined}
            className={currentRoute === '/projects' ? 'is-active' : undefined}
          >
            Projects
          </a>

          <a
            href="#/contact"
            aria-current={currentRoute === '/contact' ? 'page' : undefined}
            className={currentRoute === '/contact' ? 'is-active' : undefined}
          >
            Contact Us
          </a>
        </nav>

        <div className="site-header__actions">
          <a href="#/showroom" className="btn btn--ghost btn--sm header-showroom-btn">
            Showroom
          </a>
          <button type="button" className="btn btn--icon cart-btn" onClick={openCart} aria-label={`Open cart, ${count} items`}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M5 7h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 7Zm3 0V6a4 4 0 0 1 8 0v1" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
            {count > 0 && <span key={count} className="badge">{count}</span>}
          </button>
          <button
            type="button"
            className="btn btn--icon nav-burger"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Full Menu Drawer */}
      {menuOpen && (
        <nav className="site-mobile-drawer" aria-label="Mobile menu">
          <a href="#/" className={currentRoute === '/' ? 'is-active' : undefined} onClick={() => setMenuOpen(false)}>
            Home
          </a>
          {PRODUCT_OPTIONS.map((opt) => (
            <a
              key={opt.match}
              href={opt.href}
              className={currentRoute === opt.match ? 'is-active' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {opt.label}
            </a>
          ))}
          <a href="#/projects" className={currentRoute === '/projects' ? 'is-active' : undefined} onClick={() => setMenuOpen(false)}>
            Projects
          </a>
          <a href="#/contact" className={currentRoute === '/contact' ? 'is-active' : undefined} onClick={() => setMenuOpen(false)}>
            Contact Us
          </a>
        </nav>
      )}
    </header>
  );
}
