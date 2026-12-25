import React from 'react';

/**
 * Shared studio anatomical SVG <defs>:
 * Mirrors the uploaded ecorche reference image:
 *  - Cool greyscale striated muscles
 *  - Terracotta-coral primary active muscles (#DC6B4A)
 *  - Soft dusty-taupe secondary muscles (#A88173)
 *  - Matte charcoal benches & iron gym plates
 */
export const AnatomyDefs: React.FC<{ peakGlow: number }> = ({ peakGlow }) => {
  // peakGlow ranges 0 (stretched) -> 1 (peak contraction)
  const primaryLight = peakGlow > 0.5 ? '#F59473' : '#EB8868';
  const primaryMid = peakGlow > 0.5 ? '#E06440' : '#D96D4C';
  const primaryDark = '#A14228';

  return (
    <defs>
      {/* Cool studio radial backdrop */}
      <radialGradient id="studioBg" cx="50%" cy="46%" r="58%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="72%" stopColor="#FAFAFB" />
        <stop offset="100%" stopColor="#F0F2F5" />
      </radialGradient>

      {/* Neutral greyscale anatomical muscle shading */}
      <linearGradient id="mGray" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#EBEDF0" />
        <stop offset="52%" stopColor="#BCC2C9" />
        <stop offset="100%" stopColor="#7C838C" />
      </linearGradient>

      <linearGradient id="mGrayVert" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#E6E8EC" />
        <stop offset="55%" stopColor="#B4BAC2" />
        <stop offset="100%" stopColor="#787F88" />
      </linearGradient>

      <linearGradient id="mGrayDeep" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#C8CDD4" />
        <stop offset="55%" stopColor="#949BA4" />
        <stop offset="100%" stopColor="#5F6670" />
      </linearGradient>

      {/* Primary target muscle highlight (terracotta coral matching uploaded image) */}
      <linearGradient id="mPrimary" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={primaryLight} />
        <stop offset="55%" stopColor={primaryMid} />
        <stop offset="100%" stopColor={primaryDark} />
      </linearGradient>

      {/* Secondary muscle highlight (soft taupe/brown matching triceps in uploaded image) */}
      <linearGradient id="mSecondary" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#D7B7AC" />
        <stop offset="55%" stopColor="#B38D7F" />
        <stop offset="100%" stopColor="#826053" />
      </linearGradient>

      {/* Head / hands / feet monochrome skin */}
      <linearGradient id="skinMono" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F0F1F3" />
        <stop offset="60%" stopColor="#CFD4DA" />
        <stop offset="100%" stopColor="#9AA1AA" />
      </linearGradient>

      {/* Hair & shorts */}
      <linearGradient id="hairDark" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#46494E" />
        <stop offset="100%" stopColor="#1D1F22" />
      </linearGradient>

      <linearGradient id="shortsDark" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#3B3E44" />
        <stop offset="50%" stopColor="#26282C" />
        <stop offset="100%" stopColor="#16171A" />
      </linearGradient>

      {/* Equipment: Bench, iron plates, brushed steel */}
      <linearGradient id="benchPad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#40444B" />
        <stop offset="35%" stopColor="#25282D" />
        <stop offset="100%" stopColor="#131518" />
      </linearGradient>

      <linearGradient id="metalFrame" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#E6E9ED" />
        <stop offset="50%" stopColor="#B8BEC6" />
        <stop offset="100%" stopColor="#818891" />
      </linearGradient>

      <linearGradient id="ironPlate" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#484C54" />
        <stop offset="45%" stopColor="#23262B" />
        <stop offset="100%" stopColor="#101215" />
      </linearGradient>

      {/* Muscle fiber striation patterns */}
      <pattern id="fibersH" width="12" height="5" patternUnits="userSpaceOnUse">
        <path d="M0 2.5 Q6 1.5 12 2.5" stroke="rgba(40,42,46,0.16)" strokeWidth="0.65" fill="none" />
      </pattern>

      <pattern id="fibersDiag" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-28)">
        <line x1="0" y1="0" x2="0" y2="8" stroke="rgba(40,42,46,0.15)" strokeWidth="0.65" />
      </pattern>

      <pattern id="fibersVert" width="5" height="10" patternUnits="userSpaceOnUse">
        <path d="M2.5 0 Q1.8 5 2.5 10" stroke="rgba(40,42,46,0.16)" strokeWidth="0.65" fill="none" />
      </pattern>

      <pattern id="fibersPrimary" width="8" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(14)">
        <path d="M0 3 Q4 2 8 3" stroke="rgba(120,38,18,0.28)" strokeWidth="0.7" fill="none" />
      </pattern>

      {/* Soft studio drop shadow */}
      <filter id="softShadow" x="-15%" y="-15%" width="130%" height="140%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
        <feOffset dx="0" dy="3" />
        <feComponentTransfer>
          <feFuncA type="linear" slope="0.14" />
        </feComponentTransfer>
        <feMerge>
          <feMergeNode />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>

      {/* Peak contraction warm coral aura */}
      <filter id="coralGlow" x="-35%" y="-35%" width="170%" height="170%">
        <feGaussianBlur stdDeviation={1.8 + peakGlow * 3.5} result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
  );
};

