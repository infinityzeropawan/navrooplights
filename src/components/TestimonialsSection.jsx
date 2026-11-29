export default function TestimonialsSection() {
  const testimonials = [
    {
      quote: "NavRoop Lights delivered 200+ trimless recessed downlights and linear profiles for our villa project on schedule. Crisp beams, high CRI, and zero glare.",
      author: 'Ar. Rohit Kapoor',
      role: 'Principal Architect, Kapoor Associates',
      initials: 'RK',
    },
    {
      quote: "We specified NavRoop Lights for our entire hotel corridor and lobby lighting. The linear profiles are flicker-free and the warm-dimming optics are exceptional.",
      author: 'Sneha Verma',
      role: 'Design Head, Luxe Hospitality Group',
      initials: 'SV',
    },
    {
      quote: "Their architectural COB spotlights and asymmetric wall-washers transformed our flagship showroom. Consistent colour temperature across every single fixture.",
      author: 'Amit Patel',
      role: 'Director, Urban Retail Spaces',
      initials: 'AP',
    },
  ];

  return (
    <section className="testimonials-section" aria-labelledby="testimonials-title">
      <div className="container">
        <div className="section-header">
          <p className="eyebrow">Client Feedback</p>
          <h2 id="testimonials-title">What Architects &amp; Partners Say</h2>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <article key={i} className="testimonial-card">
              <p className="testimonial-card__quote">{t.quote}</p>
              <div className="testimonial-card__author">
                <div className="testimonial-card__avatar">{t.initials}</div>
                <div className="testimonial-card__info">
                  <strong>{t.author}</strong>
                  <span>{t.role}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
