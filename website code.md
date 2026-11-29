I built this as a **Vite + React + Zustand** app with no animation library. It's small, quick to load, and every animation runs on GPU-friendly properties (`opacity`, `transform`/`scale`/`translate`).

---

## 1. Project structure

```
lumiere-lighting/
├── index.html
├── package.json
├── vite.config.js
├── .env.example
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── Site.jsx
    ├── data/
    │   ├── fixtures.json          # seed data (one+ fixture of each type)
    │   └── schema.js              # data model, defaults, validation
    ├── store/
    │   └── useStore.js            # global state, persistence, cross-tab sync
    ├── hooks/
    │   ├── useHashRoute.js
    │   └── useReducedMotion.js
    ├── lib/
    │   ├── color.js               # Kelvin → RGB
    │   ├── lightGeometry.js       # how each fixture type spreads light
    │   ├── format.js
    │   └── api.js                 # quote submission
    ├── components/
    │   ├── scene/
    │   │   ├── RoomScene.jsx
    │   │   ├── Backdrops.jsx
    │   │   ├── LightLayer.jsx
    │   │   ├── FixtureButton.jsx
    │   │   ├── FixtureArt.jsx
    │   │   └── FixturePreview.jsx
    │   ├── Header.jsx
    │   ├── Footer.jsx
    │   ├── RoomSection.jsx
    │   ├── ProductSection.jsx
    │   ├── ProductCard.jsx
    │   ├── ProductDetail.jsx
    │   ├── CartDrawer.jsx
    │   ├── QuoteModal.jsx
    │   ├── MobileBar.jsx
    │   ├── Toast.jsx
    │   └── ui/
    │       ├── Sheet.jsx
    │       └── Qty.jsx
    ├── admin/
    │   ├── AdminPanel.jsx
    │   └── FixtureForm.jsx
    └── styles/
        ├── base.css
        ├── scene.css
        ├── shop.css
        └── admin.css
```

## 2. Setup (in Antigravity)

1. Create the folder and files exactly as above. You'll need Node 18 or newer.
2. Open the folder in Antigravity, then in the integrated terminal run:
   ```bash
   npm install
   npm run dev
   ```
3. Open `http://localhost:5173`. The admin panel is at `http://localhost:5173/#/admin`, and there are links to it in the header and footer.
4. To build for production, run `npm run build`. This creates a static `dist/` folder you can host anywhere (Netlify, Vercel, S3, etc.).
5. Optional: copy `.env.example` to `.env` and set `VITE_QUOTE_ENDPOINT` to receive real quote requests.

---

## 3. Config files

**`package.json`**
```json
{
  "name": "lumiere-lighting",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "zustand": "^5.0.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.0",
    "vite": "^5.4.0"
  }
}
```

**`vite.config.js`**
```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: { target: 'es2020', cssCodeSplit: true },
});
```

**`.env.example`**
```bash
# POST endpoint that receives quote requests as JSON (e.g. Formspree, a serverless function, your CRM).
# Leave empty to run in demo mode (the request is logged to the console).
VITE_QUOTE_ENDPOINT=
```

**`index.html`**
```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <meta name="theme-color" content="#0c0c0f" />
    <title>Lumière Atelier — Architectural, Commercial & Chandelier Lighting</title>
    <meta name="description" content="Explore architectural, commercial and chandelier lighting in an interactive showroom." />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Inter:wght@400;500;600&display=swap"
      rel="stylesheet"
    />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

---

## 4. Data model

**`src/data/fixtures.json`**: sample data with two architectural fixtures, one commercial and one chandelier.
```json
{
  "version": 1,
  "fixtures": [
    {
      "id": "fx-arch-halo-01",
      "name": "Halo Recessed Downlight",
      "sku": "ARC-HALO-12",
      "type": "architectural",
      "price": 189,
      "currency": "USD",
      "description": "A trimless recessed downlight with a precise 36° beam. Creates crisp wall scallops and calm pools of light.",
      "position": { "x": 21, "y": 9 },
      "size": 1,
      "colorTemp": 3000,
      "brightness": 85,
      "glowStyle": "steady",
      "beamAngle": 36,
      "specs": { "lumens": 1100, "wattage": 12, "cri": 95, "finish": "Matte white trim", "dimensions": "Ø 95 mm × 70 mm" },
      "published": true
    },
    {
      "id": "fx-arch-halo-02",
      "name": "Halo Warm Dim Downlight",
      "sku": "ARC-HALO-12WD",
      "type": "architectural",
      "price": 219,
      "currency": "USD",
      "description": "Warm-dim version of Halo: it shifts toward candle-warm tones as it dims.",
      "position": { "x": 79, "y": 9 },
      "size": 1,
      "colorTemp": 2700,
      "brightness": 80,
      "glowStyle": "steady",
      "beamAngle": 40,
      "specs": { "lumens": 1000, "wattage": 12, "cri": 97, "finish": "Matte black trim", "dimensions": "Ø 95 mm × 70 mm" },
      "published": true
    },
    {
      "id": "fx-comm-linea-01",
      "name": "Linea Linear Pendant",
      "sku": "COM-LINEA-1200",
      "type": "commercial",
      "price": 640,
      "currency": "USD",
      "description": "A 1.2 m suspended linear pendant with a micro-prismatic diffuser for glare-free workspace and hospitality lighting.",
      "position": { "x": 66, "y": 37 },
      "size": 1,
      "colorTemp": 4000,
      "brightness": 75,
      "glowStyle": "steady",
      "beamAngle": 100,
      "specs": { "lumens": 4200, "wattage": 36, "cri": 90, "finish": "Anodised graphite", "dimensions": "1200 × 60 × 40 mm" },
      "published": true
    },
    {
      "id": "fx-chan-aurelia-01",
      "name": "Aurelia Crystal Chandelier",
      "sku": "CHN-AURELIA-4",
      "type": "chandelier",
      "price": 2890,
      "currency": "USD",
      "description": "Hand-finished brass arms with lead-free crystal drops. A warm, sparkling centrepiece for living and dining rooms.",
      "position": { "x": 37, "y": 26 },
      "size": 1,
      "colorTemp": 2400,
      "brightness": 90,
      "glowStyle": "sparkle",
      "beamAngle": 360,
      "specs": { "lumens": 2400, "wattage": 24, "cri": 95, "finish": "Brushed brass, crystal", "dimensions": "Ø 720 mm × 610 mm" },
      "published": true
    }
  ]
}
```

**`src/data/schema.js`**
```js
/**
 * Single source of truth for the fixture data model.
 * To add a new fixture TYPE: add an entry here, a drawing in FixtureArt.jsx,
 * and a case in lib/lightGeometry.js. Nothing else needs to change.
 */

