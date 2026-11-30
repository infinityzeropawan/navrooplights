import { useEffect, useMemo, useState } from 'react';
import { useStore } from '../store/useStore.js';
import { FIXTURE_TYPES, GLOW_STYLES } from '../data/schema.js';
import { formatPrice } from '../lib/format.js';
import { kelvinVar } from '../lib/color.js';
import FixturePreview from './scene/FixturePreview.jsx';
import ProductCard from './ProductCard.jsx';
import Qty from './ui/Qty.jsx';

const CCT_SWATCHES = [
  { k: 2700, label: '2700K Warm', hex: '#ffbe6b' },
  { k: 3000, label: '3000K Soft', hex: '#ffd599' },
  { k: 4000, label: '4000K Neutral', hex: '#fff1db' },
  { k: 6000, label: '6000K Daylight', hex: '#e8f1ff' },
];

const SPACES_BY_CAT = {
  chandeliers: ['Luxury Villas', 'Double-Height Foyers', 'Dining Rooms', 'Hotel Lobbies', 'Lounges'],
  indoor: ['Residential Projects', 'Living Rooms', 'Art Galleries', 'Retail Boutiques', 'Hospitality'],
  track: ['Modern Living', 'Showrooms', 'Art Galleries', 'Studios & Offices', 'Retail Displays'],
  linear: ['Corporate Offices', 'Luxury Dining', 'Architectural Coves', 'Showrooms', 'Corridors'],
  outdoor: ['Villa Facades', 'Hotels & Resorts', 'Landscape & Pathways', 'Driveways', 'Commercial Exteriors'],
  commercial: ['Corporate Offices', 'Retail Showrooms', 'Warehouses & Factories', 'Hospitals', 'Street & Parking'],
};

const CATEGORY_LABEL = {
  chandeliers: 'Chandeliers & Decorative Lights',
  indoor: 'Indoor Lights',
  track: 'Track & Magnetic Lights',
  linear: 'Linear & Profile Lights',
  outdoor: 'Outdoor Lights',
  commercial: 'Commercial & Industrial Lights',
};

