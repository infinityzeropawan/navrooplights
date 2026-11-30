const PROJECTS = [
  {
    title: 'Kashi Heritage Luxury Villa',
    location: 'Varanasi, UP',
    category: 'Decorative + Architectural',
    image: '/images/products/chandelier-crystal.jpg',
    summary: 'Two-tier crystal ring chandelier paired with 15W trimless deep-baffle COB downlights and 2700K cove profiles.',
  },
  {
    title: 'Ganges Boutique Hotel & Suites',
    location: 'Varanasi, UP',
    category: 'Hospitality & Facade',
    image: '/images/products/outdoor-facade-bollard.jpg',
    summary: 'IP65 up-down facade wall washers, pathway bollards, and warm decorative brass wall sconces across 42 suites.',
  },
  {
    title: 'Vanguard Jewellery & Retail Flagship',
    location: 'Lucknow, UP',
    category: 'Track & Retail Accent',
    image: '/images/products/track-magnetic.jpg',
    summary: '48V magnetic track spotlights (CRI 97+) and 30W retail accent spots engineered for true-colour gemstone brilliance.',
  },
  {
    title: 'Horizon Corporate Workspace',
    location: 'Noida, NCR',
    category: 'Commercial & Linear',
    image: '/images/products/commercial-panel-linear.jpg',
    summary: 'UGR < 19 2×2 office panels and suspended 4000K architectural linear lights across 18,000 sq. ft. of open-plan offices.',
  },
];

export default function ProjectsSection() {
  return (
    <section className="projects-section" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-header" style={{ marginBottom: '2.25rem' }}>
          <p className="eyebrow">Delivered Across India</p>
          <h2 id="projects-title">Featured Lighting Projects</h2>
          <p className="lead" style={{ margin: '0.65rem auto 0' }}>
            Real villas, boutique hotels, retail showrooms, and corporate workspaces illuminated with NavRoop Lights.
          </p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((proj) => (
            <article key={proj.title} className="project-card">
              <div className="project-card__media">
                <img src={proj.image} alt={proj.title} loading="lazy" />
                <span className="cat-card__badge">{proj.category}</span>
              </div>
              <div className="project-card__body">
                <p className="muted small" style={{ margin: '0 0 0.25rem' }}>{proj.location}</p>
                <h3>{proj.title}</h3>
                <p>{proj.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
