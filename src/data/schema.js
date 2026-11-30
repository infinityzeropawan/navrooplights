/**
 * Single source of truth for the fixture data model.
 * To add a new fixture TYPE: add an entry here, a drawing in FixtureArt.jsx,
 * and a case in lib/lightGeometry.js. Nothing else needs to change.
 */

export const SCENE = { ceilingY: 14, floorY: 72 }; // % of scene height (back wall edges)

export const FIXTURE_TYPES = {
  spiral_chandelier: {
    label: 'Grand Spiral Chandelier',
    defaultY: 24,
    defaultBeam: 360,
    baseSize: 13,
    cords: [50],
    fill: 0.95,
    preview: { y: 35, zoom: 1.8 },
  },
  ring_chandelier: {
    label: 'Crystal Ring Chandelier',
    defaultY: 28,
    defaultBeam: 360,
    baseSize: 12,
    cords: [35, 65],
    fill: 0.85,
    preview: { y: 32, zoom: 1.7 },
  },
  linear_chandelier: {
    label: 'Linear Wave Dining Chandelier',
    defaultY: 34,
    defaultBeam: 120,
    baseSize: 14,
    cords: [25, 75],
    fill: 0.8,
    preview: { y: 32, zoom: 1.6 },
  },
  fan_chandelier: {
    label: 'Retractable Fan Chandelier',
    defaultY: 22,
    defaultBeam: 360,
    baseSize: 12,
    cords: [50],
    fill: 0.75,
    preview: { y: 28, zoom: 1.7 },
  },
  branch_chandelier: {
    label: 'Tree Branch & Leaf Chandelier',
    defaultY: 30,
    defaultBeam: 360,
    baseSize: 13,
    cords: [40, 60],
    fill: 0.85,
    preview: { y: 32, zoom: 1.7 },
  },
  globe_chandelier: {
    label: 'Glass Globe Chandelier',
    defaultY: 30,
    defaultBeam: 360,
    baseSize: 12,
    cords: [50],
    fill: 0.8,
    preview: { y: 32, zoom: 1.7 },
  },
  chandelier: {
    label: 'Royal Empire Chandelier',
    defaultY: 27,
    defaultBeam: 360,
    baseSize: 11,
    cords: [50],
    fill: 0.85,
    preview: { y: 34, zoom: 1.9 },
  },
  ribbon_chandelier: {
    label: 'Crystal Ribbon Chandelier',
    defaultY: 28,
    defaultBeam: 360,
    baseSize: 13.5,
    cords: [50],
    fill: 0.9,
    preview: { y: 34, zoom: 1.85 },
  },
  architectural: {
    label: 'Architectural Downlight',
    defaultY: 9,
    defaultBeam: 36,
    baseSize: 3.4,
    cords: [],
    fill: 0.35,
    preview: { y: 12, zoom: 2.2 },
  },
  dual_gimbal: {
    label: 'Dual Gimbal Downlight',
    defaultY: 10,
    defaultBeam: 32,
    baseSize: 4.6,
    cords: [],
    fill: 0.42,
    preview: { y: 13, zoom: 2.0 },
  },
  magnetic_track: {
    label: '48V Magnetic Track',
    defaultY: 12,
    defaultBeam: 45,
    baseSize: 11.5,
    cords: [],
    fill: 0.48,
    preview: { y: 15, zoom: 1.7 },
  },
  spot_cylinder: {
    label: 'Surface Cylinder Spot',
    defaultY: 14,
    defaultBeam: 24,
    baseSize: 4.0,
    cords: [],
    fill: 0.38,
    preview: { y: 18, zoom: 2.0 },
  },
  wall_sconce: {
    label: 'Brass Wall Sconce',
    defaultY: 38,
    defaultBeam: 60,
    baseSize: 4.5,
    cords: [],
    fill: 0.4,
    preview: { y: 48, zoom: 1.85 },
  },
  wall_updown: {
    label: 'Up-Down Wall / Facade Light',
    defaultY: 42,
    defaultBeam: 40,
    baseSize: 3.8,
    cords: [],
    fill: 0.42,
    preview: { y: 50, zoom: 1.9 },
  },
  inground: {
    label: 'In-Ground Uplight',
    defaultY: 70,
    defaultBeam: 30,
    baseSize: 3.6,
    cords: [],
    fill: 0.36,
    preview: { y: 82, zoom: 2.1 },
  },
  bollard: {
    label: 'Pathway Bollard Light',
    defaultY: 68,
    defaultBeam: 160,
    baseSize: 4.4,
    cords: [],
    fill: 0.42,
    preview: { y: 66, zoom: 1.8 },
  },
  commercial: {
    label: 'Linear Profile',
    defaultY: 36,
    defaultBeam: 100,
    baseSize: 12,
    cords: [20, 80],
    fill: 0.5,
    preview: { y: 30, zoom: 1.6 },
  },
};

export const GLOW_STYLES = {
  steady: 'Steady Optical Beam',
  breathe: 'Soft Ambient Glow',
  pulse: 'Linear Uniform Glow',
  flicker: 'Warm Accent Glow',
  sparkle: 'Crystal Shimmer',
};

const clamp = (v, min, max) => {
  const n = Number(v);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : min;
};

const uid = (type) =>
  `fx-${type.slice(0, 4)}-${(globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2)).slice(0, 8)}`;

const CATEGORY_TO_PILLAR = {
  chandeliers: 'decorative',
  indoor: 'architectural',
  track: 'architectural',
  linear: 'architectural',
  outdoor: 'architectural',
  commercial: 'commercial',
};

const DEFAULT_IMAGE_BY_CAT = {
  chandeliers: '/images/products/chandelier-crystal.jpg',
  indoor: '/images/products/indoor-cob-downlight.jpg',
  track: '/images/products/track-magnetic.jpg',
  linear: '/images/products/linear-profile.jpg',
  outdoor: '/images/products/outdoor-facade-bollard.jpg',
  commercial: '/images/products/commercial-panel-linear.jpg',
};

/** Coerce any (possibly partial / imported / outdated) object into a valid fixture. */
export function normalizeFixture(raw = {}) {
  const type = FIXTURE_TYPES[raw.type] ? raw.type : 'architectural';
  const T = FIXTURE_TYPES[type];
  const category = String(
    raw.category ||
      (type === 'commercial'
        ? 'linear'
        : type === 'magnetic_track'
          ? 'track'
          : type === 'wall_updown' || type === 'inground' || type === 'bollard'
            ? 'outdoor'
            : type.includes('chandelier') || type === 'wall_sconce'
              ? 'chandeliers'
              : 'indoor')
  );
  const pillar = String(raw.pillar || CATEGORY_TO_PILLAR[category] || 'architectural');
  return {
    id: String(raw.id || uid(type)),
    name: String(raw.name || `New ${T.label} light`).slice(0, 80),
    sku: String(raw.sku || ''),
    type,
    pillar,
    category,
    subCategory: String(raw.subCategory || T.label),
    image: String(raw.image || DEFAULT_IMAGE_BY_CAT[category] || '/images/products/indoor-cob-downlight.jpg'),
    inScene: raw.inScene !== false,
    price: clamp(raw.price ?? 0, 0, 1e7),
    currency: raw.currency || 'INR',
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
      ipRating: String(raw.specs?.ipRating ?? (category === 'outdoor' ? 'IP65' : 'IP20')),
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