export const SCENE = { ceilingY: 14, floorY: 72 }; // % of scene height (back wall edges)

export const FIXTURE_TYPES = {
  architectural: {
    label: 'Architectural',
    defaultY: 9,
    defaultBeam: 36,
    baseSize: 3.4,      // width of the fixture in cqw (% of scene width)
    cords: [],          // suspension cords, as % positions across the fixture
    fill: 0.35,         // how much it lifts the overall room ambience
    preview: { y: 6, zoom: 2.2 },
  },
  commercial: {
    label: 'Commercial',
    defaultY: 36,
    defaultBeam: 100,
    baseSize: 12,
    cords: [20, 80],
    fill: 0.5,
    preview: { y: 30, zoom: 1.6 },
  },
  chandelier: {
    label: 'Chandelier',
    defaultY: 27,
    defaultBeam: 360,
    baseSize: 11,
    cords: [50],
    fill: 0.8,
    preview: { y: 34, zoom: 1.9 },
  },
};

export const GLOW_STYLES = {
  steady: 'Steady',
  breathe: 'Breathe',
  pulse: 'Pulse',
  flicker: 'Candle flicker',
  sparkle: 'Crystal sparkle',
};

const clamp = (v, min, max) => {
  const n = Number(v);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : min;
};

const uid = (type) =>
  `fx-${type.slice(0, 4)}-${(globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2)).slice(0, 8)}`;

/** Coerce any (possibly partial / imported / outdated) object into a valid fixture. */
export function normalizeFixture(raw = {}) {
  const type = FIXTURE_TYPES[raw.type] ? raw.type : 'architectural';
  const T = FIXTURE_TYPES[type];
  return {
    id: String(raw.id || uid(type)),
    name: String(raw.name || `New ${T.label} light`).slice(0, 80),
    sku: String(raw.sku || ''),
    type,
    price: clamp(raw.price ?? 0, 0, 1e7),
    currency: raw.currency || 'USD',
    description: String(raw.description || ''),
    position: {
      x: clamp(raw.position?.x ?? 50, 0, 100),
      y: clamp(raw.position?.y ?? T.defaultY, 0, 100),
    },
    size: clamp(raw.size ?? 1, 0.4, 2.5),
    colorTemp: clamp(raw.colorTemp ?? 3000, 1800, 6500),
    brightness: clamp(raw.brightness ?? 85, 0, 100),
    glowStyle: GLOW_STYLES[raw.glowStyle] ? raw.glowStyle : 'steady',
    beamAngle: clamp(raw.beamAngle ?? T.defaultBeam, 10, 360),
    specs: {
      lumens: clamp(raw.specs?.lumens ?? 1000, 0, 1e6),
      wattage: clamp(raw.specs?.wattage ?? 10, 0, 1e5),
      cri: clamp(raw.specs?.cri ?? 90, 0, 100),
      finish: String(raw.specs?.finish ?? ''),
      dimensions: String(raw.specs?.dimensions ?? ''),
    },
    published: raw.published !== false,
  };
}

export function createFixture(type = 'architectural') {
  const T = FIXTURE_TYPES[type];
  return normalizeFixture({
    type,
    name: `New ${T.label} light`,
    position: { x: 50, y: T.defaultY },
    glowStyle: type === 'chandelier' ? 'sparkle' : 'steady',
    colorTemp: type === 'commercial' ? 4000 : 2700,
    published: false, // new fixtures start hidden until the owner publishes them
  });
}
```

---

## 5. State, persistence and utilities

**`src/store/useStore.js`**
```js
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import seed from '../data/fixtures.json';
import { normalizeFixture, createFixture } from '../data/schema.js';

const STORAGE_KEY = 'lumiere-store-v1';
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
```

**`src/lib/color.js`**
```js
/** Approximate black-body colour for a colour temperature (Tanner Helland's fit). */
export function kelvinToRGB(kelvin) {
  const t = Math.min(40000, Math.max(1000, kelvin)) / 100;
  let r, g, b;
  if (t <= 66) {
    r = 255;
    g = 99.4708025861 * Math.log(t) - 161.1195681661;
    b = t <= 19 ? 0 : 138.5177312231 * Math.log(t - 10) - 305.0447927307;
  } else {
    r = 329.698727446 * Math.pow(t - 60, -0.1332047592);
    g = 288.1221695283 * Math.pow(t - 60, -0.0755148492);
    b = 255;
  }
  const c = (v) => Math.round(Math.min(255, Math.max(0, v)));
  return [c(r), c(g), c(b)];
}

/** "r g b" string for use in CSS: rgb(var(--c) / .5) */
export const kelvinVar = (k) => kelvinToRGB(k).join(' ');
```

**`src/lib/lightGeometry.js`**
```js
import { SCENE, FIXTURE_TYPES } from '../data/schema.js';

/**
 * Describes how each fixture type throws light into the scene.
 * Every "piece" is a cheap CSS gradient element:
 *   x, y : centre in % of the scene
 *   w, h : size in cqw (or cqh when hu === 'cqh')
 *   a    : peak alpha of the gradient
 * "wash" pieces use color-dodge: they brighten the surfaces underneath and keep their texture.
 * "haze" pieces use screen: the airy glow and bloom around the source.
 */
const SPARKLES = [
  [-0.9, -0.2, 0.9], [-0.5, 0.35, 0.6], [-0.15, -0.45, 0.8], [0.25, 0.3, 0.7],
  [0.6, -0.3, 0.9], [0.95, 0.15, 0.6], [0.05, 0.6, 1], [-0.7, 0.6, 0.7],
];
export { SPARKLES };

