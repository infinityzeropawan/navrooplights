import { useMemo, useState } from 'react';
import { useStore } from '../store/useStore.js';
import { formatPrice } from '../lib/format.js';
import { submitQuote } from '../lib/api.js';

export default function QuoteModal() {
  const quote = useStore((s) => s.quote);
  const fixtures = useStore((s) => s.fixtures);
  const closeQuote = useStore((s) => s.closeQuote);
  const showToast = useStore((s) => s.showToast);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'residential',
    notes: '',
  });

  const items = useMemo(() => {
    return (quote?.items || [])
      .map((i) => ({ ...i, f: fixtures.find((f) => f.id === i.id) }))
      .filter((i) => i.f);
  }, [quote?.items, fixtures]);

  const total = items.reduce((sum, r) => sum + r.f.price * r.qty, 0);

  if (!quote?.open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email) {
      showToast('Please enter your name and email');
      return;
    }
    setLoading(true);
    try {
      const payload = {
        contact: form,
        items: items.map((i) => ({
          id: i.f.id,
          name: i.f.name,
          sku: i.f.sku,
          price: i.f.price,
          qty: i.qty,
          colorTemp: i.f.colorTemp,
        })),
        total,
        currency: items[0]?.f.currency || 'USD',
        date: new Date().toISOString(),
      };
      const res = await submitQuote(payload);
      setSuccess(res?.id || `QT-${Date.now().toString(36).toUpperCase()}`);
      showToast('Quote request sent successfully!');
    } catch (err) {
      showToast(err.message || 'Failed to submit quote');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setSuccess(null);
    closeQuote();
  };

  return (
    <div className="modal-backdrop" role="presentation">
      <div
        className="modal modal--quote"
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-title"
      >
        <button
          type="button"
          className="btn btn--icon btn--ghost modal__close"
          onClick={handleClose}
          aria-label="Close quote modal"
        >
          ×
        </button>

        {success ? (
          <div className="quote-success">
            <span className="quote-success__icon">✓</span>
            <h2 id="quote-title">Quote Request Received</h2>
            <p className="lead">
              Reference: <strong>{success}</strong>
            </p>
            <p className="muted">
              Thank you, {form.name}. Our architectural lighting team will review your specifications and contact you at {form.email} within 24 hours.
            </p>
            <button type="button" className="btn btn--primary btn--lg" onClick={handleClose}>
              Done
            </button>
          </div>
        ) : (
          <form className="quote-form" onSubmit={handleSubmit}>
            <div className="modal__head">
              <p className="eyebrow">Direct Trade & Specification</p>
              <h2 id="quote-title">Request a Lighting Quote</h2>
              <p className="muted small">
                Receive trade pricing, photometric IES files, and custom lead-time estimates.
              </p>
            </div>

            <div className="quote-summary">
              <h4>Included Fixtures ({items.reduce((s, i) => s + i.qty, 0)})</h4>
              <ul className="quote-summary__list">
                {items.map(({ id, qty, f }) => (
                  <li key={id}>
                    <span>{f.name} × {qty}</span>
                    <span>{formatPrice(f.price * qty, f.currency)}</span>
                  </li>
                ))}
              </ul>
              <div className="quote-summary__total">
                <span>Indicative Total:</span>
                <strong>{formatPrice(total, items[0]?.f.currency || 'USD')}</strong>
              </div>
            </div>

            <div className="form-grid">
              <label className="field">
                <span className="field__label">Full Name *</span>
                <input
                  type="text"
                  required
                  placeholder="e.g. Elena Rossi"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </label>

              <label className="field">
                <span className="field__label">Email Address *</span>
                <input
                  type="email"
                  required
                  placeholder="elena@studio.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </label>

              <label className="field">
                <span className="field__label">Phone / WhatsApp</span>
                <input
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </label>

              <label className="field">
                <span className="field__label">Project Type</span>
                <select
                  value={form.projectType}
                  onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                >
                  <option value="residential">Residential Architecture</option>
                  <option value="commercial">Commercial / Office</option>
                  <option value="hospitality">Hospitality / Restaurant / Hotel</option>
                  <option value="retail">Boutique / Retail</option>
                  <option value="other">Other Specification</option>
                </select>
              </label>

              <label className="field field--full">
                <span className="field__label">Project Notes & Voltage Requirements</span>
                <textarea
                  rows="3"
                  placeholder="Include any project timeline, ceiling heights, or dimming protocol preferences (DALI, 0-10V, Phase)..."
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                />
              </label>
            </div>

            <div className="modal__actions">
              <button type="button" className="btn btn--ghost" onClick={handleClose}>
                Cancel
              </button>
              <button type="submit" className="btn btn--primary btn--lg" disabled={loading}>
                {loading ? 'Submitting…' : 'Submit Specification Request'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

