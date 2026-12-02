import React from 'react';

export interface StorybookHeroIllustrationProps {
  readonly className?: string;
}

export function StorybookHeroIllustration({
  className = '',
}: StorybookHeroIllustrationProps): React.ReactElement {
  return (
    <svg
      viewBox="0 0 320 156"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-auto ${className}`}
      role="img"
      aria-label="童话小镇小探险家与温馨小屋插画"
    >
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="320" y2="140" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E1F4FF" />
          <stop offset="55%" stopColor="#FFF7E2" />
          <stop offset="100%" stopColor="#FFE6DA" />
        </linearGradient>
        <linearGradient id="hillGrad" x1="0" y1="100" x2="320" y2="156" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A9EED2" />
          <stop offset="100%" stopColor="#7ADDB6" />
        </linearGradient>
      </defs>
      <rect width="320" height="156" rx="24" fill="url(#skyGrad)" />
      {/* Soft clouds */}
      <g opacity="0.88">
        <circle cx="66" cy="36" r="14" fill="#FFFFFF" />
        <circle cx="82" cy="33" r="17" fill="#FFFFFF" />
        <circle cx="98" cy="38" r="12" fill="#FFFFFF" />
        <circle cx="242" cy="30" r="11" fill="#FFFFFF" />
        <circle cx="255" cy="28" r="14" fill="#FFFFFF" />
        <circle cx="268" cy="32" r="10" fill="#FFFFFF" />
      </g>
      {/* Warm rising sun in East (right) */}
      <circle cx="272" cy="52" r="18" fill="#FFB830" />
      <circle cx="272" cy="52" r="24" fill="#FFB830" opacity="0.22" />
      {/* Sparkling north star (top left) */}
      <path
        d="M42 26L44.8 33.2L52 36L44.8 38.8L42 46L39.2 38.8L32 36L39.2 33.2L42 26Z"
        fill="#4DA6FF"
      />
      {/* Rolling pastel hills */}
      <path d="M0 116C65 92 145 100 212 114C255 123 292 110 320 102V156H0V116Z" fill="#C4F4E0" />
      <path d="M0 128C90 108 180 120 320 112V156H0V128Z" fill="url(#hillGrad)" />
      {/* Winding cobblestone path */}
      <path
        d="M150 156C155 138 175 130 205 124"
        stroke="#FFF6E5"
        strokeWidth="12"
        strokeLinecap="round"
        strokeDasharray="1 0"
      />
      {/* Cozy Storybook House on right */}
      <g transform="translate(188, 56)">
        <rect x="12" y="26" width="58" height="44" rx="8" fill="#FFF9EE" stroke="#E2B78A" strokeWidth="2.5" />
        <path
          d="M4 32L41 4L78 32"
          fill="#FF8A65"
          stroke="#E26A45"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="32" y="44" width="18" height="26" rx="9" fill="#FFB830" stroke="#DE9510" strokeWidth="2" />
        <circle cx="46" cy="57" r="2" fill="#FFF9EE" />
        <rect x="18" y="36" width="11" height="11" rx="3" fill="#BCE3FF" stroke="#4DA6FF" strokeWidth="1.8" />
        <rect x="53" y="36" width="11" height="11" rx="3" fill="#BCE3FF" stroke="#4DA6FF" strokeWidth="1.8" />
        {/* Chimney */}
        <rect x="55" y="9" width="10" height="16" rx="2" fill="#E26A45" />
      </g>
      {/* Cute little tree */}
      <g transform="translate(274, 84)">
        <rect x="9" y="22" width="6" height="14" rx="3" fill="#B57B4C" />
        <circle cx="12" cy="14" r="13" fill="#2EC492" />
        <circle cx="8" cy="11" r="4" fill="#71FBC5" opacity="0.55" />
      </g>
      {/* Cheerful Child Explorer holding compass on left */}
      <g transform="translate(72, 48)">
        {/* Explorer hat */}
        <ellipse cx="42" cy="24" rx="30" ry="8" fill="#F4C983" stroke="#D89B42" strokeWidth="2.2" />
        <path d="M22 23C22 10 62 10 62 23Z" fill="#FFE0A6" stroke="#D89B42" strokeWidth="2.2" />
        <path d="M23 20H61" stroke="#2EC492" strokeWidth="4" strokeLinecap="round" />
        {/* Head */}
        <circle cx="42" cy="40" r="18" fill="#FFE0C8" stroke="#E0A583" strokeWidth="2" />
        {/* Rosy cheeks & smiling eyes */}
        <circle cx="32" cy="43" r="3.2" fill="#FF9E9E" opacity="0.7" />
        <circle cx="52" cy="43" r="3.2" fill="#FF9E9E" opacity="0.7" />
        <path d="M33 37C34.5 34.5 37.5 34.5 39 37" stroke="#1E3A34" strokeWidth="2.3" strokeLinecap="round" />
        <path d="M45 37C46.5 34.5 49.5 34.5 51 37" stroke="#1E3A34" strokeWidth="2.3" strokeLinecap="round" />
        <path d="M37 45C39.5 48.5 44.5 48.5 47 45" stroke="#1E3A34" strokeWidth="2.2" strokeLinecap="round" />
        {/* Body overalls */}
        <rect x="26" y="57" width="32" height="32" rx="12" fill="#4DA6FF" stroke="#2884E2" strokeWidth="2.2" />
        <rect x="33" y="57" width="18" height="10" rx="4" fill="#FFFFFF" />
        {/* Compass in hands */}
        <circle cx="64" cy="68" r="14" fill="#FFF9EE" stroke="#FFB830" strokeWidth="3" />
        <polygon points="64,58 68,68 64,66 60,68" fill="#4DA6FF" />
        <polygon points="64,78 68,68 64,70 60,68" fill="#FF8A65" />
        <circle cx="64" cy="68" r="2.2" fill="#1E3A34" />
      </g>
    </svg>
  );
}

export interface AdventureThumbnailProps {
  readonly type: 'deduction' | 'home-map' | 'quiz' | 'compass';
}

export function AdventureThumbnail({ type }: AdventureThumbnailProps): React.ReactElement {
  if (type === 'deduction') {
    return (
      <svg viewBox="0 0 140 88" className="w-full h-24 rounded-2xl" role="img" aria-label="定一推三图标">
        <rect width="140" height="88" rx="18" fill="#E5F6EE" />
        <circle cx="70" cy="44" r="29" stroke="#2EC492" strokeWidth="2.5" strokeDasharray="5 5" fill="#FFFFFF" />
        <circle cx="70" cy="15" r="11" fill="#4DA6FF" />
        <text x="70" y="19" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">北</text>
        <circle cx="99" cy="44" r="11" fill="#FF8A65" />
        <text x="99" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">东</text>
        <circle cx="70" cy="73" r="11" fill="#FFB830" />
        <text x="70" y="77" textAnchor="middle" fill="#1E3A34" fontSize="11" fontWeight="800">南</text>
        <circle cx="41" cy="44" r="11" fill="#B589F5" />
        <text x="41" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">西</text>
        <circle cx="70" cy="44" r="12" fill="#FFF4DC" stroke="#FFB830" strokeWidth="2" />
        <text x="70" y="48" textAnchor="middle" fontSize="12">🏠</text>
      </svg>
    );
  }

  if (type === 'home-map') {
    return (
      <svg viewBox="0 0 140 88" className="w-full h-24 rounded-2xl" role="img" aria-label="我家地图图标">
        <rect width="140" height="88" rx="18" fill="#FFF3EC" />
        <line x1="70" y1="18" x2="70" y2="70" stroke="#FFBFA8" strokeWidth="2.5" strokeDasharray="4 4" />
        <line x1="28" y1="44" x2="112" y2="44" stroke="#FFBFA8" strokeWidth="2.5" strokeDasharray="4 4" />
        <rect x="54" y="30" width="32" height="28" rx="9" fill="#FFFFFF" stroke="#FF8A65" strokeWidth="2.5" />
        <text x="70" y="49" textAnchor="middle" fontSize="16">🏠</text>
        <rect x="57" y="6" width="26" height="20" rx="7" fill="#4DA6FF" />
        <text x="70" y="20" textAnchor="middle" fontSize="12">🛒</text>
        <rect x="102" y="34" width="26" height="20" rx="7" fill="#2EC492" />
        <text x="115" y="48" textAnchor="middle" fontSize="12">🌳</text>
        <rect x="57" y="62" width="26" height="20" rx="7" fill="#FFB830" />
        <text x="70" y="76" textAnchor="middle" fontSize="12">🏫</text>
        <rect x="12" y="34" width="26" height="20" rx="7" fill="#B589F5" />
        <text x="25" y="48" textAnchor="middle" fontSize="12">🏥</text>
      </svg>
    );
  }

  if (type === 'quiz') {
    return (
      <svg viewBox="0 0 140 88" className="w-full h-24 rounded-2xl" role="img" aria-label="小小播报员图标">
        <rect width="140" height="88" rx="18" fill="#F2ECFF" />
        <rect x="16" y="12" width="66" height="26" rx="13" fill="#FFFFFF" stroke="#B589F5" strokeWidth="2" />
        <text x="49" y="29" textAnchor="middle" fill="#1E3A34" fontSize="11" fontWeight="800">我家在南面!</text>
        <circle cx="96" cy="52" r="24" fill="#FFFFFF" stroke="#B589F5" strokeWidth="2.5" />
        <text x="96" y="60" textAnchor="middle" fontSize="26">🎙️</text>
        <circle cx="44" cy="60" r="16" fill="#FFB830" />
        <text x="44" y="66" textAnchor="middle" fontSize="18">🧒</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 140 88" className="w-full h-24 rounded-2xl" role="img" aria-label="实景小罗盘图标">
      <rect width="140" height="88" rx="18" fill="#E8F4FF" />
      <circle cx="70" cy="44" r="32" fill="#FFFFFF" stroke="#4DA6FF" strokeWidth="3" />
      <circle cx="70" cy="44" r="24" stroke="#BCE0FF" strokeWidth="2" strokeDasharray="3 4" fill="none" />
      <polygon points="70,18 78,44 70,39 62,44" fill="#4DA6FF" />
      <polygon points="70,70 78,44 70,49 62,44" fill="#FF8A65" />
      <circle cx="70" cy="44" r="5" fill="#FFB830" stroke="#FFFFFF" strokeWidth="2" />
      <text x="70" y="14" textAnchor="middle" fill="#4DA6FF" fontSize="9" fontWeight="900">北</text>
    </svg>
  );
}