export function lightPieces(f, zoom = 1) {
  const { x, y } = f.position;
  const s = f.size * zoom;
  const beam = f.beamAngle / FIXTURE_TYPES[f.type].defaultBeam; // 1 = nominal spread
  const toFloor = Math.max(8, SCENE.floorY + 6 - y); // vertical travel to the floor (% height)

  switch (f.type) {
    case 'architectural':
      return {
        wash: [
          { kind: 'scallop', x, y: y + 2, w: 10 * s * beam, h: toFloor * 0.8, hu: 'cqh', a: 0.75 },
          { kind: 'pool', x, y: Math.min(y + toFloor, 98), w: 34 * s * beam, h: 9 * s, a: 0.85 },
        ],
        haze: [
          { kind: 'cone', x, y, w: 16 * s * beam, h: toFloor, hu: 'cqh', a: 0.32 },
          { kind: 'orb', x, y, w: 5 * s, h: 5 * s, a: 0.95 },
          { kind: 'bloom', x, y: y + toFloor * 0.5, w: 30 * s, h: 34 * s, a: 0.12 },
        ],
      };

    case 'commercial':
      return {
        wash: [
          { kind: 'pool', x, y: Math.min(y + toFloor, 98), w: 52 * s * beam, h: 12 * s, a: 0.8 },
          { kind: 'bloom', x, y: y + toFloor * 0.45, w: 46 * s * beam, h: 30 * s, a: 0.35 },
          { kind: 'pool', x, y: Math.max(y - 10 * s, 3), w: 34 * s, h: 8 * s, a: 0.3 }, // up-light onto ceiling
        ],
        haze: [
          { kind: 'cone', x, y: y + 1, w: 30 * s * beam, h: toFloor, hu: 'cqh', a: 0.22 },
          { kind: 'orb', x, y: y + 1, w: 14 * s, h: 2.4 * s, a: 0.9 },
          { kind: 'bloom', x, y, w: 30 * s, h: 14 * s, a: 0.22 },
        ],
      };

    case 'chandelier':
    default: {
      const haze = [
        { kind: 'orb', x, y, w: 12 * s, h: 12 * s, a: 0.85 },
        { kind: 'bloom', x, y, w: 42 * s, h: 42 * s, a: 0.28 },
      ];
      if (f.glowStyle === 'sparkle') haze.push({ kind: 'sparkles', x, y, w: 16 * s, h: 14 * s, s, a: 1 });
      return {
        wash: [
          { kind: 'bloom', x, y: y + 14, w: 95 * s, h: 60 * s, a: 0.45 },              // room fill
          { kind: 'pool', x, y: Math.max(y - 14, 3), w: 55 * s, h: 16 * s, a: 0.55 }, // ceiling bloom
          { kind: 'pool', x, y: Math.min(SCENE.floorY + 8, 98), w: 70 * s, h: 14 * s, a: 0.5 },
        ],
        haze,
      };
    }
  }
}
```

**`src/lib/format.js`**
```js
const cache = new Map();
export function formatPrice(value, currency = 'USD') {
  if (!cache.has(currency)) {
    cache.set(currency, new Intl.NumberFormat(undefined, { style: 'currency', currency, maximumFractionDigits: 0 }));
  }
  return cache.get(currency).format(value);
}
```

**`src/lib/api.js`**
```js
/** Sends a quote request. Configure VITE_QUOTE_ENDPOINT to connect a real backend. */
export async function submitQuote(payload) {
  const url = import.meta.env.VITE_QUOTE_ENDPOINT;
  if (!url) {
    await new Promise((r) => setTimeout(r, 900));
    console.info('[quote] Demo mode — no endpoint configured. Payload:', payload);
    return { ok: true, id: `DEMO-${Date.now().toString(36).toUpperCase()}` };
  }
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`We couldn't send your request (error ${res.status}). Please try again.`);
  return res.json().catch(() => ({ ok: true }));
}
```

**`src/hooks/useHashRoute.js`**
```js
import { useEffect, useState } from 'react';

/** "#/admin" → "/admin". Plain anchors like "#collection" stay on the site route. */
const read = () => (window.location.hash.startsWith('#/') ? window.location.hash.slice(1) : '/');

export function useHashRoute() {
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const onChange = () => setRoute(read());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}
```

**`src/hooks/useReducedMotion.js`**
```js
import { useEffect, useState } from 'react';
import { useStore } from '../store/useStore.js';

