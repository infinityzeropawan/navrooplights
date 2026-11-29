import { useState } from 'react';

const CATEGORIES = [
  {
    id: 'indoor',
    title: 'Indoor Architectural',
    subtitle: 'Recessed Downlights & COB Spots',
    image: '/images/cat-indoor.jpg',
    desc: 'Trimless plaster-in downlights, deep-baffle anti-glare COB spotlights, and asymmetric wall-washers engineered for UGR < 13 visual comfort.',
    specs: ['24° / 36° / 48° Optics', 'CRI 97+', 'DALI / Phase Dimming'],
    targetTab: 'indoor',
  },
  {
    id: 'track',
    title: 'Magnetic & Track Systems',
    subtitle: '48V Modular Track & Gimbal Spots',
    image: '/images/cat-track.jpg',
    desc: 'Sleek 48V low-voltage magnetic track systems with snap-in flood bars, directional spotlights, and accent pendants for flexible layouts.',
    specs: ['48V Safe Low-Voltage', 'Snap-In Modules', 'Recessed / Surface'],
    targetTab: 'indoor',
  },
  {
    id: 'linear',
    title: 'Linear & Profile Lights',
    subtitle: 'Suspended & Recessed Aluminium Profiles',
    image: '/images/cat-linear.jpg',
    desc: 'Seamless architectural linear luminaires with micro-prismatic diffusers and direct/indirect optics for offices, dining rooms, and galleries.',
    specs: ['Up / Down Optics', 'Custom Lengths', 'Flicker-Free Driver'],
    targetTab: 'profiles',
  },
  {
    id: 'outdoor',
    title: 'Outdoor & Facade',
    subtitle: 'IP65+ Wall Washers & Landscape',
    image: '/images/cat-outdoor.jpg',
    desc: 'Weather-sealed architectural up-down facade sconces, linear grazers, bollards, and pathway fixtures built to withstand harsh outdoor climates.',
    specs: ['IP65 / IP67 Rated', 'Die-Cast Aluminium', 'Anti-Corrosion Finish'],
    targetTab: 'outdoor',
  },
];

export default function LightingCategoriesSection() {
  const [active, setActive] = useState('all');
  const visible = active === 'all' ? CATEGORIES : CATEGORIES.filter((c) => c.id === active);

  return (
    <section id="range" className="categories-section" aria-labelledby="range-title">
      <div className="container">
        <div className="categories-header">
          <div>
            <p className="eyebrow">Complete Market Range</p>
            <h2 id="range-title">Architectural Lighting Systems</h2>
            <p className="lead">
              Explore every lighting category — from recessed ceiling optics and 48V magnetic tracks to linear profiles and outdoor facade luminaires.
            </p>
          </div>
          <div className="category-pills" role="tablist" aria-label="Filter lighting systems">
            <button
              type="button"
              role="tab"
              aria-selected={active === 'all'}
              className="cat-pill"
              onClick={() => setActive('all')}
            >
              All Systems
            </button>
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={active === c.id}
                className="cat-pill"
                onClick={() => setActive(c.id)}
              >
                {c.title}
              </button>
            ))}
          </div>
        </div>

        <div className="categories-grid">
          {visible.map((cat) => (
            <article key={cat.id} className="cat-card">
              <div className="cat-card__media">
                <img src={cat.image} alt={cat.title} loading="lazy" />
                <div className="cat-card__glow" aria-hidden="true" />
                <span className="cat-card__badge">{cat.subtitle}</span>
              </div>
              <div className="cat-card__body">
                <h3>{cat.title}</h3>
                <p>{cat.desc}</p>
                <ul className="cat-card__specs">
                  {cat.specs.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <div className="cat-card__actions">
                  <a href="#/showroom" className="btn btn--primary btn--sm">
                    Preview in Showroom
                  </a>
                  <a href={`#/${cat.targetTab}`} className="btn btn--ghost btn--sm">
                    View Models →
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
