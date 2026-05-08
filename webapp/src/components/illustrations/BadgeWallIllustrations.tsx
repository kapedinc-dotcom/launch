export function BadgeWallHeroIllustration() {
  return (
    <svg
      viewBox="0 0 500 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto"
    >
      <defs>
        <style>{`
          @keyframes sparklePop {
            0%, 100% { opacity: 0.08; transform: scale(0.5); }
            50%       { opacity: 1;    transform: scale(1.35); }
          }
          .sparkle  { transform-box: fill-box; transform-origin: center; }
          .sp-a { animation: sparklePop 2.1s ease-in-out infinite 0s; }
          .sp-b { animation: sparklePop 2.5s ease-in-out infinite 0.55s; }
          .sp-c { animation: sparklePop 1.9s ease-in-out infinite 1.1s; }
          .sp-d { animation: sparklePop 2.3s ease-in-out infinite 0.35s; }
          .sp-e { animation: sparklePop 2.7s ease-in-out infinite 0.85s; }
          .sp-f { animation: sparklePop 2.0s ease-in-out infinite 1.4s; }
        `}</style>

        {/* Shine sweep gradient */}
        <linearGradient id="bw-shine-sweep" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="white" stopOpacity="0" />
          <stop offset="50%"  stopColor="white" stopOpacity="0.72" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </linearGradient>

        <linearGradient id="bw-gold-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#FBBF24" />
        </linearGradient>
        <radialGradient id="bw-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="#3547D9" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#3547D9" stopOpacity="0" />
        </radialGradient>

        {/* Filters */}
        <filter id="bw-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#1C2340" floodOpacity="0.15" />
        </filter>
        <filter id="bw-shadow-lg" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#1C2340" floodOpacity="0.2" />
        </filter>

        {/* Clip paths — local-space coords for each card */}
        <clipPath id="cp-main">
          <rect x="0" y="0" width="150" height="150" rx="20" />
        </clipPath>
        <clipPath id="cp-110">
          <rect x="0" y="0" width="110" height="110" rx="16" />
        </clipPath>
        <clipPath id="cp-100">
          <rect x="0" y="0" width="100" height="100" rx="14" />
        </clipPath>
        <clipPath id="cp-bc">
          <rect x="0" y="0" width="110" height="75" rx="12" />
        </clipPath>
      </defs>

      {/* Background glow */}
      <ellipse cx="250" cy="200" rx="200" ry="160" fill="url(#bw-glow)" />

      {/* Grid pattern */}
      <g stroke="#3547D9" strokeOpacity="0.1" strokeWidth="1">
        <line x1="100" y1="80"  x2="100" y2="320" />
        <line x1="200" y1="80"  x2="200" y2="320" />
        <line x1="300" y1="80"  x2="300" y2="320" />
        <line x1="400" y1="80"  x2="400" y2="320" />
        <line x1="50"  y1="130" x2="450" y2="130" />
        <line x1="50"  y1="200" x2="450" y2="200" />
        <line x1="50"  y1="270" x2="450" y2="270" />
      </g>

      {/* Main badge — center large */}
      <g filter="url(#bw-shadow-lg)" transform="translate(175, 120)">
        <rect x="0" y="0" width="150" height="150" rx="20" fill="white" />
        <image href="/badges/hunt0-daily-winner-1-light.png" x="10" y="10" width="130" height="130" preserveAspectRatio="xMidYMid meet" />
        <rect clipPath="url(#cp-main)" x="-60" y="0" width="52" height="150" fill="url(#bw-shine-sweep)">
          <animate attributeName="x" values="-60;210;210" keyTimes="0;0.3;1" dur="5s" begin="0s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.2 1;0 0 0 0" />
        </rect>
      </g>

      {/* Badge — top left */}
      <g filter="url(#bw-shadow)" transform="translate(48, 70)">
        <rect x="0" y="0" width="110" height="110" rx="16" fill="white" />
        <image href="/badges/launched-on-new-light.webp" x="8" y="8" width="94" height="94" preserveAspectRatio="xMidYMid meet" />
        <rect clipPath="url(#cp-110)" x="-45" y="0" width="40" height="110" fill="url(#bw-shine-sweep)">
          <animate attributeName="x" values="-45;155;155" keyTimes="0;0.3;1" dur="5s" begin="0.83s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.2 1;0 0 0 0" />
        </rect>
      </g>

      {/* Badge — top right */}
      <g filter="url(#bw-shadow)" transform="translate(342, 70)">
        <rect x="0" y="0" width="110" height="110" rx="16" fill="white" />
        <image href="/badges/spotlight.webp" x="8" y="8" width="94" height="94" preserveAspectRatio="xMidYMid meet" />
        <rect clipPath="url(#cp-110)" x="-45" y="0" width="40" height="110" fill="url(#bw-shine-sweep)">
          <animate attributeName="x" values="-45;155;155" keyTimes="0;0.3;1" dur="5s" begin="1.66s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.2 1;0 0 0 0" />
        </rect>
      </g>

      {/* Badge — bottom left */}
      <g filter="url(#bw-shadow)" transform="translate(68, 228)">
        <rect x="0" y="0" width="100" height="100" rx="14" fill="white" />
        <image href="/badges/badge-listed-light.png" x="8" y="8" width="84" height="84" preserveAspectRatio="xMidYMid meet" />
        <rect clipPath="url(#cp-100)" x="-40" y="0" width="36" height="100" fill="url(#bw-shine-sweep)">
          <animate attributeName="x" values="-40;140;140" keyTimes="0;0.3;1" dur="5s" begin="2.5s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.2 1;0 0 0 0" />
        </rect>
      </g>

      {/* Badge — bottom center */}
      <g filter="url(#bw-shadow)" transform="translate(198, 295)">
        <rect x="0" y="0" width="110" height="75" rx="12" fill="white" />
        <image href="/badges/badge-show-black.png" x="8" y="8" width="94" height="59" preserveAspectRatio="xMidYMid meet" />
        <rect clipPath="url(#cp-bc)" x="-45" y="0" width="40" height="75" fill="url(#bw-shine-sweep)">
          <animate attributeName="x" values="-45;155;155" keyTimes="0;0.3;1" dur="5s" begin="3.33s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.2 1;0 0 0 0" />
        </rect>
      </g>

      {/* Badge — bottom right */}
      <g filter="url(#bw-shadow)" transform="translate(332, 228)">
        <rect x="0" y="0" width="100" height="100" rx="14" fill="white" />
        <image href="/badges/thumbnail-removebg-preview.png" x="8" y="8" width="84" height="84" preserveAspectRatio="xMidYMid meet" />
        <rect clipPath="url(#cp-100)" x="-40" y="0" width="36" height="100" fill="url(#bw-shine-sweep)">
          <animate attributeName="x" values="-40;140;140" keyTimes="0;0.3;1" dur="5s" begin="4.16s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.2 1;0 0 0 0" />
        </rect>
      </g>

      {/* Animated sparkles */}
      <g transform="translate(53, 68)">
        <path className="sparkle sp-a" d="M8 0L10 6L16 8L10 10L8 16L6 10L0 8L6 6Z" fill="url(#bw-gold-gradient)" />
      </g>
      <g transform="translate(446, 106)">
        <path className="sparkle sp-b" d="M6 0L7.5 4.5L12 6L7.5 7.5L6 12L4.5 7.5L0 6L4.5 4.5Z" fill="url(#bw-gold-gradient)" />
      </g>
      <g transform="translate(460, 252)">
        <path className="sparkle sp-c" d="M7 0L8.5 5.5L14 7L8.5 8.5L7 14L5.5 8.5L0 7L5.5 5.5Z" fill="url(#bw-gold-gradient)" />
      </g>
      <g transform="translate(28, 186)">
        <path className="sparkle sp-d" d="M5 0L6 4L10 5L6 6L5 10L4 6L0 5L4 4Z" fill="url(#bw-gold-gradient)" />
      </g>
      <g transform="translate(160, 326)">
        <path className="sparkle sp-e" d="M6 0L7.5 4.5L12 6L7.5 7.5L6 12L4.5 7.5L0 6L4.5 4.5Z" fill="url(#bw-gold-gradient)" />
      </g>
      <g transform="translate(400, 326)">
        <path className="sparkle sp-f" d="M5 0L6 4L10 5L6 6L5 10L4 6L0 5L4 4Z" fill="url(#bw-gold-gradient)" />
      </g>

      {/* Decorative circles */}
      <circle cx="50"  cy="320" r="20" fill="#3547D9" fillOpacity="0.05" />
      <circle cx="450" cy="80"  r="25" fill="#F59E0B" fillOpacity="0.1"  />
      <circle cx="470" cy="300" r="15" fill="#3547D9" fillOpacity="0.08" />

      {/* Connection lines */}
      <g stroke="#3547D9" strokeOpacity="0.15" strokeWidth="1" strokeDasharray="4 4">
        <line x1="160" y1="130" x2="180" y2="150" />
        <line x1="340" y1="130" x2="320" y2="150" />
        <line x1="170" y1="265" x2="200" y2="270" />
        <line x1="330" y1="265" x2="300" y2="270" />
      </g>
    </svg>
  );
}