/** Helper to draw a sculpted anatomical limb segment between two points with rounded muscle belly. */
export const MuscleLimb: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  w1: number;
  w2: number;
  fill?: string;
  pattern?: string;
  stroke?: string;
  bulge?: number;
}> = ({ x1, y1, x2, y2, w1, w2, fill = 'url(#mGray)', pattern = 'url(#fibersVert)', stroke = '#4B5058', bulge = 1.15 }) => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;

  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const wm = ((w1 + w2) / 2) * bulge;

  const p1x = x1 + nx * (w1 / 2);
  const p1y = y1 + ny * (w1 / 2);
  const p2x = x2 + nx * (w2 / 2);
  const p2y = y2 + ny * (w2 / 2);
  const p3x = x2 - nx * (w2 / 2);
  const p3y = y2 - ny * (w2 / 2);
  const p4x = x1 - nx * (w1 / 2);
  const p4y = y1 - ny * (w1 / 2);

  const c1x = mx + nx * (wm / 2);
  const c1y = my + ny * (wm / 2);
  const c2x = mx - nx * (wm / 2);
  const c2y = my - ny * (wm / 2);

  const d = `M ${p1x} ${p1y} Q ${c1x} ${c1y} ${p2x} ${p2y} A ${w2 / 2} ${w2 / 2} 0 0 1 ${p3x} ${p3y} Q ${c2x} ${c2y} ${p4x} ${p4y} A ${w1 / 2} ${w1 / 2} 0 0 1 ${p1x} ${p1y} Z`;

  return (
    <g>
      <path d={d} fill={fill} stroke={stroke} strokeWidth="0.95" strokeLinejoin="round" />
      <path d={d} fill={pattern} opacity={0.85} pointerEvents="none" />
      {/* Subtle central muscle tendon line */}
      <line
        x1={x1 + dx * 0.14}
        y1={y1 + dy * 0.14}
        x2={x2 - dx * 0.14}
        y2={y2 - dy * 0.14}
        stroke="rgba(45,48,54,0.22)"
        strokeWidth="0.7"
        strokeLinecap="round"
      />
    </g>
  );
};

/** Heavy matte black rubber dumbbell (side or front profile) */
export const DumbbellSide: React.FC<{ cx: number; cy: number; angle?: number; scale?: number }> = ({
  cx,
  cy,
  angle = 0,
  scale = 1,
}) => (
  <g transform={`translate(${cx}, ${cy}) rotate(${angle}) scale(${scale})`} filter="url(#softShadow)">
    {/* Handle */}
    <rect x="-18" y="-3" width="36" height="6" rx="2.5" fill="url(#metalFrame)" stroke="#23262B" strokeWidth="0.8" />
    {/* Left plates */}
    <rect x="-24" y="-17" width="8" height="34" rx="2.5" fill="url(#ironPlate)" />
    <rect x="-29" y="-12.5" width="5.5" height="25" rx="2" fill="url(#ironPlate)" />
    {/* Right plates */}
    <rect x="16" y="-17" width="8" height="34" rx="2.5" fill="url(#ironPlate)" />
    <rect x="23.5" y="-12.5" width="5.5" height="25" rx="2" fill="url(#ironPlate)" />
    {/* Gloss edge */}
    <line x1="-22" y1="-14" x2="-22" y2="14" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
    <line x1="18" y1="-14" x2="18" y2="14" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
  </g>
);

