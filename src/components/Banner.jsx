export default function Banner() {
  return (
    <section className="hero-banner" aria-label="NavRoop Lights — Architectural Lighting Solutions">
      <div className="hero-banner__beams" aria-hidden="true" />
      <div className="container hero-banner__inner">
        <div className="hero-banner__content">
          <span className="hero-banner__eyebrow">Architectural · Commercial · Statement</span>

          <h1 className="hero-banner__title">
            <span className="hero-banner__serif hero-stagger-1">Illuminate</span>
            <span className="hero-banner__serif hero-stagger-2">Every Space</span>
          </h1>
          <p className="hero-banner__subtitle hero-stagger-3">NavRoop Lights — Architectural LED</p>

          <p className="hero-banner__desc hero-stagger-4">
            Precision recessed downlights, anti-glare COB spotlights, linear architectural profiles, and statement luminaires — engineered to shape light across modern interiors.
          </p>

          <div className="hero-banner__actions hero-stagger-5">
            <a href="#/products" className="btn btn--primary btn--lg">
              Explore Products
            </a>
            <a href="#/showroom" className="btn btn--outline-light btn--lg">
              Interactive Showroom →
            </a>
          </div>
        </div>

        <div className="hero-banner__visual">
          <div className="hero-logo-stage">
            <div className="hero-logo-stage__glow" aria-hidden="true" />
            <div className="hero-logo-stage__ring" aria-hidden="true" />
            <img
              src="/images/logo-clean.png"
              alt="NavRoop Lights"
              className="hero-logo-img"
            />
            <span className="hero-logo-stage__sub">LIGHTS</span>
          </div>
        </div>
      </div>
    </section>
  );
}
