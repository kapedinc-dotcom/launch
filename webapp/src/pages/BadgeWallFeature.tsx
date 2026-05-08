import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Shield, Copy, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PublicNav } from "@/components/PublicNav";
import {
  BadgeWallHeroIllustration,
  BenefitInfiniteIcon,
  BenefitSparkleIcon,
  BenefitCodeIcon,
  BenefitShieldIcon,
  BadgeWallBackgroundPattern,
  SparkleDecoration,
} from "@/components/illustrations/BadgeWallIllustrations";

const benefits = [
  {
    Icon: BenefitInfiniteIcon,
    title: "One embed, infinite badges",
    description: "Add a single line of code to your site. Every badge you earn automatically appears in your wall — no code changes needed.",
  },
  {
    Icon: BenefitSparkleIcon,
    title: "Converts visitors to believers",
    description: "Social proof from recognized platforms (Product Hunt, G2, Capterra) dramatically increases trust and signup rates.",
  },
  {
    Icon: BenefitCodeIcon,
    title: "Copy-paste simple",
    description: "No APIs, no SDKs. Just a snippet. Paste it anywhere — Webflow, Framer, Next.js, Notion — it just works.",
  },
  {
    Icon: BenefitShieldIcon,
    title: "Curated, not cluttered",
    description: "You control exactly which badges are displayed. Showcase your best achievements, hide the rest.",
  },
];

const badgeExamples = [
  { name: "Product Hunt", label: "#1 Product of the Day", color: "#FF6154" },
  { name: "Hacker News", label: "Launched on HN", color: "#FF6600" },
  { name: "BetaList", label: "Featured on BetaList", color: "#1A73E8" },
  { name: "G2", label: "High Performer", color: "#FF492C" },
  { name: "SaaSWorthy", label: "Top Rated", color: "#5C6BC0" },
  { name: "Capterra", label: "Best Value", color: "#00A9E0" },
];

const embedCode = `<script src="https://startup.tavalabs.app/badge-wall.js"></script>
<div id="eh-badge-wall" data-id="YOUR_ID"></div>`;

