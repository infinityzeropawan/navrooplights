export const PILLARS = [
  {
    id: 'decorative',
    title: 'Decorative Lighting',
    tagline: 'Chandeliers, Pendant & Wall Lights',
    description:
      'Statement crystal chandeliers, modern LED rings, sculptural pendants, and architectural wall sconces that define luxury residences and hospitality lobbies.',
    image: '/images/products/chandelier-crystal.jpg',
    categories: ['chandeliers'],
    route: '#/chandeliers',
  },
  {
    id: 'architectural',
    title: 'Architectural Lighting',
    tagline: 'COB, Magnetic, Track, Linear & Profiles',
    description:
      'Precision trimless COB downlights, 48V magnetic track systems, recessed & suspended linear profiles, and IP65 outdoor facade luminaires.',
    image: '/images/products/track-magnetic.jpg',
    categories: ['indoor', 'track', 'linear', 'outdoor'],
    route: '#/indoor',
  },
  {
    id: 'commercial',
    title: 'Commercial Lighting',
    tagline: 'Panel, Office, Retail & Industrial Lights',
    description:
      'High-efficiency office panels, commercial linear systems, retail accent spots, UFO high bays, waterproof battens, and street lighting.',
    image: '/images/products/commercial-panel-linear.jpg',
    categories: ['commercial'],
    route: '#/commercial',
  },
];

export const MAIN_CATEGORIES = [
  {
    id: 'chandeliers',
    pillar: 'decorative',
    title: 'Chandeliers & Decorative Lights',
    shortTitle: 'Chandeliers & Decorative',
    eyebrow: 'Decorative Lighting',
    image: '/images/products/chandelier-crystal.jpg',
    description:
      'Crystal chandeliers, modern LED rings, sculptural pendants, decorative wall lights, and designer table & floor lamps.',
    subCategories: [
      'Crystal Chandeliers',
      'Modern Chandeliers',
      'LED Chandeliers',
      'Pendant / Hanging Lights',
      'Decorative Wall Lights',
      'Table & Floor Lamps',
    ],
  },
  {
    id: 'indoor',
    pillar: 'architectural',
    title: 'Indoor Lights',
    shortTitle: 'Indoor Lights',
    eyebrow: 'Architectural Indoor',
    image: '/images/products/indoor-cob-downlight.jpg',
    description:
      'High-CRI COB lights, trimless recessed downlights, surface cylinders, ceiling lights, spotlights, and ultra-slim panels.',
    subCategories: [
      'COB Lights',
      'Recessed Downlights',
      'Surface Lights',
      'Ceiling Lights',
      'Spot Lights',
      'Panel Lights',
    ],
  },
  {
    id: 'track',
    pillar: 'architectural',
    title: 'Track & Magnetic Lights',
    shortTitle: 'Track & Magnetic',
    eyebrow: 'Modular 48V Systems',
    image: '/images/products/track-magnetic.jpg',
    description:
      'Snap-in 48V magnetic track rails, directional magnetic spotlights, linear flood modules, and complete track accessories.',
    subCategories: [
      'Track Lights',
      'Magnetic Track Lights',
      'Magnetic Spotlights',
      'Magnetic Linear Lights',
      'Magnetic Accessories',
    ],
  },
  {
    id: 'linear',
    pillar: 'architectural',
    title: 'Linear & Profile Lights',
    shortTitle: 'Linear & Profiles',
    eyebrow: 'Architectural Linear',
    image: '/images/products/linear-profile.jpg',
    description:
      'Seamless recessed, surface, and suspended aluminium LED profiles paired with high-output COB strips and silicone neon flex.',
    subCategories: [
      'Recessed Profile Lights',
      'Surface Profile Lights',
      'Suspended Linear Lights',
      'LED Strip Lights',
      'COB Strip Lights',
      'Neon Flex',
    ],
  },
  {
    id: 'outdoor',
    pillar: 'architectural',
    title: 'Outdoor Lights',
    shortTitle: 'Outdoor Lights',
    eyebrow: 'IP65 / IP67 Exterior',
    image: '/images/products/outdoor-facade-bollard.jpg',
    description:
      'Weather-sealed facade grazers, wall washers, garden bollards, spike lights, floodlights, and drive-over in-ground uplights.',
    subCategories: [
      'Garden Lights',
      'Facade Lights',
      'Wall Washer Lights',
      'Bollard Lights',
      'Spike Lights',
      'Flood Lights',
      'In-Ground Lights',
    ],
  },
  {
    id: 'commercial',
    pillar: 'commercial',
    title: 'Commercial & Industrial Lights',
    shortTitle: 'Commercial & Industrial',
    eyebrow: 'Office, Retail & Industrial',
    image: '/images/products/industrial-highbay-flood.jpg',
    description:
      'UGR < 19 office panels, commercial downlights, retail showroom spots, UFO high bays, IP66 waterproof battens, and street lights.',
    subCategories: [
      'Office Panel Lights',
      'Commercial Downlights',
      'Office Linear Lights',
      'Retail Showroom Lights',
      'High Bay Lights',
      'Industrial Lights',
      'Waterproof Lights',
      'Street Lights',
    ],
  },
];

export const CATEGORY_BY_ID = Object.fromEntries(MAIN_CATEGORIES.map((c) => [c.id, c]));

export const CATEGORY_IMAGES = {
  chandeliers: '/images/products/chandelier-crystal.jpg',
  indoor: '/images/products/indoor-cob-downlight.jpg',
  track: '/images/products/track-magnetic.jpg',
  linear: '/images/products/linear-profile.jpg',
  outdoor: '/images/products/outdoor-facade-bollard.jpg',
  commercial: '/images/products/commercial-panel-linear.jpg',
};
