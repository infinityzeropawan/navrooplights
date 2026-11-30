import { useStore } from '../store/useStore.js';

export default function ContactSection() {
  const openQuote = useStore((s) => s.openQuote);

  return (
    <section className="contact-section" aria-labelledby="contact-title">
      <div className="container">
        <div className="section-header" style={{ marginBottom: '2.25rem' }}>
          <p className="eyebrow">Get In Touch</p>
          <h1 id="contact-title" style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.8rem)' }}>
            Contact NavRoop Lights
          </h1>
          <p className="lead" style={{ margin: '0.65rem auto 0' }}>
            Visit our Varanasi architectural lighting studio or share your BOQ / floor plan for a tailored lighting proposal.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-card">
            <h3>Showroom &amp; Head Office</h3>
            <p>37/5 Maheshpur Bhitari Rd, Lahartara, Varanasi, Uttar Pradesh 221106</p>
            <p className="muted small" style={{ marginTop: '0.5rem' }}>
              GSTIN: <strong>09IJVPM5409P1ZZ</strong> · Pan-India Supply &amp; Support
            </p>
          </div>

          <div className="contact-card">
            <h3>Direct Sales &amp; Support</h3>
            <p>
              <strong>Phone / WhatsApp:</strong>{' '}
              <a href="tel:+918114143636">+91 81141 43636</a>
            </p>
            <p style={{ marginTop: '0.4rem' }}>
              <strong>Email:</strong>{' '}
              <a href="mailto:support@navrooplights.com">support@navrooplights.com</a>
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem', flexWrap: 'wrap' }}>
              <a
                href="https://wa.me/918114143636?text=Hello%20NavRoop%20Lights%2C%20I%20would%20like%20to%20enquire%20about%20lighting%20fixtures."
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary btn--sm"
              >
                WhatsApp Enquiry
              </a>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => openQuote([])}
              >
                Request BOQ Quote
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
