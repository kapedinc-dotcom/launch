export function DirectoryTrackerHeroIllustration() {
  return (
    <svg
      viewBox="0 0 500 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto"
    >
      <defs>
        {/* Gradients */}
        <linearGradient id="dt-card-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#f8f9fc" />
        </linearGradient>
        <linearGradient id="dt-blue-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3547D9" />
          <stop offset="100%" stopColor="#5B6BE8" />
        </linearGradient>
        <linearGradient id="dt-green-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#34D399" />
        </linearGradient>
        <linearGradient id="dt-gold-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#FBBF24" />
        </linearGradient>
        <linearGradient id="dt-purple-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#A78BFA" />
        </linearGradient>
        <linearGradient id="dt-orange-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF6154" />
          <stop offset="100%" stopColor="#FF8A7A" />
        </linearGradient>
        <radialGradient id="dt-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3547D9" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#3547D9" stopOpacity="0" />
        </radialGradient>

        {/* Filters */}
        <filter id="dt-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#1C2340" floodOpacity="0.15" />
        </filter>
        <filter id="dt-shadow-sm" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#1C2340" floodOpacity="0.1" />
        </filter>
        <filter id="dt-glow-filter" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Background glow */}
      <ellipse cx="250" cy="200" rx="180" ry="150" fill="url(#dt-glow)" />

      {/* Isometric base platform */}
      <g transform="translate(100, 180)">
        <path
          d="M150 0 L300 75 L150 150 L0 75 Z"
          fill="#EEF0FD"
          stroke="#3547D9"
          strokeWidth="1"
          strokeOpacity="0.2"
        />
        <path
          d="M0 75 L0 95 L150 170 L150 150 Z"
          fill="#E2E5F9"
        />
        <path
          d="M300 75 L300 95 L150 170 L150 150 Z"
          fill="#D5D9F5"
        />
      </g>

      {/* Main dashboard card */}
      <g filter="url(#dt-shadow)" className="transition-transform duration-300 hover:translate-y-[-2px]">
        <rect x="120" y="100" width="260" height="160" rx="12" fill="url(#dt-card-gradient)" />
        <rect x="120" y="100" width="260" height="32" rx="12" fill="#f8f9fc" />
        <path d="M120 132 L380 132" stroke="#e5e7eb" strokeWidth="1" />

        {/* Window controls */}
        <circle cx="138" cy="116" r="5" fill="#FF5F57" />
        <circle cx="156" cy="116" r="5" fill="#FFBD2E" />
        <circle cx="174" cy="116" r="5" fill="#28C840" />

        {/* Title */}
        <text x="200" y="121" fontSize="10" fontWeight="600" fill="#1C2340">Directory Tracker</text>

        {/* Progress bar */}
        <rect x="135" y="145" width="230" height="8" rx="4" fill="#E5E7EB" />
        <rect x="135" y="145" width="138" height="8" rx="4" fill="url(#dt-blue-gradient)" />
        <text x="135" y="165" fontSize="8" fill="#6B7280">Progress: 60%</text>

        {/* Directory rows */}
        <g transform="translate(135, 175)">
          {/* Row 1 */}
          <rect x="0" y="0" width="24" height="24" rx="6" fill="url(#dt-orange-gradient)" />
          <text x="9" y="17" fontSize="12" fontWeight="700" fill="white">P</text>
          <text x="32" y="12" fontSize="9" fontWeight="600" fill="#1C2340">Product Hunt</text>
          <text x="32" y="22" fontSize="7" fill="#9CA3AF">producthunt.com</text>
          <rect x="160" y="4" width="50" height="16" rx="8" fill="#DCFCE7" />
          <text x="172" y="15" fontSize="7" fontWeight="600" fill="#16A34A">Listed</text>

          {/* Row 2 */}
          <g transform="translate(0, 32)">
            <rect x="0" y="0" width="24" height="24" rx="6" fill="url(#dt-gold-gradient)" />
            <text x="7" y="17" fontSize="12" fontWeight="700" fill="white">H</text>
            <text x="32" y="12" fontSize="9" fontWeight="600" fill="#1C2340">Hacker News</text>
            <text x="32" y="22" fontSize="7" fill="#9CA3AF">news.ycombinator.com</text>
            <rect x="160" y="4" width="50" height="16" rx="8" fill="#DBEAFE" />
            <text x="167" y="15" fontSize="7" fontWeight="600" fill="#2563EB">Pending</text>
          </g>
        </g>
      </g>

      {/* Floating status card - top right */}
      <g filter="url(#dt-shadow-sm)" transform="translate(330, 50)" className="animate-pulse">
        <rect x="0" y="0" width="90" height="50" rx="10" fill="white" />
        <circle cx="20" cy="25" r="12" fill="url(#dt-green-gradient)" />
        <path d="M15 25 L18 28 L25 21" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <text x="40" y="22" fontSize="14" fontWeight="700" fill="#1C2340">12</text>
        <text x="40" y="35" fontSize="8" fill="#6B7280">Listed</text>
      </g>

      {/* Floating card - left */}
      <g filter="url(#dt-shadow-sm)" transform="translate(40, 120)">
        <rect x="0" y="0" width="70" height="70" rx="10" fill="white" />
        <circle cx="35" cy="30" r="16" fill="url(#dt-purple-gradient)" />
        <text x="28" y="35" fontSize="14" fontWeight="700" fill="white">G2</text>
        <text x="12" y="55" fontSize="7" fontWeight="600" fill="#1C2340">g2.com</text>
        <text x="15" y="64" fontSize="6" fill="#9CA3AF">DA: 90</text>
      </g>

      {/* Floating checkmark */}
      <g filter="url(#dt-glow-filter)" transform="translate(400, 150)">
        <circle cx="20" cy="20" r="18" fill="url(#dt-green-gradient)" />
        <path d="M12 20 L18 26 L28 14" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Decorative dots */}
      <g fill="#3547D9" fillOpacity="0.3">
        <circle cx="70" cy="300" r="3" />
        <circle cx="85" cy="310" r="2" />
        <circle cx="60" cy="320" r="2" />
        <circle cx="430" cy="290" r="3" />
        <circle cx="445" cy="280" r="2" />
        <circle cx="420" cy="270" r="2" />
      </g>

      {/* Connection lines */}
      <g stroke="#3547D9" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="4 4">
        <line x1="110" y1="155" x2="70" y2="155" />
        <line x1="380" y1="180" x2="400" y2="160" />
        <line x1="375" y1="75" x2="330" y2="100" />
      </g>

      {/* Floating mini chart */}
      <g filter="url(#dt-shadow-sm)" transform="translate(30, 230)">
        <rect x="0" y="0" width="60" height="45" rx="8" fill="white" />
        <polyline
          points="10,35 20,25 30,30 40,15 50,20"
          fill="none"
          stroke="url(#dt-blue-gradient)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="50" cy="20" r="3" fill="#3547D9" />
      </g>
    </svg>
  );
}

