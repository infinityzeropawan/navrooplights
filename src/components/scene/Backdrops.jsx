import { memo } from 'react';

// Floorboards converge toward the back wall to give perspective.
const PLANKS = Array.from({ length: 13 }, (_, i) => ({
  x1: 220 + i * (1160 / 12),
  x2: i * (1600 / 12),
}));

// Architectural fluted wood slats behind the center feature wall
const SLATS = Array.from({ length: 17 }, (_, i) => 625 + i * 22);

/** A luxury architectural living room. The shade layer darkens it; lights reveal it again. */
export const RoomBackdrop = memo(function RoomBackdrop() {
  return (
    <svg className="backdrop" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="rb-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e6dfd5" />
          <stop offset="1" stopColor="#cfc5b7" />
        </linearGradient>
        <linearGradient id="rb-sideL" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#b4aa9c" />
          <stop offset="1" stopColor="#d4cbbd" />
        </linearGradient>
        <linearGradient id="rb-sideR" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="#b4aa9c" />
          <stop offset="1" stopColor="#d4cbbd" />
        </linearGradient>
        <linearGradient id="rb-ceil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c4bdb2" />
          <stop offset="1" stopColor="#ede8e0" />
        </linearGradient>
        <linearGradient id="rb-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9c7b5c" />
          <stop offset="0.5" stopColor="#7c5e42" />
          <stop offset="1" stopColor="#5c422c" />
        </linearGradient>
        <linearGradient id="rb-window" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#121c2b" />
          <stop offset="0.6" stopColor="#1e2d42" />
          <stop offset="1" stopColor="#2a394a" />
        </linearGradient>
        <linearGradient id="rb-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5a4332" />
          <stop offset="1" stopColor="#3d2c20" />
        </linearGradient>
        <radialGradient id="rb-rug">
          <stop offset="0" stopColor="#d9d2c7" />
          <stop offset="0.85" stopColor="#bfb6a8" />
          <stop offset="1" stopColor="#a3998b" />
        </radialGradient>
        <linearGradient id="rb-sofa" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#535c63" />
          <stop offset="1" stopColor="#383f45" />
        </linearGradient>
        <linearGradient id="rb-marble" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ede9e2" />
          <stop offset="0.5" stopColor="#faf8f5" />
          <stop offset="1" stopColor="#ded8ce" />
        </linearGradient>
        <radialGradient id="rb-contact">
          <stop offset="0" stopColor="#000" stopOpacity=".48" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Architectural Shell */}
      <polygon points="0,0 1600,0 1380,126 220,126" fill="url(#rb-ceil)" />
      <polygon points="0,0 220,126 220,648 0,900" fill="url(#rb-sideL)" />
      <polygon points="1600,0 1380,126 1380,648 1600,900" fill="url(#rb-sideR)" />
      <rect x="220" y="126" width="1160" height="522" fill="url(#rb-wall)" />

      {/* Ceiling shadow-gap cove & baseboard */}
      <rect x="220" y="126" width="1160" height="6" fill="#bab1a3" />
      <rect x="220" y="132" width="1160" height="10" fill="#f0ebe3" />
      <polygon points="220,648 1380,648 1600,900 0,900" fill="url(#rb-floor)" />
      {PLANKS.map((p, i) => (
        <line key={i} x1={p.x1} y1="648" x2={p.x2} y2="900" stroke="#2d1e12" strokeOpacity=".14" strokeWidth="2" />
      ))}
      <rect x="220" y="636" width="1160" height="12" fill="#f0ebe3" />

      {/* Architectural fluted wood feature panel (center wall) */}
      <rect x="615" y="142" width="370" height="494" fill="#6b523e" opacity="0.24" />
      {SLATS.map((sx, i) => (
        <rect key={i} x={sx} y="142" width="9" height="494" fill="#4f3a2a" opacity="0.28" />
      ))}

      {/* Tall architectural twilight window (left wall) */}
      <polygon points="52,165 176,225 176,535 52,598" fill="url(#rb-window)" />
      {/* Subtle moonlight stars/sheer */}
      <circle cx="95" cy="240" r="2" fill="#fff" opacity="0.45" />
      <circle cx="140" cy="270" r="1.5" fill="#fff" opacity="0.35" />
      <polygon points="52,165 176,225 176,535 52,598" fill="none" stroke="#ebe5dc" strokeWidth="7" />
      <line x1="114" y1="195" x2="114" y2="566" stroke="#ebe5dc" strokeWidth="4" />
      <line x1="52" y1="382" x2="176" y2="380" stroke="#ebe5dc" strokeWidth="3.5" />

      {/* Gallery-framed abstract artwork */}
      <rect x="686" y="218" width="228" height="172" rx="2" fill="#000" opacity="0.16" transform="translate(0,6)" />
      <rect x="686" y="218" width="228" height="172" fill="#f6f3ed" stroke="#b9965b" strokeWidth="5" />
      <rect x="706" y="236" width="188" height="136" fill="#232830" />
      <circle cx="774" cy="296" r="38" fill="#c9855a" opacity="0.92" />
      <path d="M724 352 Q780 300 868 345 L868 372 L724 372 Z" fill="#6f878d" opacity="0.88" />
      <circle cx="842" cy="272" r="14" fill="#e6cfa5" opacity="0.8" />

      {/* Walnut console + ceramic vase & botanical branches (left) */}
      <ellipse cx="380" cy="652" rx="115" ry="11" fill="url(#rb-contact)" />
      <rect x="285" y="556" width="190" height="18" rx="3" fill="url(#rb-wood)" />
      <rect x="302" y="574" width="10" height="76" fill="#2f2218" />
      <rect x="448" y="574" width="10" height="76" fill="#2f2218" />
      {/* Ceramic vase */}
      <path d="M362 556 C352 522 368 504 374 476 L386 476 C392 504 408 522 398 556 Z" fill="#e5ddd0" />
      <path d="M380 476 C366 445 352 435 344 415 M380 476 C392 442 406 430 416 410" stroke="#5b6e52" strokeWidth="2.5" fill="none" />
      <circle cx="348" cy="422" r="7" fill="#6b8260" />
      <circle cx="362" cy="442" r="6" fill="#5b7251" />
      <circle cx="410" cy="418" r="7" fill="#6b8260" />
      <circle cx="396" cy="442" r="6" fill="#5b7251" />

      {/* Modern Architectural Sofa with oak plinth & throw pillows */}
      <ellipse cx="800" cy="666" rx="320" ry="22" fill="url(#rb-contact)" />
      <rect x="524" y="642" width="552" height="14" rx="4" fill="#4f3b2b" />
      <rect x="536" y="496" width="528" height="114" rx="22" fill="url(#rb-sofa)" />
      <rect x="518" y="580" width="564" height="66" rx="14" fill="#424a52" />
      <line x1="800" y1="582" x2="800" y2="644" stroke="#2d3338" strokeWidth="2" />
      <rect x="502" y="536" width="60" height="112" rx="18" fill="#49525a" />
      <rect x="1038" y="536" width="60" height="112" rx="18" fill="#49525a" />
      {/* Accent pillows */}
      <rect x="590" y="524" width="116" height="66" rx="14" fill="#d8cbb8" />
      <rect x="625" y="534" width="88" height="58" rx="12" fill="#b38463" />
      <rect x="894" y="524" width="116" height="66" rx="14" fill="#c7b59e" />
      <rect x="886" y="534" width="84" height="58" rx="12" fill="#3a6b63" />

      {/* Textured woven area rug + marble & brass coffee table */}
      <ellipse cx="800" cy="778" rx="450" ry="74" fill="url(#rb-rug)" />
      <ellipse cx="800" cy="778" rx="430" ry="66" fill="none" stroke="#998f80" strokeWidth="1.5" strokeDasharray="6 6" />
      <ellipse cx="800" cy="804" rx="185" ry="21" fill="url(#rb-contact)" />
      {/* Brass table base */}
      <rect x="692" y="758" width="10" height="40" rx="2" fill="#9c7e4c" />
      <rect x="898" y="758" width="10" height="40" rx="2" fill="#9c7e4c" />
      <ellipse cx="800" cy="760" rx="180" ry="29" fill="#c2b8aa" />
      <ellipse cx="800" cy="754" rx="180" ry="27" fill="url(#rb-marble)" />
      {/* Sculptural bowl on table */}
      <ellipse cx="775" cy="748" rx="26" ry="8" fill="#3e3934" />
      <rect x="822" y="742" width="46" height="11" rx="2" fill="#d4c7b4" />

      {/* Travertine fluted planter & lush plant (right) */}
      <ellipse cx="1238" cy="654" rx="74" ry="11" fill="url(#rb-contact)" />
      <path d="M1200 554 L1276 554 L1266 650 L1210 650 Z" fill="#e8e1d5" />
      <line x1="1220" y1="556" x2="1224" y2="648" stroke="#cfc6b6" strokeWidth="2" />
      <line x1="1238" y1="556" x2="1238" y2="648" stroke="#cfc6b6" strokeWidth="2" />
      <line x1="1256" y1="556" x2="1252" y2="648" stroke="#cfc6b6" strokeWidth="2" />
      {/* Botanical leaves */}
      <path d="M1238 554 C1176 516 1166 446 1198 416 C1214 464 1228 498 1238 554 Z" fill="#466843" />
      <path d="M1238 554 C1300 516 1312 436 1284 396 C1266 456 1248 496 1238 554 Z" fill="#577d52" />
      <path d="M1238 554 C1232 492 1244 430 1238 370 C1256 432 1258 494 1238 554 Z" fill="#3f5d3c" />
      <path d="M1238 554 C1200 490 1195 435 1218 400 C1228 445 1235 495 1238 554 Z" fill="#63895d" opacity="0.85" />
    </svg>
  );
});

