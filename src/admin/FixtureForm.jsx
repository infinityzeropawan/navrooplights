import { FIXTURE_TYPES, GLOW_STYLES } from '../data/schema.js';
import { kelvinVar } from '../lib/color.js';

export default function FixtureForm({ fixture, onChange, onDelete, onDuplicate, onClose }) {
  if (!fixture) {
    return (
      <div className="admin-form admin-form--empty">
        <p className="muted">Select a fixture in the scene or list to edit its properties, light parameters, and positioning.</p>
      </div>
    );
  }

  const T = FIXTURE_TYPES[fixture.type] || FIXTURE_TYPES.architectural;

  const updateSpec = (key, val) => {
    onChange({
      specs: {
        ...fixture.specs,
        [key]: val,
      },
    });
  };

  return (
    <div className="admin-form">
      <div className="admin-form__head">
        <div>
          <span className="chip">{T.label}</span>
          <h3 className="admin-form__title">{fixture.name}</h3>
        </div>
        <button type="button" className="btn btn--icon btn--ghost" onClick={onClose} aria-label="Close editor">
          ×
        </button>
      </div>

      <div className="admin-form__section">
        <label className="field">
          <span className="field__label">Fixture Name</span>
          <input
            type="text"
            value={fixture.name}
            onChange={(e) => onChange({ name: e.target.value })}
          />
        </label>

        <div className="field-row">
          <label className="field">
            <span className="field__label">Category</span>
            <select
              value={fixture.type}
              onChange={(e) => onChange({ type: e.target.value })}
            >
              {Object.entries(FIXTURE_TYPES).map(([k, v]) => (
                <option key={k} value={k}>{v.label}</option>
              ))}
            </select>
          </label>

          <label className="field">
            <span className="field__label">Price</span>
            <input
              type="number"
              min="0"
              value={fixture.price}
              onChange={(e) => onChange({ price: Number(e.target.value) })}
            />
          </label>
        </div>

        <label className="field checkbox-field">
          <input
            type="checkbox"
            checked={!!fixture.published}
            onChange={(e) => onChange({ published: e.target.checked })}
          />
          <span>Published (Visible to store visitors)</span>
        </label>
      </div>

      <div className="admin-form__section">
        <h4 className="section-title">Optical & Lighting Dynamics</h4>

        <label className="field">
          <div className="field__label-row">
            <span>Colour Temperature</span>
            <span style={{ color: `rgb(${kelvinVar(fixture.colorTemp)})` }}>{fixture.colorTemp} K</span>
          </div>
          <input
            type="range"
            min="2000"
            max="6500"
            step="100"
            value={fixture.colorTemp}
            onChange={(e) => onChange({ colorTemp: Number(e.target.value) })}
          />
        </label>

        <label className="field">
          <div className="field__label-row">
            <span>Brightness Intensity</span>
            <span>{fixture.brightness}%</span>
          </div>
          <input
            type="range"
            min="10"
            max="100"
            value={fixture.brightness}
            onChange={(e) => onChange({ brightness: Number(e.target.value) })}
          />
        </label>

        {fixture.type !== 'chandelier' && (
          <label className="field">
            <div className="field__label-row">
              <span>Beam Spread Angle</span>
              <span>{fixture.beamAngle}°</span>
            </div>
            <input
              type="range"
              min="15"
              max="90"
              value={fixture.beamAngle}
              onChange={(e) => onChange({ beamAngle: Number(e.target.value) })}
            />
          </label>
        )}

        <div className="field-row">
          <label className="field">
            <span className="field__label">Glow Diffusion</span>
            <select
              value={fixture.glowStyle}
              onChange={(e) => onChange({ glowStyle: e.target.value })}
            >
              {Object.entries(GLOW_STYLES).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
          </label>

          <label className="field">
            <span className="field__label">Scale Multiplier</span>
            <input
              type="number"
              step="0.1"
              min="0.4"
              max="3"
              value={fixture.size}
              onChange={(e) => onChange({ size: Number(e.target.value) })}
            />
          </label>
        </div>
      </div>

      <div className="admin-form__section">
        <h4 className="section-title">Showroom Positioning</h4>
        <div className="field-row">
          <label className="field">
            <span className="field__label">Horizontal (X: {fixture.position.x}%)</span>
            <input
              type="range"
              min="2"
              max="98"
              step="0.5"
              value={fixture.position.x}
              onChange={(e) => onChange({ position: { x: Number(e.target.value) } })}
            />
          </label>
          <label className="field">
            <span className="field__label">Vertical (Y: {fixture.position.y}%)</span>
            <input
              type="range"
              min="2"
              max="95"
              step="0.5"
              value={fixture.position.y}
              onChange={(e) => onChange({ position: { y: Number(e.target.value) } })}
            />
          </label>
        </div>
      </div>

      <div className="admin-form__section">
        <h4 className="section-title">Technical Specifications</h4>
        <div className="field-row">
          <label className="field">
            <span className="field__label">Lumens</span>
            <input
              type="number"
              value={fixture.specs?.lumens || 0}
              onChange={(e) => updateSpec('lumens', Number(e.target.value))}
            />
          </label>
          <label className="field">
            <span className="field__label">Wattage</span>
            <input
              type="number"
              value={fixture.specs?.wattage || 0}
              onChange={(e) => updateSpec('wattage', Number(e.target.value))}
            />
          </label>
          <label className="field">
            <span className="field__label">CRI</span>
            <input
              type="text"
              value={fixture.specs?.cri || '95+'}
              onChange={(e) => updateSpec('cri', e.target.value)}
            />
          </label>
        </div>

        <div className="field-row">
          <label className="field">
            <span className="field__label">Finish</span>
            <input
              type="text"
              value={fixture.specs?.finish || ''}
              onChange={(e) => updateSpec('finish', e.target.value)}
            />
          </label>
          <label className="field">
            <span className="field__label">Dimensions</span>
            <input
              type="text"
              value={fixture.specs?.dimensions || ''}
              onChange={(e) => updateSpec('dimensions', e.target.value)}
            />
          </label>
          <label className="field">
            <span className="field__label">SKU</span>
            <input
              type="text"
              value={fixture.sku || ''}
              onChange={(e) => onChange({ sku: e.target.value })}
            />
          </label>
        </div>

        <label className="field">
          <span className="field__label">Description</span>
          <textarea
            rows="2"
            value={fixture.description || ''}
            onChange={(e) => onChange({ description: e.target.value })}
          />
        </label>
      </div>

      <div className="admin-form__actions">
        <button type="button" className="btn btn--ghost" onClick={onDuplicate}>
          Duplicate
        </button>
        <button type="button" className="btn btn--danger" onClick={onDelete}>
          Delete
        </button>
      </div>
    </div>
  );
}

