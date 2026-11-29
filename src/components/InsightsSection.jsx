export default function InsightsSection() {
  const insights = [
    {
      tag: 'Specification Guide',
      image: '/images/cat-indoor.jpg',
      title: 'How to Specify Recessed Downlights for Residential Projects',
      excerpt: 'Beam angles, cutout sizes, UGR glare ratings, and driver compatibility — a practical guide for architects and designers.',
    },
    {
      tag: 'Technical',
      image: '/images/cat-linear.jpg',
      title: 'CRI, CCT & Flicker: What Really Matters in Architectural LED',
      excerpt: 'Understanding the photometric specs that separate good lighting from great lighting in built environments.',
    },
    {
      tag: 'Outdoor & Facade',
      image: '/images/cat-outdoor.jpg',
      title: 'Designing IP65+ Facade & Landscape Lighting That Lasts',
      excerpt: 'Selecting up-down wall washers, anti-corrosion finishes, and warm architectural grazing for exterior elevations.',
    },
  ];

  return (
    <section id="insights" className="insights-section" aria-labelledby="insights-title">
      <div className="container">
        <div className="section-header">
          <p className="eyebrow">Lighting Knowledge</p>
          <h2 id="insights-title">Lighting Insights &amp; Guides</h2>
          <p className="lead" style={{ margin: '0.75rem auto 0' }}>
            Specification guides, photometric articles, and architectural lighting tips.
          </p>
        </div>
        <div className="insights-grid">
          {insights.map((item, i) => (
            <a key={i} className="insight-card" href="#scene">
              <div className="insight-card__image">
                <img src={item.image} alt={item.title} loading="lazy" />
              </div>
              <div className="insight-card__body">
                <span className="insight-card__tag">{item.tag}</span>
                <h3 className="insight-card__title">{item.title}</h3>
                <p className="insight-card__excerpt">{item.excerpt}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