export function StepImportIcon() {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16">
      <defs>
        <linearGradient id="import-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3547D9" />
          <stop offset="100%" stopColor="#5B6BE8" />
        </linearGradient>
        <filter id="import-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#3547D9" floodOpacity="0.2" />
        </filter>
      </defs>
      <rect x="10" y="10" width="60" height="60" rx="12" fill="#EEF0FD" filter="url(#import-shadow)" />
      <rect x="20" y="22" width="40" height="8" rx="2" fill="url(#import-gradient)" fillOpacity="0.3" />
      <rect x="20" y="34" width="32" height="8" rx="2" fill="url(#import-gradient)" fillOpacity="0.5" />
      <rect x="20" y="46" width="36" height="8" rx="2" fill="url(#import-gradient)" fillOpacity="0.7" />
      <path d="M48 26 L56 26 L56 56 L48 48" stroke="url(#import-gradient)" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M50 38 L58 38 M54 34 L58 38 L54 42" stroke="url(#import-gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function StepStatusIcon() {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16">
      <defs>
        <linearGradient id="status-blue" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3547D9" />
          <stop offset="100%" stopColor="#5B6BE8" />
        </linearGradient>
        <linearGradient id="status-green" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#34D399" />
        </linearGradient>
        <linearGradient id="status-yellow" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#FBBF24" />
        </linearGradient>
        <filter id="status-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#3547D9" floodOpacity="0.2" />
        </filter>
      </defs>
      <rect x="10" y="10" width="60" height="60" rx="12" fill="#EEF0FD" filter="url(#status-shadow)" />
      {/* Status badges */}
      <rect x="18" y="20" width="28" height="14" rx="7" fill="url(#status-green)" />
      <text x="25" y="30" fontSize="7" fontWeight="600" fill="white">Listed</text>
      <rect x="18" y="38" width="35" height="14" rx="7" fill="url(#status-yellow)" />
      <text x="23" y="48" fontSize="7" fontWeight="600" fill="white">Pending</text>
      <rect x="18" y="56" width="44" height="14" rx="7" fill="url(#status-blue)" />
      <text x="22" y="66" fontSize="7" fontWeight="600" fill="white">Submitted</text>
      {/* Checkmarks */}
      <circle cx="58" cy="27" r="8" fill="url(#status-green)" />
      <path d="M54 27 L57 30 L62 24" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function StepTrackIcon() {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16">
      <defs>
        <linearGradient id="track-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3547D9" />
          <stop offset="100%" stopColor="#5B6BE8" />
        </linearGradient>
        <filter id="track-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#3547D9" floodOpacity="0.2" />
        </filter>
      </defs>
      <rect x="10" y="10" width="60" height="60" rx="12" fill="#EEF0FD" filter="url(#track-shadow)" />
      {/* Chart bars */}
      <rect x="20" y="50" width="8" height="15" rx="2" fill="url(#track-gradient)" fillOpacity="0.4" />
      <rect x="32" y="40" width="8" height="25" rx="2" fill="url(#track-gradient)" fillOpacity="0.6" />
      <rect x="44" y="30" width="8" height="35" rx="2" fill="url(#track-gradient)" fillOpacity="0.8" />
      <rect x="56" y="22" width="8" height="43" rx="2" fill="url(#track-gradient)" />
      {/* Trend line */}
      <path d="M24 48 L36 38 L48 28 L60 20" stroke="#3547D9" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 3" />
      <circle cx="60" cy="20" r="4" fill="#3547D9" />
    </svg>
  );
}

export function FeatureFilterIcon() {
  return (
    <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="filter-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3547D9" />
          <stop offset="100%" stopColor="#5B6BE8" />
        </linearGradient>
      </defs>
      <rect x="5" y="5" width="50" height="50" rx="12" fill="#EEF0FD" />
      {/* Funnel shape */}
      <path d="M15 18 L45 18 L35 30 L35 42 L25 42 L25 30 Z" fill="url(#filter-gradient)" fillOpacity="0.2" stroke="url(#filter-gradient)" strokeWidth="2" />
      {/* Filter lines */}
      <line x1="18" y1="22" x2="42" y2="22" stroke="url(#filter-gradient)" strokeWidth="2" strokeLinecap="round" />
      <line x1="22" y1="28" x2="38" y2="28" stroke="url(#filter-gradient)" strokeWidth="2" strokeLinecap="round" />
      <line x1="26" y1="34" x2="34" y2="34" stroke="url(#filter-gradient)" strokeWidth="2" strokeLinecap="round" />
      {/* Dots */}
      <circle cx="12" cy="12" r="2" fill="#3547D9" fillOpacity="0.5" />
      <circle cx="48" cy="48" r="2" fill="#3547D9" fillOpacity="0.5" />
    </svg>
  );
}

export function FeatureSyncIcon() {
  return (
    <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="sync-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3547D9" />
          <stop offset="100%" stopColor="#5B6BE8" />
        </linearGradient>
      </defs>
      <rect x="5" y="5" width="50" height="50" rx="12" fill="#EEF0FD" />
      {/* Circular arrows */}
      <path d="M30 15 A15 15 0 1 1 15 30" fill="none" stroke="url(#sync-gradient)" strokeWidth="3" strokeLinecap="round" />
      <path d="M30 45 A15 15 0 1 1 45 30" fill="none" stroke="url(#sync-gradient)" strokeWidth="3" strokeLinecap="round" />
      {/* Arrow heads */}
      <path d="M27 12 L30 15 L33 12" stroke="url(#sync-gradient)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M33 48 L30 45 L27 48" stroke="url(#sync-gradient)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {/* Center dot */}
      <circle cx="30" cy="30" r="4" fill="url(#sync-gradient)" />
    </svg>
  );
}

export function FeatureGlobeIcon() {
  return (
    <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="globe-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3547D9" />
          <stop offset="100%" stopColor="#5B6BE8" />
        </linearGradient>
      </defs>
      <rect x="5" y="5" width="50" height="50" rx="12" fill="#EEF0FD" />
      {/* Globe */}
      <circle cx="30" cy="30" r="16" fill="none" stroke="url(#globe-gradient)" strokeWidth="2" />
      <ellipse cx="30" cy="30" rx="8" ry="16" fill="none" stroke="url(#globe-gradient)" strokeWidth="1.5" />
      <line x1="14" y1="30" x2="46" y2="30" stroke="url(#globe-gradient)" strokeWidth="1.5" />
      <path d="M17 22 Q30 25 43 22" fill="none" stroke="url(#globe-gradient)" strokeWidth="1.5" />
      <path d="M17 38 Q30 35 43 38" fill="none" stroke="url(#globe-gradient)" strokeWidth="1.5" />
      {/* Nodes */}
      <circle cx="22" cy="22" r="3" fill="url(#globe-gradient)" />
      <circle cx="38" cy="38" r="3" fill="url(#globe-gradient)" />
      <circle cx="38" cy="22" r="2" fill="#3547D9" fillOpacity="0.5" />
    </svg>
  );
}

export function FeatureAnalyticsIcon() {
  return (
    <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="analytics-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3547D9" />
          <stop offset="100%" stopColor="#5B6BE8" />
        </linearGradient>
        <linearGradient id="analytics-green" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#34D399" />
        </linearGradient>
      </defs>
      <rect x="5" y="5" width="50" height="50" rx="12" fill="#EEF0FD" />
      {/* Chart area */}
      <path d="M12 45 L12 20 L18 28 L26 22 L34 30 L42 18 L48 25 L48 45 Z" fill="url(#analytics-gradient)" fillOpacity="0.2" />
      <polyline points="12,20 18,28 26,22 34,30 42,18 48,25" fill="none" stroke="url(#analytics-gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {/* Data points */}
      <circle cx="18" cy="28" r="3" fill="url(#analytics-gradient)" />
      <circle cx="26" cy="22" r="3" fill="url(#analytics-gradient)" />
      <circle cx="34" cy="30" r="3" fill="url(#analytics-gradient)" />
      <circle cx="42" cy="18" r="3" fill="url(#analytics-green)" />
      {/* Trend arrow */}
      <path d="M44 16 L48 12 L52 16" stroke="url(#analytics-green)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="48" y1="12" x2="48" y2="20" stroke="url(#analytics-green)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function BackgroundPattern() {
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="dt-dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="#3547D9" fillOpacity="0.3" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#dt-dots)" />
    </svg>
  );
}
