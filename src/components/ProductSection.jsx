import { useEffect, useMemo, useState } from 'react';
import { useStore } from '../store/useStore.js';
import ProductCard from './ProductCard.jsx';

export default function ProductSection({
  initialTab = 'all',
  pageTitle = 'Product Catalogue & Trade Quotes',
  pageEyebrow = 'Indoor · Outdoor · Profiles',
}) {
  const fixtures = useStore((s) => s.fixtures);
  const selection = useStore((s) => s.selection);
  const openQuote = useStore((s) => s.openQuote);
  const [tab, setTab] = useState(initialTab);
  const [sub, setSub] = useState('all');

  useEffect(() => {
    setTab(initialTab);
    setSub('all');
  }, [initialTab]);

  const published = useMemo(() => fixtures.filter((f) => f.published), [fixtures]);
  const selected = useMemo(
    () => selection.map((id) => published.find((f) => f.id === id)).filter(Boolean),
    [selection, published]
  );
  const indoor = useMemo(() => published.filter((f) => f.category === 'indoor'), [published]);
  const outdoor = useMemo(() => published.filter((f) => f.category === 'outdoor'), [published]);
  const profiles = useMemo(() => published.filter((f) => f.category === 'profiles'), [published]);

  const baseList =
    tab === 'selection'
      ? selected
      : tab === 'indoor'
        ? indoor
        : tab === 'outdoor'
          ? outdoor
          : tab === 'profiles'
            ? profiles
            : published;

  const subCategories = useMemo(
    () => [...new Set(baseList.map((f) => f.subCategory).filter(Boolean))],
    [baseList]
  );

  const list = sub === 'all' ? baseList : baseList.filter((f) => f.subCategory === sub);

  const handleTab = (next) => {
    setTab(next);
    setSub('all');
  };

  return (
    <section id="collection" className="shop" aria-labelledby="shop-title">
      <div className="container">
        <div className="shop__head">
          <div>
            <p className="eyebrow">{pageEyebrow}</p>
            <h1 id="shop-title" style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.8rem)' }}>{pageTitle}</h1>
            <p className="muted small" style={{ marginTop: '0.4rem' }}>
              {list.length} of {baseList.length} products
            </p>
          </div>
          {selected.length > 0 && (
            <button
              type="button"
              className="btn btn--primary btn--lg"
              onClick={() => openQuote(selected.map((f) => ({ id: f.id, qty: 1 })))}
            >
              Request a quote for {selected.length} {selected.length === 1 ? 'fixture' : 'fixtures'}
            </button>
          )}
        </div>

        <div className="tabs" role="tablist" aria-label="Collection view">
          <button role="tab" type="button" aria-selected={tab === 'all'} className="tab" onClick={() => handleTab('all')}>
            All Products <span className="tab__count">{published.length}</span>
          </button>
          <button role="tab" type="button" aria-selected={tab === 'indoor'} className="tab" onClick={() => handleTab('indoor')}>
            Indoor <span className="tab__count">{indoor.length}</span>
          </button>
          <button role="tab" type="button" aria-selected={tab === 'outdoor'} className="tab" onClick={() => handleTab('outdoor')}>
            Outdoor <span className="tab__count">{outdoor.length}</span>
          </button>
          <button role="tab" type="button" aria-selected={tab === 'profiles'} className="tab" onClick={() => handleTab('profiles')}>
            Profiles <span className="tab__count">{profiles.length}</span>
          </button>
          <button role="tab" type="button" aria-selected={tab === 'selection'} className="tab" onClick={() => handleTab('selection')}>
            Your selection <span className="tab__count">{selected.length}</span>
          </button>
        </div>

        {subCategories.length > 1 && (
          <div className="category-pills" style={{ marginBottom: '2rem' }} role="group" aria-label="Filter by fixture type">
            <button
              type="button"
              className="cat-pill"
              aria-selected={sub === 'all'}
              onClick={() => setSub('all')}
            >
              All Types
            </button>
            {subCategories.map((sc) => (
              <button
                key={sc}
                type="button"
                className="cat-pill"
                aria-selected={sub === sc}
                onClick={() => setSub(sc)}
              >
                {sc}
              </button>
            ))}
          </div>
        )}

        {list.length === 0 ? (
          <div className="empty" role="tabpanel">
            <p className="empty__title">Nothing selected yet</p>
            <p className="muted">Switch on lights in the interactive showroom and they'll appear here for quick quoting.</p>
            <div className="empty__actions">
              <a href="#/showroom" className="btn btn--ghost">Open Showroom</a>
              <button type="button" className="btn btn--primary" onClick={() => handleTab('all')}>Browse all products</button>
            </div>
          </div>
        ) : (
          <div className="grid" role="tabpanel">
            {list.map((f, i) => (
              <ProductCard key={f.id} fixture={f} index={i} inSelection={selection.includes(f.id)} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
