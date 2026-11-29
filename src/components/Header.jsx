import { useStore } from '../store/useStore.js';
import BrandLogo from './BrandLogo.jsx';

const MOTION_LABELS = { auto: 'Motion: Auto', reduced: 'Motion: Reduced', full: 'Motion: Full' };
const NEXT = { auto: 'reduced', reduced: 'full', full: 'auto' };

const NAV_LINKS = [
  { href: '#/', label: 'Home', match: '/' },
  { href: '#/indoor', label: 'Indoor', match: '/indoor' },
  { href: '#/outdoor', label: 'Outdoor', match: '/outdoor' },
  { href: '#/profiles', label: 'Profiles', match: '/profiles' },
  { href: '#/showroom', label: 'Showroom', match: '/showroom' },
  { href: '#/about', label: 'About', match: '/about' },
  { href: '#/insights', label: 'Insights', match: '/insights' },
];

export default function Header({ currentRoute = '/' }) {
  const count = useStore((s) => s.cart.reduce((n, i) => n + i.qty, 0));
  const openCart = useStore((s) => s.openCart);
  const motionPref = useStore((s) => s.motionPref);
  const setMotionPref = useStore((s) => s.setMotionPref);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a href="#/" className="brand" aria-label="NavRoop Lights home">
          <BrandLogo size={38} />
        </a>
        <nav className="site-nav" aria-label="Primary">
          {NAV_LINKS.map((item) => (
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
          <button
            type="button"
            className="btn btn--ghost btn--sm motion-toggle"
            onClick={() => setMotionPref(NEXT[motionPref])}
            title="Switch animation level"
          >
            {MOTION_LABELS[motionPref]}
          </button>
          <button type="button" className="btn btn--icon cart-btn" onClick={openCart} aria-label={`Open cart, ${count} items`}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M5 7h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 7Zm3 0V6a4 4 0 0 1 8 0v1" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
            {count > 0 && <span key={count} className="badge">{count}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}
