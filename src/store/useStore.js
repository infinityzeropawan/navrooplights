import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import seed from '../data/fixtures.json';
import { normalizeFixture, createFixture } from '../data/schema.js';

const STORAGE_KEY = 'navroop-lights-v9';
const seedFixtures = () => seed.fixtures.map(normalizeFixture);
const publishedIds = (list) => new Set(list.filter((f) => f.published).map((f) => f.id));
let toastTimer;

export const useStore = create(
  persist(
    (set, get) => ({
      /* ---------- catalogue ---------- */
      fixtures: seedFixtures(), // PUBLISHED: what visitors see
      draft: seedFixtures(),    // WORKING COPY: what the admin edits

      /* ---------- visitor state ---------- */
      lit: {},        // { [fixtureId]: boolean }, not persisted (room starts dark)
      selection: [],  // fixture ids the visitor switched on
      cart: [],       // [{ id, qty }]
      detailId: null,
      cartOpen: false,
      quote: { open: false, items: [] },
      toast: null,
      motionPref: 'auto', // 'auto' | 'reduced' | 'full'

      toggleLight: (id) =>
        set((s) => {
          const on = !s.lit[id];
          return {
            lit: { ...s.lit, [id]: on },
            selection: on && !s.selection.includes(id) ? [...s.selection, id] : s.selection,
          };
        }),
      setAll: (on) =>
        set((s) => {
          const ids = [...publishedIds(s.fixtures)];
          return {
            lit: Object.fromEntries(ids.map((id) => [id, on])),
            selection: on ? [...new Set([...s.selection, ...ids])] : s.selection,
          };
        }),
      removeFromSelection: (id) =>
        set((s) => ({ selection: s.selection.filter((x) => x !== id), lit: { ...s.lit, [id]: false } })),

      addToCart: (id, qty = 1) => {
        set((s) => {
          const existing = s.cart.find((i) => i.id === id);
          return {
            cart: existing
              ? s.cart.map((i) => (i.id === id ? { ...i, qty: Math.min(999, i.qty + qty) } : i))
              : [...s.cart, { id, qty }],
          };
        });
        const f = get().fixtures.find((x) => x.id === id);
        get().showToast(`${f?.name ?? 'Item'} added to cart`);
      },
      setQty: (id, qty) =>
        set((s) => ({
          cart: qty <= 0
            ? s.cart.filter((i) => i.id !== id)
            : s.cart.map((i) => (i.id === id ? { ...i, qty: Math.min(999, qty) } : i)),
        })),
      removeFromCart: (id) => set((s) => ({ cart: s.cart.filter((i) => i.id !== id) })),

      openDetail: (id) => set({ detailId: id }),
      closeDetail: () => set({ detailId: null }),
      openCart: () => set({ cartOpen: true }),
      closeCart: () => set({ cartOpen: false }),
      openQuote: (items) => set({ quote: { open: true, items }, detailId: null, cartOpen: false }),
      closeQuote: () => set((s) => ({ quote: { ...s.quote, open: false } })),

      showToast: (message) => {
        clearTimeout(toastTimer);
        set({ toast: { message, key: Date.now() } });
        toastTimer = setTimeout(() => set({ toast: null }), 2600);
      },
      setMotionPref: (motionPref) => set({ motionPref }),

      /* ---------- admin ---------- */
      updateDraft: (id, patch) =>
        set((s) => ({
          draft: s.draft.map((f) =>
            f.id !== id
              ? f
              : {
                  ...f,
                  ...patch,
                  position: { ...f.position, ...(patch.position || {}) },
                  specs: { ...f.specs, ...(patch.specs || {}) },
                }
          ),
        })),
      addDraftFixture: (type) => {
        const f = createFixture(type);
        set((s) => ({ draft: [...s.draft, f] }));
        return f.id;
      },
      duplicateDraftFixture: (id) => {
        const src = get().draft.find((f) => f.id === id);
        if (!src) return null;
        const copy = normalizeFixture({
          ...src,
          id: undefined,
          name: `${src.name} (copy)`,
          position: { x: Math.min(98, src.position.x + 4), y: src.position.y },
        });
        set((s) => ({ draft: [...s.draft, copy] }));
        return copy.id;
      },
      removeDraftFixture: (id) => set((s) => ({ draft: s.draft.filter((f) => f.id !== id) })),
      publish: () =>
        set((s) => {
          const fixtures = s.draft.map(normalizeFixture);
          const ids = publishedIds(fixtures);
          return {
            fixtures,
            draft: fixtures,
            // Drop references to fixtures that were removed or hidden
            cart: s.cart.filter((i) => ids.has(i.id)),
            selection: s.selection.filter((id) => ids.has(id)),
            lit: Object.fromEntries(Object.entries(s.lit).filter(([id]) => ids.has(id))),
          };
        }),
      discardDraft: () => set((s) => ({ draft: s.fixtures })),
      importDraft: (list) => set({ draft: list.map(normalizeFixture) }),
      resetDraftToSeed: () => set({ draft: seedFixtures() }),
    }),
    {
      name: STORAGE_KEY,
      version: 1,
      storage: createJSONStorage(() => localStorage),
      // Persist only durable data, not UI state
      partialize: (s) => ({
        fixtures: s.fixtures,
        draft: s.draft,
        cart: s.cart,
        selection: s.selection,
        motionPref: s.motionPref,
      }),
      // When the schema changes, bump `version` and transform old data here.
      migrate: (persisted) => persisted,
      merge: (persisted, current) => ({
        ...current,
        ...persisted,
        fixtures: (persisted?.fixtures ?? current.fixtures).map(normalizeFixture),
        draft: (persisted?.draft ?? current.draft).map(normalizeFixture),
      }),
    }
  )
);

/* Cross-tab live sync: publishing in an admin tab updates any open site tab instantly. */
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY) useStore.persist.rehydrate();
  });
}
