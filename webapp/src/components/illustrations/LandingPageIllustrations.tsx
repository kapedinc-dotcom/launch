// Detailed badge components for startup directories
// Premium mini badges with proper logo recreations, shadows, and hover effects

// Product Hunt Mini Badge - Orange cat logo with "P"
export function ProductHuntMiniBadge({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={`w-10 h-10 ${className}`} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ph-mini-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF6154" />
          <stop offset="100%" stopColor="#DA4639" />
        </linearGradient>
        <linearGradient id="ph-mini-shine" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="white" stopOpacity="0.4" />
          <stop offset="50%" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <filter id="ph-mini-shadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#FF6154" floodOpacity="0.35" />
        </filter>
      </defs>
      {/* Main circle */}
      <circle cx="20" cy="20" r="18" fill="url(#ph-mini-bg)" filter="url(#ph-mini-shadow)" />
      {/* Shine overlay */}
      <ellipse cx="14" cy="12" rx="10" ry="8" fill="url(#ph-mini-shine)" />
      {/* P letter stylized */}
      <path
        d="M13 10 L13 30 M13 10 L21 10 Q28 10 28 17 Q28 24 21 24 L13 24"
        stroke="white"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

// BetaList Mini Badge - Dark with rocket icon
export function BetaListMiniBadge({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={`w-10 h-10 ${className}`} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bl-mini-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2D2D44" />
          <stop offset="100%" stopColor="#1A1A2E" />
        </linearGradient>
        <linearGradient id="bl-mini-shine" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="white" stopOpacity="0.15" />
          <stop offset="50%" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <filter id="bl-mini-shadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#1A1A2E" floodOpacity="0.5" />
        </filter>
      </defs>
      {/* Main rounded square */}
      <rect x="2" y="2" width="36" height="36" rx="10" fill="url(#bl-mini-bg)" filter="url(#bl-mini-shadow)" />
      {/* Shine overlay */}
      <rect x="2" y="2" width="36" height="18" rx="10" fill="url(#bl-mini-shine)" />
      {/* Rocket icon */}
      <g transform="translate(10, 6)">
        {/* Rocket body */}
        <path
          d="M10 3 Q15 3 16 10 L15 16 L12 18 L8 16 L7 10 Q8 3 10 3"
          fill="white"
        />
        {/* Rocket window */}
        <circle cx="11" cy="10" r="2.5" fill="#3B82F6" />
        {/* Rocket fins */}
        <path d="M7 14 L3 20 L8 17 Z" fill="#EF4444" />
        <path d="M15 14 L19 20 L14 17 Z" fill="#EF4444" />
        {/* Rocket flame */}
        <path d="M9 18 L11 26 L13 18 Z" fill="#F97316" />
        <path d="M9.5 18 L11 23 L12.5 18 Z" fill="#FBBF24" />
      </g>
    </svg>
  );
}

// Hacker News Mini Badge - Orange "Y" logo
export function HackerNewsMiniBadge({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={`w-10 h-10 ${className}`} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="hn-mini-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF6600" />
          <stop offset="100%" stopColor="#E55B00" />
        </linearGradient>
        <linearGradient id="hn-mini-shine" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="white" stopOpacity="0.3" />
          <stop offset="50%" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <filter id="hn-mini-shadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#FF6600" floodOpacity="0.4" />
        </filter>
      </defs>
      {/* Main square with border */}
      <rect x="2" y="2" width="36" height="36" rx="4" fill="url(#hn-mini-bg)" filter="url(#hn-mini-shadow)" />
      {/* Shine overlay */}
      <rect x="2" y="2" width="36" height="18" rx="4" fill="url(#hn-mini-shine)" />
      {/* Y letter */}
      <text x="20" y="29" textAnchor="middle" fontSize="24" fontWeight="bold" fill="white" fontFamily="Verdana, sans-serif">Y</text>
    </svg>
  );
}

// Indie Hackers Mini Badge - Blue "IH" styled logo
export function IndieHackersMiniBadge({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={`w-10 h-10 ${className}`} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ih-mini-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E88E5" />
          <stop offset="100%" stopColor="#1565C0" />
        </linearGradient>
        <linearGradient id="ih-mini-shine" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="white" stopOpacity="0.35" />
          <stop offset="50%" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <filter id="ih-mini-shadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#1E88E5" floodOpacity="0.4" />
        </filter>
      </defs>
      {/* Main rounded square */}
      <rect x="2" y="2" width="36" height="36" rx="8" fill="url(#ih-mini-bg)" filter="url(#ih-mini-shadow)" />
      {/* Shine overlay */}
      <rect x="2" y="2" width="36" height="18" rx="8" fill="url(#ih-mini-shine)" />
      {/* IH letters */}
      <text x="20" y="28" textAnchor="middle" fontSize="16" fontWeight="800" fill="white" fontFamily="Arial, sans-serif">IH</text>
    </svg>
  );
}

// G2 Mini Badge - Red "G2" logo
export function G2MiniBadge({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={`w-10 h-10 ${className}`} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g2-mini-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF492C" />
          <stop offset="100%" stopColor="#E03E24" />
        </linearGradient>
        <linearGradient id="g2-mini-shine" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="white" stopOpacity="0.35" />
          <stop offset="50%" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <filter id="g2-mini-shadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#FF492C" floodOpacity="0.4" />
        </filter>
      </defs>
      {/* Main rounded square */}
      <rect x="2" y="2" width="36" height="36" rx="8" fill="url(#g2-mini-bg)" filter="url(#g2-mini-shadow)" />
      {/* Shine overlay */}
      <rect x="2" y="2" width="36" height="18" rx="8" fill="url(#g2-mini-shine)" />
      {/* G2 text */}
      <text x="20" y="28" textAnchor="middle" fontSize="18" fontWeight="800" fill="white" fontFamily="Arial, sans-serif">G2</text>
    </svg>
  );
}

// Capterra Mini Badge - Blue star logo
export function CapterraMiniBadge({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={`w-10 h-10 ${className}`} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="cap-mini-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#044D80" />
          <stop offset="100%" stopColor="#023A61" />
        </linearGradient>
        <linearGradient id="cap-mini-star" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF9D28" />
          <stop offset="100%" stopColor="#F7941D" />
        </linearGradient>
        <linearGradient id="cap-mini-shine" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="white" stopOpacity="0.2" />
          <stop offset="50%" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <filter id="cap-mini-shadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#044D80" floodOpacity="0.4" />
        </filter>
      </defs>
      {/* Main rounded square */}
      <rect x="2" y="2" width="36" height="36" rx="8" fill="url(#cap-mini-bg)" filter="url(#cap-mini-shadow)" />
      {/* Shine overlay */}
      <rect x="2" y="2" width="36" height="18" rx="8" fill="url(#cap-mini-shine)" />
      {/* Star icon */}
      <path
        d="M20 8 L23 16 L32 17 L25 23 L27 32 L20 27 L13 32 L15 23 L8 17 L17 16 Z"
        fill="url(#cap-mini-star)"
      />
    </svg>
  );
}

// Hero Illustration with detailed directory badges
export function HeroIllustration() {
  return (
    <svg viewBox="0 0 600 500" className="w-full max-w-2xl mx-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        {/* Gradients */}
        <linearGradient id="rocketBody" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3547D9" />
          <stop offset="100%" stopColor="#1C2340" />
        </linearGradient>
        <linearGradient id="rocketAccent" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F97316" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>
        <linearGradient id="exhaustGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F97316" stopOpacity="1" />
          <stop offset="50%" stopColor="#FBBF24" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#FEF3C7" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="cardGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F1F5F9" />
        </linearGradient>
        <linearGradient id="glowGradient" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#3547D9" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#3547D9" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="checkGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22C55E" />
          <stop offset="100%" stopColor="#16A34A" />
        </linearGradient>

        {/* Badge Gradients */}
        <linearGradient id="phBadge" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF6154" />
          <stop offset="100%" stopColor="#DA4639" />
        </linearGradient>
        <linearGradient id="hnBadge" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF6600" />
          <stop offset="100%" stopColor="#E55B00" />
        </linearGradient>
        <linearGradient id="ihBadge" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E88E5" />
          <stop offset="100%" stopColor="#1565C0" />
        </linearGradient>
        <linearGradient id="g2Badge" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF492C" />
          <stop offset="100%" stopColor="#E03E24" />
        </linearGradient>
        <linearGradient id="blBadge" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2D2D44" />
          <stop offset="100%" stopColor="#1A1A2E" />
        </linearGradient>
        <linearGradient id="capBadge" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#044D80" />
          <stop offset="100%" stopColor="#023A61" />
        </linearGradient>
        <linearGradient id="badgeShine" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="white" stopOpacity="0.4" />
          <stop offset="50%" stopColor="white" stopOpacity="0" />
        </linearGradient>

        {/* Filters */}
        <filter id="cardShadow" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#1C2340" floodOpacity="0.15" />
        </filter>
        <filter id="badgeShadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#1C2340" floodOpacity="0.25" />
        </filter>
        <filter id="rocketGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feFlood floodColor="#3547D9" floodOpacity="0.3" />
          <feComposite in2="blur" operator="in" />
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>

      {/* Background glow */}
      <ellipse cx="300" cy="250" rx="200" ry="200" fill="url(#glowGradient)" />

      {/* Decorative dots pattern */}
      <g opacity="0.3">
        {[...Array(8)].map((_, i) => (
          <circle key={`dot-top-${i}`} cx={100 + i * 60} cy={50 + (i % 3) * 20} r="3" fill="#3547D9" />
        ))}
        {[...Array(6)].map((_, i) => (
          <circle key={`dot-bottom-${i}`} cx={80 + i * 80} cy={420 + (i % 2) * 30} r="2" fill="#94A3B8" />
        ))}
      </g>

      {/* Floating Card 1 - Top Left */}
      <g filter="url(#cardShadow)" transform="translate(60, 80)">
        <rect x="0" y="0" width="120" height="80" rx="12" fill="url(#cardGradient)" stroke="#E2E8F0" strokeWidth="1" />
        <rect x="12" y="12" width="60" height="8" rx="4" fill="#E2E8F0" />
        <rect x="12" y="28" width="90" height="6" rx="3" fill="#F1F5F9" />
        <rect x="12" y="40" width="70" height="6" rx="3" fill="#F1F5F9" />
        <circle cx="100" cy="60" r="14" fill="url(#checkGradient)" />
        <path d="M94 60 L98 64 L106 56" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>

      {/* Floating Card 2 - Top Right */}
      <g filter="url(#cardShadow)" transform="translate(420, 60)">
        <rect x="0" y="0" width="130" height="90" rx="12" fill="url(#cardGradient)" stroke="#E2E8F0" strokeWidth="1" />
        <rect x="12" y="12" width="40" height="40" rx="8" fill="#EEF0FD" />
        <text x="32" y="38" textAnchor="middle" fill="#3547D9" fontSize="20" fontWeight="bold">#1</text>
        <rect x="60" y="16" width="55" height="6" rx="3" fill="#1C2340" />
        <rect x="60" y="28" width="40" height="5" rx="2.5" fill="#94A3B8" />
        <rect x="12" y="60" width="106" height="8" rx="4" fill="#22C55E" opacity="0.2" />
        <rect x="12" y="60" width="80" height="8" rx="4" fill="#22C55E" />
        <text x="96" y="68" fill="#22C55E" fontSize="8" fontWeight="600">89%</text>
      </g>

      {/* Floating Card 3 - Bottom Left */}
      <g filter="url(#cardShadow)" transform="translate(40, 320)">
        <rect x="0" y="0" width="110" height="70" rx="12" fill="url(#cardGradient)" stroke="#E2E8F0" strokeWidth="1" />
        <circle cx="25" cy="25" r="12" fill="#FEF3C7" />
        <path d="M25 18 L25 25 L30 28" stroke="#F97316" strokeWidth="2" strokeLinecap="round" fill="none" />
        <rect x="45" y="18" width="50" height="5" rx="2.5" fill="#1C2340" />
        <rect x="45" y="28" width="35" height="4" rx="2" fill="#94A3B8" />
        <rect x="12" y="48" width="86" height="6" rx="3" fill="#3547D9" opacity="0.15" />
        <rect x="12" y="48" width="60" height="6" rx="3" fill="#3547D9" />
      </g>

      {/* Floating Card 4 - Bottom Right with DETAILED directory badges */}
      <g filter="url(#cardShadow)" transform="translate(450, 340)">
        <rect x="0" y="0" width="100" height="100" rx="12" fill="url(#cardGradient)" stroke="#E2E8F0" strokeWidth="1" />

        {/* Product Hunt Mini Badge */}
        <g transform="translate(12, 12)" filter="url(#badgeShadow)">
          <circle cx="16" cy="16" r="14" fill="url(#phBadge)" />
          <ellipse cx="12" cy="10" rx="8" ry="5" fill="url(#badgeShine)" />
          <path d="M11 8 L11 24 M11 8 L16 8 Q21 8 21 13 Q21 18 16 18 L11 18" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>

        {/* Hacker News Mini Badge */}
        <g transform="translate(52, 12)" filter="url(#badgeShadow)">
          <rect x="2" y="2" width="28" height="28" rx="4" fill="url(#hnBadge)" />
          <rect x="2" y="2" width="28" height="14" rx="4" fill="url(#badgeShine)" />
          <text x="16" y="23" textAnchor="middle" fontSize="18" fontWeight="bold" fill="white" fontFamily="Verdana">Y</text>
        </g>

        {/* Indie Hackers Mini Badge */}
        <g transform="translate(12, 52)" filter="url(#badgeShadow)">
          <rect x="2" y="2" width="28" height="28" rx="6" fill="url(#ihBadge)" />
          <rect x="2" y="2" width="28" height="14" rx="6" fill="url(#badgeShine)" />
          <text x="16" y="22" textAnchor="middle" fontSize="11" fontWeight="800" fill="white" fontFamily="Arial">IH</text>
        </g>

        {/* G2 Mini Badge */}
        <g transform="translate(52, 52)" filter="url(#badgeShadow)">
          <rect x="2" y="2" width="28" height="28" rx="6" fill="url(#g2Badge)" />
          <rect x="2" y="2" width="28" height="14" rx="6" fill="url(#badgeShine)" />
          <text x="16" y="22" textAnchor="middle" fontSize="12" fontWeight="800" fill="white" fontFamily="Arial">G2</text>
        </g>
      </g>

      {/* Main Rocket */}
      <g filter="url(#rocketGlow)" transform="translate(220, 120) rotate(-15)">
        {/* Exhaust flames */}
        <ellipse cx="60" cy="280" rx="25" ry="60" fill="url(#exhaustGradient)" />
        <ellipse cx="60" cy="260" rx="15" ry="40" fill="#FBBF24" opacity="0.8" />
        <ellipse cx="60" cy="250" rx="8" ry="25" fill="#FEF3C7" />

        {/* Rocket body */}
        <path d="M60 0 C20 40 15 100 15 160 L15 200 L105 200 L105 160 C105 100 100 40 60 0 Z" fill="url(#rocketBody)" />

        {/* Rocket nose highlight */}
        <path d="M60 10 C35 45 30 90 30 140 L30 160 C30 100 40 50 60 10 Z" fill="white" opacity="0.15" />

        {/* Window */}
        <circle cx="60" cy="90" r="22" fill="#1C2340" />
        <circle cx="60" cy="90" r="18" fill="#0F172A" />
        <circle cx="60" cy="90" r="14" fill="#3547D9" opacity="0.3" />
        <ellipse cx="54" cy="84" rx="6" ry="4" fill="white" opacity="0.4" />

        {/* Accent stripes */}
        <rect x="25" y="140" width="70" height="8" rx="2" fill="url(#rocketAccent)" />
        <rect x="20" y="155" width="80" height="4" rx="2" fill="#F97316" opacity="0.5" />

        {/* Fins */}
        <path d="M15 180 L-15 220 L15 220 Z" fill="url(#rocketAccent)" />
        <path d="M105 180 L135 220 L105 220 Z" fill="url(#rocketAccent)" />
        <path d="M45 200 L45 230 L60 250 L75 230 L75 200 Z" fill="url(#rocketBody)" />

        {/* Fin highlights */}
        <path d="M15 180 L0 205 L15 205 Z" fill="white" opacity="0.2" />
      </g>

      {/* Floating success indicators */}
      <g transform="translate(480, 200)">
        <circle r="20" fill="#22C55E" opacity="0.15" />
        <circle r="14" fill="#22C55E" />
        <path d="M-5 0 L-1 4 L7 -4" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>

      <g transform="translate(120, 220)">
        <circle r="16" fill="#3547D9" opacity="0.15" />
        <circle r="10" fill="#3547D9" />
        <path d="M-3 0 L0 3 L5 -3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>

      {/* Sparkles */}
      <g fill="#FBBF24">
        <path d="M520 150 L523 158 L531 161 L523 164 L520 172 L517 164 L509 161 L517 158 Z" />
        <path d="M80 180 L82 185 L87 187 L82 189 L80 194 L78 189 L73 187 L78 185 Z" opacity="0.7" />
        <path d="M550 280 L552 284 L556 286 L552 288 L550 292 L548 288 L544 286 L548 284 Z" opacity="0.5" />
      </g>

      {/* Progress arc */}
      <g transform="translate(500, 420)">
        <circle r="30" fill="none" stroke="#E2E8F0" strokeWidth="4" />
        <circle r="30" fill="none" stroke="url(#checkGradient)" strokeWidth="4" strokeDasharray="141" strokeDashoffset="35" strokeLinecap="round" transform="rotate(-90)" />
        <text y="5" textAnchor="middle" fill="#1C2340" fontSize="14" fontWeight="bold">75%</text>
      </g>
    </svg>
  );
}

// Directory Tracker Icon
export function DirectoryTrackerIcon() {
  return (
    <svg viewBox="0 0 80 80" className="w-16 h-16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="trackerBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EEF0FD" />
          <stop offset="100%" stopColor="#E0E4FC" />
        </linearGradient>
        <linearGradient id="trackerAccent" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3547D9" />
          <stop offset="100%" stopColor="#2d3db8" />
        </linearGradient>
        <filter id="trackerShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#3547D9" floodOpacity="0.2" />
        </filter>
      </defs>

      {/* Background */}
      <rect width="80" height="80" rx="16" fill="url(#trackerBg)" />

      {/* Clipboard base */}
      <g filter="url(#trackerShadow)">
        <rect x="18" y="14" width="44" height="56" rx="6" fill="white" />
        <rect x="30" y="10" width="20" height="8" rx="4" fill="url(#trackerAccent)" />
      </g>

      {/* Checklist items */}
      <g>
        {/* Item 1 - checked */}
        <rect x="24" y="26" width="12" height="12" rx="3" fill="#22C55E" />
        <path d="M27 32 L30 35 L35 29" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="40" y="29" width="18" height="4" rx="2" fill="#E2E8F0" />

        {/* Item 2 - checked */}
        <rect x="24" y="42" width="12" height="12" rx="3" fill="#22C55E" />
        <path d="M27 48 L30 51 L35 45" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="40" y="45" width="14" height="4" rx="2" fill="#E2E8F0" />

        {/* Item 3 - in progress */}
        <rect x="24" y="58" width="12" height="12" rx="3" fill="#3547D9" opacity="0.2" stroke="#3547D9" strokeWidth="1.5" />
        <rect x="40" y="61" width="16" height="4" rx="2" fill="#E2E8F0" />
      </g>

      {/* Floating elements */}
      <circle cx="66" cy="20" r="6" fill="#F97316" opacity="0.8" />
      <circle cx="14" cy="50" r="4" fill="#3547D9" opacity="0.4" />
    </svg>
  );
}

// Launch Velocity Icon
export function LaunchVelocityIcon() {
  return (
    <svg viewBox="0 0 80 80" className="w-16 h-16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="velocityBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1C2340" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id="meterGradient" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#22C55E" />
          <stop offset="50%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#EF4444" />
        </linearGradient>
        <linearGradient id="needleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F97316" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>
        <filter id="velocityGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feFlood floodColor="#FBBF24" floodOpacity="0.5" />
          <feComposite in2="blur" operator="in" />
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Background */}
      <rect width="80" height="80" rx="16" fill="url(#velocityBg)" />

      {/* Speedometer arc */}
      <g transform="translate(40, 50)">
        {/* Background arc */}
        <path d="M -28 0 A 28 28 0 0 1 28 0" fill="none" stroke="#374151" strokeWidth="6" strokeLinecap="round" />

        {/* Colored arc segments */}
        <path d="M -28 0 A 28 28 0 0 1 -20 -20" fill="none" stroke="#22C55E" strokeWidth="6" strokeLinecap="round" />
        <path d="M -18 -21 A 28 28 0 0 1 18 -21" fill="none" stroke="#FBBF24" strokeWidth="6" strokeLinecap="round" />
        <path d="M 20 -20 A 28 28 0 0 1 28 0" fill="none" stroke="#EF4444" strokeWidth="6" strokeLinecap="round" />

        {/* Needle */}
        <g filter="url(#velocityGlow)" transform="rotate(45)">
          <path d="M 0 5 L -3 0 L 0 -22 L 3 0 Z" fill="url(#needleGradient)" />
          <circle r="5" fill="#F97316" />
          <circle r="3" fill="white" />
        </g>

        {/* Tick marks */}
        {[-60, -30, 0, 30, 60].map((angle, i) => (
          <g key={`tick-${i}`} transform={`rotate(${angle})`}>
            <rect x="-1" y="-34" width="2" height="6" rx="1" fill="white" opacity="0.5" />
          </g>
        ))}
      </g>

      {/* Motion lines */}
      <g stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" opacity="0.6">
        <line x1="8" y1="25" x2="16" y2="25" />
        <line x1="6" y1="32" x2="14" y2="32" />
        <line x1="8" y1="39" x2="12" y2="39" />
      </g>

      {/* Sparkle */}
      <path d="M68 16 L70 22 L76 24 L70 26 L68 32 L66 26 L60 24 L66 22 Z" fill="#FBBF24" />
    </svg>
  );
}

// Badge Wall Icon with detailed mini badges
export function BadgeWallIcon() {
  return (
    <svg viewBox="0 0 80 80" className="w-16 h-16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="badgeBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EEF0FD" />
          <stop offset="100%" stopColor="#E0E4FC" />
        </linearGradient>
        <linearGradient id="badge1Grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF6154" />
          <stop offset="100%" stopColor="#DA4639" />
        </linearGradient>
        <linearGradient id="badge2Grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E88E5" />
          <stop offset="100%" stopColor="#1565C0" />
        </linearGradient>
        <linearGradient id="badge3Grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF6600" />
          <stop offset="100%" stopColor="#E55B00" />
        </linearGradient>
        <linearGradient id="badge4Grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF492C" />
          <stop offset="100%" stopColor="#E03E24" />
        </linearGradient>
        <linearGradient id="shineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="white" stopOpacity="0.5" />
          <stop offset="50%" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <filter id="badgeIconShadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#1C2340" floodOpacity="0.2" />
        </filter>
      </defs>

      {/* Background */}
      <rect width="80" height="80" rx="16" fill="url(#badgeBg)" />

      {/* Badge grid with detailed logos */}
      <g filter="url(#badgeIconShadow)">
        {/* Badge 1 - Product Hunt (circle with P) */}
        <g transform="translate(12, 12)">
          <circle cx="12" cy="12" r="10" fill="url(#badge1Grad)" />
          <ellipse cx="9" cy="8" rx="5" ry="3" fill="url(#shineGrad)" />
          <path d="M9 7 L9 17 M9 7 L12 7 Q15 7 15 10 Q15 13 12 13 L9 13" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>

        {/* Badge 2 - Indie Hackers (IH) */}
        <g transform="translate(44, 12)">
          <rect width="24" height="24" rx="6" fill="url(#badge2Grad)" />
          <rect width="24" height="12" rx="6" fill="url(#shineGrad)" />
          <text x="12" y="17" textAnchor="middle" fill="white" fontSize="9" fontWeight="bold">IH</text>
        </g>

        {/* Badge 3 - Hacker News (Y) */}
        <g transform="translate(12, 44)">
          <rect width="24" height="24" rx="4" fill="url(#badge3Grad)" />
          <rect width="24" height="12" rx="4" fill="url(#shineGrad)" />
          <text x="12" y="18" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold" fontFamily="Verdana">Y</text>
        </g>

        {/* Badge 4 - G2 */}
        <g transform="translate(44, 44)">
          <rect width="24" height="24" rx="6" fill="url(#badge4Grad)" />
          <rect width="24" height="12" rx="6" fill="url(#shineGrad)" />
          <text x="12" y="17" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">G2</text>
        </g>
      </g>

      {/* Sparkle effects */}
      <circle cx="70" cy="10" r="3" fill="#FBBF24" opacity="0.8" />
      <circle cx="10" cy="70" r="2" fill="#3547D9" opacity="0.5" />
    </svg>
  );
}

// Quote decoration for testimonials
export function QuoteDecoration() {
  return (
    <svg viewBox="0 0 40 32" className="w-10 h-8 text-[#3547D9] opacity-10" fill="currentColor">
      <path d="M0 20.8C0 27.2 4.8 32 11.2 32c4.8 0 8.8-4 8.8-8.8 0-4.8-4-8.8-8.8-8.8-.8 0-1.6.16-2.4.32C10.4 7.52 16 2.4 16 2.4L12.8 0S0 8.8 0 20.8zM20 20.8c0 6.4 4.8 11.2 11.2 11.2 4.8 0 8.8-4 8.8-8.8 0-4.8-4-8.8-8.8-8.8-.8 0-1.6.16-2.4.32C30.4 7.52 36 2.4 36 2.4L32.8 0S20 8.8 20 20.8z" />
    </svg>
  );
}

// Background decorative blobs
export function BackgroundBlobs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg className="absolute -top-40 -right-40 w-96 h-96 opacity-30" viewBox="0 0 400 400" fill="none">
        <defs>
          <linearGradient id="blob1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3547D9" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <circle cx="200" cy="200" r="150" fill="url(#blob1)" />
      </svg>
      <svg className="absolute -bottom-20 -left-20 w-80 h-80 opacity-20" viewBox="0 0 320 320" fill="none">
        <defs>
          <linearGradient id="blob2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F97316" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#FBBF24" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <ellipse cx="160" cy="160" rx="140" ry="120" fill="url(#blob2)" />
      </svg>
    </div>
  );
}

// Floating dots pattern
export function FloatingDots() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg className="w-full h-full" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" fill="none">
        <defs>
          <pattern id="dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.5" fill="#3547D9" opacity="0.1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dots)" />
      </svg>
    </div>
  );
}