export default function BadgeWallFeature() {
  return (
    <div className="min-h-screen bg-[#F8F9FC] font-['DM_Sans',sans-serif]">
      <PublicNav />

      {/* HERO */}
      <section className="relative max-w-6xl mx-auto px-6 pt-20 pb-16 overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-30">
          <BadgeWallBackgroundPattern />
        </div>

        {/* Floating sparkles decoration */}
        <div className="absolute top-20 left-10 animate-pulse">
          <SparkleDecoration className="opacity-60" />
        </div>
        <div className="absolute top-40 right-20 animate-pulse delay-500">
          <SparkleDecoration className="opacity-40 w-4 h-4" />
        </div>
        <div className="absolute bottom-20 left-1/4 animate-pulse delay-1000">
          <SparkleDecoration className="opacity-50 w-5 h-5" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center relative">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#EEF0FD] text-[#3547D9] rounded-full text-xs font-semibold mb-6 tracking-wide">
              <Shield className="w-3 h-3" />
              BADGE WALL
            </div>
            <h1
              className="text-5xl font-extrabold text-gray-900 leading-[1.05] tracking-tight mb-5"
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            >
              Turn listings into social proof.
            </h1>
            <p className="text-lg text-gray-500 leading-relaxed mb-8">
              Every directory badge you earn deserves to be seen. The Badge Wall lets you showcase all your achievements in a beautiful, embeddable wall — one line of code, everywhere.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/login">
                <Button className="bg-[#3547D9] hover:bg-[#2d3db8] text-white rounded-xl h-11 px-6 text-sm font-semibold shadow-md hover:shadow-lg transition-all">
                  Build your wall free
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
              </Link>
              <Link to="/features/directory-tracker">
                <Button variant="outline" className="rounded-xl h-11 px-6 text-sm font-semibold border-gray-200 text-gray-700 hover:bg-gray-50 transition-all">
                  See Directory Tracker
                </Button>
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-5">
              {["Free to build", "Copy-paste embed", "Curated display"].map((t) => (
                <div key={t} className="flex items-center gap-1.5 text-sm text-gray-500">
                  <CheckCircle2 className="w-4 h-4 text-[#3547D9]" />
                  {t}
                </div>
              ))}
            </div>
          </div>

          {/* Hero Illustration */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-[#3547D9]/10 via-[#F59E0B]/5 to-[#5B6BE8]/10 rounded-3xl blur-2xl" />
            <div className="relative">
              <BadgeWallHeroIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* Badge Wall Preview */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <span className="font-bold text-gray-900 text-sm" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
              Badge Wall Preview
            </span>
            <span className="text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded-full border border-gray-100">
              6 badges active
            </span>
          </div>
          <div className="p-5 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {badgeExamples.map((badge) => (
              <div
                key={badge.name}
                className="rounded-xl border border-gray-100 p-3 flex flex-col items-center gap-2 hover:shadow-md transition-all hover:scale-105 group cursor-pointer"
              >
                <div className="relative">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center text-white text-sm font-black transition-transform group-hover:rotate-3"
                    style={{ backgroundColor: badge.color }}
                  >
                    {badge.name[0]}
                  </div>
                  {/* Shine effect */}
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="text-center">
                  <div className="text-xs font-semibold text-gray-800 leading-tight">{badge.name}</div>
                  <div className="text-[10px] text-gray-400 mt-0.5 leading-tight">{badge.label}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="px-5 pb-5">
            <div className="bg-[#1C2340] rounded-xl p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gray-400 uppercase tracking-wider">Embed snippet</span>
                <button className="flex items-center gap-1 text-[10px] text-gray-400 hover:text-white transition-colors">
                  <Copy className="w-3 h-3" />
                  Copy
                </button>
              </div>
              <pre className="text-[10px] text-green-400 font-mono leading-relaxed overflow-hidden">
                {`<script src="https://startup.tavalabs.app/badge-wall.js"></script>\n<div id="eh-badge-wall" />`}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* EMBED CODE SECTION */}
      <section className="relative bg-[#1C2340] py-16 overflow-hidden">
        {/* Decorative gradient blobs */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-[#3547D9]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#5B6BE8]/15 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#F59E0B]/5 rounded-full blur-3xl" />

        <div className="max-w-6xl mx-auto px-6 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-semibold text-[#6B7FE3] uppercase tracking-widest">Simple Integration</span>
              <h2
                className="text-3xl md:text-4xl font-extrabold text-white mt-3 mb-4"
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
              >
                Two lines of code.<br />Infinite credibility.
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Works anywhere HTML renders — Webflow, Framer, WordPress, custom React apps. If it renders HTML, your badge wall works there.
              </p>
              <div className="flex flex-wrap gap-3">
                {["Webflow", "Framer", "WordPress", "Next.js", "Notion", "Ghost"].map((platform) => (
                  <span key={platform} className="text-xs font-medium text-gray-300 bg-white/10 px-2.5 py-1 rounded-full hover:bg-white/20 transition-colors cursor-default">
                    {platform}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <div className="bg-white/5 rounded-2xl p-5 border border-white/10 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-gray-400 uppercase tracking-wider">Your embed code</span>
                  <button className="flex items-center gap-1.5 text-xs font-medium text-[#6B7FE3] hover:text-white transition-colors">
                    <Copy className="w-3.5 h-3.5" />
                    Copy snippet
                  </button>
                </div>
                <pre className="text-sm text-green-400 font-mono leading-relaxed whitespace-pre-wrap">
                  {embedCode}
                </pre>
              </div>
              <div className="mt-3 flex items-start gap-2 text-xs text-gray-500">
                <ExternalLink className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-gray-600" />
                Replace <code className="text-gray-300 bg-white/10 px-1 rounded mx-1">YOUR_ID</code> with your unique ID from your dashboard.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="relative max-w-6xl mx-auto px-6 py-20">
        {/* Subtle floating sparkles */}
        <div className="absolute top-10 right-10 opacity-30 animate-pulse">
          <SparkleDecoration />
        </div>
        <div className="absolute bottom-20 left-20 opacity-20 animate-pulse delay-700">
          <SparkleDecoration className="w-5 h-5" />
        </div>

        <div className="mb-3">
          <span className="text-xs font-semibold text-[#3547D9] uppercase tracking-widest">Why Badge Wall</span>
        </div>
        <h2
          className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-12 max-w-md leading-tight"
          style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
        >
          Built for founders who earn their reputation.
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((b) => (
            <div key={b.title} className="group">
              <div className="w-14 h-14 mb-4 transition-transform group-hover:scale-110 group-hover:-rotate-3">
                <b.Icon />
              </div>
              <h3 className="font-bold text-gray-900 mb-1.5" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
                {b.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">{b.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* QUOTE */}
      <section className="bg-white border-y border-gray-100">
        <div className="max-w-3xl mx-auto px-6 py-16 text-center relative">
          {/* Quote decorations */}
          <div className="absolute top-8 left-8 text-6xl text-[#3547D9]/10 font-serif">"</div>
          <div className="absolute bottom-8 right-8 text-6xl text-[#3547D9]/10 font-serif rotate-180">"</div>

          <p
            className="text-2xl md:text-3xl font-bold text-gray-900 leading-snug mb-6 relative"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
          >
            "The Badge Wall alone is worth the subscription. It brought an immediate lift to our landing page conversion rate."
          </p>
          <div className="flex items-center justify-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#3547D9] to-[#5B6BE8] flex items-center justify-center text-sm font-bold text-white">S</div>
            <div className="text-left">
              <div className="text-sm font-semibold text-gray-900">Sarah Jenkins</div>
              <div className="text-xs text-gray-400">CEO, SlowAI</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="relative bg-gradient-to-br from-[#3547D9] to-[#2d3db8] rounded-3xl px-8 py-16 text-center overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-56 h-56 bg-[#F59E0B]/20 rounded-full blur-3xl" />

          {/* Floating badge icons */}
          <div className="absolute top-8 left-12 w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white/40 text-xs font-bold">P</div>
          <div className="absolute top-16 right-16 w-6 h-6 rounded-md bg-white/10 flex items-center justify-center text-white/30 text-[10px] font-bold">H</div>
          <div className="absolute bottom-12 left-20 w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-white/30 text-xs font-bold">G</div>
          <div className="absolute bottom-20 right-12 w-6 h-6 rounded-md bg-white/10 flex items-center justify-center text-white/20 text-[10px] font-bold">B</div>

          <div className="relative">
            <Shield className="w-8 h-8 text-white/50 mx-auto mb-4" />
            <h2
              className="text-3xl md:text-4xl font-extrabold text-white mb-4"
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            >
              Your wall of fame awaits.
            </h2>
            <p className="text-blue-200 text-sm mb-8 max-w-sm mx-auto">
              Start collecting badges the moment you sign up. Your first embed is ready in under 5 minutes.
            </p>
            <Link to="/login">
              <Button className="bg-white text-[#3547D9] hover:bg-gray-100 rounded-xl h-11 px-8 text-sm font-semibold shadow-sm hover:shadow-lg transition-all">
                Build your Badge Wall
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="max-w-6xl mx-auto px-6 py-8 border-t border-gray-200">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-[#3547D9] flex items-center justify-center">
              <svg width="12" height="12" fill="white" viewBox="0 0 24 24">
                <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <span className="font-bold text-gray-900 text-sm" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
              Executive Horizon
            </span>
          </Link>
          <p className="text-xs text-gray-400">© 2024 Executive Horizon. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
