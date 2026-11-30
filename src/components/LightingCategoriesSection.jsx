import { useState } from 'react';
import { MAIN_CATEGORIES } from '../data/categories.js';

export default function LightingCategoriesSection() {
  const [active, setActive] = useState('all');
  const visible = active === 'all' ? MAIN_CATEGORIES : MAIN_CATEGORIES.filter((c) => c.id === active);

  return (
    <section id="range" className="categories-section" aria-labelledby="range-title">
      <div className="container">
        <div className="categories-header">
          <div>
            <p className="eyebrow">Complete Product Architecture</p>
            <h2 id="range-title">6 Core Lighting Categories</h2>
            <p className="lead">
              Clean, structured lighting families — from Chandeliers and COB Downlights to Magnetic Tracks, Linear Profiles, Outdoor Facades, and Industrial High Bays.
            </p>
          </div>
          <div className="category-pills" role="tablist" aria-label="Filter lighting categories">
            <button
              type="button"
              role="tab"
              aria-selected={active === 'all'}
              className="cat-pill"
              onClick={() => setActive('all')}
            >
              All 6 Categories
            </button>
            {MAIN_CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={active === c.id}
                className="cat-pill"
                onClick={() => setActive(c.id)}
              >
                {c.shortTitle}
              </button>
            ))}
          </div>
        </div>

        <div className="categories-grid categories-grid--six">
          {visible.map((cat) => (
            <article key={cat.id} className="cat-card">
              <div className="cat-card__media">
                <img src={cat.image} alt={cat.title} loading="lazy" />
                <div className="cat-card__glow" aria-hidden="true" />
                <span className="cat-card__badge">{cat.eyebrow}</span>
              </div>
              <div className="cat-card__body">
                <h3>{cat.title}</h3>
                <p>{cat.description}</p>
                <ul className="cat-card__specs">
                  {cat.subCategories.map((sub) => (
                    <li key={sub}>{sub}</li>
                  ))}
                </ul>
                <div className="cat-card__actions">
                  <a href={`#/${cat.id}`} className="btn btn--primary btn--sm">
                    View Products →
                  </a>
                  <a href="#/showroom" className="btn btn--ghost btn--sm">
                    Test in Showroom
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