/** Combines the OS-level prefers-reduced-motion setting with the in-site motion toggle. */
export function useReducedMotion() {
  const pref = useStore((s) => s.motionPref);
  const [system, setSystem] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setSystem(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return pref === 'reduced' || (pref === 'auto' && system);
}
```

---

## 6. App shell

**`src/main.jsx`**
```jsx
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/base.css';
import './styles/scene.css';
import './styles/shop.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

**`src/App.jsx`**
```jsx
import { lazy, Suspense, useEffect } from 'react';
import { useHashRoute } from './hooks/useHashRoute.js';
import { useReducedMotion } from './hooks/useReducedMotion.js';
import Site from './Site.jsx';

// Admin code is split into its own chunk, so visitors never download it.
const AdminPanel = lazy(() => import('./admin/AdminPanel.jsx'));

export default function App() {
  const route = useHashRoute();
  const reduced = useReducedMotion();

  // One attribute drives the whole reduced-motion mode in CSS.
  useEffect(() => {
    document.documentElement.dataset.motion = reduced ? 'reduced' : 'full';
  }, [reduced]);

  useEffect(() => window.scrollTo(0, 0), [route]);

  if (route.startsWith('/admin')) {
    return (
      <Suspense fallback={<div className="page-loading">Loading design panel…</div>}>
        <AdminPanel />
      </Suspense>
    );
  }
  return <Site />;
}
```

**`src/Site.jsx`**
```jsx
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import RoomSection from './components/RoomSection.jsx';
import ProductSection from './components/ProductSection.jsx';
import ProductDetail from './components/ProductDetail.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import QuoteModal from './components/QuoteModal.jsx';
import MobileBar from './components/MobileBar.jsx';
import Toast from './components/Toast.jsx';

export default function Site() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <RoomSection />
        <ProductSection />
      </main>
      <Footer />
      <ProductDetail />
      <CartDrawer />
      <QuoteModal />
      <MobileBar />
      <Toast />
    </>
  );
}
```

---

## 7. Room scene and lighting engine

**`src/components/scene/RoomScene.jsx`**
```jsx
import { useRef } from 'react';
import { FIXTURE_TYPES } from '../../data/schema.js';
import { RoomBackdrop, StudioBackdrop } from './Backdrops.jsx';
import LightLayer from './LightLayer.jsx';
import FixtureButton from './FixtureButton.jsx';

/**
 * Layer stack, bottom to top:
 * 1. base     – fully lit room artwork (SVG)
 * 2. shade    – darkness overlay; its opacity drops as total light output rises
 * 3. lights   – per-fixture gradient layers blended with color-dodge and screen
 * 4. fixtures – the clickable fixture artwork
 */
export default function RoomScene({
  fixtures,
  lit,
  onToggle,
  backdrop = 'room',
  interactive = true,
  editable = false,
  selectedId,
  onSelect,
  onMove,
  zoom = 1,
  hints = false,
  label = 'Interactive lighting scene',
}) {
  const ref = useRef(null);

  // Total light output with diminishing returns: each extra light lifts the room
  // less than the one before, roughly how our eyes perceive it.
  const total = fixtures.reduce(
    (sum, f) => sum + (lit[f.id] ? (f.brightness / 100) * FIXTURE_TYPES[f.type].fill : 0),
    0
  );
  const shade = 0.9 * Math.exp(-total * 0.6);

  return (
    <div
      ref={ref}
      className={`scene scene--${backdrop}${editable ? ' scene--editable' : ''}`}
      role={interactive ? 'group' : undefined}
      aria-label={interactive ? label : undefined}
      aria-hidden={interactive ? undefined : true}
      data-hints={hints}
    >
      <div className="scene__base" aria-hidden="true">
        {backdrop === 'room' ? <RoomBackdrop /> : <StudioBackdrop />}
      </div>
      <div className="scene__shade" style={{ opacity: shade }} aria-hidden="true" />
      <div className="scene__lights" aria-hidden="true">
        {fixtures.map((f) => (
          <LightLayer key={f.id} fixture={f} on={!!lit[f.id]} zoom={zoom} />
        ))}
      </div>
      <div className="scene__fixtures">
        {fixtures.map((f) => (
          <FixtureButton
            key={f.id}
            fixture={f}
            on={!!lit[f.id]}
            zoom={zoom}
            interactive={interactive}
            editable={editable}
            selected={selectedId === f.id}
            sceneRef={ref}
            onToggle={onToggle}
            onSelect={onSelect}
            onMove={onMove}
          />
        ))}
      </div>
    </div>
  );
}
```

**`src/components/scene/Backdrops.jsx`**
```jsx
import { memo } from 'react';

// Floorboards converge toward the back wall to give perspective.
const PLANKS = Array.from({ length: 13 }, (_, i) => ({
  x1: 220 + i * (1160 / 12),
  x2: i * (1600 / 12),
}));

/** A fully lit living room. The shade layer darkens it; lights reveal it again. */
export const RoomBackdrop = memo(function RoomBackdrop() {
  return (
    <svg className="backdrop" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="rb-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dcd5ca" />
          <stop offset="1" stopColor="#c8beb0" />
        </linearGradient>
        <linearGradient id="rb-sideL" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#a99f90" />
          <stop offset="1" stopColor="#cbc2b4" />
        </linearGradient>
        <linearGradient id="rb-sideR" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="#a99f90" />
          <stop offset="1" stopColor="#cbc2b4" />
        </linearGradient>
        <linearGradient id="rb-ceil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b9b2a7" />
          <stop offset="1" stopColor="#e4dfd6" />
        </linearGradient>
        <linearGradient id="rb-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8c6c4e" />
          <stop offset="1" stopColor="#5a412e" />
        </linearGradient>
        <radialGradient id="rb-rug">
          <stop offset="0" stopColor="#77817e" />
          <stop offset="1" stopColor="#525b59" />
        </radialGradient>
        <linearGradient id="rb-sofa" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#44515a" />
          <stop offset="1" stopColor="#2d363c" />
        </linearGradient>
        <radialGradient id="rb-contact">
          <stop offset="0" stopColor="#000" stopOpacity=".5" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Shell */}
      <polygon points="0,0 1600,0 1380,126 220,126" fill="url(#rb-ceil)" />
      <polygon points="0,0 220,126 220,648 0,900" fill="url(#rb-sideL)" />
      <polygon points="1600,0 1380,126 1380,648 1600,900" fill="url(#rb-sideR)" />
      <rect x="220" y="126" width="1160" height="522" fill="url(#rb-wall)" />
      <rect x="220" y="126" width="1160" height="8" fill="#ebe6de" />
      <polygon points="220,648 1380,648 1600,900 0,900" fill="url(#rb-floor)" />
      {PLANKS.map((p, i) => (
        <line key={i} x1={p.x1} y1="648" x2={p.x2} y2="900" stroke="#000" strokeOpacity=".12" strokeWidth="2" />
      ))}
      <rect x="220" y="636" width="1160" height="12" fill="#ece7df" />

      {/* Night window on the left wall */}
      <polygon points="60,190 170,240 170,520 60,575" fill="#18202c" />
      <polygon points="60,190 170,240 170,520 60,575" fill="none" stroke="#e8e2d8" strokeWidth="6" />
      <line x1="115" y1="215" x2="115" y2="548" stroke="#e8e2d8" strokeWidth="4" />

      {/* Wall art */}
      <rect x="690" y="240" width="220" height="150" fill="#2a2e35" stroke="#b99a63" strokeWidth="6" />
      <circle cx="760" cy="300" r="34" fill="#c47f52" />
      <rect x="790" y="320" width="90" height="46" fill="#8aa0a6" />

      {/* Console + vase (left) */}
      <ellipse cx="380" cy="652" rx="110" ry="10" fill="url(#rb-contact)" />
      <rect x="290" y="560" width="180" height="16" rx="3" fill="#3a2e26" />
      <rect x="300" y="576" width="8" height="74" fill="#2d241e" />
      <rect x="452" y="576" width="8" height="74" fill="#2d241e" />
      <path d="M360 560 C350 520 372 505 380 470 C388 505 410 520 400 560 Z" fill="#d9cdb8" />

      {/* Sofa */}
      <ellipse cx="800" cy="664" rx="310" ry="22" fill="url(#rb-contact)" />
      <rect x="540" y="500" width="520" height="110" rx="24" fill="url(#rb-sofa)" />
      <rect x="520" y="585" width="560" height="70" rx="18" fill="#34404a" />
      <rect x="505" y="540" width="62" height="118" rx="22" fill="#3b4851" />
      <rect x="1033" y="540" width="62" height="118" rx="22" fill="#3b4851" />
      <rect x="600" y="528" width="130" height="70" rx="16" fill="#c9b79c" />
      <rect x="870" y="528" width="130" height="70" rx="16" fill="#9e6d55" />

      {/* Rug + coffee table */}
      <ellipse cx="800" cy="775" rx="440" ry="72" fill="url(#rb-rug)" />
      <ellipse cx="800" cy="800" rx="180" ry="20" fill="url(#rb-contact)" />
      <rect x="690" y="760" width="10" height="36" fill="#1d1816" />
      <rect x="900" y="760" width="10" height="36" fill="#1d1816" />
      <ellipse cx="800" cy="760" rx="175" ry="28" fill="#2b2421" />
      <ellipse cx="800" cy="756" rx="175" ry="26" fill="#3b322d" />

      {/* Plant (right) */}
      <ellipse cx="1240" cy="652" rx="70" ry="10" fill="url(#rb-contact)" />
      <path d="M1205 560 L1275 560 L1265 650 L1215 650 Z" fill="#e6e0d5" />
      <path d="M1240 560 C1180 520 1170 450 1200 420 C1215 470 1230 500 1240 560 Z" fill="#4c6a48" />
      <path d="M1240 560 C1300 520 1310 440 1285 400 C1268 460 1250 500 1240 560 Z" fill="#5b7b55" />
      <path d="M1240 560 C1235 500 1245 440 1240 380 C1255 440 1258 500 1240 560 Z" fill="#46623f" />
    </svg>
  );
});

/** Neutral photo-studio backdrop for product previews. */
export const StudioBackdrop = memo(function StudioBackdrop() {
  return <div className="studio" aria-hidden="true" />;
});
```

**`src/components/scene/LightLayer.jsx`**
```jsx
import { memo, useMemo } from 'react';
import { lightPieces, SPARKLES } from '../../lib/lightGeometry.js';
import { kelvinVar } from '../../lib/color.js';

const pieceStyle = (p) => ({
  '--px': `${p.x}%`,
  '--py': `${p.y}%`,
  '--pw': `${p.w}cqw`,
  '--ph': `${p.h}${p.hu || 'cqw'}`,
  '--a': p.a,
});

function Piece({ p }) {
  if (p.kind === 'sparkles') {
    return (
      <div className="piece piece--sparkles" style={pieceStyle(p)}>
        {SPARKLES.map(([dx, dy, sz], i) => (
          <span
            key={i}
            style={{
              left: `${50 + dx * 50}%`,
              top: `${50 + dy * 50}%`,
              '--sz': `${sz * 0.8 * p.s}cqw`,
              '--d': `${((i * 0.37) % 2.4).toFixed(2)}s`,
            }}
          />
        ))}
      </div>
    );
  }
  return <div className={`piece piece--${p.kind}`} style={pieceStyle(p)} />;
}

/**
 * Each light is drawn as two blended wrappers:
 *  - .light--wash (color-dodge) brightens the surfaces underneath (walls, floor, sofa)
 *  - .light--haze (screen) adds the luminous air and bloom
 * Only the wrapper's opacity and scale change when switching on/off,
 * so the browser can run the transition on the compositor.
 */
function LightLayer({ fixture: f, on, zoom }) {
  const pieces = useMemo(() => lightPieces(f, zoom), [f, zoom]);
  const props = {
    'data-on': on,
    'data-type': f.type,
    'data-glow': f.glowStyle,
    style: {
      '--c': kelvinVar(f.colorTemp),
      '--ox': `${f.position.x}%`,
      '--oy': `${f.position.y}%`,
      opacity: on ? f.brightness / 100 : 0,
    },
  };

  return (
    <>
      <div className="light light--wash" {...props}>
        <div className="light__anim">{pieces.wash.map((p, i) => <Piece key={i} p={p} />)}</div>
      </div>
      <div className="light light--haze" {...props}>
        <div className="light__anim">{pieces.haze.map((p, i) => <Piece key={i} p={p} />)}</div>
      </div>
    </>
  );
}

export default memo(LightLayer);
```

**`src/components/scene/FixtureButton.jsx`**
```jsx
import { memo, useRef } from 'react';
import { FIXTURE_TYPES } from '../../data/schema.js';
import { kelvinVar } from '../../lib/color.js';
import FixtureArt from './FixtureArt.jsx';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const round = (p) => ({ x: Math.round(p.x * 10) / 10, y: Math.round(p.y * 10) / 10 });

function FixtureButton({ fixture: f, on, zoom, interactive, editable, selected, sceneRef, onToggle, onSelect, onMove }) {
  const T = FIXTURE_TYPES[f.type];
  const drag = useRef(null);
  const justDragged = useRef(false);

  const style = {
    left: `${f.position.x}%`,
    top: `${f.position.y}%`,
    '--c': kelvinVar(f.colorTemp),
    '--fs': `${T.baseSize * f.size * zoom}cqw`,
  };

  const cords = T.cords.map((p) => (
    <span key={p} className="fixture__cord" style={{ left: `${p}%`, height: `${f.position.y}cqh` }} />
  ));

  // Non-interactive previews (product cards) render purely decorative markup.
  if (!interactive) {
    return (
      <span className="fixture" data-type={f.type} data-on={on} style={style}>
        {cords}
        <FixtureArt type={f.type} />
        <span className="fixture__glow" />
      </span>
    );
  }

  /* ---- Admin drag: read layout once, write position at most once per frame ---- */
  const onPointerDown = (e) => {
    if (!editable) return;
    onSelect?.(f.id);
    drag.current = {
      rect: sceneRef.current.getBoundingClientRect(), // single layout read → no thrashing
      sx: e.clientX,
      sy: e.clientY,
      moved: false,
      frame: 0,
      next: null,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d) return;
    if (!d.moved && Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 4) return;
    d.moved = true;
    d.next = {
      x: clamp(((e.clientX - d.rect.left) / d.rect.width) * 100, 1, 99),
      y: clamp(((e.clientY - d.rect.top) / d.rect.height) * 100, 1, 96),
    };
    if (!d.frame) {
      d.frame = requestAnimationFrame(() => {
        d.frame = 0;
        onMove?.(f.id, round(d.next));
      });
    }
  };

  const onPointerUp = () => {
    const d = drag.current;
    if (!d) return;
    if (d.frame) cancelAnimationFrame(d.frame);
    if (d.moved && d.next) onMove?.(f.id, round(d.next));
    justDragged.current = d.moved;
    drag.current = null;
  };

  const onClick = () => {
    if (justDragged.current) {
      justDragged.current = false;
      return;
    }
    editable ? onSelect?.(f.id) : onToggle?.(f.id);
  };

  // Keyboard positioning in the admin (arrow keys, Shift = bigger steps)
  const onKeyDown = (e) => {
    if (!editable) return;
    const step = e.shiftKey ? 2 : 0.5;
    const delta = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
    if (!delta) return;
    e.preventDefault();
    onMove?.(f.id, round({ x: clamp(f.position.x + delta[0], 1, 99), y: clamp(f.position.y + delta[1], 1, 96) }));
  };

  return (
    <button
      type="button"
      className="fixture"
      data-type={f.type}
      data-on={on}
      data-selected={selected}
      style={style}
      aria-pressed={editable ? undefined : on}
      aria-label={editable ? `${f.name}. Use arrow keys to move.` : `${f.name}, ${T.label} light`}
      onClick={onClick}
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      {cords}
      <span className="fixture__hint" />
      <FixtureArt type={f.type} />
      <span className="fixture__glow" />
      <span className="fixture__label">{on && !editable ? `${f.name} · On` : f.name}</span>
    </button>
  );
}

export default memo(FixtureButton);
```

**`src/components/scene/FixtureArt.jsx`**
```jsx
import { memo } from 'react';

// Crystal drops along a quadratic curve between the outer arms
const DROPS = Array.from({ length: 9 }, (_, i) => {
  const t = 0.1 + i * 0.1;
  const x = (1 - t) ** 2 * 26 + 2 * (1 - t) * t * 100 + t ** 2 * 174;
  const y = (1 - t) ** 2 * 60 + 2 * (1 - t) * t * 118 + t ** 2 * 60;
  return [x, y];
});
const CANDLES = [[26, 56], [64, 50], [136, 50], [174, 56]];

/** Elements with class "emit" are emissive: they light up in the fixture's colour. */
function FixtureArt({ type }) {
  if (type === 'architectural') {
    return (
      <svg className="fixture__art" viewBox="0 0 100 45" aria-hidden="true">
        <ellipse cx="50" cy="22.5" rx="48" ry="20" fill="#ebe6de" />
        <ellipse cx="50" cy="22.5" rx="40" ry="15" fill="#cfc8bd" />
        <ellipse cx="50" cy="22.5" rx="26" ry="9" fill="#1f1f24" />
        <ellipse className="emit" cx="50" cy="22.5" rx="26" ry="9" />
        <ellipse className="emit emit--core" cx="50" cy="22.5" rx="12" ry="4" />
      </svg>
    );
  }

  if (type === 'commercial') {
    return (
      <svg className="fixture__art" viewBox="0 0 200 64" aria-hidden="true">
        <line x1="40" y1="0" x2="40" y2="44" stroke="#3a3530" strokeWidth="1.5" />
        <line x1="160" y1="0" x2="160" y2="44" stroke="#3a3530" strokeWidth="1.5" />
        <rect x="0" y="44" width="200" height="12" rx="6" fill="#1c1c20" />
        <rect x="4" y="45" width="192" height="2" rx="1" fill="#3a3a42" />
        <rect className="emit" x="6" y="54" width="188" height="4" rx="2" />
      </svg>
    );
  }

  return (
    <svg className="fixture__art" viewBox="0 0 200 170" aria-hidden="true">
      <rect x="97" y="0" width="6" height="52" fill="#b8955c" />
      <ellipse cx="100" cy="58" rx="20" ry="9" fill="#c9a56a" />
      <path
        d="M100 62 C80 78 40 80 26 56 M100 62 C88 74 70 74 64 50 M100 62 C112 74 130 74 136 50 M100 62 C120 78 160 80 174 56"
        stroke="#b8955c" strokeWidth="4" fill="none" strokeLinecap="round"
      />
      {CANDLES.map(([x, y]) => (
        <g key={x}>
          <ellipse cx={x} cy={y} rx="9" ry="3" fill="#c9a56a" />
          <rect x={x - 3.5} y={y - 22} width="7" height="22" rx="1.5" fill="#efe8da" />
          <ellipse className="emit" cx={x} cy={y - 28} rx="3.5" ry="6" />
        </g>
      ))}
      <path d="M26 60 Q100 118 174 60" stroke="#dfe7ef" strokeOpacity=".45" strokeWidth="1.5" fill="none" />
      {DROPS.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y + 4} r="3.2" fill="#e3eaf0" opacity=".7" />
          <circle className="emit emit--soft" cx={x} cy={y + 4} r="3.2" />
        </g>
      ))}
      <path d="M100 66 L110 96 L100 138 L90 96 Z" fill="#e6edf3" opacity=".55" />
      <path className="emit emit--soft" d="M100 66 L110 96 L100 138 L90 96 Z" />
    </svg>
  );
}

export default memo(FixtureArt);
```

**`src/components/scene/FixturePreview.jsx`**
```jsx
import { memo, useMemo } from 'react';
import { FIXTURE_TYPES } from '../../data/schema.js';
import RoomScene from './RoomScene.jsx';

/** A single fixture in a studio setting, centred and zoomed in. Used in cards, details and admin. */
function FixturePreview({ fixture, on }) {
  const { y, zoom } = FIXTURE_TYPES[fixture.type].preview;
  const f = useMemo(() => ({ ...fixture, position: { x: 50, y } }), [fixture, y]);
  const lit = useMemo(() => ({ [f.id]: on }), [f.id, on]);
  return <RoomScene fixtures={[f]} lit={lit} backdrop="studio" interactive={false} zoom={zoom} />;
}

export default memo(FixturePreview);
```

---

## 8. Site sections

**`src/components/Header.jsx`**
```jsx
import { useStore } from '../store/useStore.js';

const MOTION_LABELS = { auto: 'Motion: Auto', reduced: 'Motion: Reduced', full: 'Motion: Full' };
const NEXT = { auto: 'reduced', reduced: 'full', full: 'auto' };

export default function Header() {
  const count = useStore((s) => s.cart.reduce((n, i) => n + i.qty, 0));
  const openCart = useStore((s) => s.openCart);
  const motionPref = useStore((s) => s.motionPref);
  const setMotionPref = useStore((s) => s.setMotionPref);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a href="#/" className="brand" aria-label="Lumière Atelier home">
          <span className="brand__mark" aria-hidden="true" />
          Lumière<span className="brand__thin">&nbsp;Atelier</span>
        </a>
        <nav className="site-nav" aria-label="Primary">
          <a href="#scene">Showroom</a>
          <a href="#collection">Collection</a>
          <a href="#/admin">Admin</a>
        </nav>
        <div className="site-header__actions">
          <button
            type="button"
            className="btn btn--ghost btn--sm motion-toggle"
            onClick={() => setMotionPref(NEXT[motionPref])}
            title="Switch animation level"
          >
            {MOTION_LABELS[motionPref]}
          </button>
          <button type="button" className="btn btn--icon cart-btn" onClick={openCart} aria-label={`Open cart, ${count} items`}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M5 7h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 7Zm3 0V6a4 4 0 0 1 8 0v1" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
            {count > 0 && <span key={count} className="badge">{count}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}
```

**`src/components/Footer.jsx`**
```jsx
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p className="brand">Lumière<span className="brand__thin">&nbsp;Atelier</span></p>
        <p className="muted">Architectural · Commercial · Chandeliers</p>
        <a href="#/admin" className="muted">Owner design panel →</a>
      </div>
    </footer>
  );
}
```

**`src/components/RoomSection.jsx`**
```jsx
import { useEffect, useMemo, useRef } from 'react';
import { useStore } from '../store/useStore.js';
import { kelvinVar } from '../lib/color.js';
import RoomScene from './scene/RoomScene.jsx';

export default function RoomSection() {
  const fixtures = useStore((s) => s.fixtures);
  const lit = useStore((s) => s.lit);
  const toggleLight = useStore((s) => s.toggleLight);
  const setAll = useStore((s) => s.setAll);
  const published = useMemo(() => fixtures.filter((f) => f.published), [fixtures]);
  const anyOn = published.some((f) => lit[f.id]);
  const viewportRef = useRef(null);

  // On phones the room is wider than the screen, so start scrolled to the centre.
  useEffect(() => {
    const v = viewportRef.current;
    if (v && v.scrollWidth > v.clientWidth) v.scrollLeft = (v.scrollWidth - v.clientWidth) / 2;
  }, []);

  return (
    <section id="scene" className="room-section" aria-labelledby="scene-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Interactive showroom</p>
          <h1 id="scene-title">See the light before you buy it.</h1>
          <p className="lead">Tap any fixture to switch it on. Combine pieces to see how they layer across the walls, floor and furniture.</p>
        </div>

        <div className="room-frame">
          <div className="room-viewport" ref={viewportRef}>
            <RoomScene fixtures={published} lit={lit} onToggle={toggleLight} hints={!anyOn} label="Showroom. Each fixture is a toggle button." />
          </div>
          <p className="swipe-hint" aria-hidden="true">← Swipe to explore the room →</p>
        </div>

        <div className="room-controls">
          <div className="chips" role="group" aria-label="Switch fixtures">
            {published.map((f) => (
              <button
                key={f.id}
                type="button"
                role="switch"
                aria-checked={!!lit[f.id]}
                className="light-chip"
                style={{ '--c': kelvinVar(f.colorTemp) }}
                onClick={() => toggleLight(f.id)}
              >
                <span className="light-chip__dot" aria-hidden="true" />
                {f.name}
              </button>
            ))}
          </div>
          <div className="room-controls__all">
            <button type="button" className="btn btn--ghost" onClick={() => setAll(true)}>All on</button>
            <button type="button" className="btn btn--ghost" onClick={() => setAll(false)}>All off</button>
          </div>
        </div>
      </div>
    </section>
  );
}
```

**`src/components/ProductSection.jsx`**
```jsx
import { useMemo, useState } from 'react';
import { useStore } from '../store/useStore.js';
import ProductCard from './ProductCard.jsx';

export default function ProductSection() {
  const fixtures = useStore((s) => s.fixtures);
  const selection = useStore((s) => s.selection);
  const openQuote = useStore((s) => s.openQuote);
  const [tab, setTab] = useState('selection');

  const published = useMemo(() => fixtures.filter((f) => f.published), [fixtures]);
  const selected = useMemo(
    () => selection.map((id) => published.find((f) => f.id === id)).filter(Boolean),
    [selection, published]
  );
  const list = tab === 'selection' ? selected : published;

  return (
    <section id="collection" className="shop" aria-labelledby="shop-title">
      <div className="container">
        <div className="shop__head">
          <div>
            <p className="eyebrow">Your lighting plan</p>
            <h2 id="shop-title">Review, compare, order.</h2>
          </div>
          {selected.length > 0 && (
            <button
              type="button"
              className="btn btn--primary btn--lg"
              onClick={() => openQuote(selected.map((f) => ({ id: f.id, qty: 1 })))}
            >
              Request a quote for {selected.length} {selected.length === 1 ? 'light' : 'lights'}
            </button>
          )}
        </div>

        <div className="tabs" role="tablist" aria-label="Product view">
          <button role="tab" type="button" aria-selected={tab === 'selection'} className="tab" onClick={() => setTab('selection')}>
            Your selection <span className="tab__count">{selected.length}</span>
          </button>
          <button role="tab" type="button" aria-selected={tab === 'all'} className="tab" onClick={() => setTab('all')}>
            Full collection <span className="tab__count">{published.length}</span>
          </button>
        </div>

        {list.length === 0 ? (
          <div className="empty" role="tabpanel">
            <p className="empty__title">Nothing selected yet</p>
            <p className="muted">Switch on lights in the showroom above and they'll appear here.</p>
            <div className="empty__actions">
              <a href="#scene" className="btn btn--ghost">Back to showroom</a>
              <button type="button" className="btn btn--primary" onClick={() => setTab('all')}>Browse the collection</button>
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
```

**`src/components/ProductCard.jsx`**
```jsx
import { memo, useState } from 'react';
import { useStore } from '../store/useStore.js';
import { FIXTURE_TYPES, GLOW_STYLES } from '../data/schema.js';
import { formatPrice } from '../lib/format.js';
import FixturePreview from './scene/FixturePreview.jsx';

function ProductCard({ fixture: f, index, inSelection }) {
  const [hover, setHover] = useState(false);
  const [forced, setForced] = useState(false);
  const roomLit = useStore((s) => !!s.lit[f.id]);
  const openDetail = useStore((s) => s.openDetail);
  const addToCart = useStore((s) => s.addToCart);
  const removeFromSelection = useStore((s) => s.removeFromSelection);
  const on = hover || forced || roomLit;

  return (
    <article className="card" style={{ '--i': Math.min(index, 8) }}>
      <div
        className="card__preview"
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(true)}
        onPointerLeave={() => setHover(false)}
      >
        <FixturePreview fixture={f} on={on} />
        <button
          type="button"
          className="switch switch--overlay"
          role="switch"
          aria-checked={on}
          aria-label={`Preview ${f.name} lit`}
          onClick={() => setForced((v) => !v)}
        >
          <span className="switch__track"><span className="switch__thumb" /></span>
          <span>{on ? 'Lit' : 'Off'}</span>
        </button>
      </div>

      <div className="card__body">
        <div className="card__meta">
          <span className="chip">{FIXTURE_TYPES[f.type].label}</span>
          <span className="muted small">{f.colorTemp}K · {f.specs.lumens} lm · {GLOW_STYLES[f.glowStyle]}</span>
        </div>
        <h3 className="card__title">{f.name}</h3>
        <p className="card__price">{formatPrice(f.price, f.currency)}</p>
      </div>

      <div className="card__actions">
        <button type="button" className="btn btn--ghost" onClick={() => openDetail(f.id)}>Details</button>
        <button type="button" className="btn btn--primary" onClick={() => addToCart(f.id)}>Add to cart</button>
      </div>
      {inSelection && (
        <button type="button" className="card__remove" onClick={() => removeFromSelection(f.id)} aria-label={`Remove ${f.name} from selection`}>
          ×
        </button>
      )}
    </article>
  );
}

export default memo(ProductCard);
```

**`src/components/ProductDetail.jsx`**
```jsx
import { useEffect, useRef, useState } from 'react';
import { useStore } from '../store/useStore.js';
import { FIXTURE_TYPES, GLOW_STYLES } from '../data/schema.js';
import { formatPrice } from '../lib/format.js';
import Sheet from './ui/Sheet.jsx';
import Qty from './ui/Qty.jsx';
import FixturePreview from './scene/FixturePreview.jsx';

export default function ProductDetail() {
  const detailId = useStore((s) => s.detailId);
  const fixtures = useStore((s) => s.fixtures);
  const closeDetail = useStore((s) => s.closeDetail);
  const addToCart = useStore((s) => s.addToCart);
  const openQuote = useStore((s) => s.openQuote);

  const live = fixtures.find((f) => f.id === detailId);
  const last = useRef(live);
  if (live) last.current = live;
  const f = live ?? last.current; // keep content visible during the close animation

  const [qty, setQty] = useState(1);
  const [on, setOn] = useState(true);
  useEffect(() => {
    if (detailId) { setQty(1); setOn(true); }
  }, [detailId]);

  return (
    <Sheet open={!!live} onClose={closeDetail} side="right" labelledBy="detail-title">
      {f && (
        <div className="detail">
          <button type="button" className="btn btn--icon btn--ghost sheet__close" onClick={closeDetail} aria-label="Close details">×</button>
          <div className="detail__preview">
            <FixturePreview fixture={f} on={on} />
            <button type="button" className="switch switch--overlay" role="switch" aria-checked={on} onClick={() => setOn((v) => !v)}>
              <span className="switch__track"><span className="switch__thumb" /></span>
              <span>{on ? 'Lit' : 'Off'}</span>
            </button>
          </div>

          <div className="detail__body">
            <span className="chip">{FIXTURE_TYPES[f.type].label}</span>
            <h2 id="detail-title" className="detail__title">{f.name}</h2>
            <p className="detail__price">{formatPrice(f.price, f.currency)}</p>
            {f.description && <p className="muted">{f.description}</p>}

            <dl className="specs">
              <div><dt>Colour temperature</dt><dd>{f.colorTemp} K</dd></div>
              <div><dt>Output</dt><dd>{f.specs.lumens} lm · {f.specs.wattage} W</dd></div>
              <div><dt>CRI</dt><dd>{f.specs.cri}</dd></div>
              {f.type !== 'chandelier' && <div><dt>Beam angle</dt><dd>{f.beamAngle}°</dd></div>}
              <div><dt>Glow</dt><dd>{GLOW_STYLES[f.glowStyle]}</dd></div>
              {f.specs.finish && <div><dt>Finish</dt><dd>{f.specs.finish}</dd></div>}
              {f.specs.dimensions && <div><dt>Dimensions</dt><dd>{f.specs.dimensions}</dd></div>}
              {f.sku && <div><dt>SKU</dt><dd>{f.sku}</dd></div>}
            </dl>

            <div className="detail__qty">
              <span>Quantity</span>
              <Qty value={qty} onChange={setQty} label={f.name} />
            </div>
          </div>

          <div className="detail__actions">
            <button type="button" className="btn btn--primary btn--lg btn--block" onClick={() => { addToCart(f.id, qty); closeDetail(); }}>
              Add to cart · {formatPrice(f.price * qty, f.currency)}
            </button>
            <button type="button" className="btn btn--lg btn--block" onClick={() => openQuote([{ id: f.id, qty }])}>
              Request a quote
            </button>
          </div>
        </div>
      )}
    </Sheet>
  );
}
```

**`src/components/CartDrawer.jsx`**
```jsx
import { useMemo } from 'react';
import { useStore } from '../store/useStore.js';
import { kelvinVar } from '../lib/color.js';
import { formatPrice } from '../lib/format.js';
import Sheet from './ui/Sheet.jsx';
import Qty from './ui/Qty.jsx';

export default function CartDrawer() {
  const open = useStore((s) => s.cartOpen);
  const cart = useStore((s) => s.cart);
  const fixtures = useStore((s) => s.fixtures);
  const { closeCart, setQty, removeFromCart, openQuote, showToast } = useStore.getState();

  const rows = useMemo(
    () => cart.map((i) => ({ ...i, f: fixtures.find((f) => f.id === i.id) })).filter((r) => r.f),
    [cart, fixtures]
  );
  const subtotal = rows.reduce((sum, r) => sum + r.f.price * r.qty, 0);

  return (
    <Sheet open={open} onClose={closeCart} side="right" labelledBy="cart-title">
      <div className="drawer">
        <div className="drawer__head">
          <h2 id="cart-title">Your cart</h2>
          <button type="button" className="btn btn--icon btn--ghost" onClick={closeCart} aria-label="Close cart">×</button>
        </div>

        {