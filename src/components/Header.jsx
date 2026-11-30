import { useState } from 'react';
import { useStore } from '../store/useStore.js';
import BrandLogo from './BrandLogo.jsx';

const TOP_LINKS = [
  { href: '#/', label: 'Home', match: '/' },
  { href: '#/brands', label: 'Our Brands', match: '/brands' },
  { href: '#/projects', label: 'Projects', match: '/projects' },
  { href: '#/contact', label: 'Contact Us', match: '/contact' },
];

const CATEGORY_LINKS = [
  { href: '#/chandeliers', label: 'Chandeliers & Decorative', match: '/chandeliers' },
  { href: '#/indoor', label: 'Indoor Lights', match: '/indoor' },
  { href: '#/track', label: 'Track & Magnetic', match: '/track' },
  { href: '#/linear', label: 'Linear & Profiles', match: '/linear' },
  { href: '#/outdoor', label: 'Outdoor Lights', match: '/outdoor' },
  { href: '#/commercial', label: 'Commercial & Industrial', match: '/commercial' },
];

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
          {TOP_LINKS.map((item) => (
            <a
              key={item.match}
              href={item.href}
              aria-current={currentRoute === item.match ? 'page' : undefined}
              className={currentRoute === item.match ? 'is-active' : undefined}
            >
              {item.label}
            </a>
          ))}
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

      {/* Clean Single-Row 6-Category Strip */}
      <div className="site-catbar">
        <nav className="container site-catbar__inner" aria-label="Lighting categories">
          {CATEGORY_LINKS.map((item) => (
            <a
              key={item.match}
              href={item.href}
              aria-current={currentRoute === item.match ? 'page' : undefined}
              className={currentRoute === item.match ? 'is-active' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      {/* Mobile Full Menu Drawer */}
      {menuOpen && (
        <nav className="site-mobile-drawer" aria-label="Mobile menu">
          {[...TOP_LINKS.slice(0, 1), ...CATEGORY_LINKS, ...TOP_LINKS.slice(1)].map((item) => (
            <a
              key={item.match}
              href={item.href}
              className={currentRoute === item.match ? 'is-active' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
