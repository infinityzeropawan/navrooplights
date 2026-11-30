import { useStore } from '../store/useStore.js';

export default function ConsultationCTA() {
  const openQuote = useStore((s) => s.openQuote);

  return (
    <section className="consultation-cta" aria-labelledby="cta-title">
      <div className="container consultation-cta__inner">
        <div>
          <p className="eyebrow" style={{ color: 'var(--gold-light)' }}>Lighting Consultation</p>
          <h2 id="cta-title" style={{ color: '#ffffff', marginTop: '0.35rem' }}>
            Planning a Villa, Hotel, or Commercial Project?
          </h2>
          <p style={{ color: 'rgba(255, 255, 255, 0.82)', maxWidth: '580px', marginTop: '0.65rem', fontSize: '1.05rem' }}>
            Share your floor plan or BOQ with our Varanasi lighting specialists for fixture selection, wattage calculation, and Pan-India project pricing.
          </p>
        </div>

        <div className="consultation-cta__actions">
          <button
            type="button"
            className="btn btn--primary btn--lg"
            onClick={() => openQuote([])}
          >
            Request Lighting Quote →
          </button>
          <a
            href="https://wa.me/918114143636?text=Hello%20NavRoop%20Lights%2C%20I%20would%20like%20to%20book%20a%20lighting%20consultation."
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--outline-light btn--lg"
          >
            WhatsApp Specialists
          </a>
        </div>
      </div>
    </section>
  );
}
