export default function ClientsSection() {
  const clients = [
    'Residential Projects', 'Hotels & Resorts', 'Retail Chains', 'Corporate Offices',
    'Restaurants & Cafés', 'Hospitals & Clinics', 'Showrooms', 'Temples & Institutions'
  ];

  return (
    <section className="clients-section" aria-label="Sectors We Serve">
      <div className="container">
        <div className="section-header">
          <p className="eyebrow">Sectors We Serve</p>
        </div>
        <div className="clients-section__logos">
          {clients.map((name) => (
            <span key={name} className="clients-section__logo">{name}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
