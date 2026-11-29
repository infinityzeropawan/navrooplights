import { SCENE, FIXTURE_TYPES } from '../data/schema.js';

/**
 * Photometric light geometry per fixture architecture.
 * Every "piece" is a GPU-friendly CSS gradient element:
 *   x, y : centre in % of the scene
 *   w, h : size in cqw (or cqh when hu === 'cqh')
 *   a    : peak alpha of the gradient
 */
const SPARKLES = [
  [-0.9, -0.2, 0.9], [-0.5, 0.35, 0.6], [-0.15, -0.45, 0.8], [0.25, 0.3, 0.7],
  [0.6, -0.3, 0.9], [0.95, 0.15, 0.6], [0.05, 0.6, 1], [-0.7, 0.6, 0.7],
  [-0.3, 0.9, 0.85], [0.4, 0.8, 0.75], [-0.8, -0.7, 0.9], [0.75, -0.65, 0.8],
];
export { SPARKLES };

export function lightPieces(f, zoom = 1) {
  const { x, y } = f.position;
  const s = f.size * zoom;
  const nominal = FIXTURE_TYPES[f.type]?.defaultBeam || 360;
  const beam = f.beamAngle / nominal;
  const toFloor = Math.max(10, SCENE.floorY + 6 - y);

  switch (f.type) {
    case 'architectural': {
      // True photometric spread based on beamAngle (24° spot vs 36° downlight vs 45° wall-washer)
      const halfRad = (Math.min(110, Math.max(12, f.beamAngle)) * Math.PI) / 360;
      const spread = Math.tan(halfRad); // ~0.21 for 24°, ~0.32 for 36°, ~0.41 for 45°
      const coneW = Math.max(10, spread * toFloor * 1.15) * s;
      const scallopW = Math.max(8, spread * toFloor * 0.78) * s;
      const wallTop = Math.max(y + 2, SCENE.ceilingY - 1);
      const wallH = Math.max(18, SCENE.floorY - wallTop + 2);

      return {
        wash: [
          // Crisp parabolic architectural wall scallop starting below ceiling cornice
          { kind: 'scallop', x, y: wallTop, w: scallopW, h: wallH, hu: 'cqh', a: 0.82 },
          // Focused elliptical pool on floor/console
          { kind: 'pool', x, y: Math.min(y + toFloor, 96), w: coneW * 1.15, h: Math.max(6, coneW * 0.28), a: 0.88 },
        ],
        haze: [
          // Directional photometric beam cone
          { kind: 'cone', x, y: y + 1, w: coneW, h: toFloor, hu: 'cqh', a: 0.36 },
          // Tight recessed aperture source glow
          { kind: 'orb', x, y, w: 4.5 * s, h: 2.8 * s, a: 0.96 },
        ],
      };
    }

    case 'dual_gimbal': {
      const halfRad = (Math.min(75, Math.max(12, f.beamAngle)) * Math.PI) / 360;
      const coneW = Math.max(8, Math.tan(halfRad) * toFloor * 0.95) * s;
      return {
        wash: [
          { kind: 'scallop', x: x - 3 * s, y: y + 2, w: coneW * 0.72, h: toFloor * 0.8, hu: 'cqh', a: 0.7 },
          { kind: 'scallop', x: x + 3 * s, y: y + 2, w: coneW * 0.72, h: toFloor * 0.8, hu: 'cqh', a: 0.7 },
          { kind: 'pool', x, y: Math.min(y + toFloor, 96), w: coneW * 1.45, h: Math.max(6, coneW * 0.3), a: 0.9 },
        ],
        haze: [
          { kind: 'cone', x: x - 3 * s, y: y + 1, w: coneW * 0.85, h: toFloor, hu: 'cqh', a: 0.32 },
          { kind: 'cone', x: x + 3 * s, y: y + 1, w: coneW * 0.85, h: toFloor, hu: 'cqh', a: 0.32 },
          { kind: 'orb', x: x - 3 * s, y, w: 3.5 * s, h: 2.4 * s, a: 0.94 },
          { kind: 'orb', x: x + 3 * s, y, w: 3.5 * s, h: 2.4 * s, a: 0.94 },
        ],
      };
    }

    case 'magnetic_track': {
      const barW = 24 * s;
      return {
        wash: [
          { kind: 'linear-pool', x, y: Math.min(y + toFloor, 96), w: 46 * s, h: 12 * s, a: 0.85 },
          { kind: 'scallop', x: x + 6 * s, y: y + 4, w: 12 * s, h: toFloor * 0.8, hu: 'cqh', a: 0.65 },
        ],
        haze: [
          { kind: 'linear-cone', x: x - 4 * s, y: y + 2, w: 22 * s, h: toFloor * 0.88, hu: 'cqh', a: 0.25 },
          { kind: 'cone', x: x + 6 * s, y: y + 3, w: 14 * s, h: toFloor * 0.9, hu: 'cqh', a: 0.32 },
          { kind: 'linear-bar', x, y: y + 2, w: barW, h: 2.2 * s, a: 0.94 },
        ],
      };
    }

    case 'spot_cylinder': {
      const halfRad = (Math.min(75, Math.max(12, f.beamAngle)) * Math.PI) / 360;
      const spread = Math.tan(halfRad);
      const coneW = Math.max(9, spread * toFloor * 1.1) * s;
      return {
        wash: [
          { kind: 'scallop', x, y: y + 4, w: coneW * 0.72, h: Math.max(18, toFloor * 0.85), hu: 'cqh', a: 0.75 },
          { kind: 'pool', x, y: Math.min(y + toFloor, 96), w: coneW * 1.1, h: Math.max(6, coneW * 0.28), a: 0.9 },
        ],
        haze: [
          { kind: 'cone', x, y: y + 4, w: coneW, h: toFloor, hu: 'cqh', a: 0.4 },
          { kind: 'orb', x, y: y + 3.5, w: 4 * s, h: 3 * s, a: 0.96 },
        ],
      };
    }

    case 'wall_sconce': {
      // Linen-shade brass wall sconce: warm upward cone, glowing shade, and soft downward spill
      const upH = Math.max(18, y - SCENE.ceilingY + 4);
      const downH = Math.max(22, SCENE.floorY - y + 6);
      return {
        wash: [
          { kind: 'up-cone', x: x - 1, y: Math.max(SCENE.ceilingY - 2, y - upH), w: 18 * s, h: upH, hu: 'cqh', a: 0.78 },
          { kind: 'scallop', x: x - 1, y: y - 2, w: 22 * s, h: downH, hu: 'cqh', a: 0.72 },
        ],
        haze: [
          { kind: 'orb', x: x - 1, y: y - 5, w: 12 * s, h: 12 * s, a: 0.92 },
          { kind: 'bloom', x: x - 1, y, w: 30 * s, h: 32 * s, a: 0.34 },
        ],
      };
    }

    case 'wall_updown': {
      // Bi-directional up & down parabolic wall beams on the wall
      const upH = Math.max(16, y - SCENE.ceilingY + 4);
      const downH = Math.max(18, SCENE.floorY - y + 4);
      const beamW = (11 + 4 * beam) * s;
      return {
        wash: [
          { kind: 'up-cone', x, y: Math.max(SCENE.ceilingY - 2, y - upH), w: beamW, h: upH, hu: 'cqh', a: 0.86 },
          { kind: 'scallop', x, y: y + 2, w: beamW, h: downH, hu: 'cqh', a: 0.86 },
        ],
        haze: [
          { kind: 'up-cone', x, y: Math.max(SCENE.ceilingY - 2, y - upH), w: beamW * 1.15, h: upH, hu: 'cqh', a: 0.34 },
          { kind: 'cone', x, y: y + 2, w: beamW * 1.15, h: downH, hu: 'cqh', a: 0.34 },
          { kind: 'orb', x, y: y - 2, w: 4 * s, h: 3 * s, a: 0.92 },
          { kind: 'orb', x, y: y + 2, w: 4 * s, h: 3 * s, a: 0.92 },
        ],
      };
    }

    case 'inground': {
      // Recessed floor uplight shooting a crisp architectural beam UP the wall
      const upH = Math.max(24, y - SCENE.ceilingY);
      const beamW = (12 + 5 * beam) * s;
      return {
        wash: [
          { kind: 'up-cone', x, y: Math.max(SCENE.ceilingY, y - upH), w: beamW, h: upH, hu: 'cqh', a: 0.88 },
          { kind: 'pool', x, y: Math.max(SCENE.ceilingY - 2, 6), w: beamW * 1.1, h: 6 * s, a: 0.42 },
        ],
        haze: [
          { kind: 'up-cone', x, y: Math.max(SCENE.ceilingY, y - upH), w: beamW * 1.15, h: upH, hu: 'cqh', a: 0.4 },
          { kind: 'orb', x, y, w: 5.5 * s, h: 2.5 * s, a: 0.98 },
        ],
      };
    }

    case 'bollard': {
      // Pathway bollard casting a 360° low skirt wash around its base
      const washW = 28 * s;
      return {
        wash: [
          { kind: 'pool', x, y: Math.min(y + 9, 96), w: washW * 1.3, h: 11 * s, a: 0.88 },
          { kind: 'bloom', x, y: y + 2, w: 22 * s, h: 18 * s, a: 0.38 },
        ],
        haze: [
          { kind: 'orb', x, y: y - 5, w: 7 * s, h: 5 * s, a: 0.96 },
          { kind: 'cone', x, y: y - 4, w: washW, h: 16, hu: 'cqh', a: 0.32 },
        ],
      };
    }

    case 'commercial': {
      // Linear architectural profile: elongated horizontal bar + sheet beam + indirect ceiling uplight
      const barW = 24 * s;
      const spreadW = (28 + 14 * beam) * s;
      return {
        wash: [
          // Linear downward table/floor wash
          { kind: 'linear-pool', x, y: Math.min(y + toFloor, 95), w: spreadW * 1.35, h: 11 * s, a: 0.82 },
          // Indirect linear uplight onto ceiling
          { kind: 'linear-up', x, y: Math.max(SCENE.ceilingY - 3, y - 16), w: barW * 1.5, h: 7 * s, a: 0.48 },
        ],
        haze: [
          // Trapezoidal linear curtain of light
          { kind: 'linear-cone', x, y: y + 2, w: spreadW, h: toFloor * 0.92, hu: 'cqh', a: 0.28 },
          // Continuous linear diffuser bar
          { kind: 'linear-bar', x, y: y + 1.5, w: barW, h: 2.2 * s, a: 0.95 },
        ],
      };
    }

    case 'ring_chandelier':
      return {
        wash: [
          // Annular ceiling halo directly above the ring
          { kind: 'ring-halo', x, y: Math.max(SCENE.ceilingY - 2, y - 12), w: 38 * s, h: 11 * s, a: 0.7 },
          // Even downward room pool
          { kind: 'pool', x, y: Math.min(SCENE.floorY + 8, 96), w: 54 * s, h: 13 * s, a: 0.56 },
          { kind: 'bloom', x, y: y + 12, w: 68 * s, h: 46 * s, a: 0.38 },
        ],
        haze: [
          { kind: 'orb', x, y, w: 18 * s, h: 7 * s, a: 0.9 },
          { kind: 'bloom', x, y, w: 36 * s, h: 22 * s, a: 0.28 },
        ],
      };

    case 'linear_chandelier':
      return {
        wash: [
          { kind: 'linear-pool', x, y: Math.min(SCENE.floorY + 8, 96), w: 64 * s, h: 13 * s, a: 0.7 },
          { kind: 'linear-up', x, y: Math.max(SCENE.ceilingY - 2, y - 10), w: 44 * s, h: 9 * s, a: 0.42 },
          { kind: 'bloom', x, y: y + 10, w: 72 * s, h: 42 * s, a: 0.36 },
        ],
        haze: [
          { kind: 'linear-bar', x, y, w: 26 * s, h: 5 * s, a: 0.92 },
          { kind: 'bloom', x, y, w: 42 * s, h: 18 * s, a: 0.26 },
        ],
      };

    case 'spiral_chandelier':
      return {
        wash: [
          { kind: 'bloom', x, y: y + 16, w: 74 * s, h: 64 * s, a: 0.52 },
          { kind: 'pool', x, y: Math.max(SCENE.ceilingY - 2, y - 10), w: 36 * s, h: 11 * s, a: 0.48 },
          { kind: 'pool', x, y: Math.min(SCENE.floorY + 8, 96), w: 52 * s, h: 16 * s, a: 0.72 },
        ],
        haze: [
          { kind: 'orb', x, y: y + 10, w: 13 * s, h: 24 * s, a: 0.9 },
          { kind: 'bloom', x, y: y + 12, w: 40 * s, h: 48 * s, a: 0.34 },
          { kind: 'sparkles', x, y: y + 12, w: 18 * s, h: 28 * s, s, a: 1 },
        ],
      };

    case 'fan_chandelier':
      return {
        wash: [
          { kind: 'bloom', x, y: y + 14, w: 76 * s, h: 54 * s, a: 0.4 },
          { kind: 'pool', x, y: Math.max(SCENE.ceilingY - 2, y - 8), w: 46 * s, h: 12 * s, a: 0.45 },
          { kind: 'pool', x, y: Math.min(SCENE.floorY + 8, 96), w: 56 * s, h: 13 * s, a: 0.46 },
        ],
        haze: [
          { kind: 'orb', x, y: y + 2, w: 14 * s, h: 11 * s, a: 0.88 },
          { kind: 'bloom', x, y, w: 34 * s, h: 28 * s, a: 0.24 },
        ],
      };

    case 'branch_chandelier':
      return {
        wash: [
          { kind: 'bloom', x, y: y + 14, w: 78 * s, h: 54 * s, a: 0.46 },
          { kind: 'pool', x, y: Math.max(SCENE.ceilingY - 2, y - 12), w: 50 * s, h: 13 * s, a: 0.5 },
          { kind: 'pool', x, y: Math.min(SCENE.floorY + 8, 96), w: 62 * s, h: 14 * s, a: 0.5 },
        ],
        haze: [
          { kind: 'orb', x, y, w: 15 * s, h: 13 * s, a: 0.88 },
          { kind: 'sparkles', x, y, w: 20 * s, h: 16 * s, s, a: 1 },
        ],
      };

    case 'globe_chandelier':
      return {
        wash: [
          { kind: 'bloom', x, y: y + 12, w: 76 * s, h: 52 * s, a: 0.44 },
          { kind: 'pool', x, y: Math.max(SCENE.ceilingY - 2, y - 10), w: 48 * s, h: 12 * s, a: 0.44 },
          { kind: 'pool', x, y: Math.min(SCENE.floorY + 8, 96), w: 58 * s, h: 13 * s, a: 0.46 },
        ],
        haze: [
          { kind: 'orb', x, y, w: 15 * s, h: 14 * s, a: 0.9 },
          { kind: 'bloom', x, y, w: 38 * s, h: 32 * s, a: 0.26 },
        ],
      };

    case 'ribbon_chandelier':
    case 'chandelier':
    default: {
      const haze = [
        { kind: 'orb', x, y, w: 13 * s, h: 13 * s, a: 0.88 },
        { kind: 'bloom', x, y, w: 40 * s, h: 40 * s, a: 0.28 },
      ];
      if (f.glowStyle === 'sparkle') haze.push({ kind: 'sparkles', x, y, w: 17 * s, h: 15 * s, s, a: 1 });
      return {
        wash: [
          { kind: 'bloom', x, y: y + 14, w: 80 * s, h: 54 * s, a: 0.44 },
          { kind: 'pool', x, y: Math.max(SCENE.ceilingY - 2, y - 12), w: 50 * s, h: 14 * s, a: 0.54 },
          { kind: 'pool', x, y: Math.min(SCENE.floorY + 8, 96), w: 62 * s, h: 14 * s, a: 0.5 },
        ],
        haze,
      };
    }
  }
}
