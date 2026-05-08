import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, ListChecks, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PublicNav } from "@/components/PublicNav";
import {
  DirectoryTrackerHeroIllustration,
  StepImportIcon,
  StepStatusIcon,
  StepTrackIcon,
  FeatureFilterIcon,
  FeatureSyncIcon,
  FeatureGlobeIcon,
  FeatureAnalyticsIcon,
  BackgroundPattern,
} from "@/components/illustrations/DirectoryTrackerIllustrations";

const steps = [
  {
    number: "01",
    title: "Import your directories",
    description: "We pre-load 25+ of the top tech directories — Product Hunt, Hacker News, BetaList, SaaSWorthy, and more. Add custom ones anytime.",
    Icon: StepImportIcon,
  },
  {
    number: "02",
    title: "Set your submission status",
    description: "Mark each directory as Not Submitted, Pending, Submitted, Listed, or Rejected. Every status update is timestamped automatically.",
    Icon: StepStatusIcon,
  },
  {
    number: "03",
    title: "Track progress in real time",
    description: "Your dashboard updates instantly. See your overall listing rate, pending reviews, and which directories need attention next.",
    Icon: StepTrackIcon,
  },
];

const features = [
  {
    Icon: FeatureFilterIcon,
    title: "Smart Filtering",
    description: "Filter by status, category, domain authority, or traffic tier. Find exactly what needs your attention right now.",
  },
  {
    Icon: FeatureSyncIcon,
    title: "Live Status Sync",
    description: "Update submission statuses in one click. No spreadsheets, no manual tracking — everything lives in one place.",
  },
  {
    Icon: FeatureGlobeIcon,
    title: "25+ Directories Pre-loaded",
    description: "We've done the research. Every major startup directory is already in the system with metadata, DA scores, and traffic data.",
  },
  {
    Icon: FeatureAnalyticsIcon,
    title: "Campaign Analytics",
    description: "See your total listed count, pending reviews, and submission velocity over time — all from a single overview dashboard.",
  },
];

const directories = [
  { name: "Product Hunt", domain: "producthunt.com", da: 91, tier: "Tier 1" },
  { name: "Hacker News", domain: "news.ycombinator.com", da: 93, tier: "Tier 1" },
  { name: "BetaList", domain: "betalist.com", da: 74, tier: "Tier 2" },
  { name: "SaaSWorthy", domain: "saasworthy.com", da: 68, tier: "Tier 2" },
  { name: "G2", domain: "g2.com", da: 90, tier: "Tier 1" },
  { name: "Capterra", domain: "capterra.com", da: 88, tier: "Tier 1" },
];

const statusColors: Record<string, string> = {
  Listed: "bg-emerald-100 text-emerald-700",
  Pending: "bg-blue-100 text-blue-700",
  Submitted: "bg-indigo-100 text-indigo-700",
  "Not Submitted": "bg-gray-100 text-gray-500",
};

const mockStatuses = ["Listed", "Listed", "Submitted", "Pending", "Listed", "Not Submitted"];