export default function ProductPage({ productId }) {
  const fixtures = useStore((s) => s.fixtures);
  const addToCart = useStore((s) => s.addToCart);
  const openQuote = useStore((s) => s.openQuote);
  const showToast = useStore((s) => s.showToast);

  const f = fixtures.find((item) => item.id === productId);
  const [selectedTemp, setSelectedTemp] = useState(f?.colorTemp || 3000);
  const [selectedWatt, setSelectedWatt] = useState(f?.specs?.wattage || 12);
  const [qty, setQty] = useState(1);
  const [modelOpen, setModelOpen] = useState(true);
  const [modelLit, setModelLit] = useState(true);

  useEffect(() => {
    if (f) {
      setSelectedTemp(f.colorTemp);
      setSelectedWatt(f.specs.wattage);
      setQty(1);
    }
  }, [f?.id]);

  const family = useMemo(() => {
    if (!f) return [];
    const same = fixtures.filter(
      (item) => item.published && item.id !== f.id && (item.category === f.category || item.subCategory === f.subCategory)
    );
    return same.slice(0, 4);
  }, [fixtures, f]);

  if (!f) {
    return (
      <section className="product-page">
        <div className="container">
          <div className="empty">
            <h1 className="empty__title">Product not found</h1>
            <p className="muted">This fixture may have been moved or unpublished.</p>
            <div className="empty__actions">
              <a href="#/products" className="btn btn--primary">Browse All Products</a>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const activeFixture = { ...f, colorTemp: selectedTemp };
  const spaces = SPACES_BY_CAT[f.category] || SPACES_BY_CAT.indoor;
  const wattOptions = [...new Set([Math.max(5, Math.round(f.specs.wattage * 0.75)), f.specs.wattage, Math.round(f.specs.wattage * 1.25)])];

  const handleDownloadTDS = () => {
    const content = [
      `NAVROOP LIGHTS — TECHNICAL DATA SHEET (TDS)`,
      `==========================================`,
      `Product Name : ${f.name}`,
      `SKU          : ${f.sku || f.id}`,
      `Category     : ${CATEGORY_LABEL[f.category] || f.category} / ${f.subCategory}`,
      `Price        : ${formatPrice(f.price, f.currency)}`,
      ``,
      `PHOTOMETRIC & ELECTRICAL SPECIFICATIONS`,
      `------------------------------------------`,
      `Wattage      : ${selectedWatt} W`,
      `Luminous Flux: ${f.specs.lumens} lm`,
      `CCT          : ${selectedTemp} K (Available: 2700K / 3000K / 4000K / 6000K)`,
      `CRI          : Ra >= ${f.specs.cri}`,
      `Beam Angle   : ${f.beamAngle}°`,
      `Glow Mode    : ${GLOW_STYLES[f.glowStyle]}`,
      `Finish       : ${f.specs.finish || 'Standard Architectural'}`,
      `Dimensions   : ${f.specs.dimensions || 'Standard'}`,
      ``,
      `RECOMMENDED SPACES`,
      `------------------------------------------`,
      spaces.join(', '),
      ``,
      `CONTACT NAVROOP LIGHTS`,
      `------------------------------------------`,
      `Address  : 37/5 Maheshpur Bhitari Rd, Lahartara, Varanasi 221106`,
      `GSTIN    : 09IJVPM5409P1ZZ`,
      `Delivery : Pan-India`,
      `Phone/WA : +91 81141 43636`,
      `Email    : support@navrooplights.com`,
      `Instagram: @navroop.co`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(f.sku || f.id).toLowerCase()}-tds.txt`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Downloaded TDS for ${f.name}`);
  };

  const waMessage = encodeURIComponent(
    `Hello NavRoop Lights, I would like the quote & specification sheet for ${f.name} (${f.sku}, ${selectedWatt}W, ${selectedTemp}K).`
  );

  return (
    <article className="product-page" aria-labelledby="pdp-title">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="#/">Home</a>
          <span aria-hidden="true">/</span>
          <a href="#/products">All</a>
          <span aria-hidden="true">/</span>
          <a href={`#/${f.category}`}>{CATEGORY_LABEL[f.category] || 'Collection'}</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{f.name}</span>
        </nav>

        <div className="pdp-grid">
          {/* Left Column: Real Product Photo + Optical Preview */}
          <div className="pdp-left">
            <div
              className={`pdp-hero-photo${modelLit ? ' is-lit' : ''} optical-${f.category === 'chandeliers' ? 'crystal' : f.category === 'linear' ? 'linear' : f.category === 'outdoor' ? 'outdoor' : f.category === 'commercial' ? 'commercial' : 'beam'}`}
              style={{ '--beam-color': kelvinVar(selectedTemp) }}
            >
              <img src={f.image} alt={f.name} className="pdp-hero-photo__img" />
              <span className="card__optical-overlay" aria-hidden="true" />
              <button
                type="button"
                className="switch switch--overlay"
                role="switch"
                aria-checked={modelLit}
                onClick={() => setModelLit((v) => !v)}
              >
                <span className="switch__track"><span className="switch__thumb" /></span>
                <span>{modelLit ? `${selectedTemp}K Lit` : 'Off'}</span>
              </button>
            </div>

            <div className="pdp-gallery">
              <div className="pdp-tile">
                <FixturePreview fixture={activeFixture} on={false} daylight={true} />
                <span className="pdp-tile__label">Daylight · Off</span>
              </div>
              <div className="pdp-tile">
                <FixturePreview fixture={activeFixture} on={true} daylight={false} />
                <span className="pdp-tile__label">{selectedTemp}K · Beam</span>
              </div>
            </div>

            {/* Interactive Optical / Photometric Preview Accordion */}
            <div className="pdp-accordion">
              <button
                type="button"
                className="pdp-accordion__head"
                aria-expanded={modelOpen}
                onClick={() => setModelOpen((v) => !v)}
              >
                <span>Technical Specifications Sheet</span>
                <span>{modelOpen ? '×' : '+'}</span>
              </button>
              {modelOpen && (
                <div className="pdp-accordion__body" style={{ padding: '1rem 1.25rem' }}>
                  <dl className="pdp-spec-table">
                    <div><dt>Wattage</dt><dd>{selectedWatt} W</dd></div>
                    <div><dt>Dimensions / Cutout</dt><dd>{f.specs.dimensions || 'Standard'}</dd></div>
                    <div><dt>Colour Temp (CCT)</dt><dd>{selectedTemp}K (2700K–6000K)</dd></div>
                    <div><dt>Luminous Flux</dt><dd>{f.specs.lumens} lm</dd></div>
                    <div><dt>CRI</dt><dd>Ra ≥ {f.specs.cri}</dd></div>
                    <div><dt>Beam Angle</dt><dd>{f.beamAngle}°</dd></div>
                    <div><dt>IP Protection</dt><dd>{f.specs.ipRating || 'IP20'}</dd></div>
                    <div><dt>Body Finish</dt><dd>{f.specs.finish || 'Architectural Grade'}</dd></div>
                  </dl>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Specifications Sidebar */}
          <aside className="pdp-sidebar">
            <h1 id="pdp-title" className="pdp-title">{f.name}</h1>
            <p className="pdp-sku">{f.sku || f.id}</p>
            <p className="pdp-subcat">{f.subCategory || FIXTURE_TYPES[f.type].label}</p>
            <p className="pdp-price">{formatPrice(f.price, f.currency)}</p>

            {f.description && <p className="pdp-desc">{f.description}</p>}

            <div className="pdp-divider" />

            {/* Wattage */}
            <div className="pdp-block">
              <span className="pdp-label">Wattage</span>
              <div className="pdp-options">
                {wattOptions.map((w) => (
                  <button
                    key={w}
                    type="button"
                    className={`pdp-opt${selectedWatt === w ? ' is-active' : ''}`}
                    onClick={() => setSelectedWatt(w)}
                  >
                    {w}W
                  </button>
                ))}
              </div>
            </div>

            {/* CCT Swatches */}
            <div className="pdp-block">
              <span className="pdp-label">CCT — <strong>{selectedTemp}K</strong></span>
              <div className="cct-swatches" role="group" aria-label="Colour temperature">
                {CCT_SWATCHES.map((sw) => (
                  <button
                    key={sw.k}
                    type="button"
                    title={sw.label}
                    aria-label={sw.label}
                    aria-pressed={selectedTemp === sw.k}
                    className={`cct-swatch${selectedTemp === sw.k ? ' is-active' : ''}`}
                    style={{ background: sw.hex, '--swatch-glow': `rgb(${kelvinVar(sw.k)} / 0.6)` }}
                    onClick={() => setSelectedTemp(sw.k)}
                  />
                ))}
              </div>
            </div>

            {/* Spaces */}
            <div className="pdp-block">
              <span className="pdp-label">Spaces</span>
              <div className="spaces-list">
                {spaces.map((sp) => (
                  <span key={sp} className="space-tag">{sp}</span>
                ))}
              </div>
            </div>

            {/* Full Technical Specs */}
            <dl className="specs">
              <div><dt>Luminous Flux</dt><dd>{f.specs.lumens} lm</dd></div>
              <div><dt>CRI</dt><dd>Ra {f.specs.cri}+</dd></div>
              <div><dt>Beam Angle</dt><dd>{f.beamAngle}°</dd></div>
              <div><dt>Glow Mode</dt><dd>{GLOW_STYLES[f.glowStyle]}</dd></div>
              {f.specs.finish && <div><dt>Finish</dt><dd>{f.specs.finish}</dd></div>}
              {f.specs.dimensions && <div><dt>Dimensions</dt><dd>{f.specs.dimensions}</dd></div>}
            </dl>

            {/* Download TDS */}
            <button type="button" className="btn btn--dark btn--block" onClick={handleDownloadTDS}>
              ↓ Download TDS
            </button>

            {/* Quantity + Cart + Quote + WhatsApp */}
            <div className="pdp-purchase">
              <div className="detail__qty">
                <span>Quantity</span>
                <Qty value={qty} onChange={setQty} label={f.name} />
              </div>
              <button
                type="button"
                className="btn btn--primary btn--lg btn--block"
                onClick={() => addToCart(f.id, qty)}
              >
                Add to Cart · {formatPrice(f.price * qty, f.currency)}
              </button>
              <div className="pdp-secondary-actions">
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={() => openQuote([{ id: f.id, qty }])}
                >
                  Request Trade Quote
                </button>
                <a
                  href={`https://wa.me/918114143636?text=${waMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--ghost"
                >
                  WhatsApp Enquiry
                </a>
              </div>
            </div>
          </aside>
        </div>

        {/* Products From Same Family */}
        {family.length > 0 && (
          <section className="pdp-family" aria-labelledby="family-title">
            <h2 id="family-title">Products From Same Family</h2>
            <div className="grid">
              {family.map((item, idx) => (
                <ProductCard key={item.id} fixture={item} index={idx} />
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}