/** Surface-matched architectural studio backdrop for product previews. */
export const StudioBackdrop = memo(function StudioBackdrop({ surface = 'architectural' }) {
  // Brass & Linen Wall Sconce: rich warm brown architectural wood/plaster wall
  if (surface === 'wall_sconce') {
    return (
      <svg className="studio-svg" viewBox="0 0 400 400" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="st-brown-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6b4b35" />
            <stop offset="50%" stopColor="#563a27" />
            <stop offset="100%" stopColor="#3c2719" />
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill="url(#st-brown-wall)" />
        {/* Subtle vertical architectural paneling & wainscoting */}
        <line x1="80" y1="0" x2="80" y2="400" stroke="#26160c" strokeOpacity="0.22" strokeWidth="1.5" />
        <line x1="160" y1="0" x2="160" y2="400" stroke="#26160c" strokeOpacity="0.18" strokeWidth="1.5" />
        <line x1="240" y1="0" x2="240" y2="400" stroke="#26160c" strokeOpacity="0.18" strokeWidth="1.5" />
        <line x1="320" y1="0" x2="320" y2="400" stroke="#26160c" strokeOpacity="0.22" strokeWidth="1.5" />
        <rect x="0" y="338" width="400" height="8" fill="#321f13" opacity="0.55" />
        <rect x="0" y="346" width="400" height="54" fill="#472e1e" opacity="0.65" />
      </svg>
    );
  }

  // Up-Down Wall / Facade Sconce: textured architectural stone/plaster wall
  if (surface === 'wall_updown') {
    return (
      <svg className="studio-svg" viewBox="0 0 400 400" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="st-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#cfc7bc" />
            <stop offset="50%" stopColor="#ded7cd" />
            <stop offset="100%" stopColor="#bfb6aa" />
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill="url(#st-wall)" />
        <line x1="0" y1="100" x2="400" y2="100" stroke="#000" strokeOpacity="0.06" strokeWidth="1.5" />
        <line x1="0" y1="200" x2="400" y2="200" stroke="#000" strokeOpacity="0.06" strokeWidth="1.5" />
        <line x1="0" y1="300" x2="400" y2="300" stroke="#000" strokeOpacity="0.06" strokeWidth="1.5" />
        <line x1="200" y1="0" x2="200" y2="100" stroke="#000" strokeOpacity="0.04" strokeWidth="1.5" />
        <line x1="120" y1="100" x2="120" y2="200" stroke="#000" strokeOpacity="0.04" strokeWidth="1.5" />
        <line x1="280" y1="200" x2="280" y2="300" stroke="#000" strokeOpacity="0.04" strokeWidth="1.5" />
      </svg>
    );
  }

  // In-Ground Uplight: stone floor meeting an architectural facade wall
  if (surface === 'inground') {
    return (
      <svg className="studio-svg" viewBox="0 0 400 400" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="st-ig-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#b8b0a4" />
            <stop offset="100%" stopColor="#d4ccc0" />
          </linearGradient>
          <linearGradient id="st-ig-floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6a655e" />
            <stop offset="100%" stopColor="#46423d" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="400" height="305" fill="url(#st-ig-wall)" />
        <rect x="0" y="305" width="400" height="95" fill="url(#st-ig-floor)" />
        <line x1="0" y1="305" x2="400" y2="305" stroke="#2d2a26" strokeWidth="2" opacity="0.35" />
      </svg>
    );
  }

  // Pathway Bollard: twilight outdoor patio horizon + stone walkway
  if (surface === 'bollard') {
    return (
      <svg className="studio-svg" viewBox="0 0 400 400" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="st-bol-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1c2736" />
            <stop offset="100%" stopColor="#354456" />
          </linearGradient>
          <linearGradient id="st-bol-path" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7a736a" />
            <stop offset="100%" stopColor="#4c4741" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="400" height="275" fill="url(#st-bol-sky)" />
        <rect x="0" y="275" width="400" height="125" fill="url(#st-bol-path)" />
        <line x1="0" y1="275" x2="400" y2="275" stroke="#1b1d22" strokeWidth="2" opacity="0.4" />
      </svg>
    );
  }

  // Recessed / Ceiling / Profile / Magnetic Track: architectural ceiling soffit + plaster wall
  if (surface === 'architectural' || surface === 'dual_gimbal' || surface === 'spot_cylinder' || surface === 'magnetic_track' || surface === 'commercial') {
    return (
      <svg className="studio-svg" viewBox="0 0 400 400" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="st-ceil" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c7bfb4" />
            <stop offset="100%" stopColor="#ebe6de" />
          </linearGradient>
          <linearGradient id="st-cwall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d9d1c6" />
            <stop offset="100%" stopColor="#bfb6a9" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="400" height="72" fill="url(#st-ceil)" />
        <rect x="0" y="72" width="400" height="328" fill="url(#st-cwall)" />
        <rect x="0" y="69" width="400" height="5" fill="#b4ab9e" opacity="0.55" />
      </svg>
    );
  }

  return <div className="studio" aria-hidden="true" />;
});
