import { PILLARS } from '../data/categories.js';

export default function PillarsSection() {
  return (
    <section className="pillars-section" aria-labelledby="pillars-title">
      <div className="container">
        <div className="section-header" style={{ marginBottom: '2.25rem' }}>
          <p className="eyebrow">Three Core Lighting Worlds</p>
          <h2 id="pillars-title">Decorative · Architectural · Commercial</h2>
          <p className="lead" style={{ margin: '0.65rem auto 0' }}>
            Every residential, hospitality, and industrial space organized into three equal-importance lighting pillars.
          </p>
        </div>

        <div className="pillars-grid">
          {PILLARS.map((p) => (
            <article key={p.id} className="pillar-card">
              <div className="pillar-card__media">
                <img src={p.image} alt={p.title} loading="lazy" />
                <div className="pillar-card__scrim" aria-hidden="true" />
                <span className="pillar-card__tag">{p.tagline}</span>
              </div>
              <div className="pillar-card__body">
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="pillar-card__actions">
                  <a href={p.route} className="btn btn--primary btn--sm">
                    Explore Range →
                  </a>
                  <a href={`#/showroom`} className="btn btn--ghost btn--sm">
                    Showroom
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
