import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Rocket, ArrowRight, Loader2, Check, Star, Zap, TrendingUp, Target, Award } from "lucide-react";
import { PublicNav } from "@/components/PublicNav";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setLoading(true);
    const result = await authClient.emailOtp.sendVerificationOtp({
      email: email.trim(),
      type: "sign-in",
    });
    setLoading(false);

    if (result.error) {
      toast.error(result.error.message || "Failed to send code");
    } else {
      navigate("/verify-otp", { state: { email: email.trim() } });
    }
  };

  return (
    <>
      <PublicNav />
      <div className="min-h-screen bg-background flex">
      {/* Left side - branding block */}
      <div className="hidden lg:flex flex-1 flex-col justify-between p-12 bg-secondary border-r-2 border-black relative overflow-hidden">
        {/* Yellow geometric accent - top right corner */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-primary border-l-2 border-b-2 border-black" />

        {/* Decorative background patterns */}
        {/* Dotted grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Diagonal stripe decoration */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: "repeating-linear-gradient(45deg, white 0px, white 1px, transparent 1px, transparent 16px)",
          }}
        />

        {/* Floating geometric shapes */}
        {/* Large gradient orb - top left */}
        <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-gradient-to-br from-blue-400/20 to-transparent blur-3xl" />

        {/* Medium gradient orb - bottom right */}
        <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-gradient-to-tl from-primary/30 to-transparent blur-3xl" />

        {/* Floating circles */}
        <div className="absolute top-[15%] left-[10%] w-16 h-16 rounded-full border-2 border-white/10 bg-white/5" />
        <div className="absolute top-[25%] right-[20%] w-8 h-8 rounded-full bg-primary/30" />
        <div className="absolute bottom-[35%] left-[5%] w-12 h-12 rounded-full border border-white/20" />
        <div className="absolute top-[60%] right-[8%] w-6 h-6 rounded-full bg-white/10" />

        {/* Floating squares */}
        <div className="absolute top-[20%] right-[35%] w-10 h-10 border-2 border-white/10 rotate-12" />
        <div className="absolute bottom-[25%] right-[25%] w-6 h-6 bg-primary/20 rotate-45" />
        <div className="absolute top-[45%] left-[15%] w-8 h-8 border border-white/15 -rotate-12" />

        {/* Floating triangles (using CSS borders) */}
        <div
          className="absolute top-[35%] right-[12%] w-0 h-0 opacity-20"
          style={{
            borderLeft: "12px solid transparent",
            borderRight: "12px solid transparent",
            borderBottom: "20px solid white",
          }}
        />
        <div
          className="absolute bottom-[45%] left-[25%] w-0 h-0 opacity-15"
          style={{
            borderLeft: "8px solid transparent",
            borderRight: "8px solid transparent",
            borderBottom: "14px solid #FDE047",
          }}
        />

        {/* Floating checkmarks and stars */}
        <div className="absolute top-[18%] left-[35%] text-white/20">
          <Check className="w-5 h-5" />
        </div>
        <div className="absolute top-[55%] right-[18%] text-primary/40">
          <Star className="w-4 h-4 fill-current" />
        </div>
        <div className="absolute bottom-[40%] left-[8%] text-white/15">
          <Star className="w-3 h-3 fill-current" />
        </div>
        <div className="absolute top-[40%] right-[30%] text-white/20">
          <Zap className="w-4 h-4" />
        </div>

        {/* Floating premium award badges */}
        {/* Gold Award mini badge */}
        <div className="absolute top-[30%] left-[3%] animate-float-slow">
          <svg width="50" height="55" viewBox="0 0 50 55" fill="none">
            <defs>
              <linearGradient id="float-gold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FEF3C7" />
                <stop offset="40%" stopColor="#FCD34D" />
                <stop offset="100%" stopColor="#D97706" />
              </linearGradient>
              <filter id="float-gold-glow">
                <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#F59E0B" floodOpacity="0.5" />
              </filter>
            </defs>
            <circle cx="25" cy="22" r="18" fill="url(#float-gold)" filter="url(#float-gold-glow)" />
            <circle cx="25" cy="22" r="12" fill="#FEF3C7" />
            <path d="M25 14 L27 20 L33 21 L28 25 L29 31 L25 28 L21 31 L22 25 L17 21 L23 20 Z" fill="#F59E0B" />
            <rect x="10" y="42" width="30" height="8" rx="2" fill="#1F2937" />
            <text x="25" y="49" textAnchor="middle" fontSize="5" fill="white" fontWeight="700">TOP</text>
          </svg>
        </div>
        {/* Silver Shield mini badge */}
        <div className="absolute bottom-[55%] right-[5%] animate-float-medium">
          <svg width="45" height="50" viewBox="0 0 45 50" fill="none">
            <defs>
              <linearGradient id="float-silver" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F9FAFB" />
                <stop offset="50%" stopColor="#9CA3AF" />
                <stop offset="100%" stopColor="#6B7280" />
              </linearGradient>
            </defs>
            <path d="M22 2 L40 12 L40 28 C40 38 30 45 22 48 C14 45 4 38 4 28 L4 12 Z" fill="url(#float-silver)" />
            <path d="M15 25 L20 30 L30 20" stroke="#1F2937" strokeWidth="3" strokeLinecap="round" fill="none" />
          </svg>
        </div>
        {/* Crystal Award mini badge */}
        <div className="absolute top-[65%] left-[8%] animate-float-fast">
          <svg width="40" height="50" viewBox="0 0 40 50" fill="none">
            <defs>
              <linearGradient id="float-crystal" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#DBEAFE" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#2563EB" stopOpacity="0.8" />
              </linearGradient>
              <filter id="float-crystal-glow">
                <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#3B82F6" floodOpacity="0.5" />
              </filter>
            </defs>
            <path d="M20 0 L35 15 L28 42 L12 42 L5 15 Z" fill="url(#float-crystal)" filter="url(#float-crystal-glow)" />
            <path d="M20 0 L20 18 L5 15 Z" fill="white" fillOpacity="0.4" />
            <rect x="8" y="43" width="24" height="5" rx="1" fill="#1E3A8A" />
          </svg>
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary border-2 border-black brutal-shadow-sm flex items-center justify-center">
              <Rocket className="w-5 h-5 text-black" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">LaunchTrack</span>
          </div>
        </div>

        {/* Inline SVG Dashboard/Rocket Illustration */}
        <div className="relative z-10 flex justify-center my-4">
          <svg width="320" height="200" viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-2xl">
            {/* Background glow */}
            <defs>
              <linearGradient id="blueGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3547D9" />
                <stop offset="100%" stopColor="#5B6BE8" />
              </linearGradient>
              <linearGradient id="yellowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FDE047" />
                <stop offset="100%" stopColor="#FBBF24" />
              </linearGradient>
              <linearGradient id="cardGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="white" />
                <stop offset="100%" stopColor="#F1F5F9" />
              </linearGradient>
              <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            {/* Gold Award Badge - left */}
            <g transform="translate(5, 35)">
              <defs>
                <linearGradient id="goldMetal" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FEF3C7" />
                  <stop offset="30%" stopColor="#FCD34D" />
                  <stop offset="60%" stopColor="#F59E0B" />
                  <stop offset="100%" stopColor="#D97706" />
                </linearGradient>
                <filter id="goldGlow">
                  <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#F59E0B" floodOpacity="0.4" />
                </filter>
              </defs>
              {/* Ribbon tails */}
              <path d="M20 70 L28 85 L36 70" fill="#DC2626" />
              <path d="M64 70 L56 85 L48 70" fill="#EF4444" />
              {/* Medal circle */}
              <circle cx="42" cy="38" r="32" fill="url(#goldMetal)" filter="url(#goldGlow)" />
              <circle cx="42" cy="38" r="26" fill="none" stroke="#D97706" strokeWidth="2" />
              <circle cx="42" cy="38" r="20" fill="#FEF3C7" />
              {/* Star */}
              <path d="M42 22 L46 32 L56 34 L48 41 L50 51 L42 46 L34 51 L36 41 L28 34 L38 32 Z" fill="url(#goldMetal)" />
              {/* Shine */}
              <ellipse cx="34" cy="28" rx="12" ry="8" fill="white" fillOpacity="0.4" />
              {/* Text */}
              <rect x="16" y="72" width="52" height="14" rx="2" fill="#1F2937" />
              <text x="42" y="82" textAnchor="middle" fontSize="8" fontWeight="700" fill="white">TOP RATED</text>
              {/* Sparkle */}
              <path d="M72 15 L74 20 L79 21 L74 22 L72 27 L70 22 L65 21 L70 20 Z" fill="#FEF3C7" />
            </g>

            {/* Silver Shield Badge - center */}
            <g transform="translate(115, 25)">
              <defs>
                <linearGradient id="silverMetal" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F9FAFB" />
                  <stop offset="30%" stopColor="#E5E7EB" />
                  <stop offset="60%" stopColor="#9CA3AF" />
                  <stop offset="100%" stopColor="#6B7280" />
                </linearGradient>
                <filter id="silverShadow">
                  <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#374151" floodOpacity="0.3" />
                </filter>
              </defs>
              {/* Shield shape */}
              <path d="M45 5 L80 18 L80 45 C80 65 58 80 45 85 C32 80 10 65 10 45 L10 18 Z"
                fill="url(#silverMetal)" filter="url(#silverShadow)" />
              {/* Inner shield */}
              <path d="M45 15 L70 25 L70 42 C70 58 55 70 45 74 C35 70 20 58 20 42 L20 25 Z"
                fill="#F3F4F6" />
              {/* Checkmark emblem */}
              <circle cx="45" cy="45" r="16" fill="url(#silverMetal)" />
              <path d="M36 45 L42 51 L54 39" stroke="#1F2937" strokeWidth="4" strokeLinecap="round" fill="none" />
              {/* Shine */}
              <path d="M25 12 Q45 20 65 12 L65 28 Q45 20 25 28 Z" fill="white" fillOpacity="0.5" />
              {/* Text */}
              <text x="45" y="95" textAnchor="middle" fontSize="8" fontWeight="700" fill="#374151">VERIFIED</text>
            </g>

            {/* Crystal Award - right */}
            <g transform="translate(225, 30)">
              <defs>
                <linearGradient id="crystalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#DBEAFE" stopOpacity="0.9" />
                  <stop offset="40%" stopColor="#93C5FD" stopOpacity="0.7" />
                  <stop offset="70%" stopColor="#3B82F6" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.8" />
                </linearGradient>
                <filter id="crystalGlow">
                  <feDropShadow dx="0" dy="3" stdDeviation="5" floodColor="#3B82F6" floodOpacity="0.5" />
                </filter>
              </defs>
              {/* Crystal shape */}
              <path d="M40 0 L65 25 L52 72 L28 72 L15 25 Z" fill="url(#crystalGrad)" filter="url(#crystalGlow)" />
              {/* Facets */}
              <path d="M40 0 L40 28 L15 25 Z" fill="white" fillOpacity="0.4" />
              <path d="M40 0 L65 25 L40 28 Z" fill="#BFDBFE" fillOpacity="0.5" />
              {/* Shine line */}
              <path d="M28 12 L35 38 L30 72" stroke="white" strokeWidth="2" strokeOpacity="0.6" fill="none" />
              {/* Base */}
              <rect x="22" y="70" width="36" height="10" rx="2" fill="#1E3A8A" />
              <rect x="22" y="70" width="36" height="4" rx="2" fill="#2563EB" />
              {/* Text */}
              <text x="40" y="92" textAnchor="middle" fontSize="7" fontWeight="700" fill="#1E40AF">EXCELLENCE</text>
              {/* Sparkles */}
              <path d="M10 18 L12 23 L17 24 L12 25 L10 30 L8 25 L3 24 L8 23 Z" fill="white" fillOpacity="0.9" />
              <path d="M62 10 L63.5 14 L67 15 L63.5 16 L62 20 L60.5 16 L57 15 L60.5 14 Z" fill="white" fillOpacity="0.7" />
            </g>

            {/* Central rocket illustration */}
            <g transform="translate(140, 95)" filter="url(#glow)">
              {/* Rocket exhaust/flames */}
              <ellipse cx="20" cy="70" rx="12" ry="20" fill="url(#yellowGradient)" opacity="0.6"/>
              <ellipse cx="20" cy="65" rx="8" ry="15" fill="#FDE047"/>
              <ellipse cx="20" cy="60" rx="5" ry="10" fill="white" opacity="0.8"/>

              {/* Rocket body */}
              <path d="M20 0 L35 35 L35 55 L25 60 L15 60 L5 55 L5 35 Z" fill="url(#cardGradient)" stroke="#1e293b" strokeWidth="2"/>

              {/* Rocket window */}
              <circle cx="20" cy="25" r="8" fill="url(#blueGradient)" stroke="#1e293b" strokeWidth="1.5"/>
              <circle cx="18" cy="23" r="2" fill="white" opacity="0.6"/>

              {/* Rocket fins */}
              <path d="M5 45 L-5 60 L5 55 Z" fill="url(#blueGradient)" stroke="#1e293b" strokeWidth="1.5"/>
              <path d="M35 45 L45 60 L35 55 Z" fill="url(#blueGradient)" stroke="#1e293b" strokeWidth="1.5"/>

              {/* Rocket tip accent */}
              <path d="M20 0 L25 12 L15 12 Z" fill="url(#yellowGradient)" stroke="#1e293b" strokeWidth="1"/>
            </g>

            {/* Floating mini elements */}
            {/* Stars */}
            <g transform="translate(50, 130)">
              <path d="M6 0L7.5 4.5L12 6L7.5 7.5L6 12L4.5 7.5L0 6L4.5 4.5Z" fill="#FDE047" opacity="0.8"/>
            </g>
            <g transform="translate(260, 120)">
              <path d="M4 0L5 3L8 4L5 5L4 8L3 5L0 4L3 3Z" fill="white" opacity="0.6"/>
            </g>
            <g transform="translate(90, 95)">
              <path d="M3 0L3.75 2.25L6 3L3.75 3.75L3 6L2.25 3.75L0 3L2.25 2.25Z" fill="white" opacity="0.5"/>
            </g>

            {/* Sparkle dots */}
            <circle cx="280" cy="85" r="2" fill="white" opacity="0.4"/>
            <circle cx="35" cy="40" r="1.5" fill="#FDE047" opacity="0.6"/>
            <circle cx="300" cy="150" r="2.5" fill="white" opacity="0.3"/>
            <circle cx="15" cy="150" r="2" fill="#FDE047" opacity="0.5"/>
          </svg>
        </div>

        <div className="relative z-10 space-y-6">
          <h1 className="text-5xl font-bold leading-none text-white uppercase tracking-tight">
            TRACK EVERY<br />
            DIRECTORY.<br />
            <span className="text-primary">LAUNCH<br />EVERYWHERE.</span>
          </h1>
          <p className="text-blue-100 text-base leading-relaxed max-w-sm font-medium">
            The command center for founders who want to get listed on every startup directory, fast.
          </p>

          <div className="flex flex-wrap gap-2 mt-8">
            {["Product Hunt", "BetaList", "Hacker News", "Indie Hackers", "G2", "+26 more"].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-white/10 text-white text-xs font-bold border-2 border-white/30 font-mono"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-3 gap-3">
          {[
            { label: "Directories", value: "30+", icon: Target },
            { label: "Tracked", value: "100%", icon: TrendingUp },
            { label: "Free Forever", value: "$0", icon: Award },
          ].map((stat) => (
            <div key={stat.label} className="p-4 bg-white border-2 border-black brutal-shadow-sm relative overflow-hidden group">
              {/* Subtle icon illustration in background */}
              <div className="absolute -right-2 -bottom-2 opacity-[0.06] group-hover:opacity-[0.1] transition-opacity">
                <stat.icon className="w-16 h-16" />
              </div>
              {/* Small accent line */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#3547D9] to-primary" />
              <div className="relative z-10">
                <div className="text-2xl font-bold text-black font-mono">{stat.value}</div>
                <div className="text-gray-600 text-xs font-bold uppercase flex items-center gap-1">
                  <stat.icon className="w-3 h-3 text-[#3547D9]" />
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right side - login form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-9 h-9 bg-primary border-2 border-black brutal-shadow-sm flex items-center justify-center">
              <Rocket className="w-5 h-5 text-black" />
            </div>
            <span className="text-lg font-bold">LaunchTrack</span>
          </div>

          <div>
            <div className="inline-block bg-primary border-2 border-black brutal-shadow-sm px-3 py-1 mb-4">
              <span className="text-xs font-bold text-black uppercase font-mono">Get started free</span>
            </div>
            <h2 className="text-4xl font-bold text-foreground uppercase tracking-tight">SIGN IN</h2>
            <p className="text-muted-foreground mt-2 font-medium">Enter your email to receive a magic code</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground uppercase tracking-wide">Email address</label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="brutal-input h-12 text-foreground placeholder:text-muted-foreground"
                required
                autoFocus
              />
            </div>

            <Button
              type="submit"
              className="brutal-btn-yellow w-full h-12 text-base transition-all duration-100"
              disabled={loading}
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  Continue
                  <ArrowRight className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>
          </form>

          <p className="text-center text-xs text-muted-foreground font-mono">
            No password needed — we'll send you a one-time code.
          </p>
        </div>
      </div>
    </div>
    </>
  );
}
