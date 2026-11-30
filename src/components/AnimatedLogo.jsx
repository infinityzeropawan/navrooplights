import { useEffect, useId, useRef, useState } from 'react';
import '../styles/logo-animations.css';

export const LOGO_MODES = [
  { id: 'cinematic', label: 'Cinematic', duration: 7500 },
  { id: 'lotus', label: 'Lotus', duration: 7000 },
  { id: 'ripple', label: 'Ripple', duration: 6500 },
  { id: 'vortex', label: 'Vortex', duration: 6500 },
  { id: 'neon', label: 'Neon', duration: 8000 },
  { id: 'shimmer', label: 'Shimmer', duration: 5000 },
];

export default function AnimatedLogo({
  mode = 'cinematic',
  size = 180,
  triggerOnView = false,
  showWordmark = false,
  dark = false,
  className = '',
  replayKey = 0,
}) {
  const rawId = useId();
  const uid = rawId.replace(/:/g, '');
  const ref = useRef(null);
  const [inView, setInView] = useState(!triggerOnView);
  const [animRun, setAnimRun] = useState(0);

  useEffect(() => {
    if (!triggerOnView) {
      setInView(true);
      return;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [triggerOnView]);

  useEffect(() => {
    setAnimRun((n) => n + 1);
  }, [mode, replayKey]);

  const gLo = `nl-grad-lo-${uid}`;
  const gLu = `nl-grad-lu-${uid}`;
  const gCl = `nl-grad-cl-${uid}`;
  const gRp = `nl-grad-rp-${uid}`;
  const gCrk = `nl-grad-crk-${uid}`;
  const gShimmer = `nl-shimmer-${uid}`;
  const maskId = `nl-mask-${uid}`;

  const svgClass = `nl-svg ${inView ? `mode-${mode}` : 'is-waiting'}`;
  const svgHeight = Math.round((size * 1080) / 1000);

  return (
    <span ref={ref} className={`nl-logo-lockup ${className}`.trim()}>
      <svg
        key={`${mode}-${animRun}`}
        className={svgClass}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1000 1080"
        width={size}
        height={svgHeight}
        role="img"
        aria-label="NavRoop Lights"
      >
        <defs>
          <linearGradient id={gLo} x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor="#37648B" />
            <stop offset="100%" stopColor="#48779D" />
          </linearGradient>

          <linearGradient id={gLu} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3FA8C5" />
            <stop offset="55%" stopColor="#32839B" />
            <stop offset="100%" stopColor="#225B72" />
          </linearGradient>

          <linearGradient id={gCl} x1="50%" y1="0%" x2="30%" y2="100%">
            <stop offset="0%" stopColor="#34ACA8" />
            <stop offset="55%" stopColor="#2B848C" />
            <stop offset="100%" stopColor="#1E5568" />
          </linearGradient>

          <linearGradient id={gRp} x1="70%" y1="0%" x2="20%" y2="100%">
            <stop offset="0%" stopColor="#9AD7E0" />
            <stop offset="55%" stopColor="#4FAECD" />
            <stop offset="100%" stopColor="#0F6BB3" />
          </linearGradient>

          <linearGradient id={gCrk} x1="45%" y1="0%" x2="65%" y2="100%">
            <stop offset="0%" stopColor="#F6C344" />
            <stop offset="16%" stopColor="#D7CF78" />
            <stop offset="34%" stopColor="#9AD2B5" />
            <stop offset="52%" stopColor="#65C1CD" />
            <stop offset="74%" stopColor="#3892C2" />
            <stop offset="100%" stopColor="#146AA8" />
          </linearGradient>

          <linearGradient id={gShimmer} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="44%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.55" />
            <stop offset="56%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          <mask id={maskId}>
            <rect width="1000" height="1080" fill="#000" />
            <g fill="#fff">
              <path d="M 200 336 C 180 540 215 765 448 806 C 285 735 235 585 260 378 Z" />
              <path d="M 110 285 C 225 260 325 320 361 430 L 377 568 C 330 455 265 370 200 336 C 175 312 145 298 110 285 Z" />
              <path d="M 517 86 L 528 148 C 405 315 398 505 480 648 L 470 715 C 330 570 320 275 517 86 Z" />
              <path d="M 795 260 C 875 430 845 625 695 718 C 792 600 812 448 768 328 C 722 358 692 412 680 456 C 670 365 715 295 795 260 Z" />
              <path d="M 532 70 L 517 86 L 528 148 C 618 312 615 498 480 648 C 448 788 475 892 571 962 C 528 902 512 835 514 769 C 650 795 692 1045 900 932 C 735 948 698 818 614 755 C 685 745 702 690 682 656 C 662 622 605 645 568 690 C 612 666 655 656 658 682 C 655 718 575 745 524 726 C 615 620 715 330 532 70 Z" />
            </g>
          </mask>
        </defs>

        {/* Background FX Rings & Seed */}
        <circle className="fx-seed" cx="515" cy="720" r="95" stroke="#F6C344" />
        <circle className="fx-ring r1" cx="515" cy="730" r="210" stroke="#65C1CD" />
        <circle className="fx-ring r2" cx="515" cy="730" r="210" stroke="#3892C2" />

        {/* Main Logo Group */}
        <g className="logo-wrap">
          <path
            className="petal p-lo"
            pathLength="1000"
            fill={`url(#${gLo})`}
            d="M 200 336 C 180 540 215 765 448 806 C 285 735 235 585 260 378 Z"
          />
          <path
            className="petal p-lu"
            pathLength="1000"
            fill={`url(#${gLu})`}
            d="M 110 285 C 225 260 325 320 361 430 L 377 568 C 330 455 265 370 200 336 C 175 312 145 298 110 285 Z"
          />
          <path
            className="petal p-cl"
            pathLength="1000"
            fill={`url(#${gCl})`}
            d="M 517 86 L 528 148 C 405 315 398 505 480 648 L 470 715 C 330 570 320 275 517 86 Z"
          />
          <path
            className="petal p-rp"
            pathLength="1000"
            fill={`url(#${gRp})`}
            d="M 795 260 C 875 430 845 625 695 718 C 792 600 812 448 768 328 C 722 358 692 412 680 456 C 670 365 715 295 795 260 Z"
          />
          <path
            className="petal p-crk"
            pathLength="1000"
            fill={`url(#${gCrk})`}
            d="M 532 70 L 517 86 L 528 148 C 618 312 615 498 480 648 C 448 788 475 892 571 962 C 528 902 512 835 514 769 C 650 795 692 1045 900 932 C 735 948 698 818 614 755 C 685 745 702 690 682 656 C 662 622 605 645 568 690 C 612 666 655 656 658 682 C 655 718 575 745 524 726 C 615 620 715 330 532 70 Z"
          />

          {/* Stroke Overlay Layer */}
          <path
            className="stroke-path s-lo"
            pathLength="1000"
            stroke="#48779D"
            d="M 200 336 C 180 540 215 765 448 806 C 285 735 235 585 260 378 Z"
          />
          <path
            className="stroke-path s-lu"
            pathLength="1000"
            stroke="#3FA8C5"
            d="M 110 285 C 225 260 325 320 361 430 L 377 568 C 330 455 265 370 200 336 C 175 312 145 298 110 285 Z"
          />
          <path
            className="stroke-path s-cl"
            pathLength="1000"
            stroke="#34ACA8"
            d="M 517 86 L 528 148 C 405 315 398 505 480 648 L 470 715 C 330 570 320 275 517 86 Z"
          />
          <path
            className="stroke-path s-rp"
            pathLength="1000"
            stroke="#9AD7E0"
            d="M 795 260 C 875 430 845 625 695 718 C 792 600 812 448 768 328 C 722 358 692 412 680 456 C 670 365 715 295 795 260 Z"
          />
          <path
            className="stroke-path s-crk"
            pathLength="1000"
            stroke={`url(#${gCrk})`}
            d="M 532 70 L 517 86 L 528 148 C 618 312 615 498 480 648 C 448 788 475 892 571 962 C 528 902 512 835 514 769 C 650 795 692 1045 900 932 C 735 948 698 818 614 755 C 685 745 702 690 682 656 C 662 622 605 645 568 690 C 612 666 655 656 658 682 C 655 718 575 745 524 726 C 615 620 715 330 532 70 Z"
          />

          {/* Shimmer Sweep */}
          <g mask={`url(#${maskId})`} pointerEvents="none">
            <rect
              className="shimmer-bar"
              x="-250"
              y="-250"
              width="1500"
              height="1580"
              fill={`url(#${gShimmer})`}
            />
          </g>
        </g>
      </svg>

      {showWordmark && (
        <span className={`nl-wordmark${dark ? ' nl-wordmark--dark' : ''}`}>
          <span className="nl-wordmark__name">NavRoop</span>
          <span className="nl-wordmark__sub">
            <span className="nl-wordmark__line" aria-hidden="true" />
            <span className="nl-wordmark__dot" aria-hidden="true" />
            <span>LIGHTS</span>
            <span className="nl-wordmark__dot" aria-hidden="true" />
            <span className="nl-wordmark__line nl-wordmark__line--right" aria-hidden="true" />
          </span>
        </span>
      )}
    </span>
  );
}

