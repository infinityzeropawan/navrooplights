import { useEffect, useMemo, useState } from 'react';
import { useStore } from '../store/useStore.js';
import { CATEGORY_BY_ID, MAIN_CATEGORIES } from '../data/categories.js';
import ProductCard from './ProductCard.jsx';

export default function ProductSection({
  initialTab = 'all',
  pageTitle = 'Product Catalogue & Trade Quotes',
  pageEyebrow = 'Decorative · Architectural · Commercial',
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

  const countByCat = useMemo(() => {
    const map = {};
    for (const c of MAIN_CATEGORIES) map[c.id] = 0;
    for (const f of published) {
      map[f.category] = (map[f.category] || 0) + 1;
    }
    return map;
  }, [published]);

  const baseList = useMemo(() => {
    if (tab === 'selection') return selected;
    if (tab === 'all') return published;
    return published.filter((f) => f.category === tab);
  }, [tab, published, selected]);

  const subCategories = useMemo(() => {
    const catMeta = CATEGORY_BY_ID[tab];
    if (catMeta) {
      const present = new Set(baseList.map((f) => f.subCategory));
      return catMeta.subCategories.filter((s) => present.has(s));
    }
    return [...new Set(baseList.map((f) => f.subCategory).filter(Boolean))];
  }, [tab, baseList]);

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
          {MAIN_CATEGORIES.map((c) => (
            <button
              key={c.id}
              role="tab"
              type="button"
              aria-selected={tab === c.id}
              className="tab"
              onClick={() => handleTab(c.id)}
            >
              {c.shortTitle} <span className="tab__count">{countByCat[c.id] || 0}</span>
            </button>
          ))}
          <button role="tab" type="button" aria-selected={tab === 'selection'} className="tab" onClick={() => handleTab('selection')}>
            Your selection <span className="tab__count">{selected.length}</span>
          </button>
        </div>

        {subCategories.length > 1 && (
          <div className="category-pills" style={{ marginBottom: '2rem' }} role="group" aria-label="Filter by subcategory">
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
            <p className="muted">Switch on lights in the interactive showroom and they&apos;ll appear here for quick quoting.</p>
            <div className="empty__actions">
              <a href="#/showroom" className="btn btn--ghost">Open Showroom</a>
              <button type="button" className="btn btn--primary" onClick={() => handleTab('all')}>Browse all products</button>
            </div>
          </div>
        ) : (
          <div className="grid" role="tabpanel">
            {list.map((f, i) => (
              <ProductCard key={f.id} fixture={f} index={i} inSelection={tab === 'selection'} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