/** End-on circular dumbbell plate (used in bench/fly/pullover views) */
export const DumbbellEnd: React.FC<{ cx: number; cy: number; r?: number; angle?: number }> = ({
  cx,
  cy,
  r = 16,
  angle = 0,
}) => (
  <g transform={`translate(${cx}, ${cy}) rotate(${angle})`} filter="url(#softShadow)">
    <circle r={r} fill="url(#ironPlate)" stroke="#111316" strokeWidth="1" />
    <circle r={r * 0.68} fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
    <circle r={r * 0.42} fill="#2A2D33" stroke="#15171A" strokeWidth="0.8" />
    <circle r={r * 0.19} fill="url(#metalFrame)" />
  </g>
);

/** Clean anatomical head silhouette with short dark hair & crisp jawline */
export const HeadSide: React.FC<{ cx: number; cy: number; angle?: number; facing?: 1 | -1 }> = ({
  cx,
  cy,
  angle = 0,
  facing = 1,
}) => (
  <g transform={`translate(${cx}, ${cy}) rotate(${angle}) scale(${facing}, 1)`}>
    {/* Skull & face */}
    <path
      d="M-12 -14 C-13 -22 -4 -26 6 -23 C14 -20 17 -11 16 -3 L19 3 C19.5 5 17 7 16 7.5 L15.5 11.5 C15 14 12.5 16.5 8 17 C3 17.5 -2 15.5 -6 12 C-11 8 -13 0 -12 -14 Z"
      fill="url(#skinMono)"
      stroke="#5A606A"
      strokeWidth="0.9"
    />
    {/* Crisp jawline shadow */}
    <path d="M13 13 C9 15.8 3 15.5 -2 12" fill="none" stroke="#68707A" strokeWidth="1" strokeLinecap="round" />
    {/* Short dark athletic hair */}
    <path
      d="M-12.5 -7 C-14 -17 -6 -25 5 -23 C12 -21 15 -16 14.5 -11 C11 -13 7 -15 2 -14 C-3 -13 -5 -8 -7 -4 C-9 -4 -11.5 -5 -12.5 -7 Z"
      fill="url(#hairDark)"
    />
    {/* Subtle ear */}
    <path d="M-3.5 -2 C-6 -2 -6.5 4.5 -3.5 5" fill="none" stroke="#6B727C" strokeWidth="0.9" />
  </g>
);

export const HeadFront: React.FC<{ cx: number; cy: number; scale?: number }> = ({ cx, cy, scale = 1 }) => (
  <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
    <path
      d="M-14 -10 C-14 -22 14 -22 14 -10 L13.5 4 C13 13 6 19 0 19 C-6 19 -13 13 -13.5 4 Z"
      fill="url(#skinMono)"
      stroke="#5A606A"
      strokeWidth="0.9"
    />
    {/* Hair */}
    <path
      d="M-14 -8 C-15 -22 15 -22 14 -8 C12 -12 6 -15 0 -15 C-6 -15 -12 -12 -14 -8 Z"
      fill="url(#hairDark)"
    />
    {/* Clean subtle facial structure lines (no creepy cartoon eyes) */}
    <path d="M-6 0 L-3 -0.5 M6 0 L3 -0.5" stroke="#7A818B" strokeWidth="1" strokeLinecap="round" />
    <path d="M0 0 L0 6.5 L-1.5 7.5" stroke="#858C96" strokeWidth="0.7" fill="none" strokeLinecap="round" />
    <path d="M-4 11.5 Q0 13 4 11.5" stroke="#727984" strokeWidth="0.85" fill="none" strokeLinecap="round" />
  </g>
);
