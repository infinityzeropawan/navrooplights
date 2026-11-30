import AnimatedLogo from './AnimatedLogo.jsx';

export default function VisionSection() {
  return (
    <section className="vision-section">
      <div className="container">
        <div className="section-header">
          <div style={{ marginBottom: '0.85rem', display: 'flex', justifyContent: 'center' }}>
            <AnimatedLogo mode="vortex" triggerOnView size={54} />
          </div>
          <p className="eyebrow">Architectural Lighting Range</p>
          <h2>Your Vision, Brought to Light</h2>
          <p className="lead" style={{ margin: '0.75rem auto 0' }}>
            Three core lighting families engineered for residential, hospitality, and commercial architecture.
          </p>
        </div>
        <div className="vision-section__inner">
          <div className="vision-card">
            <div className="vision-card__icon" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="8" r="5" />
                <path d="M7 13l-3 8h16l-3-8" />
              </svg>
            </div>
            <h3>Recessed &amp; Downlights</h3>
            <p>Trimless plaster-in downlights, deep-baffle anti-glare COB spots, and asymmetric wall-washers with CRI 97+.</p>
          </div>

          <div className="vision-card">
            <div className="vision-card__icon" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <line x1="2" y1="12" x2="22" y2="12" />
                <line x1="6" y1="6" x2="6" y2="12" />
                <line x1="18" y1="6" x2="18" y2="12" />
                <rect x="4" y="12" width="16" height="3" rx="1.5" />
              </svg>
            </div>
            <h3>Linear &amp; Profile</h3>
            <p>Suspended, recessed, and surface-mounted aluminium LED profiles with micro-prismatic optics for glare-free spaces.</p>
          </div>

          <div className="vision-card">
            <div className="vision-card__icon" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
              </svg>
            </div>
            <h3>Statement &amp; Accent</h3>
            <p>Geometric ring pendants, linear dining luminaires, and bespoke double-height feature fixtures tailored to your space.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
