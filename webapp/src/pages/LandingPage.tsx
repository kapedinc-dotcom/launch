import { Link } from "react-router-dom";
import { ArrowRight, Play, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PublicNav } from "@/components/PublicNav";

// Hero Illustration - Rocket with floating elements
const HeroIllustration = () => (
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

      {/* Filters */}
      <filter id="cardShadow" x="-50%" y="-50%" width="200%" height="200%">
        <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#1C2340" floodOpacity="0.15" />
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
        <circle key={i} cx={100 + i * 60} cy={50 + (i % 3) * 20} r="3" fill="#3547D9" />
      ))}
      {[...Array(6)].map((_, i) => (
        <circle key={i} cx={80 + i * 80} cy={420 + (i % 2) * 30} r="2" fill="#94A3B8" />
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

    {/* Floating Card 4 - Bottom Right */}
    <g filter="url(#cardShadow)" transform="translate(450, 340)">
      <rect x="0" y="0" width="100" height="100" rx="12" fill="url(#cardGradient)" stroke="#E2E8F0" strokeWidth="1" />
      {/* Mini badge grid */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${12 + (i % 2) * 40}, ${12 + Math.floor(i / 2) * 40})`}>
          <rect width="32" height="32" rx="6" fill={i === 0 ? "#F97316" : i === 1 ? "#3547D9" : i === 2 ? "#22C55E" : "#8B5CF6"} opacity="0.15" />
          <rect x="6" y="6" width="20" height="20" rx="4" fill={i === 0 ? "#F97316" : i === 1 ? "#3547D9" : i === 2 ? "#22C55E" : "#8B5CF6"} />
        </g>
      ))}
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

// Directory Tracker Illustration
const DirectoryTrackerIcon = () => (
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

// Launch Velocity Illustration
const LaunchVelocityIcon = () => (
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
        <g key={i} transform={`rotate(${angle})`}>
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

// Badge Wall Illustration
const BadgeWallIcon = () => (
  <svg viewBox="0 0 80 80" className="w-16 h-16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="badgeBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#EEF0FD" />
        <stop offset="100%" stopColor="#E0E4FC" />
      </linearGradient>
      <linearGradient id="badge1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F97316" />
        <stop offset="100%" stopColor="#EA580C" />
      </linearGradient>
      <linearGradient id="badge2" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#3547D9" />
        <stop offset="100%" stopColor="#2d3db8" />
      </linearGradient>
      <linearGradient id="badge3" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#22C55E" />
        <stop offset="100%" stopColor="#16A34A" />
      </linearGradient>
      <linearGradient id="badge4" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#8B5CF6" />
        <stop offset="100%" stopColor="#7C3AED" />
      </linearGradient>
      <linearGradient id="shineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="white" stopOpacity="0.6" />
        <stop offset="50%" stopColor="white" stopOpacity="0" />
      </linearGradient>
      <filter id="badgeShadow" x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#1C2340" floodOpacity="0.15" />
      </filter>
    </defs>

    {/* Background */}
    <rect width="80" height="80" rx="16" fill="url(#badgeBg)" />

    {/* Badge grid */}
    <g filter="url(#badgeShadow)">
      {/* Badge 1 - Orange */}
      <g transform="translate(12, 12)">
        <rect width="24" height="24" rx="6" fill="url(#badge1)" />
        <rect width="24" height="12" rx="6" fill="url(#shineGradient)" />
        <path d="M12 6 L14 10 L18 10 L15 13 L16 17 L12 15 L8 17 L9 13 L6 10 L10 10 Z" fill="white" opacity="0.9" />
      </g>

      {/* Badge 2 - Blue */}
      <g transform="translate(44, 12)">
        <rect width="24" height="24" rx="6" fill="url(#badge2)" />
        <rect width="24" height="12" rx="6" fill="url(#shineGradient)" />
        <text x="12" y="17" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">#1</text>
      </g>

      {/* Badge 3 - Green */}
      <g transform="translate(12, 44)">
        <rect width="24" height="24" rx="6" fill="url(#badge3)" />
        <rect width="24" height="12" rx="6" fill="url(#shineGradient)" />
        <path d="M8 16 L11 19 L16 12" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>

      {/* Badge 4 - Purple */}
      <g transform="translate(44, 44)">
        <rect width="24" height="24" rx="6" fill="url(#badge4)" />
        <rect width="24" height="12" rx="6" fill="url(#shineGradient)" />
        <circle cx="12" cy="14" r="6" fill="white" opacity="0.3" />
        <circle cx="12" cy="14" r="4" fill="white" opacity="0.6" />
      </g>
    </g>

    {/* Sparkle effects */}
    <circle cx="70" cy="10" r="3" fill="#FBBF24" opacity="0.8" />
    <circle cx="10" cy="70" r="2" fill="#3547D9" opacity="0.5" />
  </svg>
);

// Decorative quote marks for testimonials
const QuoteDecoration = () => (
  <svg viewBox="0 0 40 32" className="w-10 h-8 text-[#3547D9] opacity-10" fill="currentColor">
    <path d="M0 20.8C0 27.2 4.8 32 11.2 32c4.8 0 8.8-4 8.8-8.8 0-4.8-4-8.8-8.8-8.8-.8 0-1.6.16-2.4.32C10.4 7.52 16 2.4 16 2.4L12.8 0S0 8.8 0 20.8zM20 20.8c0 6.4 4.8 11.2 11.2 11.2 4.8 0 8.8-4 8.8-8.8 0-4.8-4-8.8-8.8-8.8-.8 0-1.6.16-2.4.32C30.4 7.52 36 2.4 36 2.4L32.8 0S20 8.8 20 20.8z" />
  </svg>
);

// Hero sparkle decorations
const HeroSparkles = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 1 }}>
    {/* Top-left area: size 16px */}
    <div style={{ position: 'absolute', top: '8%', left: '2%', opacity: 1 }}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <line x1="12" y1="2" x2="12" y2="22" stroke="#000000" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="2" y1="12" x2="22" y2="12" stroke="#000000" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" stroke="#000000" strokeWidth="1" strokeLinecap="round"/>
        <line x1="19.07" y1="4.93" x2="4.93" y2="19.07" stroke="#000000" strokeWidth="1" strokeLinecap="round"/>
      </svg>
    </div>
    {/* Top area center-left: size 24px */}
    <div style={{ position: 'absolute', top: '5%', left: '22%', opacity: 1 }}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <line x1="12" y1="2" x2="12" y2="22" stroke="#000000" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="2" y1="12" x2="22" y2="12" stroke="#000000" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" stroke="#000000" strokeWidth="1" strokeLinecap="round"/>
        <line x1="19.07" y1="4.93" x2="4.93" y2="19.07" stroke="#000000" strokeWidth="1" strokeLinecap="round"/>
      </svg>
    </div>
    {/* Top-right: size 18px */}
    <div style={{ position: 'absolute', top: '10%', right: '5%', opacity: 1 }}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <line x1="12" y1="2" x2="12" y2="22" stroke="#000000" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="2" y1="12" x2="22" y2="12" stroke="#000000" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" stroke="#000000" strokeWidth="1" strokeLinecap="round"/>
        <line x1="19.07" y1="4.93" x2="4.93" y2="19.07" stroke="#000000" strokeWidth="1" strokeLinecap="round"/>
      </svg>
    </div>
    {/* Right side middle: size 28px */}
    <div style={{ position: 'absolute', top: '35%', right: '2%', opacity: 1 }}>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <line x1="12" y1="2" x2="12" y2="22" stroke="#000000" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="2" y1="12" x2="22" y2="12" stroke="#000000" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" stroke="#000000" strokeWidth="1" strokeLinecap="round"/>
        <line x1="19.07" y1="4.93" x2="4.93" y2="19.07" stroke="#000000" strokeWidth="1" strokeLinecap="round"/>
      </svg>
    </div>
    {/* Bottom-right: size 14px */}
    <div style={{ position: 'absolute', bottom: '15%', right: '8%', opacity: 1 }}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
        <line x1="12" y1="2" x2="12" y2="22" stroke="#000000" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="2" y1="12" x2="22" y2="12" stroke="#000000" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" stroke="#000000" strokeWidth="1" strokeLinecap="round"/>
        <line x1="19.07" y1="4.93" x2="4.93" y2="19.07" stroke="#000000" strokeWidth="1" strokeLinecap="round"/>
      </svg>
    </div>
    {/* Bottom-left: size 20px */}
    <div style={{ position: 'absolute', bottom: '20%', left: '3%', opacity: 1 }}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <line x1="12" y1="2" x2="12" y2="22" stroke="#000000" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="2" y1="12" x2="22" y2="12" stroke="#000000" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" stroke="#000000" strokeWidth="1" strokeLinecap="round"/>
        <line x1="19.07" y1="4.93" x2="4.93" y2="19.07" stroke="#000000" strokeWidth="1" strokeLinecap="round"/>
      </svg>
    </div>
    {/* Middle-left: size 12px */}
    <div style={{ position: 'absolute', top: '50%', left: '1%', opacity: 1 }}>
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
        <line x1="12" y1="2" x2="12" y2="22" stroke="#000000" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="2" y1="12" x2="22" y2="12" stroke="#000000" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" stroke="#000000" strokeWidth="1" strokeLinecap="round"/>
        <line x1="19.07" y1="4.93" x2="4.93" y2="19.07" stroke="#000000" strokeWidth="1" strokeLinecap="round"/>
      </svg>
    </div>
    {/* Upper-center: size 16px */}
    <div style={{ position: 'absolute', top: '2%', left: '45%', opacity: 1 }}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <line x1="12" y1="2" x2="12" y2="22" stroke="#000000" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="2" y1="12" x2="22" y2="12" stroke="#000000" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" stroke="#000000" strokeWidth="1" strokeLinecap="round"/>
        <line x1="19.07" y1="4.93" x2="4.93" y2="19.07" stroke="#000000" strokeWidth="1" strokeLinecap="round"/>
      </svg>
    </div>
  </div>
);

// Background decorative blobs
const BackgroundBlobs = () => (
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

// Floating dots pattern
const FloatingDots = () => (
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

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F8F9FC] font-['DM_Sans',sans-serif] relative">
      <PublicNav />
      <FloatingDots />

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-16 relative">
        <BackgroundBlobs />
        <HeroSparkles />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#EEF0FD] text-[#3547D9] rounded-full text-xs font-semibold mb-8 tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3547D9]" />
              NOW MONITORING 24+ DIRECTORIES
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-[1.05] tracking-tight mb-4" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
              Architecting Your<br />
              <span className="text-[#3547D9]">Launch Authority.</span>
            </h1>
            <p className="text-lg text-gray-500 max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed">
              The high-performance command center for founders. Automate directory tracking, curate social proof, and master your listing journey with executive precision.
            </p>
            <div className="flex items-center justify-center lg:justify-start gap-4 flex-wrap">
              <Link to="/login">
                <Button className="bg-[#3547D9] hover:bg-[#2d3db8] text-white rounded-xl h-11 px-6 text-sm font-semibold shadow-md hover:shadow-lg transition-all">
                  Start Your Launch Free
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
              </Link>
              <button className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
                <div className="w-9 h-9 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center">
                  <Play className="w-3.5 h-3.5 text-[#3547D9] ml-0.5" fill="currentColor" />
                </div>
                Watch the Workflow
              </button>
            </div>
          </div>

          {/* Hero Illustration */}
          <div className="hidden lg:block">
            <HeroIllustration />
          </div>
        </div>

        {/* Product preview */}
        <div className="mt-16 relative">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-5 text-left max-w-2xl mx-auto overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center text-lg">
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
                    <defs>
                      <linearGradient id="miniRocket" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#F97316" />
                        <stop offset="100%" stopColor="#EA580C" />
                      </linearGradient>
                    </defs>
                    <path d="M12 2C8 6 6 10 6 14c0 2 1 3 2 4l1 4h6l1-4c1-1 2-2 2-4 0-4-2-8-6-12z" fill="url(#miniRocket)" />
                    <circle cx="12" cy="11" r="2" fill="white" />
                  </svg>
                </div>
                <div>
                  <div className="font-bold text-gray-900 text-sm">Product Launch Campaign</div>
                  <div className="text-xs text-gray-400">Tracking since Oct/21</div>
                </div>
              </div>
              <span className="px-2.5 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">ACTIVE NOW</span>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-50">
              {[
                { label: "Current Rank", value: "#1" },
                { label: "Total Upvotes", value: "2,840" },
                { label: "Visitors", value: "5.2k" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-xs text-gray-400 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-20 relative">
        {/* Decorative elements */}
        <svg className="absolute right-0 top-20 w-64 h-64 opacity-10" viewBox="0 0 200 200" fill="none">
          <circle cx="100" cy="100" r="80" stroke="#3547D9" strokeWidth="0.5" strokeDasharray="4 4" />
          <circle cx="100" cy="100" r="60" stroke="#3547D9" strokeWidth="0.5" strokeDasharray="4 4" />
          <circle cx="100" cy="100" r="40" stroke="#3547D9" strokeWidth="0.5" strokeDasharray="4 4" />
        </svg>

        <div className="mb-3">
          <span className="text-xs font-semibold text-[#3547D9] uppercase tracking-widest">Core Infrastructure</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 max-w-sm leading-tight" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
            Strategic distribution, measured in real-time.
          </h2>
          <p className="text-gray-500 max-w-sm text-sm leading-relaxed">
            Replace manual spreadsheets with a unified system designed for modern startup operations.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {/* Directory Tracker */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="mb-4">
              <DirectoryTrackerIcon />
            </div>
            <h3 className="font-bold text-gray-900 mb-2" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>Directory Tracker</h3>
            <p className="text-sm text-gray-500 leading-relaxed mb-4">A centralized hub to manage your submission lifecycle across 25+ major tech directories.</p>
            <div className="flex gap-1.5 flex-wrap">
              {["Product Hunt", "Hacker News", "SaaSWorthy", "BetaList"].map((t) => (
                <span key={t} className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs font-medium">{t}</span>
              ))}
            </div>
            <button className="mt-4 text-xs font-semibold text-[#3547D9] flex items-center gap-1 hover:gap-2 transition-all">
              Learn More <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          {/* Launch Velocity - highlighted */}
          <div className="bg-[#1C2340] rounded-2xl p-6 text-white hover:shadow-md transition-shadow relative overflow-hidden">
            {/* Decorative background */}
            <svg className="absolute -right-10 -top-10 w-40 h-40 opacity-10" viewBox="0 0 100 100" fill="none">
              <circle cx="50" cy="50" r="40" stroke="white" strokeWidth="1" />
              <circle cx="50" cy="50" r="30" stroke="white" strokeWidth="1" />
              <circle cx="50" cy="50" r="20" stroke="white" strokeWidth="1" />
            </svg>

            <div className="mb-4 relative z-10">
              <LaunchVelocityIcon />
            </div>
            <h3 className="font-bold text-white mb-2" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>Launch Velocity</h3>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">Predictive analytics to determine your optimal launch window based on historical traffic patterns.</p>
            <div className="bg-white/5 rounded-xl p-3 border border-white/10">
              <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">OPTIMAL WINDOW</div>
              <div className="text-xl font-bold text-white">Tuesday, 00:01</div>
            </div>
          </div>

          {/* Badge Wall */}
          <div id="badge" className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="mb-4">
              <BadgeWallIcon />
            </div>
            <h3 className="font-bold text-gray-900 mb-2" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>The Badge Wall</h3>
            <p className="text-sm text-gray-500 leading-relaxed mb-4">The definitive way to showcase your startup's achievements. A single line of code provides a beautiful, minimal, and high-trust wall of fame.</p>
            <div className="grid grid-cols-2 gap-2 mb-4">
              {[
                { name: "Product Hunt", color: "#F97316" },
                { name: "Top #1", color: "#3547D9" },
                { name: "Dev Division", color: "#22C55E" },
                { name: "Early Bkrs", color: "#8B5CF6" }
              ].map((b) => (
                <div key={b.name} className="bg-gray-50 rounded-lg p-2.5 text-center relative overflow-hidden">
                  <div className="w-6 h-6 rounded mx-auto mb-1 flex items-center justify-center" style={{ backgroundColor: `${b.color}20` }}>
                    <div className="w-4 h-4 rounded" style={{ backgroundColor: b.color }} />
                  </div>
                  <div className="text-xs text-gray-500">{b.name}</div>
                </div>
              ))}
            </div>
            <button className="w-full h-8 rounded-lg border border-[#3547D9] text-[#3547D9] text-xs font-semibold hover:bg-[#EEF0FD] transition-colors">
              Preview Your Wall
            </button>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-6xl mx-auto px-6 py-20 relative">
        {/* Decorative background */}
        <svg className="absolute left-0 top-0 w-48 h-48 opacity-5" viewBox="0 0 200 200" fill="none">
          <path d="M0 100C0 44.77 44.77 0 100 0s100 44.77 100 100-44.77 100-100 100S0 155.23 0 100z" fill="#3547D9" />
        </svg>

        <div className="text-center mb-3">
          <span className="text-xs font-semibold text-[#3547D9] uppercase tracking-widest">Founder Intelligence</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 text-center mb-12" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
          Trusted by the next generation of giants.
        </h2>
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { quote: "Executive Horizon turned our chaotic launch into a systematic win. We hit #1 on Product Hunt with half the stress.", name: "Marcus Chen", role: "Founder, The Gradient" },
            { quote: "The Badge Wall alone is worth the subscription. It brought an immediate lift to our landing page conversion rate.", name: "Sarah Jenkins", role: "CEO, SlowAI" },
            { quote: "Finally, a tool built for founders who value their time. The automated tracking is a complete game-changer.", name: "David Volkov", role: "Founder, Notion Design" },
          ].map((t) => (
            <div key={t.name} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm relative">
              {/* Quote decoration */}
              <div className="absolute top-4 right-4">
                <QuoteDecoration />
              </div>

              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-sm text-gray-700 leading-relaxed mb-5 italic relative z-10">"{t.quote}"</p>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white relative overflow-hidden">
                  <svg viewBox="0 0 32 32" className="absolute inset-0 w-full h-full">
                    <defs>
                      <linearGradient id={`avatar-${t.name}`} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#3547D9" />
                        <stop offset="100%" stopColor="#1C2340" />
                      </linearGradient>
                    </defs>
                    <rect width="32" height="32" fill={`url(#avatar-${t.name})`} />
                  </svg>
                  <span className="relative z-10">{t.name[0]}</span>
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">{t.name}</div>
                  <div className="text-xs text-gray-400">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="bg-[#1C2340] rounded-3xl px-8 py-16 text-center relative overflow-hidden">
          {/* Decorative elements */}
          <svg className="absolute -left-20 -top-20 w-64 h-64 opacity-10" viewBox="0 0 200 200" fill="none">
            <circle cx="100" cy="100" r="80" stroke="white" strokeWidth="1" />
            <circle cx="100" cy="100" r="60" stroke="white" strokeWidth="1" />
            <circle cx="100" cy="100" r="40" stroke="white" strokeWidth="1" />
          </svg>
          <svg className="absolute -right-10 -bottom-10 w-48 h-48 opacity-10" viewBox="0 0 200 200" fill="none">
            <rect x="40" y="40" width="120" height="120" rx="20" stroke="white" strokeWidth="1" transform="rotate(15 100 100)" />
            <rect x="60" y="60" width="80" height="80" rx="15" stroke="white" strokeWidth="1" transform="rotate(15 100 100)" />
          </svg>

          {/* Floating sparkles */}
          <svg className="absolute top-8 right-20 w-6 h-6" viewBox="0 0 24 24" fill="#FBBF24">
            <path d="M12 0L14 8L22 10L14 12L12 20L10 12L2 10L10 8Z" />
          </svg>
          <svg className="absolute bottom-12 left-16 w-4 h-4 opacity-60" viewBox="0 0 24 24" fill="#FBBF24">
            <path d="M12 0L14 8L22 10L14 12L12 20L10 12L2 10L10 8Z" />
          </svg>

          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 relative z-10" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
            Ready to architect<br />your legacy?
          </h2>
          <p className="text-gray-400 text-sm mb-8 max-w-sm mx-auto relative z-10">
            Join over 500+ elite founders who have abandoned spreadsheets for professional-grade launch infrastructure.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap relative z-10">
            <Link to="/login">
              <Button className="bg-white text-[#1C2340] hover:bg-gray-100 rounded-xl h-11 px-6 text-sm font-semibold shadow-sm">
                Get started Free
              </Button>
            </Link>
            <button className="h-11 px-6 rounded-xl border border-white/20 text-white text-sm font-medium hover:bg-white/10 transition-colors">
              Talk to an Architect
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="max-w-6xl mx-auto px-6 py-10 border-t border-gray-200">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-md bg-[#3547D9] flex items-center justify-center relative overflow-hidden">
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 28 28" fill="none">
                  <defs>
                    <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#3547D9" />
                      <stop offset="100%" stopColor="#2d3db8" />
                    </linearGradient>
                  </defs>
                  <rect width="28" height="28" rx="6" fill="url(#logoGradient)" />
                </svg>
                <svg width="14" height="14" fill="white" viewBox="0 0 24 24" className="relative z-10"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
              </div>
              <span className="font-bold text-gray-900 text-sm" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>Executive Horizon</span>
            </div>
            <p className="text-xs text-gray-400 max-w-xs">The premier command center for startup listing management and social proof automation.</p>
          </div>
          <div className="grid grid-cols-3 gap-8 text-sm">
            <div>
              <div className="font-semibold text-gray-900 mb-3">Product</div>
              <div className="space-y-2 text-gray-400">
                <div><Link to="/features/directory-tracker" className="hover:text-gray-600">Tracker</Link></div>
                <div><Link to="/features/badge-wall" className="hover:text-gray-600">Badge Wall</Link></div>
                <div><a href="#" className="hover:text-gray-600">Pricing</a></div>
              </div>
            </div>
            <div>
              <div className="font-semibold text-gray-900 mb-3">Company</div>
              <div className="space-y-2 text-gray-400">
                <div><a href="#" className="hover:text-gray-600">About</a></div>
                <div><a href="#" className="hover:text-gray-600">Blog</a></div>
                <div><a href="#" className="hover:text-gray-600">Privacy</a></div>
                <div><a href="#" className="hover:text-gray-600">Terms</a></div>
              </div>
            </div>
            <div>
              <div className="font-semibold text-gray-900 mb-3">Resources</div>
              <div className="space-y-2 text-gray-400">
                <div><a href="#" className="hover:text-gray-600">Support</a></div>
                <div><a href="#" className="hover:text-gray-600">Content</a></div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-gray-100 flex justify-between items-center">
          <p className="text-xs text-gray-400">© 2024 Executive Horizon. All rights reserved.</p>
          <div className="flex gap-3 text-gray-400">
            <a href="#" className="hover:text-gray-600">
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
