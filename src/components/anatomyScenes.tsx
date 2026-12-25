import React from 'react';
import type { AnimationId } from '../types';
import {
  DumbbellEnd,
  DumbbellSide,
  HeadFront,
  HeadSide,
  MuscleLimb,
} from './anatomyDefs';

/** Linear interpolation helper */
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

interface SceneProps {
  /** 0 = start / stretched / lowered, 1 = peak contraction / top / squeezed */
  p: number;
  /** Subtle secondary motion oscillator (e.g. walking cycle) */
  cycle: number;
}

/* -------------------------------------------------------------------------- */
/* 1. DUMBBELL PULLOVER (Matches user's attached reference pose!)             */
/* -------------------------------------------------------------------------- */
const DumbbellPulloverScene: React.FC<SceneProps> = ({ p }) => {
  // Arm angle: p=0 stretched behind head (-42° from horiz), p=1 directly above chest (78°)
  const shoulderX = 248;
  const shoulderY = 172;
  const armAngleDeg = lerp(212, 86, p); // in screen coords where 0=+X, 90=+Y(down) -> flip to negative Y
  const rad = (-armAngleDeg * Math.PI) / 180;
  // Let's keep arm angles intuitive: behind head = right-up (~ -18°), over chest = left-up (~ -105°)
  const actualRad = ((lerp(-18, -108, p)) * Math.PI) / 180;
  const elbowX = shoulderX + Math.cos(actualRad) * 58;
  const elbowY = shoulderY + Math.sin(actualRad) * 58;
  const handRad = ((lerp(-10, -96, p)) * Math.PI) / 180;
  const handX = elbowX + Math.cos(handRad) * 54;
  const handY = elbowY + Math.sin(handRad) * 54;
  void rad;

  const pecScaleY = lerp(0.92, 1.08, p);
  const glow = p > 0.65 ? 'url(#coralGlow)' : undefined;

  return (
    <g>
      {/* Floor line */}
      <line x1="28" y1="268" x2="372" y2="268" stroke="#E2E5EA" strokeWidth="1.5" />

      {/* Bench legs (clean metallic struts) */}
      <polygon points="105,196 122,196 112,268 95,268" fill="url(#metalFrame)" stroke="#68707A" strokeWidth="0.9" />
      <polygon points="274,196 291,196 301,268 284,268" fill="url(#metalFrame)" stroke="#68707A" strokeWidth="0.9" />
      {/* Bench base bar */}
      <rect x="88" y="263" width="38" height="5" rx="2" fill="#2A2D32" />
      <rect x="274" y="263" width="38" height="5" rx="2" fill="#2A2D32" />
      {/* Flat padded bench */}
      <rect x="82" y="182" width="218" height="17" rx="5" fill="url(#benchPad)" filter="url(#softShadow)" />

      {/* Far leg (subtle depth) */}
      <MuscleLimb x1={134} y1={174} x2={82} y2={198} w1={24} w2={17} fill="url(#mGrayDeep)" />
      <MuscleLimb x1={82} y1={198} x2={68} y2={260} w1={16} w2={11} fill="url(#mGrayDeep)" />

      {/* Near leg planted firmly on floor */}
      <MuscleLimb x1={138} y1={172} x2={86} y2={182} w1={28} w2={20} fill="url(#mGray)" pattern="url(#fibersH)" />
      <MuscleLimb x1={86} y1={182} x2={72} y2={259} w1={19} w2={12} fill="url(#mGray)" />
      {/* Foot */}
      <path d="M58 266 L80 266 L76 254 L65 258 Z" fill="url(#skinMono)" stroke="#5A606A" strokeWidth="0.9" />

      {/* Torso lying flat on bench */}
      <path
        d="M126 164 C145 148 212 146 258 156 L266 180 L124 182 Z"
        fill="url(#mGray)"
        stroke="#4B5058"
        strokeWidth="0.95"
      />
      <path d="M126 164 C145 148 212 146 258 156 L266 180 L124 182 Z" fill="url(#fibersH)" />

      {/* Athletic shorts */}
      <path d="M122 158 C134 152 156 152 164 158 L164 183 L122 183 Z" fill="url(#shortsDark)" />

      {/* Secondary Lat / Serratus highlight (muted taupe under armpit) */}
      <path
        d="M210 156 C228 154 244 162 248 175 C232 178 212 176 206 168 Z"
        fill="url(#mSecondary)"
        stroke="#6B4D42"
        strokeWidth="0.8"
      />

      {/* Primary Chest (Pectoralis Major) — highlighted coral matching user's image! */}
      <g transform={`translate(232, 162) scale(1, ${pecScaleY}) translate(-232, -162)`} filter={glow}>
        <path
          d="M206 150 C228 144 252 148 259 162 C254 174 231 174 209 168 C203 163 202 155 206 150 Z"
          fill="url(#mPrimary)"
          stroke="#8F3B22"
          strokeWidth="0.95"
        />
        <path
          d="M206 150 C228 144 252 148 259 162 C254 174 231 174 209 168 C203 163 202 155 206 150 Z"
          fill="url(#fibersPrimary)"
        />
      </g>

      {/* Head resting on bench end */}
      <HeadSide cx={280} cy={165} angle={-82} facing={1} />

      {/* Far arm ghost behind */}
      <MuscleLimb x1={shoulderX + 6} y1={shoulderY - 4} x2={elbowX + 8} y2={elbowY - 3} w1={17} w2={13} fill="url(#mSecondary)" />
      <MuscleLimb x1={elbowX + 8} y1={elbowY - 3} x2={handX + 6} y2={handY - 2} w1={13} w2={9.5} fill="url(#mGrayDeep)" />

      {/* Near arm: Triceps softly highlighted taupe (secondary) */}
      <MuscleLimb x1={shoulderX} y1={shoulderY} x2={elbowX} y2={elbowY} w1={21} w2={15} fill="url(#mSecondary)" />
      <MuscleLimb x1={elbowX} y1={elbowY} x2={handX} y2={handY} w1={15} w2={10.5} fill="url(#mGray)" />

      {/* Heavy Dumbbell cupped by both palms */}
      <g transform={`translate(${handX}, ${handY}) rotate(${lerp(22, -62, p)})`}>
        <rect x="-5" y="-22" width="10" height="44" rx="3" fill="url(#metalFrame)" stroke="#222" strokeWidth="0.8" />
        {/* Top heavy plate stack */}
        <rect x="-24" y="-28" width="48" height="9" rx="3" fill="url(#ironPlate)" />
        <rect x="-18" y="-34" width="36" height="7" rx="2.5" fill="url(#ironPlate)" />
        {/* Bottom heavy plate stack */}
        <rect x="-24" y="19" width="48" height="9" rx="3" fill="url(#ironPlate)" />
        <rect x="-18" y="27" width="36" height="7" rx="2.5" fill="url(#ironPlate)" />
        {/* Hands cupping under top plate */}
        <path d="M-11 -16 C-11 -11 11 -11 11 -16 L9 -8 L-9 -8 Z" fill="url(#skinMono)" stroke="#555" strokeWidth="0.8" />
      </g>

      {/* Subtle arc guide line showing pullover sweep path */}
      <path
        d="M 332 134 A 110 110 0 0 0 218 68"
        fill="none"
        stroke="rgba(220,107,74,0.32)"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
    </g>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. INCLINE DUMBBELL PRESS                                                  */
/* -------------------------------------------------------------------------- */
const InclineDbPressScene: React.FC<SceneProps> = ({ p }) => {
  // Bench inclined at ~32 degrees up to the right
  const shoulderX = 212;
  const shoulderY = 140;
  const elbowX = lerp(234, 210, p);
  const elbowY = lerp(172, 108, p);
  const handX = lerp(206, 198, p);
  const handY = lerp(132, 62, p);

  const glow = p > 0.65 ? 'url(#coralGlow)' : undefined;

  return (
    <g>
      <line x1="28" y1="268" x2="372" y2="268" stroke="#E2E5EA" strokeWidth="1.5" />

      {/* Bench support frame */}
      <polygon points="145,212 162,212 152,268 135,268" fill="url(#metalFrame)" stroke="#68707A" strokeWidth="0.9" />
      <polygon points="240,180 256,180 278,268 262,268" fill="url(#metalFrame)" stroke="#68707A" strokeWidth="0.9" />
      <line x1="126" y1="265" x2="294" y2="265" stroke="#22252A" strokeWidth="4" strokeLinecap="round" />

      {/* Seat pad + 32° incline back pad */}
      <rect x="120" y="203" width="60" height="14" rx="4" fill="url(#benchPad)" />
      <g transform="translate(172, 208) rotate(-36)">
        <rect x="0" y="-12" width="118" height="15" rx="4.5" fill="url(#benchPad)" filter="url(#softShadow)" />
      </g>

      {/* Legs planted on floor */}
      <MuscleLimb x1={152} y1={194} x2={98} y2={208} w1={26} w2={19} fill="url(#mGray)" />
      <MuscleLimb x1={98} y1={208} x2={86} y2={260} w1={18} w2={11} fill="url(#mGray)" />
      <path d="M72 266 L94 266 L89 255 L78 258 Z" fill="url(#skinMono)" stroke="#5A606A" strokeWidth="0.9" />

      {/* Inclined torso */}
      <g transform="translate(162, 194) rotate(-36)">
        <rect x="-12" y="-34" width="38" height="34" rx="8" fill="url(#shortsDark)" />
        <path d="M18 -34 C46 -40 82 -38 96 -28 L94 -3 L18 -3 Z" fill="url(#mGray)" stroke="#4B5058" strokeWidth="0.9" />
        <path d="M18 -34 C46 -40 82 -38 96 -28 L94 -3 L18 -3 Z" fill="url(#fibersH)" />

        {/* Upper Chest Highlight (Primary Coral) */}
        <g filter={glow}>
          <path
            d="M48 -38 C72 -41 90 -36 94 -22 C88 -12 66 -12 46 -18 C43 -25 43 -32 48 -38 Z"
            fill="url(#mPrimary)"
            stroke="#8F3B22"
            strokeWidth="0.95"
          />
          <path
            d="M48 -38 C72 -41 90 -36 94 -22 C88 -12 66 -12 46 -18 C43 -25 43 -32 48 -38 Z"
            fill="url(#fibersPrimary)"
          />
        </g>
        {/* Front Delt Secondary */}
        <ellipse cx="90" cy="-26" rx="11" ry="9" fill="url(#mSecondary)" stroke="#6B4D42" strokeWidth="0.8" />
      </g>

      {/* Head */}
      <HeadSide cx={256} cy={112} angle={-34} facing={-1} />

      {/* Far arm */}
      <MuscleLimb x1={shoulderX - 10} y1={shoulderY - 8} x2={elbowX - 12} y2={elbowY - 4} w1={16} w2={12} fill="url(#mSecondary)" />
      <MuscleLimb x1={elbowX - 12} y1={elbowY - 4} x2={handX - 8} y2={handY - 4} w1={12} w2={9} fill="url(#mGrayDeep)" />
      <DumbbellEnd cx={handX - 8} cy={handY - 4} r={13} />

      {/* Near pressing arm */}
      <MuscleLimb x1={shoulderX} y1={shoulderY} x2={elbowX} y2={elbowY} w1={20} w2={14.5} fill="url(#mSecondary)" />
      <MuscleLimb x1={elbowX} y1={elbowY} x2={handX} y2={handY} w1={14.5} w2={10} fill="url(#mGray)" />
      <DumbbellEnd cx={handX} cy={handY} r={16} />

      {/* Vertical press guide */}
      <line x1="202" y1="54" x2="202" y2="146" stroke="rgba(220,107,74,0.34)" strokeWidth="1.5" strokeDasharray="4 4" />
    </g>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. FLAT DUMBBELL BENCH PRESS                                               */
/* -------------------------------------------------------------------------- */
const FlatDbPressScene: React.FC<SceneProps> = ({ p }) => {
  const shoulderX = 236;
  const shoulderY = 166;
  const elbowX = lerp(248, 224, p);
  const elbowY = lerp(206, 128, p);
  const handX = lerp(228, 218, p);
  const handY = lerp(146, 72, p);
  const glow = p > 0.65 ? 'url(#coralGlow)' : undefined;

  return (
    <g>
      <line x1="28" y1="268" x2="372" y2="268" stroke="#E2E5EA" strokeWidth="1.5" />

      {/* Bench */}
      <polygon points="105,196 122,196 112,268 95,268" fill="url(#metalFrame)" stroke="#68707A" strokeWidth="0.9" />
      <polygon points="274,196 291,196 301,268 284,268" fill="url(#metalFrame)" stroke="#68707A" strokeWidth="0.9" />
      <rect x="82" y="182" width="218" height="17" rx="5" fill="url(#benchPad)" filter="url(#softShadow)" />

      {/* Planted legs */}
      <MuscleLimb x1={134} y1={174} x2={82} y2={198} w1={24} w2={17} fill="url(#mGrayDeep)" />
      <MuscleLimb x1={82} y1={198} x2={68} y2={260} w1={16} w2={11} fill="url(#mGrayDeep)" />
      <MuscleLimb x1={138} y1={172} x2={86} y2={182} w1={28} w2={20} fill="url(#mGray)" />
      <MuscleLimb x1={86} y1={182} x2={72} y2={259} w1={19} w2={12} fill="url(#mGray)" />
      <path d="M58 266 L80 266 L76 254 L65 258 Z" fill="url(#skinMono)" stroke="#5A606A" strokeWidth="0.9" />

      {/* Torso */}
      <path d="M126 164 C145 146 212 145 258 156 L266 180 L124 182 Z" fill="url(#mGray)" stroke="#4B5058" strokeWidth="0.95" />
      <path d="M122 158 C134 152 156 152 164 158 L164 183 L122 183 Z" fill="url(#shortsDark)" />

      {/* Full Pectoralis Highlight */}
      <g filter={glow}>
        <path
          d="M198 148 C226 142 252 146 258 160 C252 175 224 176 202 169 C194 164 194 153 198 148 Z"
          fill="url(#mPrimary)"
          stroke="#8F3B22"
          strokeWidth="0.95"
        />
        <path
          d="M198 148 C226 142 252 146 258 160 C252 175 224 176 202 169 C194 164 194 153 198 148 Z"
          fill="url(#fibersPrimary)"
        />
      </g>

      <HeadSide cx={280} cy={165} angle={-82} facing={1} />

      {/* Far arm & bell */}
      <MuscleLimb x1={shoulderX - 10} y1={shoulderY - 12} x2={elbowX - 10} y2={elbowY - 10} w1={17} w2={12} fill="url(#mSecondary)" />
      <MuscleLimb x1={elbowX - 10} y1={elbowY - 10} x2={handX - 8} y2={handY - 6} w1={12} w2={9} fill="url(#mGrayDeep)" />
      <DumbbellEnd cx={handX - 8} cy={handY - 6} r={14} />

      {/* Near arm & bell */}
      <MuscleLimb x1={shoulderX} y1={shoulderY} x2={elbowX} y2={elbowY} w1={21} w2={15} fill="url(#mSecondary)" />
      <MuscleLimb x1={elbowX} y1={elbowY} x2={handX} y2={handY} w1={15} w2={10.5} fill="url(#mGray)" />
      <DumbbellEnd cx={handX} cy={handY} r={17} />

      <line x1="222" y1="62" x2="222" y2="152" stroke="rgba(220,107,74,0.34)" strokeWidth="1.5" strokeDasharray="4 4" />
    </g>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. CABLE CHEST FLY (Front view hugging motion)                             */
/* -------------------------------------------------------------------------- */
const CableChestFlyScene: React.FC<SceneProps> = ({ p }) => {
  const lxElbow = lerp(110, 166, p);
  const rxElbow = lerp(290, 234, p);
  const yElbow = lerp(126, 146, p);

  const lxHand = lerp(80, 190, p);
  const rxHand = lerp(320, 210, p);
  const yHand = lerp(122, 140, p);

  const glow = p > 0.65 ? 'url(#coralGlow)' : undefined;

  return (
    <g>
      <line x1="28" y1="268" x2="372" y2="268" stroke="#E2E5EA" strokeWidth="1.5" />

      {/* Dual cable tower posts in subtle grey */}
      <rect x="34" y="42" width="12" height="226" rx="3" fill="url(#metalFrame)" stroke="#8B929C" strokeWidth="0.9" />
      <rect x="354" y="42" width="12" height="226" rx="3" fill="url(#metalFrame)" stroke="#8B929C" strokeWidth="0.9" />

      {/* Tensioned cables */}
      <line x1="46" y1="86" x2={lxHand} y2={yHand} stroke="#525760" strokeWidth="2" />
      <line x1="354" y1="86" x2={rxHand} y2={yHand} stroke="#525760" strokeWidth="2" />

      {/* Legs staggered front stance */}
      <MuscleLimb x1={182} y1={188} x2={168} y2={260} w1={24} w2={14} fill="url(#mGrayDeep)" />
      <MuscleLimb x1={218} y1={188} x2={232} y2={260} w1={25} w2={14} fill="url(#mGray)" />
      <path d="M156 266 L176 266 L174 256 L162 256 Z" fill="url(#skinMono)" stroke="#5A606A" strokeWidth="0.8" />
      <path d="M224 266 L244 266 L238 256 L226 256 Z" fill="url(#skinMono)" stroke="#5A606A" strokeWidth="0.8" />

      {/* Shorts */}
      <path d="M170 168 L230 168 L234 202 L203 202 L200 186 L197 202 L166 202 Z" fill="url(#shortsDark)" />

      {/* Torso V-taper */}
      <path d="M152 104 L248 104 L230 172 L170 172 Z" fill="url(#mGray)" stroke="#4B5058" strokeWidth="0.95" />
      <path d="M152 104 L248 104 L230 172 L170 172 Z" fill="url(#fibersVert)" />

      {/* Sculpted greyscale 6-pack abs */}
      <g fill="url(#mGrayDeep)" stroke="#5A606A" strokeWidth="0.6" opacity={0.85}>
        <rect x="184" y="130" width="14" height="11" rx="3" />
        <rect x="202" y="130" width="14" height="11" rx="3" />
        <rect x="185" y="143" width="13" height="11" rx="3" />
        <rect x="202" y="143" width="13" height="11" rx="3" />
        <rect x="186" y="156" width="12" height="10" rx="3" />
        <rect x="202" y="156" width="12" height="10" rx="3" />
      </g>

      {/* Primary Chest Pec Pair (squeeze closer together at p=1!) */}
      <g filter={glow}>
        <path
          d={`M160 104 L${lerp(197, 199, p)} 106 L${lerp(197, 199, p)} 126 C182 132 164 128 158 118 Z`}
          fill="url(#mPrimary)"
          stroke="#8F3B22"
          strokeWidth="0.9"
        />
        <path
          d={`M240 104 L${lerp(203, 201, p)} 106 L${lerp(203, 201, p)} 126 C218 132 236 128 242 118 Z`}
          fill="url(#mPrimary)"
          stroke="#8F3B22"
          strokeWidth="0.9"
        />
      </g>

      {/* Front Delts Secondary */}
      <circle cx="150" cy="108" r="12" fill="url(#mSecondary)" stroke="#6B4D42" strokeWidth="0.8" />
      <circle cx="250" cy="108" r="12" fill="url(#mSecondary)" stroke="#6B4D42" strokeWidth="0.8" />

      {/* Neck & Head */}
      <rect x="191" y="88" width="18" height="18" fill="url(#mGray)" />
      <HeadFront cx={200} cy={70} />

      {/* Arms sweeping in hugging arc */}
      <MuscleLimb x1={150} y1={108} x2={lxElbow} y2={yElbow} w1={19} w2={14} fill="url(#mSecondary)" />
      <MuscleLimb x1={lxElbow} y1={yElbow} x2={lxHand} y2={yHand} w1={14} w2={10} fill="url(#mGray)" />
      <MuscleLimb x1={250} y1={108} x2={rxElbow} y2={yElbow} w1={19} w2={14} fill="url(#mSecondary)" />
      <MuscleLimb x1={rxElbow} y1={yElbow} x2={rxHand} y2={yHand} w1={14} w2={10} fill="url(#mGray)" />

      {/* Cable D-handles */}
      <circle cx={lxHand} cy={yHand} r="6.5" fill="#23262B" stroke="#E5E7EB" strokeWidth="1" />
      <circle cx={rxHand} cy={yHand} r="6.5" fill="#23262B" stroke="#E5E7EB" strokeWidth="1" />

      {/* Arc guides */}
      <path d="M 92 122 Q 145 156 188 140" fill="none" stroke="rgba(220,107,74,0.3)" strokeWidth="1.5" strokeDasharray="4 4" />
      <path d="M 308 122 Q 255 156 212 140" fill="none" stroke="rgba(220,107,74,0.3)" strokeWidth="1.5" strokeDasharray="4 4" />
    </g>
  );
};

/* -------------------------------------------------------------------------- */
/* 5. TEMPO PUSH-UPS (Side view)                                              */
/* -------------------------------------------------------------------------- */
const PushupSlowScene: React.FC<SceneProps> = ({ p }) => {
  // p=0 bottom hover near floor, p=1 top lockout
  const shoulderY = lerp(218, 174, p);
  const hipY = lerp(230, 198, p);
  const glow = p > 0.6 ? 'url(#coralGlow)' : undefined;

  return (
    <g>
      <line x1="28" y1="264" x2="372" y2="264" stroke="#CBD2D9" strokeWidth="2" />

      {/* Feet pivot */}
      <path d="M68 263 L84 263 L82 246 L72 252 Z" fill="url(#skinMono)" stroke="#5A606A" strokeWidth="0.9" />

      {/* Legs */}
      <MuscleLimb x1={82} y1={248} x2={166} y2={hipY} w1={15} w2={26} fill="url(#mGray)" />

      {/* Shorts */}
      <path d={`M156 ${hipY - 12} L190 ${hipY - 14} L190 ${hipY + 12} L156 ${hipY + 10} Z`} fill="url(#shortsDark)" />

      {/* Rigid plank torso */}
      <MuscleLimb x1={182} y1={hipY - 2} x2={264} y2={shoulderY + 2} w1={26} w2={32} fill="url(#mGray)" />

      {/* Chest primary highlight */}
      <g filter={glow}>
        <ellipse
          cx={256}
          cy={shoulderY + 10}
          rx={18}
          ry={11}
          transform={`rotate(${lerp(-14, -22, p)} 256 ${shoulderY + 10})`}
          fill="url(#mPrimary)"
          stroke="#8F3B22"
          strokeWidth="0.9"
        />
      </g>

      {/* Head */}
      <HeadSide cx={292} cy={shoulderY - 4} angle={18} facing={1} />

      {/* Arm flexing */}
      <MuscleLimb x1={262} y1={shoulderY} x2={lerp(236, 260, p)} y2={lerp(218, 214, p)} w1={19} w2={14} fill="url(#mSecondary)" />
      <MuscleLimb x1={lerp(236, 260, p)} y1={lerp(218, 214, p)} x2={264} y2={259} w1={14} w2={10} fill="url(#mGray)" />
      {/* Hand flat on floor */}
      <rect x="256" y="256" width="22" height="7" rx="3" fill="url(#skinMono)" stroke="#5A606A" strokeWidth="0.9" />
    </g>
  );
};

/* -------------------------------------------------------------------------- */
/* 6. HANGING LEG RAISE (Matches generated hanging-leg-raise.jpg pose!)       */
/* -------------------------------------------------------------------------- */
const HangingLegRaiseScene: React.FC<SceneProps> = ({ p }) => {
  // Legs swing smoothly from hanging straight down to curled up past 90°
  const hipX = lerp(200, 192, p);
  const hipY = lerp(170, 162, p);
  const thighAngle = lerp(90, -14, p); // degrees down (90) -> up-right (-14)
  const rad = (thighAngle * Math.PI) / 180;
  const kneeX = hipX + Math.cos(rad) * 52;
  const kneeY = hipY + Math.sin(rad) * 52;
  const shinAngle = lerp(94, 4, p);
  const sRad = (shinAngle * Math.PI) / 180;
  const ankleX = kneeX + Math.cos(sRad) * 48;
  const ankleY = kneeY + Math.sin(sRad) * 48;
  const glow = p > 0.65 ? 'url(#coralGlow)' : undefined;

  return (
    <g>
      {/* Overhead matte black pull-up bar */}
      <line x1="88" y1="36" x2="312" y2="36" stroke="#1E2024" strokeWidth="8" strokeLinecap="round" />
      <line x1="94" y1="34" x2="306" y2="34" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />

      {/* Arms gripping bar (forearms secondary taupe) */}
      <MuscleLimb x1={188} y1={104} x2={164} y2={70} w1={18} w2={14} fill="url(#mGray)" />
      <MuscleLimb x1={164} y1={70} x2={166} y2={36} w1={14} w2={11} fill="url(#mSecondary)" />
      <MuscleLimb x1={212} y1={104} x2={236} y2={70} w1={18} w2={14} fill="url(#mGray)" />
      <MuscleLimb x1={236} y1={70} x2={234} y2={36} w1={14} w2={11} fill="url(#mSecondary)" />

      {/* Head */}
      <HeadSide cx={196} cy={78} facing={1} />

      {/* Torso curling slightly forward at pelvis */}
      <path
        d={`M184 96 L214 96 L${hipX + 18} ${hipY + 4} L${hipX - 16} ${hipY + 4} Z`}
        fill="url(#mGray)"
        stroke="#4B5058"
        strokeWidth="0.95"
      />
      {/* Chest greyscale */}
      <path d="M184 98 Q200 112 214 98 L214 114 Q200 120 184 114 Z" fill="url(#mGrayDeep)" opacity={0.8} />

      {/* 6-PACK RECTUS ABDOMINIS — Primary Terracotta Highlight! */}
      <g filter={glow}>
        {[0, 1, 2].map((row) => {
          const yOff = 118 + row * 14 - p * (row * 2.4);
          const xShift = p * row * -1.8;
          return (
            <g key={row}>
              <rect
                x={186 + xShift}
                y={yOff}
                width="12"
                height="11.5"
                rx="3"
                fill="url(#mPrimary)"
                stroke="#8F3B22"
                strokeWidth="0.85"
              />
              <rect
                x={201 + xShift}
                y={yOff}
                width="12"
                height="11.5"
                rx="3"
                fill="url(#mPrimary)"
                stroke="#8F3B22"
                strokeWidth="0.85"
              />
            </g>
          );
        })}
      </g>

      {/* Athletic shorts */}
      <path
        d={`M${hipX - 18} ${hipY - 4} L${hipX + 20} ${hipY - 4} L${hipX + 22} ${hipY + 18} L${hipX - 16} ${hipY + 18} Z`}
        fill="url(#shortsDark)"
      />

      {/* Legs curling up */}
      <MuscleLimb x1={hipX - 2} y1={hipY + 4} x2={kneeX - 2} y2={kneeY + 3} w1={24} w2={17} fill="url(#mGrayDeep)" />
      <MuscleLimb x1={kneeX - 2} y1={kneeY + 3} x2={ankleX - 2} y2={ankleY + 2} w1={17} w2={11} fill="url(#mGrayDeep)" />

      <MuscleLimb x1={hipX + 4} y1={hipY + 6} x2={kneeX + 4} y2={kneeY + 5} w1={26} w2={18} fill="url(#mGray)" />
      <MuscleLimb x1={kneeX + 4} y1={kneeY + 5} x2={ankleX + 4} y2={ankleY + 4} w1={18} w2={11.5} fill="url(#mGray)" />

      {/* Motion arc hint */}
      <path d="M 224 252 A 95 95 0 0 0 286 154" fill="none" stroke="rgba(220,107,74,0.3)" strokeWidth="1.5" strokeDasharray="4 4" />
    </g>
  );
};

/* -------------------------------------------------------------------------- */
/* 7. KNEELING CABLE CRUNCH                                                   */
/* -------------------------------------------------------------------------- */
const CableCrunchScene: React.FC<SceneProps> = ({ p }) => {
  // Torso bends smoothly from upright (~ -75°) to curled down (~ -12°)
  const hipX = 216;
  const hipY = 198;
  const torsoDeg = lerp(-76, -14, p);
  const rad = (torsoDeg * Math.PI) / 180;
  const shoulderX = hipX + Math.cos(rad) * 66;
  const shoulderY = hipY + Math.sin(rad) * 66;
  const glow = p > 0.65 ? 'url(#coralGlow)' : undefined;

  return (
    <g>
      <line x1="28" y1="264" x2="372" y2="264" stroke="#CBD2D9" strokeWidth="1.8" />
      {/* Floor mat */}
      <rect x="130" y="256" width="128" height="8" rx="3" fill="#2A2D33" />

      {/* Cable tower behind/left */}
      <rect x="52" y="28" width="14" height="236" rx="3" fill="url(#metalFrame)" stroke="#8B929C" strokeWidth="0.9" />
      {/* Cable rope going to hands behind head */}
      <line x1="66" y1="54" x2={shoulderX - 4} y2={shoulderY - 12} stroke="#363A42" strokeWidth="2.5" />

      {/* Kneeling legs */}
      <MuscleLimb x1={164} y1={250} x2={228} y2={252} w1={15} w2={19} fill="url(#mGray)" />
      <MuscleLimb x1={226} y1={250} x2={hipX} y2={hipY} w1={21} w2={26} fill="url(#mGray)" />
      <rect x={hipX - 18} y={hipY - 10} width="34" height="24" rx="8" fill="url(#shortsDark)" />

      {/* Torso curling */}
      <MuscleLimb x1={hipX} y1={hipY} x2={shoulderX} y2={shoulderY} w1={28} w2={32} fill="url(#mGray)" />

      {/* 6-pack Abs curled coral highlight */}
      <g filter={glow} transform={`translate(${(hipX + shoulderX) / 2}, ${(hipY + shoulderY) / 2}) rotate(${torsoDeg + 90})`}>
        <rect x="2" y="-20" width="13" height="38" rx="5" fill="url(#mPrimary)" stroke="#8F3B22" strokeWidth="0.9" />
        <line x1="2" y1="-8" x2="15" y2="-8" stroke="#8F3B22" strokeWidth="0.8" />
        <line x1="2" y1="5" x2="15" y2="5" stroke="#8F3B22" strokeWidth="0.8" />
      </g>

      {/* Head & hands holding rope at ears */}
      <HeadSide cx={shoulderX + Math.cos(rad) * 20} cy={shoulderY + Math.sin(rad) * 20} angle={torsoDeg + 85} facing={1} />
      <MuscleLimb x1={shoulderX} y1={shoulderY} x2={shoulderX + 8} y2={shoulderY + 24} w1={16} w2={12} fill="url(#mSecondary)" />
      <MuscleLimb x1={shoulderX + 8} y1={shoulderY + 24} x2={shoulderX + 2} y2={shoulderY - 8} w1={11} w2={9} fill="url(#mGray)" />
      <circle cx={shoulderX + 2} cy={shoulderY - 8} r="6" fill="#23262B" />

      <path d="M 248 118 A 70 70 0 0 1 294 186" fill="none" stroke="rgba(220,107,74,0.3)" strokeWidth="1.5" strokeDasharray="4 4" />
    </g>
  );
};

/* -------------------------------------------------------------------------- */
/* 8. AB WHEEL ROLLOUT                                                        */
/* -------------------------------------------------------------------------- */
const AbWheelRolloutScene: React.FC<SceneProps> = ({ p }) => {
  // p=0 kneeling tucked, p=1 extended forward
  const hipX = lerp(128, 166, p);
  const hipY = lerp(180, 214, p);
  const shoulderX = lerp(196, 260, p);
  const shoulderY = lerp(176, 206, p);
  const wheelX = lerp(218, 326, p);
  const wheelY = 248;
  const glow = p > 0.55 ? 'url(#coralGlow)' : undefined;

  return (
    <g>
      <line x1="28" y1="264" x2="372" y2="264" stroke="#CBD2D9" strokeWidth="1.8" />
      <rect x="64" y="256" width="106" height="8" rx="3" fill="#2A2D33" />

      {/* Kneeling legs */}
      <MuscleLimb x1={76} y1={250} x2={128} y2={250} w1={14} w2={19} fill="url(#mGray)" />
      <MuscleLimb x1={128} y1={250} x2={hipX} y2={hipY} w1={21} w2={26} fill="url(#mGray)" />
      <rect x={hipX - 16} y={hipY - 12} width="32" height="24" rx="8" fill="url(#shortsDark)" />

      {/* Torso */}
      <MuscleLimb x1={hipX} y1={hipY} x2={shoulderX} y2={shoulderY} w1={26} w2={30} fill="url(#mGray)" />

      {/* Abs primary along underside */}
      <g filter={glow}>
        <path
          d={`M${hipX + 10} ${hipY + 8} Q${(hipX + shoulderX) / 2} ${(hipY + shoulderY) / 2 + 16} ${shoulderX - 10} ${shoulderY + 8}`}
          fill="none"
          stroke="url(#mPrimary)"
          strokeWidth="12"
          strokeLinecap="round"
        />
      </g>

      <HeadSide cx={shoulderX + 20} cy={shoulderY - 12} angle={24} facing={1} />

      {/* Straight arms to ab wheel */}
      <MuscleLimb x1={shoulderX} y1={shoulderY} x2={wheelX} y2={wheelY} w1={17} w2={11} fill="url(#mSecondary)" />

      {/* Ab wheel */}
      <circle cx={wheelX} cy={wheelY} r="15" fill="url(#ironPlate)" stroke="#111" strokeWidth="1" filter="url(#softShadow)" />
      <circle cx={wheelX} cy={wheelY} r="8" fill="#525760" />
      <circle cx={wheelX} cy={wheelY} r="3.5" fill="#E5E7EB" />
    </g>
  );
};

/* -------------------------------------------------------------------------- */
/* 9. SIDE PLANK HIP DIP                                                      */
/* -------------------------------------------------------------------------- */
const SidePlankDipScene: React.FC<SceneProps> = ({ p }) => {
  // p=0 low hip dip close to mat, p=1 high arched oblique peak
  const hipY = lerp(234, 180, p);
  const shoulderY = lerp(200, 174, p);
  const glow = p > 0.65 ? 'url(#coralGlow)' : undefined;

  return (
    <g>
      <line x1="28" y1="264" x2="372" y2="264" stroke="#CBD2D9" strokeWidth="1.8" />
      <rect x="64" y="256" width="268" height="8" rx="3" fill="#2A2D33" />

      {/* Stacked feet */}
      <path d="M84 256 L98 256 L96 238 L86 244 Z" fill="url(#skinMono)" stroke="#5A606A" strokeWidth="0.9" />

      {/* Legs */}
      <MuscleLimb x1={96} y1={242} x2={182} y2={hipY} w1={15} w2={26} fill="url(#mGray)" />
      <rect x={170} y={hipY - 12} width="32" height="24" rx="8" fill="url(#shortsDark)" />

      {/* Torso */}
      <MuscleLimb x1={194} y1={hipY} x2={268} y2={shoulderY} w1={26} w2={32} fill="url(#mGray)" />

      {/* Obliques coral primary highlight on underside & side */}
      <g filter={glow}>
        <ellipse
          cx={218}
          cy={hipY + (shoulderY - hipY) * 0.35 + 8}
          rx={24}
          ry={10}
          transform={`rotate(${lerp(-18, -3, p)} 218 ${hipY + 8})`}
          fill="url(#mPrimary)"
          stroke="#8F3B22"
          strokeWidth="0.9"
        />
      </g>

      {/* Support arm on elbow */}
      <MuscleLimb x1={268} y1={shoulderY} x2={268} y2={248} w1={17} w2={13} fill="url(#mSecondary)" />
      <MuscleLimb x1={268} y1={248} x2={304} y2={252} w1={12} w2={9} fill="url(#mGray)" />

      <HeadSide cx={296} cy={shoulderY - 10} angle={14} facing={1} />

      {/* Vertical dip guide */}
      <line x1="184" y1="168" x2="184" y2="244" stroke="rgba(220,107,74,0.34)" strokeWidth="1.5" strokeDasharray="4 4" />
    </g>
  );
};

/* -------------------------------------------------------------------------- */
/* 10. SEATED WRIST CURL (Zoomed athletic close-up on forearms!)              */
/* -------------------------------------------------------------------------- */
const WristCurlScene: React.FC<SceneProps> = ({ p }) => {
  // Wrist angles DOWN (extended) at p=0 (-38°), CURLS UP at p=1 (+40°)
  const handDeg = lerp(34, -44, p);
  const rad = (handDeg * Math.PI) / 180;
  const wristX = 248;
  const wristY = 172;
  const handX = wristX + Math.cos(rad) * 42;
  const handY = wristY + Math.sin(rad) * 42;
  const glow = p > 0.65 ? 'url(#coralGlow)' : undefined;

  return (
    <g>
      <line x1="28" y1="268" x2="372" y2="268" stroke="#E2E5EA" strokeWidth="1.5" />

      {/* Bench pad supporting forearm */}
      <rect x="76" y="190" width="166" height="18" rx="5" fill="url(#benchPad)" filter="url(#softShadow)" />
      <polygon points="102,208 118,208 110,268 94,268" fill="url(#metalFrame)" stroke="#68707A" strokeWidth="0.9" />
      <polygon points="204,208 220,208 228,268 212,268" fill="url(#metalFrame)" stroke="#68707A" strokeWidth="0.9" />

      {/* Upper arm coming down from shoulder */}
      <MuscleLimb x1={96} y1={82} x2={122} y2={172} w1={36} w2={28} fill="url(#mGray)" />
      <circle cx={96} cy={80} r={20} fill="url(#mGrayDeep)" stroke="#4B5058" strokeWidth="0.9" />

      {/* Forearm resting flat palm UP — Flexor belly highlighted primary! */}
      <MuscleLimb x1={122} y1={174} x2={wristX} y2={wristY} w1={34} w2={20} fill="url(#mGray)" />
      <g filter={glow}>
        <path
          d={`M126 164 Q182 ${lerp(158, 146, p)} 234 166 Q182 180 128 178 Z`}
          fill="url(#mPrimary)"
          stroke="#8F3B22"
          strokeWidth="0.95"
        />
        <path
          d={`M126 164 Q182 ${lerp(158, 146, p)} 234 166 Q182 180 128 178 Z`}
          fill="url(#fibersPrimary)"
        />
      </g>

      {/* Hand curling up holding heavy dumbbell/barbell */}
      <MuscleLimb x1={wristX} y1={wristY} x2={handX} y2={handY} w1={17} w2={14} fill="url(#skinMono)" />
      <DumbbellEnd cx={handX} cy={handY} r={26} angle={handDeg} />

      {/* Arc indicator */}
      <path d="M 306 202 A 64 64 0 0 0 302 126" fill="none" stroke="rgba(220,107,74,0.34)" strokeWidth="1.6" strokeDasharray="4 4" />
    </g>
  );
};

/* -------------------------------------------------------------------------- */
/* 11. REVERSE WRIST CURL (Palms down — outer extensors highlighted!)         */
/* -------------------------------------------------------------------------- */
const ReverseWristCurlScene: React.FC<SceneProps> = ({ p }) => {
  const handDeg = lerp(34, -40, p);
  const rad = (handDeg * Math.PI) / 180;
  const wristX = 248;
  const wristY = 172;
  const handX = wristX + Math.cos(rad) * 40;
  const handY = wristY + Math.sin(rad) * 40;
  const glow = p > 0.65 ? 'url(#coralGlow)' : undefined;

  return (
    <g>
      <line x1="28" y1="268" x2="372" y2="268" stroke="#E2E5EA" strokeWidth="1.5" />
      <rect x="76" y="190" width="166" height="18" rx="5" fill="url(#benchPad)" filter="url(#softShadow)" />
      <polygon points="102,208 118,208 110,268 94,268" fill="url(#metalFrame)" stroke="#68707A" strokeWidth="0.9" />
      <polygon points="204,208 220,208 228,268 212,268" fill="url(#metalFrame)" stroke="#68707A" strokeWidth="0.9" />

      <MuscleLimb x1={96} y1={82} x2={122} y2={172} w1={36} w2={28} fill="url(#mGray)" />
      <circle cx={96} cy={80} r={20} fill="url(#mGrayDeep)" stroke="#4B5058" strokeWidth="0.9" />

      {/* Forearm palm DOWN — Outer Extensor ridge highlighted coral! */}
      <MuscleLimb x1={122} y1={174} x2={wristX} y2={wristY} w1={33} w2={20} fill="url(#mGray)" />
      <g filter={glow}>
        <path
          d={`M126 159 Q182 ${lerp(154, 144, p)} 236 164 Q188 172 128 170 Z`}
          fill="url(#mPrimary)"
          stroke="#8F3B22"
          strokeWidth="0.95"
        />
      </g>

      <MuscleLimb x1={wristX} y1={wristY} x2={handX} y2={handY} w1={17} w2={14} fill="url(#skinMono)" />
      <DumbbellEnd cx={handX} cy={handY} r={21} angle={handDeg} />

      <path d="M 302 200 A 60 60 0 0 0 298 128" fill="none" stroke="rgba(220,107,74,0.34)" strokeWidth="1.6" strokeDasharray="4 4" />
    </g>
  );
};

/* -------------------------------------------------------------------------- */
/* 12. DUMBBELL HAMMER CURL (Brachioradialis / upper forearm!)                */
/* -------------------------------------------------------------------------- */
const HammerCurlScene: React.FC<SceneProps> = ({ p }) => {
  const shoulderX = 198;
  const shoulderY = 104;
  const elbowX = 202;
  const elbowY = 162;
  // Forearm swings up from straight down (+86°) to curled (-38°)
  const foreAngle = lerp(86, -42, p);
  const rad = (foreAngle * Math.PI) / 180;
  const handX = elbowX + Math.cos(rad) * 56;
  const handY = elbowY + Math.sin(rad) * 56;
  const glow = p > 0.65 ? 'url(#coralGlow)' : undefined;

  return (
    <g>
      <line x1="28" y1="268" x2="372" y2="268" stroke="#E2E5EA" strokeWidth="1.5" />

      {/* Standing athletic side profile */}
      <MuscleLimb x1={194} y1={182} x2={192} y2={260} w1={26} w2={15} fill="url(#mGray)" />
      <path d="M184 266 L210 266 L202 254 L188 256 Z" fill="url(#skinMono)" stroke="#5A606A" strokeWidth="0.9" />
      <rect x="176" y="162" width="38" height="34" rx="7" fill="url(#shortsDark)" />

      {/* Torso */}
      <path d="M174 96 L216 96 L214 166 L178 166 Z" fill="url(#mGray)" stroke="#4B5058" strokeWidth="0.95" />
      <HeadSide cx={198} cy={66} facing={1} />

      {/* Upper arm (biceps softly taupe secondary) */}
      <MuscleLimb x1={shoulderX} y1={shoulderY} x2={elbowX} y2={elbowY} w1={24} w2={19} fill="url(#mSecondary)" />

      {/* Forearm — Brachioradialis Primary Terracotta Highlight! */}
      <g filter={glow}>
        <MuscleLimb x1={elbowX} y1={elbowY} x2={handX} y2={handY} w1={21} w2={12.5} fill="url(#mPrimary)" pattern="url(#fibersPrimary)" stroke="#8F3B22" />
      </g>

      {/* Dumbbell vertical hammer grip */}
      <DumbbellSide cx={handX} cy={handY} angle={foreAngle - 90} scale={0.78} />

      <path d="M 226 214 A 62 62 0 0 0 258 118" fill="none" stroke="rgba(220,107,74,0.34)" strokeWidth="1.5" strokeDasharray="4 4" />
    </g>
  );
};

/* -------------------------------------------------------------------------- */
/* 13. HEAVY FARMER'S CARRY (Front view stride with heavy DBs)                */
/* -------------------------------------------------------------------------- */
const FarmerCarryScene: React.FC<SceneProps> = ({ cycle }) => {
  const step = Math.sin(cycle * Math.PI * 2);
  const bob = Math.abs(Math.sin(cycle * Math.PI)) * 3.5;

  return (
    <g transform={`translate(0, ${-bob})`}>
      <line x1="28" y1="268" x2="372" y2="268" stroke="#E2E5EA" strokeWidth="1.5" />

      {/* Striding legs */}
      <MuscleLimb x1={182} y1={174} x2={176} y2={256 + step * 6} w1={25} w2={14} fill="url(#mGrayDeep)" />
      <MuscleLimb x1={218} y1={174} x2={224} y2={256 - step * 6} w1={25} w2={14} fill="url(#mGray)" />
      <path d={`M164 ${264 + step * 6} L184 ${264 + step * 6} L182 ${254 + step * 6} L170 ${254 + step * 6} Z`} fill="url(#skinMono)" stroke="#5A606A" strokeWidth="0.8" />
      <path d={`M216 ${264 - step * 6} L236 ${264 - step * 6} L230 ${254 - step * 6} L218 ${254 - step * 6} Z`} fill="url(#skinMono)" stroke="#5A606A" strokeWidth="0.8" />

      <path d="M168 156 L232 156 L234 192 L202 192 L200 176 L198 192 L166 192 Z" fill="url(#shortsDark)" />
      <path d="M154 96 L246 96 L230 162 L170 162 Z" fill="url(#mGray)" stroke="#4B5058" strokeWidth="0.95" />

      {/* Traps secondary */}
      <path d="M174 96 L192 84 L208 84 L226 96 Z" fill="url(#mSecondary)" stroke="#6B4D42" strokeWidth="0.8" />

      <HeadFront cx={200} cy={64} />

      {/* Upper arms */}
      <MuscleLimb x1={154} y1={102} x2={146} y2={150} w1={20} w2={16} fill="url(#mGray)" />
      <MuscleLimb x1={246} y1={102} x2={254} y2={150} w1={20} w2={16} fill="url(#mGray)" />

      {/* Forearms Primary Coral (heavy loaded grip!) */}
      <g filter="url(#coralGlow)">
        <MuscleLimb x1={146} y1={150} x2={142} y2={198} w1={18} w2={11} fill="url(#mPrimary)" pattern="url(#fibersPrimary)" stroke="#8F3B22" />
        <MuscleLimb x1={254} y1={150} x2={258} y2={198} w1={18} w2={11} fill="url(#mPrimary)" pattern="url(#fibersPrimary)" stroke="#8F3B22" />
      </g>

      {/* Heavy side dumbbells */}
      <DumbbellSide cx={142} cy={204} angle={90} scale={0.95} />
      <DumbbellSide cx={258} cy={204} angle={90} scale={0.95} />
    </g>
  );
};

/* -------------------------------------------------------------------------- */
/* 14. POSTURE CHIN TUCKS (Clean side profile neck/jawline anatomical glide)  */
/* -------------------------------------------------------------------------- */
const ChinTuckScene: React.FC<SceneProps> = ({ p }) => {
  // p=0 forward-head slouch (+20px right), p=1 crisp stacked jawline (0px)
  const headShiftX = lerp(24, -4, p);
  const glow = p > 0.65 ? 'url(#coralGlow)' : undefined;

  return (
    <g>
      {/* Vertical posture reference plumb line */}
      <line x1="196" y1="36" x2="196" y2="254" stroke="rgba(47,107,85,0.28)" strokeWidth="1.5" strokeDasharray="5 5" />

      {/* Upper torso & shoulders */}
      <path d="M148 258 C148 214 166 190 200 190 C234 190 248 214 252 258 Z" fill="url(#mGray)" stroke="#4B5058" strokeWidth="1" />
      <path d="M148 258 C148 214 166 190 200 190 C234 190 248 214 252 258 Z" fill="url(#fibersVert)" />

      {/* Neck column gliding straight back */}
      <path
        d={`M176 194 L${176 + headShiftX} 126 L${214 + headShiftX} 126 L220 194 Z`}
        fill="url(#mGray)"
        stroke="#4B5058"
        strokeWidth="0.95"
      />

      {/* Deep Neck Flexors / SCM highlight (activates as chin glides back) */}
      <g filter={glow}>
        <path
          d={`M202 192 L${206 + headShiftX} 130 L${218 + headShiftX} 130 L216 192 Z`}
          fill="url(#mPrimary)"
          stroke="#8F3B22"
          strokeWidth="0.85"
          opacity={lerp(0.55, 1, p)}
        />
      </g>

      {/* Enlarged crisp side-profile head showing jawline angle sharpening! */}
      <g transform={`translate(${198 + headShiftX}, 106) scale(1.65)`}>
        <HeadSide cx={0} cy={0} facing={1} />
        {/* Clean jawline alignment accent */}
        <path
          d="M12 13 C8 16 1 16 -4 12"
          fill="none"
          stroke="#DC6B4A"
          strokeWidth={lerp(0.7, 1.5, p)}
          strokeLinecap="round"
        />
      </g>

      {/* Horizontal arrow guide showing straight-back glide */}
      <path d="M 272 108 L 242 108" stroke="#DC6B4A" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 248 102 L 240 108 L 248 114" fill="none" stroke="#DC6B4A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};

/* -------------------------------------------------------------------------- */
/* 15. INCLINE POWER WALK (Zone 2 Conditioning)                               */
/* -------------------------------------------------------------------------- */
const InclineWalkScene: React.FC<SceneProps> = ({ cycle }) => {
  const s = Math.sin(cycle * Math.PI * 2);
  const bob = Math.abs(s) * 4;

  // Treadmill tilt
  return (
    <g>
      <line x1="28" y1="268" x2="372" y2="268" stroke="#E2E5EA" strokeWidth="1.5" />

      {/* Incline Treadmill Deck */}
      <g transform="translate(88, 250) rotate(-11)">
        <rect x="0" y="0" width="222" height="16" rx="6" fill="url(#benchPad)" filter="url(#softShadow)" />
        {/* Upright console */}
        <rect x="200" y="-128" width="12" height="130" rx="4" fill="url(#metalFrame)" stroke="#68707A" strokeWidth="0.9" />
        <rect x="176" y="-138" width="44" height="16" rx="4" fill="#23262B" />
      </g>

      {/* Walking athlete */}
      <g transform={`translate(186, ${210 - bob}) rotate(-11)`}>
        {/* Back leg */}
        <MuscleLimb x1={0} y1={-40} x2={-s * 24} y2={0} w1={20} w2={14} fill="url(#mGrayDeep)" />
        <MuscleLimb x1={-s * 24} y1={0} x2={-s * 34} y2={38} w1={14} w2={10} fill="url(#mPrimary)" />
        {/* Front leg */}
        <MuscleLimb x1={0} y1={-40} x2={s * 24} y2={0} w1={22} w2={15} fill="url(#mGray)" />
        <MuscleLimb x1={s * 24} y1={0} x2={s * 34} y2={38} w1={15} w2={10.5} fill="url(#mPrimary)" />

        <rect x="-15" y="-56" width="30" height="24" rx="7" fill="url(#shortsDark)" />
        {/* Upright tall torso */}
        <MuscleLimb x1={0} y1={-52} x2={6} y2={-110} w1={24} w2={28} fill="url(#mGray)" />
        <HeadSide cx={10} cy={-136} angle={10} facing={1} />
        {/* Swinging arm */}
        <MuscleLimb x1={4} y1={-106} x2={-s * 20} y2={-72} w1={15} w2={11} fill="url(#mSecondary)" />
        <MuscleLimb x1={-s * 20} y1={-72} x2={-s * 20 + 22} y2={-64} w1={11} w2={8} fill="url(#mGray)" />
      </g>
    </g>
  );
};

export const SCENE_MAP: Record<AnimationId, React.FC<SceneProps>> = {
  'dumbbell-pullover': DumbbellPulloverScene,
  'incline-db-press': InclineDbPressScene,
  'flat-db-press': FlatDbPressScene,
  'cable-chest-fly': CableChestFlyScene,
  'pushup-slow': PushupSlowScene,
  'hanging-leg-raise': HangingLegRaiseScene,
  'cable-crunch': CableCrunchScene,
  'ab-wheel-rollout': AbWheelRolloutScene,
  'side-plank-dip': SidePlankDipScene,
  'wrist-curl': WristCurlScene,
  'reverse-wrist-curl': ReverseWristCurlScene,
  'hammer-curl': HammerCurlScene,
  'farmer-carry': FarmerCarryScene,
  'chin-tuck': ChinTuckScene,
  'incline-walk': InclineWalkScene,
};
