import { useState, useMemo, useRef } from 'react';
import { useStore } from '../store/useStore.js';
import { FIXTURE_TYPES } from '../data/schema.js';
import { formatPrice } from '../lib/format.js';
import RoomScene from '../components/scene/RoomScene.jsx';
import FixtureForm from './FixtureForm.jsx';
import '../styles/admin.css';

export default function AdminPanel({ onLogout }) {
  const draft = useStore((s) => s.draft);
  const updateDraft = useStore((s) => s.updateDraft);
  const addDraftFixture = useStore((s) => s.addDraftFixture);
  const duplicateDraftFixture = useStore((s) => s.duplicateDraftFixture);
  const removeDraftFixture = useStore((s) => s.removeDraftFixture);
  const publish = useStore((s) => s.publish);
  const discardDraft = useStore((s) => s.discardDraft);
  const resetDraftToSeed = useStore((s) => s.resetDraftToSeed);
  const importDraft = useStore((s) => s.importDraft);
  const showToast = useStore((s) => s.showToast);

  const [selectedId, setSelectedId] = useState(draft[0]?.id || null);
  const [lit, setLit] = useState({});
  const [backdrop, setBackdrop] = useState('room');
  const fileInputRef = useRef(null);

  const selectedFixture = useMemo(
    () => draft.find((f) => f.id === selectedId) || null,
    [draft, selectedId]
  );

  const toggleLit = (id) => {
    setLit((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const setAllLit = (on) => {
    setLit(Object.fromEntries(draft.map((f) => [f.id, on])));
  };

  const handleAdd = (type) => {
    const id = addDraftFixture(type);
    setSelectedId(id);
    showToast(`Added new ${FIXTURE_TYPES[type].label} fixture`);
  };

  const handleDuplicate = (id) => {
    const newId = duplicateDraftFixture(id);
    if (newId) {
      setSelectedId(newId);
      showToast('Fixture duplicated');
    }
  };

  const handleDelete = (id) => {
    removeDraftFixture(id);
    setSelectedId(draft.filter((f) => f.id !== id)[0]?.id || null);
    showToast('Fixture deleted');
  };

  const handlePublish = () => {
    publish();
    showToast('All changes published to live storefront!');
  };

  const handleExport = () => {
    const json = JSON.stringify({ fixtures: draft }, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lumiere-fixtures-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Catalog exported as JSON');
  };

  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result);
        const list = Array.isArray(parsed) ? parsed : parsed.fixtures;
        if (Array.isArray(list)) {
          importDraft(list);
          setSelectedId(list[0]?.id || null);
          showToast(`Imported ${list.length} fixtures`);
        } else {
          showToast('Invalid JSON schema');
        }
      } catch (err) {
        showToast('Error parsing JSON file');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="admin-layout">
      <header className="admin-header">
        <div className="admin-header__left">
          <a href="/" className="btn btn--ghost btn--sm">
            ← Storefront
          </a>
          <div className="admin-header__brand">
            <h2>NavRoop Lights</h2>
            <span className="badge badge--gold">Admin & Design Studio</span>
          </div>
        </div>

        <div className="admin-header__actions">
          {onLogout && (
            <button type="button" className="btn btn--ghost btn--sm" onClick={onLogout}>
              Sign Out
            </button>
          )}
          <button type="button" className="btn btn--ghost btn--sm" onClick={handleExport}>
            Export JSON
          </button>
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() => fileInputRef.current?.click()}
          >
            Import JSON
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImportFile}
            accept=".json"
            style={{ display: 'none' }}
          />

          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() => {
              if (window.confirm('Reset all draft fixtures to original seeds?')) {
                resetDraftToSeed();
                showToast('Reset to seed catalog');
              }
            }}
          >
            Reset Seeds
          </button>

          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() => {
              discardDraft();
              showToast('Draft changes discarded');
            }}
          >
            Discard
          </button>

          <button type="button" className="btn btn--primary btn--sm" onClick={handlePublish}>
            Publish Live
          </button>
        </div>
      </header>

      <div className="admin-body">
        {/* Main Canvas / Scene Workspace */}
        <main className="admin-canvas">
          <div className="admin-canvas__toolbar">
            <div className="admin-canvas__left">
              <span className="text-muted small">Showroom Canvas (Drag lights to reposition)</span>
              <button
                type="button"
                className={`btn btn--xs ${backdrop === 'room' ? 'btn--primary' : 'btn--ghost'}`}
                onClick={() => setBackdrop('room')}
              >
                Room View
              </button>
              <button
                type="button"
                className={`btn btn--xs ${backdrop === 'studio' ? 'btn--primary' : 'btn--ghost'}`}
                onClick={() => setBackdrop('studio')}
              >
                Studio View
              </button>
            </div>

            <div className="admin-canvas__right">
              <button type="button" className="btn btn--ghost btn--xs" onClick={() => setAllLit(true)}>
                Light All
              </button>
              <button type="button" className="btn btn--ghost btn--xs" onClick={() => setAllLit(false)}>
                Darken All
              </button>
            </div>
          </div>

          <div className="admin-canvas__viewport">
            <RoomScene
              fixtures={draft}
              lit={lit}
              backdrop={backdrop}
              editable={true}
              selectedId={selectedId}
              onSelect={setSelectedId}
              onMove={(id, pos) => updateDraft(id, { position: pos })}
              onToggle={toggleLit}
              interactive={true}
            />
          </div>

          <div className="admin-catalog">
            <div className="admin-catalog__head">
              <h3>Fixtures in Scene ({draft.length})</h3>
              <div className="admin-catalog__adds">
                <span className="muted small">Add:</span>
                <button
                  type="button"
                  className="btn btn--primary btn--xs"
                  onClick={() => handleAdd('spiral_chandelier')}
                >
                  + Grand Spiral
                </button>
                <button
                  type="button"
                  className="btn btn--ghost btn--xs"
                  onClick={() => handleAdd('ring_chandelier')}
                >
                  + Crystal Ring
                </button>
                <button
                  type="button"
                  className="btn btn--ghost btn--xs"
                  onClick={() => handleAdd('linear_chandelier')}
                >
                  + Wave Linear
                </button>
                <button
                  type="button"
                  className="btn btn--ghost btn--xs"
                  onClick={() => handleAdd('fan_chandelier')}
                >
                  + Fandelier
                </button>
                <button
                  type="button"
                  className="btn btn--ghost btn--xs"
                  onClick={() => handleAdd('branch_chandelier')}
                >
                  + Branch Leaf
                </button>
                <button
                  type="button"
                  className="btn btn--ghost btn--xs"
                  onClick={() => handleAdd('globe_chandelier')}
                >
                  + Glass Globe
                </button>
                <button
                  type="button"
                  className="btn btn--ghost btn--xs"
                  onClick={() => handleAdd('chandelier')}
                >
                  + Royal Empire
                </button>
              </div>
            </div>

            <div className="admin-catalog__grid">
              {draft.map((f) => (
                <div
                  key={f.id}
                  className={`admin-catalog__card ${selectedId === f.id ? 'is-selected' : ''}`}
                  onClick={() => setSelectedId(f.id)}
                >
                  <div className="admin-catalog__card-head">
                    <span className="chip">{FIXTURE_TYPES[f.type]?.label}</span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={!!lit[f.id]}
                      className="admin-light-toggle"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleLit(f.id);
                      }}
                      title="Test light toggle"
                    >
                      {lit[f.id] ? '💡 On' : 'Off'}
                    </button>
                  </div>
                  <h4 className="admin-catalog__name">{f.name}</h4>
                  <div className="admin-catalog__meta">
                    <span>{formatPrice(f.price, f.currency)}</span>
                    <span>{f.colorTemp}K · {f.published ? 'Published' : 'Hidden'}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>

        {/* Right Editor Sidebar */}
        <aside className="admin-sidebar">
          <FixtureForm
            fixture={selectedFixture}
            onChange={(patch) => selectedId && updateDraft(selectedId, patch)}
            onDelete={() => selectedId && handleDelete(selectedId)}
            onDuplicate={() => selectedId && handleDuplicate(selectedId)}
            onClose={() => setSelectedId(null)}
          />
        </aside>
      </div>
    </div>
  );
}

