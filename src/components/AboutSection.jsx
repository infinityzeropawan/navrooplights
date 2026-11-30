import AnimatedLogo from './AnimatedLogo.jsx';

export default function AboutSection() {
  return (
    <section id="about" className="about-section" aria-labelledby="about-title">
      <div className="container">
        <div className="about-section__grid">
          <div className="about-section__content">
            <p className="eyebrow">About NavRoop Lights</p>
            <h2 id="about-title">Where Innovation Meets Brilliance</h2>
            <p>
              NavRoop Lights specializes in architectural LED lighting, commercial linear systems, and contemporary statement luminaires. We partner with architects, interior designers, and builders to deliver lighting that elevates built environments.
            </p>
            <p>
              Every fixture in our range — from trimless recessed downlights and deep-baffle COB spots to linear profiles and feature pendants — is engineered with high-CRI optics, flicker-free drivers, and enduring finishes.
            </p>

            <div className="about-section__stats">
              <div className="stat">
                <div className="stat__number">15+</div>
                <div className="stat__label">Years in Lighting</div>
              </div>
              <div className="stat">
                <div className="stat__number">2,000+</div>
                <div className="stat__label">Projects Delivered</div>
              </div>
              <div className="stat">
                <div className="stat__number">CRI 97+</div>
                <div className="stat__label">True-Colour Optics</div>
              </div>
              <div className="stat">
                <div className="stat__number">Pan India</div>
                <div className="stat__label">Supply &amp; Support</div>
              </div>
            </div>
          </div>

          <div className="about-section__visual-card">
            <div className="about-visual__glow" aria-hidden="true" />
            <div className="about-visual__beam" aria-hidden="true" />
            <div className="about-visual__center">
              <AnimatedLogo mode="lotus" triggerOnView showWordmark dark size={110} />
              <p className="about-visual__caption">
                Precision Optics · DALI &amp; 0-10V Dimming · 5-Year Warranty
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
