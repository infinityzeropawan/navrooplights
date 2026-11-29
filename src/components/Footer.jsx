import BrandLogo from './BrandLogo.jsx';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <a href="#/" className="brand" aria-label="NavRoop Lights home">
              <BrandLogo dark size={40} />
            </a>
            <p>
              Precision architectural LED downlights, magnetic tracks, outdoor facade fixtures, and linear profiles.
            </p>
            <p style={{ marginTop: '0.75rem' }}>
              Chandpur, Varanasi, Uttar Pradesh
            </p>
          </div>

          <div className="site-footer__col">
            <h4>Collections</h4>
            <ul>
              <li><a href="#/indoor">Indoor Collection</a></li>
              <li><a href="#/outdoor">Outdoor Collection</a></li>
              <li><a href="#/profiles">Architectural Profiles</a></li>
              <li><a href="#/products">All Products</a></li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h4>Explore</h4>
            <ul>
              <li><a href="#/">Home</a></li>
              <li><a href="#/showroom">Interactive Showroom</a></li>
              <li><a href="#/about">About NavRoop Lights</a></li>
              <li><a href="#/insights">Lighting Insights</a></li>
              <li><a href="#/admin">Admin Panel</a></li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h4>Contact Us</h4>
            <ul>
              <li><a href="tel:+918114143636">+91 81141 43636</a></li>
              <li><a href="mailto:navroop.co@gmail.com">navroop.co@gmail.com</a></li>
              <li>
                <a href="https://wa.me/918114143636" target="_blank" rel="noopener noreferrer">
                  WhatsApp Enquiry
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/navroop.co" target="_blank" rel="noopener noreferrer">
                  Instagram: @navroop.co
                </a>
              </li>
              <li>
                <a href="https://www.facebook.com/NavRoop.co" target="_blank" rel="noopener noreferrer">
                  Facebook: NavRoop.co
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} NavRoop Lights · Varanasi. All rights reserved.</span>
          <div className="site-footer__socials">
            <a href="https://www.instagram.com/navroop.co" target="_blank" rel="noopener noreferrer" aria-label="Instagram @navroop.co">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
              </svg>
            </a>
            <a href="https://www.facebook.com/NavRoop.co" target="_blank" rel="noopener noreferrer" aria-label="Facebook NavRoop.co">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a href="https://wa.me/918114143636" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp +91 81141 43636">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.3-1.4A10 10 0 1 0 12 2z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
