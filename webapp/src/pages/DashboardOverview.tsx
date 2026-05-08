import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { AppLayout } from "@/components/AppLayout";
import { useSession } from "@/lib/auth-client";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Clock, XCircle, Plus, AlertTriangle, SendHorizonal } from "lucide-react";
import { type DirectoryData } from "@/components/DirectoryCard";
import { type BadgeData } from "@/components/BadgeCard";
import type { ReactNode } from "react";

function CircularProgress({ percentage, size = 160 }: { percentage: number; size?: number }) {
  const strokeWidth = 14;
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <svg width={size} height={size} className="rotate-[-90deg] flex-shrink-0">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="hsl(228 20% 91%)"
        strokeWidth={strokeWidth}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="hsl(232 68% 52%)"
        strokeWidth={strokeWidth}
        strokeDasharray={circumference}
        strokeDashoffset={strokeDashoffset}
        strokeLinecap="round"
        style={{ transition: "stroke-dashoffset 1.2s ease" }}
      />
    </svg>
  );
}

export default function DashboardOverview() {
  const { data: session } = useSession();
  const { data: directoriesData } = useQuery({
    queryKey: ["directories"],
    queryFn: () => api.get<DirectoryData[]>("/api/directories"),
  });
  const { data: badgesData } = useQuery({
    queryKey: ["badges"],
    queryFn: () => api.get<BadgeData[]>("/api/badges"),
  });

  const directories = directoriesData ?? [];
  const badges = badgesData ?? [];

  const stats = useMemo(() => {
    const counts: Record<string, number> = {};
    directories.forEach((d) => {
      const s = d.userDirectory?.status ?? "not_submitted";
      counts[s] = (counts[s] || 0) + 1;
    });
    return counts;
  }, [directories]);

  const listed = stats["listed"] ?? 0;
  const submitted = stats["submitted"] ?? 0;
  const pending = stats["pending"] ?? 0;
  const rejected = stats["rejected"] ?? 0;
  const notSubmitted = stats["not_submitted"] ?? 0;
  const total = directories.length;
  const done = listed + submitted + pending;
  const percentage = total > 0 ? Math.round((done / total) * 100) : 0;

  const firstName =
    session?.user?.name?.split(" ")[0] ||
    session?.user?.email?.split("@")[0] ||
    "there";

  const recentActivity = useMemo(() => {
    return directories
      .filter((d) => d.userDirectory?.status && d.userDirectory.status !== "not_submitted")
      .slice(0, 3)
      .map((d) => ({ name: d.name, status: d.userDirectory!.status }));
  }, [directories]);

  const nextMilestones = useMemo(() => {
    return directories
      .filter((d) => !d.userDirectory?.status || d.userDirectory.status === "not_submitted")
      .slice(0, 2);
  }, [directories]);

  return (
    <AppLayout>
      <div className="p-6 lg:p-8 max-w-[1280px] mx-auto space-y-6">
        {/* Page header */}
        <div className="pt-2">
          <h1 className="text-4xl font-extrabold text-foreground tracking-tight">
            Welcome back, {firstName}.
          </h1>
          <p className="text-muted-foreground mt-1.5 text-base">
            Your launch progress is at{" "}
            <span className="font-bold text-primary">{percentage}%</span>.{" "}
            {notSubmitted > 0 ? `${notSubmitted} more directories to go.` : "All directories submitted!"}
          </p>
        </div>

        {/* Top row: Campaign Progress + Status Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Campaign Progress Card */}
          <div className="lg:col-span-2 bg-card rounded-2xl p-7 border border-border" style={{ boxShadow: "0 1px 3px rgba(30,38,80,0.06), 0 4px 12px rgba(30,38,80,0.05)" }}>
            <div className="text-[11px] font-bold text-muted-foreground uppercase tracking-[0.12em] mb-1">Campaign Progress</div>
            <div className="flex items-start justify-between mb-6">
              <h2 className="text-2xl font-extrabold text-foreground">Main Launch Q3</h2>
              <div className="text-right">
                <div className="text-2xl font-extrabold text-foreground leading-none">
                  {done} <span className="text-muted-foreground font-normal">/ {total}</span>
                </div>
                <div className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mt-0.5">Directories</div>
              </div>
            </div>

            <div className="flex items-center gap-8">
              {/* Donut chart */}
              <div className="relative flex-shrink-0">
                <CircularProgress percentage={percentage} size={160} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl font-extrabold text-foreground">{percentage}%</span>
                </div>
              </div>

              {/* Legend */}
              <div className="space-y-4 flex-1">
                {[
                  { label: "Submitted", value: done, dotColor: "bg-primary" },
                  { label: "Listed", value: listed, dotColor: "bg-emerald-500" },
                  { label: "Remaining", value: notSubmitted, dotColor: "bg-muted-foreground/30" },
                ].map((row) => (
                  <div key={row.label} className="flex items-center gap-3">
                    <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${row.dotColor}`} />
                    <span className="text-sm text-muted-foreground flex-1">{row.label}</span>
                    <span className="text-sm font-bold text-foreground">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <Link
              to="/tracker"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80 mt-6 transition-colors"
            >
              View Detailed Roadmap <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Status Cards */}
          <div className="flex flex-col gap-4">
            {/* LISTED - bright teal/green */}
            <div className="relative flex-1 rounded-2xl p-5 overflow-hidden bg-[#45D4A8]">
              <div className="text-[11px] font-bold text-emerald-900 uppercase tracking-[0.12em] mb-1.5">Listed</div>
              <div className="text-5xl font-extrabold text-emerald-900 leading-none">
                {String(listed).padStart(2, "0")}
              </div>
              <div className="text-sm text-emerald-900/70 font-medium mt-2">Live directories active</div>
              <CheckCircle2 className="absolute right-4 bottom-3 w-16 h-16 text-emerald-900/15" />
            </div>

            {/* PENDING - powder blue */}
            <div className="relative flex-1 rounded-2xl p-5 overflow-hidden bg-[#A8C4E0]">
              <div className="text-[11px] font-bold text-blue-900 uppercase tracking-[0.12em] mb-1.5">Pending</div>
              <div className="text-5xl font-extrabold text-blue-900 leading-none">
                {String(pending).padStart(2, "0")}
              </div>
              <div className="text-sm text-blue-900/70 font-medium mt-2">Awaiting moderator review</div>
              <Clock className="absolute right-4 bottom-3 w-16 h-16 text-blue-900/15" />
            </div>

            {/* REJECTED - salmon/coral */}
            <div className="relative flex-1 rounded-2xl p-5 overflow-hidden bg-[#F08080]">
              <div className="text-[11px] font-bold text-red-950 uppercase tracking-[0.12em] mb-1.5">Rejected</div>
              <div className="text-5xl font-extrabold text-red-950 leading-none">
                {String(rejected).padStart(2, "0")}
              </div>
              <div className="text-sm text-red-950/70 font-medium mt-2">Action required to relist</div>
              <XCircle className="absolute right-4 bottom-3 w-16 h-16 text-red-950/15" />
            </div>
          </div>
        </div>

        {/* Bottom row: Launch Activity + Next Milestones */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Launch Activity */}
          <div className="bg-card rounded-2xl p-6 border border-border" style={{ boxShadow: "0 1px 3px rgba(30,38,80,0.06), 0 4px 12px rgba(30,38,80,0.05)" }}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-extrabold text-foreground">Launch Activity</h3>
              <Link to="/tracker" className="text-xs font-bold text-primary uppercase tracking-wider hover:text-primary/80 transition-colors">
                History
              </Link>
            </div>

            {recentActivity.length === 0 ? (
              <div className="py-8 text-center">
                <p className="text-sm text-muted-foreground">No activity yet.</p>
                <Link to="/tracker" className="text-xs font-semibold text-primary mt-1 block hover:text-primary/80">
                  Start submitting →
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {recentActivity.map((activity, i) => {
                  const configs: Record<string, { bg: string; icon: ReactNode; text: string; sub: string }> = {
                    listed: {
                      bg: "bg-emerald-100",
                      icon: <CheckCircle2 className="w-4 h-4 text-emerald-600" />,
                      text: `${activity.name} Listing Verified`,
                      sub: "Confirmed 2 hours ago • Live",
                    },
                    submitted: {
                      bg: "bg-blue-100",
                      icon: <SendHorizonal className="w-4 h-4 text-blue-500" />,
                      text: `Submitted to ${activity.name}`,
                      sub: "Confirmed 5 hours ago • Processing",
                    },
                    pending: {
                      bg: "bg-indigo-100",
                      icon: <Clock className="w-4 h-4 text-indigo-500" />,
                      text: `${activity.name} Under Review`,
                      sub: "Submitted • Awaiting approval",
                    },
                    rejected: {
                      bg: "bg-red-100",
                      icon: <AlertTriangle className="w-4 h-4 text-red-500" />,
                      text: `${activity.name} submission rejected`,
                      sub: "Yesterday • Fix Issues",
                    },
                    not_submitted: {
                      bg: "bg-gray-100",
                      icon: <div className="w-4 h-4 rounded-full bg-gray-300" />,
                      text: `${activity.name} not submitted`,
                      sub: "Pending action",
                    },
                  };
                  const cfg = configs[activity.status] ?? configs["not_submitted"];
                  return (
                    <div key={i} className="flex items-start gap-3">
                      <div className={`w-9 h-9 rounded-full ${cfg.bg} flex items-center justify-center flex-shrink-0`}>
                        {cfg.icon}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-foreground">{cfg.text}</div>
                        <div className="text-xs text-muted-foreground mt-0.5">{cfg.sub}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Next Milestones */}
          <div className="bg-card rounded-2xl p-6 border border-border" style={{ boxShadow: "0 1px 3px rgba(30,38,80,0.06), 0 4px 12px rgba(30,38,80,0.05)" }}>
            <h3 className="text-lg font-extrabold text-foreground mb-5">Next Milestones</h3>

            {nextMilestones.length === 0 ? (
              <div className="py-8 text-center text-sm text-muted-foreground">All directories submitted!</div>
            ) : (
              <div className="space-y-3">
                {nextMilestones.map((dir, i) => (
                  <div
                    key={dir.id}
                    className={`rounded-xl p-4 ${
                      i === 0
                        ? "bg-primary/[0.07] border border-primary/20"
                        : "bg-muted/40 border border-border"
                    }`}
                  >
                    {i === 0 ? (
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Recommended</span>
                        <span className="text-[10px] font-bold text-primary uppercase tracking-widest">High Impact</span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Deadline</span>
                        <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Oct 24</span>
                      </div>
                    )}
                    <div className="font-bold text-foreground text-sm mb-1">{dir.name}</div>
                    <div className="text-xs text-muted-foreground mb-3 leading-relaxed">
                      {dir.description ?? "Submit your startup to increase visibility."}
                    </div>
                    <Link to={`/tracker/${dir.id}`}>
                      <button
                        className={`h-8 px-4 rounded-lg text-xs font-bold transition-colors ${
                          i === 0
                            ? "bg-primary text-white hover:bg-primary/90"
                            : "bg-card border border-border text-foreground hover:bg-muted"
                        }`}
                      >
                        Submit Now
                      </button>
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Digital Shelf Badges — always show, even when empty */}
        <div className="bg-card rounded-2xl p-6 border border-border" style={{ boxShadow: "0 1px 3px rgba(30,38,80,0.06), 0 4px 12px rgba(30,38,80,0.05)" }}>
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-lg font-extrabold text-foreground">Digital Shelf Badges</h3>
            <span className="text-xs text-muted-foreground">
              {badges.length > 0 ? `Showing ${Math.min(4, badges.length)} of ${badges.length} earned` : "No badges yet"}
            </span>
          </div>

          <div className="flex items-end gap-5 flex-wrap">
            {badges.slice(0, 4).map((badge) => (
              <div key={badge.id} className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center overflow-hidden border border-border">
                  {badge.badgeImageUrl !== null ? (
                    <img src={badge.badgeImageUrl} alt={badge.name} className="w-full h-full object-contain" />
                  ) : (
                    <span className="text-xs font-bold text-muted-foreground">{badge.name.slice(0, 2).toUpperCase()}</span>
                  )}
                </div>
                <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold text-center w-16 truncate">
                  {badge.name}
                </span>
              </div>
            ))}

            {/* Add New slot */}
            <Link to="/badge-wall">
              <div className="flex flex-col items-center gap-2 cursor-pointer group">
                <div className="w-16 h-16 rounded-full border-2 border-dashed border-border flex items-center justify-center group-hover:border-primary group-hover:bg-primary/5 transition-colors">
                  <Plus className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold">Add New</span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