export default function DirectoryTrackerFeature() {
  return (
    <div className="min-h-screen bg-[#F8F9FC] font-['DM_Sans',sans-serif]">
      <PublicNav />

      {/* HERO */}
      <section className="relative max-w-6xl mx-auto px-6 pt-20 pb-16 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-50">
          <BackgroundPattern />
        </div>
        <div className="grid lg:grid-cols-2 gap-16 items-center relative">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#EEF0FD] text-[#3547D9] rounded-full text-xs font-semibold mb-6 tracking-wide">
              <ListChecks className="w-3 h-3" />
              DIRECTORY TRACKER
            </div>
            <h1
              className="text-5xl font-extrabold text-gray-900 leading-[1.05] tracking-tight mb-5"
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            >
              Stop losing track of your listings.
            </h1>
            <p className="text-lg text-gray-500 leading-relaxed mb-8">
              One command center for every directory submission. Know exactly where you've submitted, what's pending, and what's converting — without a single spreadsheet.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/login">
                <Button className="bg-[#3547D9] hover:bg-[#2d3db8] text-white rounded-xl h-11 px-6 text-sm font-semibold shadow-md hover:shadow-lg transition-all">
                  Start tracking free
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
              </Link>
              <Link to="/features/badge-wall">
                <Button variant="outline" className="rounded-xl h-11 px-6 text-sm font-semibold border-gray-200 text-gray-700 hover:bg-gray-50 transition-all">
                  See Badge Wall
                </Button>
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-5">
              {["25+ directories pre-loaded", "Status tracking", "No spreadsheets"].map((t) => (
                <div key={t} className="flex items-center gap-1.5 text-sm text-gray-500">
                  <CheckCircle2 className="w-4 h-4 text-[#3547D9]" />
                  {t}
                </div>
              ))}
            </div>
          </div>

          {/* Hero Illustration */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-[#3547D9]/5 to-[#5B6BE8]/10 rounded-3xl blur-2xl" />
            <div className="relative">
              <DirectoryTrackerHeroIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* LIVE PREVIEW SECTION */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <span className="font-bold text-gray-900 text-sm" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
              Directory Tracker
            </span>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded-full border border-gray-100">
                6 listings
              </span>
            </div>
          </div>
          {/* Progress bar */}
          <div className="px-5 py-3 bg-gray-50 border-b border-gray-100">
            <div className="flex justify-between text-xs text-gray-500 mb-1.5">
              <span>Listing Progress</span>
              <span className="font-semibold text-gray-700">3 / 6 Listed</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-[#3547D9] rounded-full" style={{ width: "50%" }} />
            </div>
          </div>
          {/* Directory rows */}
          <div className="divide-y divide-gray-50">
            {directories.map((dir, i) => (
              <div key={dir.name} className="px-5 py-3 flex items-center gap-3 hover:bg-gray-50 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600 flex-shrink-0">
                  {dir.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-gray-900 truncate">{dir.name}</div>
                  <div className="text-xs text-gray-400">{dir.domain} · DA {dir.da}</div>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-semibold flex-shrink-0 ${statusColors[mockStatuses[i]]}`}
                >
                  {mockStatuses[i]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="relative max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <span className="text-xs font-semibold text-[#3547D9] uppercase tracking-widest">How It Works</span>
          <h2
            className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
          >
            From chaos to clarity in minutes.
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="relative group">
              <div className="mb-4 transition-transform group-hover:scale-105">
                <step.Icon />
              </div>
              <div className="text-5xl font-extrabold text-[#EEF0FD] mb-3" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
                {step.number}
              </div>
              <h3 className="font-bold text-gray-900 mb-2 text-lg" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
                {step.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES GRID */}
      <section className="bg-white border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="mb-3">
            <span className="text-xs font-semibold text-[#3547D9] uppercase tracking-widest">Built-In Features</span>
          </div>
          <h2
            className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-12 max-w-sm leading-tight"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
          >
            Everything your launch needs.
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <div key={f.title} className="group">
                <div className="w-14 h-14 mb-4 transition-transform group-hover:scale-110 group-hover:rotate-3">
                  <f.Icon />
                </div>
                <h3 className="font-bold text-gray-900 mb-1.5" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
                  {f.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "25+", label: "Directories pre-loaded" },
            { value: "5", label: "Status states tracked" },
            { value: "100%", label: "Free to start" },
            { value: "\u221E", label: "Listings tracked" },
          ].map((stat) => (
            <div key={stat.label} className="group">
              <div
                className="text-4xl font-extrabold text-gray-900 mb-1 transition-transform group-hover:scale-110"
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
              >
                {stat.value}
              </div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="relative bg-[#1C2340] rounded-3xl px-8 py-16 text-center overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-[#3547D9]/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-40 h-40 bg-[#5B6BE8]/20 rounded-full blur-3xl" />
          <div className="relative">
            <TrendingUp className="w-8 h-8 text-[#3547D9] mx-auto mb-4 opacity-70" />
            <h2
              className="text-3xl md:text-4xl font-extrabold text-white mb-4"
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            >
              Ready to master your listings?
            </h2>
            <p className="text-gray-400 text-sm mb-8 max-w-sm mx-auto">
              Join founders who've replaced spreadsheets with a command center built for serious launches.
            </p>
            <Link to="/login">
              <Button className="bg-white text-[#1C2340] hover:bg-gray-100 rounded-xl h-11 px-8 text-sm font-semibold shadow-sm">
                Get started free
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
