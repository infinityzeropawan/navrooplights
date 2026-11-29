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

  // Twin Architectural Gimbal Downlight (Platinum Max Dual)
  if (type === 'dual_gimbal') {
    return (
      <svg className="fixture__art" viewBox="0 0 140 50" aria-hidden="true">
        <rect x="6" y="6" width="128" height="38" rx="4" fill="#ece7df" stroke="#cfc8bd" strokeWidth="2" />
        <rect x="14" y="12" width="112" height="26" rx="2" fill="#23252a" />
        <circle cx="44" cy="25" r="11" fill="#121316" stroke="#454852" strokeWidth="1.5" />
        <circle className="emit" cx="44" cy="25" r="7.5" />
        <circle className="emit emit--core" cx="44" cy="25" r="3.5" />
        <circle cx="96" cy="25" r="11" fill="#121316" stroke="#454852" strokeWidth="1.5" />
        <circle className="emit" cx="96" cy="25" r="7.5" />
        <circle className="emit emit--core" cx="96" cy="25" r="3.5" />
      </svg>
    );
  }

  // 48V Magnetic Track System with spot + linear flood
  if (type === 'magnetic_track') {
    return (
      <svg className="fixture__art" viewBox="0 0 220 60" aria-hidden="true">
        <rect x="4" y="4" width="212" height="14" rx="2" fill="#17181c" stroke="#343740" strokeWidth="1.5" />
        <rect x="20" y="18" width="70" height="8" rx="2" fill="#1f2127" />
        <rect className="emit" x="24" y="23" width="62" height="3.5" rx="1.5" />
        <rect x="128" y="18" width="20" height="26" rx="3" fill="#17181c" stroke="#343740" strokeWidth="1.2" />
        <ellipse className="emit" cx="138" cy="44" rx="7" ry="3" />
        <rect x="172" y="18" width="20" height="26" rx="3" fill="#17181c" stroke="#343740" strokeWidth="1.2" />
        <ellipse className="emit" cx="182" cy="44" rx="7" ry="3" />
      </svg>
    );
  }

  // Surface Cylinder Spotlight (Astrea / Funnel style)
  if (type === 'spot_cylinder') {
    return (
      <svg className="fixture__art" viewBox="0 0 80 110" aria-hidden="true">
        <ellipse cx="40" cy="8" rx="26" ry="7" fill="#1d1e22" />
        <rect x="34" y="8" width="12" height="14" fill="#2b2d33" />
        <rect x="20" y="20" width="40" height="68" rx="6" fill="#16171a" stroke="#34373f" strokeWidth="1.5" />
        <ellipse cx="40" cy="88" rx="19" ry="7" fill="#0d0e11" />
        <ellipse className="emit" cx="40" cy="88" rx="14" ry="5" />
        <ellipse className="emit emit--core" cx="40" cy="88" rx="7" ry="2.5" />
      </svg>
    );
  }

  // Brass & Linen Tapered Shade Wall Sconce (User's signature wall light)
  if (type === 'wall_sconce') {
    return (
      <svg className="fixture__art" viewBox="0 0 110 220" aria-hidden="true">
        <defs>
          <linearGradient id="brass-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#9d7728" />
            <stop offset="45%" stopColor="#e8ca7a" />
            <stop offset="100%" stopColor="#85601a" />
          </linearGradient>
          <radialGradient id="brass-plate" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#f0d58a" />
            <stop offset="60%" stopColor="#b98e35" />
            <stop offset="100%" stopColor="#735214" />
          </radialGradient>
        </defs>

        {/* Wall mounting backplate & horizontal arm */}
        <circle cx="84" cy="134" r="20" fill="url(#brass-plate)" stroke="#6e4e12" strokeWidth="1.2" />
        <circle cx="84" cy="134" r="11" fill="url(#brass-plate)" opacity="0.85" />
        <rect x="44" y="131" width="34" height="6" rx="2" fill="url(#brass-grad)" />
        <rect x="37" y="124" width="10" height="20" rx="2" fill="url(#brass-grad)" />

        {/* Vertical brass stem & turned finial */}
        <rect x="39" y="76" width="6" height="106" rx="2" fill="url(#brass-grad)" />
        <rect x="35" y="64" width="14" height="16" rx="2" fill="url(#brass-grad)" />
        {/* Turned finial detail */}
        <path d="M38 182 L46 182 L48 192 L45 198 L47 205 L42 216 L37 205 L39 198 L36 192 Z" fill="url(#brass-grad)" />

        {/* Tapered cream/linen shade */}
        <path d="M22 10 L62 10 L76 68 L8 68 Z" fill="#eae2d3" stroke="#d5cab7" strokeWidth="1.2" />
        {/* Translucent warm glow when switched ON */}
        <path className="emit emit--soft" d="M22 10 L62 10 L76 68 L8 68 Z" opacity="0.85" />
        <ellipse className="emit emit--core" cx="42" cy="48" rx="14" ry="12" />
      </svg>
    );
  }

  // Architectural Up-Down Wall / Facade Sconce (Blaze / Danica / Ilona style)
  if (type === 'wall_updown') {
    return (
      <svg className="fixture__art" viewBox="0 0 70 120" aria-hidden="true">
        <ellipse className="emit" cx="35" cy="14" rx="16" ry="5" />
        <ellipse className="emit emit--core" cx="35" cy="14" rx="8" ry="2.5" />
        <path d="M18 14 L52 14 L48 106 L22 106 Z" fill="#1b1c20" stroke="#363840" strokeWidth="1.5" />
        <rect x="22" y="48" width="26" height="24" rx="2" fill="#272930" />
        <ellipse className="emit" cx="35" cy="106" rx="14" ry="5" />
        <ellipse className="emit emit--core" cx="35" cy="106" rx="7" ry="2.5" />
      </svg>
    );
  }

  // In-Ground / Floor Recessed Uplight (Charon / Vesta style)
  if (type === 'inground') {
    return (
      <svg className="fixture__art" viewBox="0 0 100 42" aria-hidden="true">
        <ellipse cx="50" cy="24" rx="44" ry="14" fill="#2c2f36" stroke="#8b909a" strokeWidth="2" />
        <ellipse cx="50" cy="24" rx="30" ry="9" fill="#121418" />
        <ellipse className="emit" cx="50" cy="23" rx="24" ry="7" />
        <ellipse className="emit emit--core" cx="50" cy="23" rx="11" ry="3" />
      </svg>
    );
  }

  // Outdoor Pathway Bollard (Estrella / Flavio style)
  if (type === 'bollard') {
    return (
      <svg className="fixture__art" viewBox="0 0 70 180" aria-hidden="true">
        <ellipse cx="35" cy="170" rx="20" ry="6" fill="#141518" />
        <rect x="22" y="34" width="26" height="136" rx="3" fill="#1a1b1f" stroke="#33363e" strokeWidth="1.5" />
        <rect x="20" y="10" width="30" height="8" rx="3" fill="#16171a" />
        <rect className="emit" x="23" y="18" width="24" height="16" rx="2" />
        <rect className="emit emit--core" x="27" y="21" width="16" height="10" rx="1.5" />
      </svg>
    );
  }

  // 1. Aurevielle Grand Spiral Chandelier (Cascading double-helix K9 crystals)
  if (type === 'spiral_chandelier') {
    return (
      <svg className="fixture__art" viewBox="0 0 180 260" aria-hidden="true">
        {/* Ceiling canopy plate */}
        <ellipse cx="90" cy="14" rx="45" ry="9" fill="#c9a56a" />
        <ellipse cx="90" cy="14" rx="36" ry="6" fill="#dfc08b" />
        <ellipse className="emit emit--core" cx="90" cy="14" rx="24" ry="4" />

        {/* Cascading spiral curves */}
        <path
          d="M60 22 C30 50, 40 90, 85 105 C135 120, 140 160, 100 185 C65 205, 75 235, 90 252"
          stroke="#e5caa0" strokeWidth="3.5" fill="none" strokeLinecap="round" opacity="0.9"
        />
        <path
          d="M120 22 C150 55, 138 92, 95 110 C50 128, 48 165, 82 192 C115 210, 105 240, 90 252"
          stroke="#f8ecd5" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.8"
        />

        {/* Crystal bead strands and droplets */}
        {[
          [62, 38], [50, 65], [60, 92], [90, 108], [125, 122], [138, 148],
          [120, 175], [92, 195], [74, 215], [86, 238], [90, 252],
          [118, 40], [135, 68], [115, 96], [80, 114], [58, 142],
          [72, 168], [105, 192], [112, 218], [90, 246]
        ].map(([cx, cy], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r="4" fill="#ffffff" opacity="0.85" />
            <circle className="emit emit--soft" cx={cx} cy={cy} r="3.2" />
            <line x1={cx} y1={cy - 6} x2={cx} y2={cy} stroke="#eedec0" strokeWidth="0.8" opacity="0.6" />
          </g>
        ))}

        {/* Bottom crystal finial prism */}
        <polygon points="90,248 95,258 90,268 85,258" fill="#f5f7fa" />
        <polygon className="emit emit--core" points="90,248 95,258 90,268 85,258" />
      </svg>
    );
  }

  // 2. Crystal Ring Chandelier (Concentric faceted gold LED rings)
  if (type === 'ring_chandelier') {
    return (
      <svg className="fixture__art" viewBox="0 0 200 130" aria-hidden="true">
        {/* Suspension wire cords */}
        <line x1="50" y1="0" x2="60" y2="45" stroke="#eedec0" strokeWidth="1.2" opacity="0.7" />
        <line x1="150" y1="0" x2="140" y2="45" stroke="#eedec0" strokeWidth="1.2" opacity="0.7" />
        <line x1="100" y1="0" x2="100" y2="75" stroke="#eedec0" strokeWidth="1.2" opacity="0.7" />

        {/* Outer Ring */}
        <ellipse cx="100" cy="46" rx="84" ry="24" fill="none" stroke="#c9a56a" strokeWidth="8" />
        <ellipse cx="100" cy="46" rx="84" ry="24" fill="none" stroke="#ffffff" strokeWidth="3" opacity="0.7" />
        <ellipse className="emit" cx="100" cy="46" rx="84" ry="24" fill="none" strokeWidth="3" />

        {/* Crystal faceted segments outer ring */}
        {[20, 36, 60, 90, 120, 150, 172, 180, 164, 140, 110, 80, 50, 28].map((px, i) => (
          <rect
            key={i}
            x={px - 2}
            y={36 + Math.sin(i * 0.5) * 8}
            width="4"
            height="12"
            rx="1.5"
            fill="#f7fafc"
            opacity="0.85"
          />
        ))}

        {/* Inner Ring (Tiered lower down) */}
        <ellipse cx="100" cy="78" rx="54" ry="16" fill="none" stroke="#dfc08b" strokeWidth="7" />
        <ellipse className="emit emit--core" cx="100" cy="78" rx="54" ry="16" fill="none" strokeWidth="3.5" />
      </svg>
    );
  }

  // 3. Linear Wave Dining Island Chandelier
  if (type === 'linear_chandelier') {
    return (
      <svg className="fixture__art" viewBox="0 0 220 90" aria-hidden="true">
        {/* Dual suspension cords */}
        <line x1="55" y1="0" x2="55" y2="30" stroke="#eedec0" strokeWidth="1.5" />
        <line x1="165" y1="0" x2="165" y2="30" stroke="#eedec0" strokeWidth="1.5" />

        {/* Fluid wave ribbon bar */}
        <path
          d="M15 32 Q65 14 110 32 T205 32"
          fill="none" stroke="#c9a56a" strokeWidth="7" strokeLinecap="round"
        />
        <path
          d="M15 32 Q65 14 110 32 T205 32"
          fill="none" stroke="#fef3c7" strokeWidth="2.5" strokeLinecap="round" opacity="0.9"
        />
        <path
          className="emit emit--core"
          d="M15 32 Q65 14 110 32 T205 32"
          fill="none" strokeWidth="3"
        />

        {/* Draped crystal chains underneath */}
        {[25, 45, 65, 85, 105, 125, 145, 165, 185, 195].map((cx, i) => {
          const cy = 35 + Math.sin(i * 0.7) * 4;
          const h = 20 + ((i % 3) * 12);
          return (
            <g key={i}>
              <line x1={cx} y1={cy} x2={cx} y2={cy + h} stroke="#e2e8f0" strokeWidth="1" strokeDasharray="2,2" opacity="0.75" />
              <polygon
                points={`${cx},${cy + h + 8} ${cx + 3.5},${cy + h} ${cx - 3.5},${cy + h}`}
                fill="#ffffff"
              />
              <circle className="emit emit--soft" cx={cx} cy={cy + h + 4} r="3" />
            </g>
          );
        })}
      </svg>
    );
  }

  // 4. Retractable Fan Chandelier (Fandelier)
  if (type === 'fan_chandelier') {
    return (
      <svg className="fixture__art" viewBox="0 0 200 120" aria-hidden="true">
        {/* Ceiling rod and motor housing */}
        <rect x="96" y="0" width="8" height="30" fill="#c9a56a" />
        <ellipse cx="100" cy="34" rx="26" ry="9" fill="#99733e" />
        <ellipse cx="100" cy="32" rx="22" ry="7" fill="#dfc08b" />

        {/* Aerodynamic transparent/gold curved fan blades */}
        <path d="M100 32 Q150 18 185 30 Q145 42 100 34" fill="#eedbb5" opacity="0.65" />
        <path d="M100 32 Q50 18 15 30 Q55 42 100 34" fill="#eedbb5" opacity="0.65" />
        <path d="M100 32 Q90 5 102 0 Q106 18 100 34" fill="#eedbb5" opacity="0.5" />

        {/* Crystal drum bowl */}
        <rect x="52" y="44" width="96" height="36" rx="4" fill="#c9a56a" stroke="#b38743" strokeWidth="2" />
        <ellipse className="emit emit--core" cx="100" cy="62" rx="44" ry="14" />

        {/* Crystal prism louvers across drum */}
        {[58, 70, 82, 94, 106, 118, 130, 142].map((x) => (
          <rect key={x} x={x} y="46" width="6" height="32" rx="1.5" fill="#f8fafc" opacity="0.85" />
        ))}
        <ellipse cx="100" cy="80" rx="48" ry="10" fill="#dfc08b" />
      </svg>
    );
  }

  // 5. Tree Branch & Leaf Crystal Chandelier
  if (type === 'branch_chandelier') {
    return (
      <svg className="fixture__art" viewBox="0 0 210 140" aria-hidden="true">
        {/* Support chains */}
        <line x1="75" y1="0" x2="85" y2="40" stroke="#eedec0" strokeWidth="1.2" />
        <line x1="135" y1="0" x2="125" y2="40" stroke="#eedec0" strokeWidth="1.2" />

        {/* Sculpted botanical boughs */}
        <path
          d="M30 65 Q70 42 105 45 Q150 48 185 62"
          stroke="#b89355" strokeWidth="5" fill="none" strokeLinecap="round"
        />
        <path
          d="M60 55 Q75 75 90 85 M120 48 Q140 75 160 88 M95 46 Q105 78 115 105"
          stroke="#9c773a" strokeWidth="3.5" fill="none" strokeLinecap="round"
        />

        {/* Hand-cut crystal waterdrop leaves */}
        {[
          [35, 62], [55, 48], [75, 42], [92, 38], [115, 40], [138, 44], [162, 54], [185, 65],
          [70, 72], [88, 88], [105, 108], [125, 78], [148, 82], [165, 92]
        ].map(([lx, ly], i) => (
          <g key={i}>
            <ellipse
              cx={lx}
              cy={ly + 4}
              rx="6"
              ry="3.2"
              transform={`rotate(${i % 2 === 0 ? 30 : -35} ${lx} ${ly + 4})`}
              fill="#ffffff"
              opacity="0.9"
            />
            <circle className="emit emit--soft" cx={lx} cy={ly + 4} r="3.2" />
          </g>
        ))}
      </svg>
    );
  }

  // 6. Nordic Glass Globe Sputnik Chandelier
  if (type === 'globe_chandelier') {
    return (
      <svg className="fixture__art" viewBox="0 0 190 140" aria-hidden="true">
        {/* Central stem */}
        <line x1="95" y1="0" x2="95" y2="65" stroke="#c9a56a" strokeWidth="3" />
        <circle cx="95" cy="65" r="9" fill="#b38743" />

        {/* Radiating brass arms */}
        <line x1="95" y1="65" x2="35" y2="45" stroke="#c9a56a" strokeWidth="2.5" />
        <line x1="95" y1="65" x2="155" y2="45" stroke="#c9a56a" strokeWidth="2.5" />
        <line x1="95" y1="65" x2="45" y2="95" stroke="#c9a56a" strokeWidth="2.5" />
        <line x1="95" y1="65" x2="145" y2="95" stroke="#c9a56a" strokeWidth="2.5" />
        <line x1="95" y1="65" x2="95" y2="115" stroke="#c9a56a" strokeWidth="2.5" />

        {/* Luminous amber/cognac glass orbs */}
        {[
          [35, 45], [155, 45], [45, 95], [145, 95], [95, 115]
        ].map(([gx, gy], i) => (
          <g key={i}>
            <circle cx={gx} cy={gy} r="14" fill="#eed9b3" opacity="0.8" />
            <circle className="emit" cx={gx} cy={gy} r="11" />
            <circle className="emit emit--core" cx={gx} cy={gy} r="5" />
          </g>
        ))}
      </svg>
    );
  }

  // Sculpted Ribbed Crystal Chandelier (faithful to user's Day/Night showcase)
  if (type === 'ribbon_chandelier') {
    return (
      <svg className="fixture__art" viewBox="0 0 240 210" aria-hidden="true">
        <defs>
          <linearGradient id="rib-chrome" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#5c636e" />
            <stop offset="45%" stopColor="#d6dce3" />
            <stop offset="100%" stopColor="#464b54" />
          </linearGradient>
          <linearGradient id="rib-glass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#eef2f6" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#b8c0ca" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#858e99" stopOpacity="0.88" />
          </linearGradient>
        </defs>

        {/* Ceiling canopy & wrapped upper stem */}
        <path d="M98 4 L142 4 L130 22 L110 22 Z" fill="url(#rib-chrome)" />
        <rect x="112" y="22" width="16" height="42" rx="4" fill="#7c8490" />
        {/* Fabric/spiral wrap texture on upper stem */}
        <path d="M111 26 Q120 30 129 26 M111 34 Q120 38 129 34 M111 42 Q120 46 129 42 M111 50 Q120 54 129 50 M111 58 Q120 62 129 58" stroke="#484f59" strokeWidth="2.5" fill="none" />

        {/* Faceted diamond crystal collar */}
        <polygon points="120,62 135,76 120,90 105,76" fill="#e6ecf2" stroke="#8f98a3" strokeWidth="1.2" />
        <polygon points="120,62 128,76 120,90 112,76" fill="#ffffff" opacity="0.65" />

        {/* Lower polished chrome column */}
        <rect x="115" y="90" width="10" height="52" fill="url(#rib-chrome)" />
        <ellipse cx="120" cy="144" rx="18" ry="6" fill="url(#rib-chrome)" />

        {/* Sweeping ribbed crystal ribbon arms (outer & inner loops) */}
        <path d="M120 144 C78 96, 26 112, 14 162 C44 170, 84 162, 120 150" fill="none" stroke="url(#rib-glass)" strokeWidth="14" strokeLinecap="round" />
        <path d="M120 144 C162 96, 214 112, 226 162 C196 170, 156 162, 120 150" fill="none" stroke="url(#rib-glass)" strokeWidth="14" strokeLinecap="round" />
        <path d="M120 146 C88 108, 48 126, 40 172 C68 174, 96 164, 120 152" fill="none" stroke="#dde4ec" strokeWidth="9" strokeLinecap="round" opacity="0.9" />
        <path d="M120 146 C152 108, 192 126, 200 172 C172 174, 144 164, 120 152" fill="none" stroke="#dde4ec" strokeWidth="9" strokeLinecap="round" opacity="0.9" />

        {/* Ribbed glass striation lines */}
        <path d="M116 144 C78 100, 32 114, 19 160" fill="none" stroke="#ffffff" strokeWidth="1.5" opacity="0.65" />
        <path d="M124 144 C162 100, 208 114, 221 160" fill="none" stroke="#ffffff" strokeWidth="1.5" opacity="0.65" />

        {/* Emissive warm light bulbs & illuminated ribbon glow when ON */}
        <path className="emit emit--soft" d="M120 144 C78 96, 26 112, 14 162" fill="none" strokeWidth="8" strokeLinecap="round" />
        <path className="emit emit--soft" d="M120 144 C162 96, 214 112, 226 162" fill="none" strokeWidth="8" strokeLinecap="round" />
        <ellipse className="emit emit--core" cx="56" cy="146" rx="11" ry="8" />
        <ellipse className="emit emit--core" cx="90" cy="154" rx="10" ry="7" />
        <ellipse className="emit emit--core" cx="150" cy="154" rx="10" ry="7" />
        <ellipse className="emit emit--core" cx="184" cy="146" rx="11" ry="8" />
        <ellipse className="emit emit--core" cx="120" cy="150" rx="13" ry="8" />
      </svg>
    );
  }

  // 7. Classic Royal Empire Chandelier (Default Chandelier)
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
