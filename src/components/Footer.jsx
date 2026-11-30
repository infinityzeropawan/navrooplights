import BrandLogo from './BrandLogo.jsx';

const IG_URL = 'https://www.instagram.com/navroop.co?avpt=dnlydXcwYnpjM2l0&utm_source=qr';
const FB_URL = 'https://www.facebook.com/NavRoop.co';
const WA_URL = 'https://wa.me/918114143636';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <a href="#/" className="brand" aria-label="NavRoop Lights home">
              <BrandLogo dark size={42} mode="ripple" triggerOnView />
            </a>
            <p>
              Architectural LED lights, commercial profiles, outdoor facade fixtures, and luxury chandeliers. Varanasi based · Pan-India delivery.
            </p>
            <p style={{ marginTop: '0.75rem' }}>
              37/5 Maheshpur Bhitari Rd, Lahartara, Varanasi, UP 221106
            </p>
            <p style={{ marginTop: '0.35rem', fontSize: '0.82rem' }}>
              GSTIN: <strong>09IJVPM5409P1ZZ</strong>
            </p>
          </div>

          <div className="site-footer__col">
            <h4>Collections</h4>
            <ul>
              <li><a href="#/chandeliers">Chandeliers &amp; Decorative</a></li>
              <li><a href="#/indoor">Indoor Lights</a></li>
              <li><a href="#/track">Track &amp; Magnetic</a></li>
              <li><a href="#/linear">Linear &amp; Profiles</a></li>
              <li><a href="#/outdoor">Outdoor Lights</a></li>
              <li><a href="#/commercial">Commercial &amp; Industrial</a></li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h4>Explore</h4>
            <ul>
              <li><a href="#/">Home</a></li>
              <li><a href="#/showroom">Interactive Showroom</a></li>
              <li><a href="#/brands">Our Brands</a></li>
              <li><a href="#/projects">Projects</a></li>
              <li><a href="#/contact">Contact Us</a></li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h4>Contact Us</h4>
            <ul className="footer-contact-list">
              <li>
                <a href="tel:+918114143636" className="footer-contact-link">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span>+91 81141 43636</span>
                </a>
              </li>
              <li>
                <a href="mailto:support@navrooplights.com" className="footer-contact-link">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  <span>support@navrooplights.com</span>
                </a>
              </li>
              <li>
                <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="footer-contact-link">
                  <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="12" fill="#25D366" />
                    <path d="M12.03 5.2a6.78 6.78 0 0 0-5.86 10.2l-.96 3.52 3.6-.94a6.76 6.76 0 0 0 3.22.82h.01a6.78 6.78 0 0 0 6.77-6.78 6.78 6.78 0 0 0-6.78-6.82Zm3.94 9.6c-.17.47-.98.9-1.36.96-.36.05-.82.08-1.32-.08-.3-.1-.69-.23-1.19-.45-2.09-.9-3.45-3-3.56-3.14-.1-.14-.85-1.13-.85-2.16 0-1.03.54-1.54.73-1.75.19-.2.42-.26.56-.26h.4c.13 0 .3-.05.47.36.17.42.59 1.44.64 1.54.05.1.09.23.02.37-.07.14-.1.23-.2.35-.1.12-.21.27-.3.36-.1.1-.2.21-.09.41.12.2.52.86 1.12 1.39.77.69 1.42.9 1.62 1 .2.1.32.09.44-.05.12-.14.5-.58.64-.78.14-.2.27-.17.45-.1.19.07 1.18.56 1.38.66.2.1.34.15.39.23.05.09.05.5-.12.97Z" fill="#ffffff" />
                  </svg>
                  <span>WhatsApp Enquiry</span>
                </a>
              </li>
              <li>
                <a href={IG_URL} target="_blank" rel="noopener noreferrer" className="footer-contact-link">
                  <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                    <defs>
                      <radialGradient id="ig-sm" cx="30%" cy="107%" r="150%">
                        <stop offset="0%" stopColor="#fdf497" />
                        <stop offset="45%" stopColor="#fd5949" />
                        <stop offset="60%" stopColor="#d6249f" />
                        <stop offset="90%" stopColor="#285AEB" />
                      </radialGradient>
                    </defs>
                    <rect width="24" height="24" rx="6" fill="url(#ig-sm)" />
                    <rect x="4.5" y="4.5" width="15" height="15" rx="4.2" fill="none" stroke="#ffffff" strokeWidth="1.7" />
                    <circle cx="12" cy="12" r="3.6" fill="none" stroke="#ffffff" strokeWidth="1.7" />
                    <circle cx="16.4" cy="7.6" r="1.1" fill="#ffffff" />
                  </svg>
                  <span>Instagram: @navroop.co</span>
                </a>
              </li>
              <li>
                <a href={FB_URL} target="_blank" rel="noopener noreferrer" className="footer-contact-link">
                  <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="12" fill="#1877F2" />
                    <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.24-1.46 1.49-1.46H16.5V4.45c-.26-.04-1.17-.12-2.22-.12-2.2 0-3.7 1.34-3.7 3.8v2.37H8.1v3h2.48V21h2.92Z" fill="#ffffff" />
                  </svg>
                  <span>Facebook: NavRoop.co</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} NavRoop Lights · Lahartara, Varanasi · Pan-India Delivery.</span>
          <div className="site-footer__socials">
            {/* Official Instagram Icon */}
            <a href={IG_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram @navroop.co" className="social-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                <defs>
                  <radialGradient id="ig-grad" cx="30%" cy="107%" r="150%">
                    <stop offset="0%" stopColor="#fdf497" />
                    <stop offset="5%" stopColor="#fdf497" />
                    <stop offset="45%" stopColor="#fd5949" />
                    <stop offset="60%" stopColor="#d6249f" />
                    <stop offset="90%" stopColor="#285AEB" />
                  </radialGradient>
                </defs>
                <rect width="24" height="24" rx="6" fill="url(#ig-grad)" />
                <rect x="4.5" y="4.5" width="15" height="15" rx="4.2" fill="none" stroke="#ffffff" strokeWidth="1.7" />
                <circle cx="12" cy="12" r="3.6" fill="none" stroke="#ffffff" strokeWidth="1.7" />
                <circle cx="16.4" cy="7.6" r="1.1" fill="#ffffff" />
              </svg>
            </a>

            {/* Official Facebook Icon */}
            <a href={FB_URL} target="_blank" rel="noopener noreferrer" aria-label="Facebook NavRoop.co" className="social-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="12" fill="#1877F2" />
                <path
                  d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.24-1.46 1.49-1.46H16.5V4.45c-.26-.04-1.17-.12-2.22-.12-2.2 0-3.7 1.34-3.7 3.8v2.37H8.1v3h2.48V21h2.92Z"
                  fill="#ffffff"
                />
              </svg>
            </a>

            {/* Official WhatsApp Icon */}
            <a href={WA_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp +91 81141 43636" className="social-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="12" fill="#25D366" />
                <path
                  d="M12.03 5.2a6.78 6.78 0 0 0-5.86 10.2l-.96 3.52 3.6-.94a6.76 6.76 0 0 0 3.22.82h.01a6.78 6.78 0 0 0 6.77-6.78 6.78 6.78 0 0 0-6.78-6.82Zm3.94 9.6c-.17.47-.98.9-1.36.96-.36.05-.82.08-1.32-.08-.3-.1-.69-.23-1.19-.45-2.09-.9-3.45-3-3.56-3.14-.1-.14-.85-1.13-.85-2.16 0-1.03.54-1.54.73-1.75.19-.2.42-.26.56-.26h.4c.13 0 .3-.05.47.36.17.42.59 1.44.64 1.54.05.1.09.23.02.37-.07.14-.1.23-.2.35-.1.12-.21.27-.3.36-.1.1-.2.21-.09.41.12.2.52.86 1.12 1.39.77.69 1.42.9 1.62 1 .2.1.32.09.44-.05.12-.14.5-.58.64-.78.14-.2.27-.17.45-.1.19.07 1.18.56 1.38.66.2.1.34.15.39.23.05.09.05.5-.12.97Z"
                  fill="#ffffff"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