export function BenefitInfiniteIcon() {
  return (
    <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="infinite-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3547D9" />
          <stop offset="100%" stopColor="#5B6BE8" />
        </linearGradient>
      </defs>
      <rect x="5" y="5" width="50" height="50" rx="12" fill="#EEF0FD" />
      {/* Infinity symbol */}
      <path
        d="M20 30 C20 25 25 20 30 25 C35 30 40 25 40 30 C40 35 35 40 30 35 C25 30 20 35 20 30"
        fill="none"
        stroke="url(#infinite-gradient)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Badges */}
      <rect x="12" y="15" width="12" height="12" rx="3" fill="url(#infinite-gradient)" fillOpacity="0.3" />
      <rect x="36" y="15" width="12" height="12" rx="3" fill="url(#infinite-gradient)" fillOpacity="0.5" />
      <rect x="24" y="43" width="12" height="12" rx="3" fill="url(#infinite-gradient)" fillOpacity="0.7" />
      {/* Plus signs */}
      <path d="M18 19 L18 23 M16 21 L20 21" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M42 19 L42 23 M40 21 L44 21" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function BenefitSparkleIcon() {
  return (
    <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="sparkle-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3547D9" />
          <stop offset="100%" stopColor="#5B6BE8" />
        </linearGradient>
        <linearGradient id="sparkle-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#FBBF24" />
        </linearGradient>
      </defs>
      <rect x="5" y="5" width="50" height="50" rx="12" fill="#EEF0FD" />
      {/* Main sparkle */}
      <path d="M30 12 L33 24 L45 27 L33 30 L30 42 L27 30 L15 27 L27 24 Z" fill="url(#sparkle-gold)" />
      {/* Small sparkles */}
      <path d="M45 15 L46 19 L50 20 L46 21 L45 25 L44 21 L40 20 L44 19 Z" fill="url(#sparkle-gradient)" fillOpacity="0.6" />
      <path d="M15 38 L16 42 L20 43 L16 44 L15 48 L14 44 L10 43 L14 42 Z" fill="url(#sparkle-gradient)" fillOpacity="0.4" />
      {/* Rays */}
      <line x1="30" y1="8" x2="30" y2="10" stroke="url(#sparkle-gold)" strokeWidth="2" strokeLinecap="round" />
      <line x1="30" y1="44" x2="30" y2="46" stroke="url(#sparkle-gold)" strokeWidth="2" strokeLinecap="round" />
      <line x1="11" y1="27" x2="13" y2="27" stroke="url(#sparkle-gold)" strokeWidth="2" strokeLinecap="round" />
      <line x1="47" y1="27" x2="49" y2="27" stroke="url(#sparkle-gold)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function BenefitCodeIcon() {
  return (
    <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="code-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3547D9" />
          <stop offset="100%" stopColor="#5B6BE8" />
        </linearGradient>
        <linearGradient id="code-green" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#34D399" />
        </linearGradient>
      </defs>
      <rect x="5" y="5" width="50" height="50" rx="12" fill="#EEF0FD" />
      {/* Code brackets */}
      <path d="M22 20 L14 30 L22 40" stroke="url(#code-gradient)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M38 20 L46 30 L38 40" stroke="url(#code-gradient)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* Slash */}
      <line x1="33" y1="18" x2="27" y2="42" stroke="url(#code-gradient)" strokeWidth="2" strokeLinecap="round" />
      {/* Copy icon */}
      <g transform="translate(38, 10)">
        <rect x="0" y="4" width="10" height="12" rx="2" fill="none" stroke="url(#code-green)" strokeWidth="1.5" />
        <rect x="3" y="0" width="10" height="12" rx="2" fill="#EEF0FD" stroke="url(#code-green)" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

export function BenefitShieldIcon() {
  return (
    <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="shield-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3547D9" />
          <stop offset="100%" stopColor="#5B6BE8" />
        </linearGradient>
        <linearGradient id="shield-inner" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#34D399" />
        </linearGradient>
      </defs>
      <rect x="5" y="5" width="50" height="50" rx="12" fill="#EEF0FD" />
      {/* Shield */}
      <path
        d="M30 10 L45 17 L45 32 C45 40 38 48 30 50 C22 48 15 40 15 32 L15 17 Z"
        fill="url(#shield-gradient)"
        fillOpacity="0.2"
        stroke="url(#shield-gradient)"
        strokeWidth="2"
      />
      {/* Inner shield */}
      <path
        d="M30 18 L40 23 L40 32 C40 37 35 43 30 45 C25 43 20 37 20 32 L20 23 Z"
        fill="url(#shield-inner)"
        fillOpacity="0.3"
      />
      {/* Checkmark */}
      <path d="M24 32 L28 36 L36 26" stroke="url(#shield-gradient)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {/* Eye */}
      <circle cx="30" cy="31" r="2" fill="url(#shield-gradient)" fillOpacity="0.5" />
    </svg>
  );
}

export function BadgeWallBackgroundPattern() {
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="bw-grid" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
          <circle cx="30" cy="30" r="1.5" fill="#3547D9" fillOpacity="0.15" />
        </pattern>
        <linearGradient id="bw-fade" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F8F9FC" stopOpacity="1" />
          <stop offset="50%" stopColor="#F8F9FC" stopOpacity="0" />
          <stop offset="100%" stopColor="#F8F9FC" stopOpacity="1" />
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#bw-grid)" />
      <rect width="100%" height="100%" fill="url(#bw-fade)" />
    </svg>
  );
}

export function FloatingBadge({ color, letter, className = "" }: { color: string; letter: string; className?: string }) {
  return (
    <svg viewBox="0 0 50 50" className={`w-12 h-12 ${className}`} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`fb-${letter}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={color} />
          <stop offset="100%" stopColor={color} stopOpacity="0.8" />
        </linearGradient>
        <filter id="fb-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#000" floodOpacity="0.1" />
        </filter>
      </defs>
      <rect x="2" y="2" width="46" height="46" rx="10" fill="white" filter="url(#fb-shadow)" />
      <rect x="8" y="8" width="34" height="34" rx="8" fill={`url(#fb-${letter})`} />
      <text x="25" y="32" fontSize="18" fontWeight="800" fill="white" textAnchor="middle">{letter}</text>
    </svg>
  );
}

export function SparkleDecoration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`w-6 h-6 ${className}`} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sparkle-deco" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#FBBF24" />
        </linearGradient>
      </defs>
      <path d="M12 2 L14 9 L21 11 L14 13 L12 20 L10 13 L3 11 L10 9 Z" fill="url(#sparkle-deco)" />
    </svg>
  );
}
