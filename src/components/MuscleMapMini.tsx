import React from 'react';
import type { MuscleGroup } from '../types';

interface MuscleMapMiniProps {
  focus: MuscleGroup[];
  size?: number;
}

/**
 * Clean minimal anatomical front silhouette matching our ecorche greyscale + terracotta coral style.
 */
export const MuscleMapMini: React.FC<MuscleMapMiniProps> = ({ focus, size = 68 }) => {
  const chestOn = focus.includes('chest');
  const absOn = focus.includes('abs');
  const armsOn = focus.includes('forearms');
  const neckOn = focus.includes('posture');

  const gray = '#CBD1D9';
  const coral = '#DC6B4A';
  const taupe = '#B38D7F';

  return (
    <svg
      width={size}
      height={size * 1.15}
      viewBox="0 0 80 92"
      aria-label={`Target muscles: ${focus.join(', ')}`}
      className="muscle-map-mini"
    >
      {/* Head */}
      <ellipse cx="40" cy="11" rx="8" ry="9" fill={gray} />
      {/* Neck / Posture */}
      <rect x="35.5" y="18" width="9" height="8" rx="3" fill={neckOn ? '#2F6B55' : gray} />
      {/* Upper arms */}
      <path d="M18 28 Q13 38 14 48 L22 48 Q23 38 25 28 Z" fill={armsOn ? taupe : gray} />
      <path d="M62 28 Q67 38 66 48 L58 48 Q57 38 55 28 Z" fill={armsOn ? taupe : gray} />
      {/* Forearms */}
      <path d="M13 50 L10 71 Q12 73 16 71 L21 50 Z" fill={armsOn ? coral : gray} />
      <path d="M67 50 L70 71 Q68 73 64 71 L59 50 Z" fill={armsOn ? coral : gray} />
      {/* Torso base */}
      <path d="M23 26 L57 26 L52 62 L28 62 Z" fill={gray} />
      {/* Chest (Pecs) */}
      <path d="M24 27 L39 27 L39 40 Q31 43 24 38 Z" fill={chestOn ? coral : '#B4BAC2'} />
      <path d="M56 27 L41 27 L41 40 Q49 43 56 38 Z" fill={chestOn ? coral : '#B4BAC2'} />
      {/* 6-Pack Abs */}
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <rect x="32.5" y={42.5 + r * 6} width="6.5" height="5" rx="1.6" fill={absOn ? coral : '#B4BAC2'} />
          <rect x="41" y={42.5 + r * 6} width="6.5" height="5" rx="1.6" fill={absOn ? coral : '#B4BAC2'} />
        </g>
      ))}
      {/* Shorts / Hips */}
      <path d="M28 62 L52 62 L55 82 L42 82 L40 72 L38 82 L25 82 Z" fill="#2A2D33" />
    </svg>
  );
};
