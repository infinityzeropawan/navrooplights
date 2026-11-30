const BRAND_LINES = [
  {
    name: 'NavRoop Decorative',
    badge: 'Chandeliers & Statement',
    desc: 'K9 crystal rings, sculptural modern chandeliers, designer pendants, and brass wall sconces built for luxury residences and hospitality foyers.',
    points: ['2700K / 3000K Warm Dimming', 'K9 Crystal & Brushed Brass', 'Custom Double-Height Sizing'],
    route: '#/chandeliers',
  },
  {
    name: 'NavRoop Architectural',
    badge: 'COB, Magnetic & Linear',
    desc: 'UGR < 13 deep-baffle COB downlights, 48V snap-in magnetic tracks, seamless aluminium profiles, and IP65/IP67 exterior facade optics.',
    points: ['CRI 97+ True-Colour Chips', 'DALI / 0–10V / Triac Drivers', '5-Year Architectural Warranty'],
    route: '#/indoor',
  },
  {
    name: 'NavRoop Commercial',
    badge: 'Office, Retail & Industrial',
    desc: 'High-lumen office panels, linkable linear systems, retail accent spots, IP65 UFO high bays, and heavy-duty street & flood lighting.',
    points: ['Up to 150 lm/W Efficacy', '4kV–10kV Surge Protection', 'IES Photometric Support'],
    route: '#/commercial',
  },
];

export default function BrandsSection() {
  return (
    <section className="brands-section" aria-labelledby="brands-title">
      <div className="container">
        <div className="section-header" style={{ marginBottom: '2.25rem' }}>
          <p className="eyebrow">Our Brands &amp; Engineering</p>
          <h2 id="brands-title">Three Specialized Lighting Lines</h2>
          <p className="lead" style={{ margin: '0.65rem auto 0' }}>
            Engineered with world-class LED chips, flicker-free constant-current drivers, and precision CNC-machined housings.
          </p>
        </div>

        <div className="brands-grid">
          {BRAND_LINES.map((b) => (
            <article key={b.name} className="brand-card">
              <span className="chip">{b.badge}</span>
              <h3>{b.name}</h3>
              <p>{b.desc}</p>
              <ul className="cat-card__specs">
                {b.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <a href={b.route} className="btn btn--ghost btn--sm" style={{ marginTop: 'auto' }}>
                Browse Collection →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
