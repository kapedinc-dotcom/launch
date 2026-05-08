import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { AppLayout } from "@/components/AppLayout";
import { type DirectoryData } from "@/components/DirectoryCard";
import { ArrowLeft, ExternalLink, Users, Clock, TrendingUp, Lightbulb } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Status = "not_submitted" | "pending" | "submitted" | "listed" | "rejected";

function getRequirements(_name: string) {
  return [
    { id: "logo", label: "100×100 Logo", desc: "Square format, PNG or GIF preferred." },
    { id: "tagline", label: "240-char Tagline", desc: "Catchy summary of the value prop." },
    { id: "gallery", label: "Gallery Media", desc: "Min 3 screenshots (1270×760)." },
    { id: "pricing", label: "Pricing Status", desc: "Free, Paid, or Freemium toggle." },
    { id: "makers", label: "Makers list", desc: "Verified product usernames." },
  ];
}

function getCommunityStats(name: string) {
  const stats: Record<string, { traffic: string; responseTime: string; domainRating: number }> = {
    "Product Hunt": { traffic: "450k+", responseTime: "Instant", domainRating: 91 },
    "Hacker News": { traffic: "1.2M+", responseTime: "< 24h", domainRating: 95 },
    "BetaList": { traffic: "80k+", responseTime: "3-5 days", domainRating: 72 },
    "G2": { traffic: "5M+", responseTime: "1-2 weeks", domainRating: 89 },
  };
  return stats[name] ?? { traffic: "50k+", responseTime: "2-5 days", domainRating: 65 };
}

const STATUS_OPTIONS: { value: Status; label: string }[] = [
  { value: "not_submitted", label: "Not Submitted" },
  { value: "submitted", label: "Submitted" },
  { value: "pending", label: "In Progress" },
  { value: "listed", label: "Listed" },
  { value: "rejected", label: "Rejected" },
];

export default function DirectoryDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [notes, setNotes] = useState("");
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const { data: directoriesData, isLoading } = useQuery({
    queryKey: ["directories"],
    queryFn: () => api.get<DirectoryData[]>("/api/directories"),
  });

  const directory = directoriesData?.find((d) => d.id === id);
  const status = directory?.userDirectory?.status ?? "not_submitted";

  const [selectedStatus, setSelectedStatus] = useState<Status>(status as Status);

  const updateMutation = useMutation({
    mutationFn: ({ status: s, notes: n }: { status: Status; notes: string }) =>
      api.patch(`/api/directories/${id}/status`, { status: s, notes: n }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["directories"] });
      toast.success("Directory updated!");
    },
    onError: () => toast.error("Failed to update"),
  });

  if (isLoading) {
    return (
      <AppLayout>
        <div className="p-8 flex items-center justify-center h-64 text-muted-foreground">Loading...</div>
      </AppLayout>
    );
  }

  if (!directory) {
    return (
      <AppLayout>
        <div className="p-8 text-center">
          <p className="text-muted-foreground mb-4">Directory not found.</p>
          <Link to="/tracker" className="text-primary font-semibold">Back to tracker</Link>
        </div>
      </AppLayout>
    );
  }

  const requirements = getRequirements(directory.name);
  const communityStats = getCommunityStats(directory.name);

  const toggleCheck = (reqId: string) => {
    setCheckedItems((prev) => ({ ...prev, [reqId]: !prev[reqId] }));
  };

  const handleSave = () => {
    updateMutation.mutate({ status: selectedStatus, notes });
  };

  const handleMarkSubmitted = () => {
    setSelectedStatus("submitted");
    updateMutation.mutate({ status: "submitted", notes });
  };

  return (
    <AppLayout>
      <div className="p-6 lg:p-8 max-w-[1200px] mx-auto space-y-6">
        {/* Back */}
        <button onClick={() => navigate("/tracker")} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-2">
          <ArrowLeft className="w-4 h-4" />
          Back to Tracker
        </button>

        {/* Header */}
        <div className="bg-card rounded-2xl p-6 border border-border mb-6" style={{ boxShadow: "0 1px 3px rgba(30,38,80,0.06), 0 4px 12px rgba(30,38,80,0.05)" }}>
          <div className="flex flex-col sm:flex-row sm:items-start gap-5">
            <div className="flex items-start gap-4 flex-1">
              <div className="w-16 h-16 rounded-xl bg-gray-900 flex items-center justify-center overflow-hidden flex-shrink-0">
                {directory.logoUrl !== null ? (
                  <img src={directory.logoUrl} alt={directory.name} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-xl font-bold text-white">{directory.name.slice(0, 2).toUpperCase()}</span>
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 flex-wrap">
                  <h1 className="text-3xl font-extrabold text-foreground tracking-tight">{directory.name}</h1>
                  <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold uppercase tracking-wide">
                    Active Campaign
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed max-w-lg">{directory.description}</p>
              </div>
            </div>
            {/* Status selector */}
            <div className="flex-shrink-0">
              <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.12em] mb-2">Campaign Status</div>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value as Status)}
                className="px-4 py-3 bg-background border border-border rounded-xl text-sm font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 min-w-[180px] cursor-pointer appearance-none"
                style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' stroke='%236b7280' stroke-width='2' viewBox='0 0 24 24'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center", paddingRight: "36px" }}
              >
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="grid lg:grid-cols-3 gap-5">
          {/* Left: requirements + notes */}
          <div className="lg:col-span-2 space-y-5">
            {/* Submission Requirements */}
            <div className="bg-card rounded-2xl p-6 border border-border mb-5" style={{ boxShadow: "0 1px 3px rgba(30,38,80,0.06), 0 4px 12px rgba(30,38,80,0.05)" }}>
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-lg font-extrabold text-foreground">Submission Requirements</h3>
                <span className="text-xs text-muted-foreground">Updated 2 days ago</span>
              </div>
              <div className="border-l-4 border-primary pl-5 ml-0">
                <div className="grid sm:grid-cols-2 gap-y-2 gap-x-4">
                  {requirements.map((req) => (
                    <button
                      key={req.id}
                      onClick={() => toggleCheck(req.id)}
                      className="flex items-start gap-3 py-2.5 text-left group"
                    >
                      <div className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${
                        checkedItems[req.id]
                          ? "bg-primary border-primary"
                          : "border-border group-hover:border-primary/50"
                      }`}>
                        {checkedItems[req.id] === true && (
                          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                            <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        )}
                      </div>
                      <div>
                        <div className={`text-sm font-semibold transition-colors ${
                          checkedItems[req.id] === true ? "line-through text-muted-foreground" : "text-foreground"
                        }`}>{req.label}</div>
                        <div className="text-xs text-muted-foreground mt-0.5">{req.desc}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Personal Notes */}
            <div className="bg-card rounded-2xl p-6 border border-border" style={{ boxShadow: "0 1px 3px rgba(30,38,80,0.06), 0 4px 12px rgba(30,38,80,0.05)" }}>
              <div className="flex items-center gap-2 mb-4">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="text-muted-foreground"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
                <h3 className="text-base font-extrabold text-foreground">Personal Notes</h3>
              </div>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add specific outreach strategies or internal reminders here..."
                className="w-full h-28 px-4 py-3 bg-muted/40 border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all resize-none"
              />
              <div className="flex justify-end mt-2">
                <span className="text-[10px] font-bold text-muted-foreground bg-muted px-2.5 py-1 rounded-md uppercase tracking-wide">Autosaved</span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-3 mt-5">
              <a href={directory.url} target="_blank" rel="noopener noreferrer" className="flex-1">
                <button className="w-full h-12 rounded-xl bg-primary text-white font-bold text-sm flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors">
                  <ExternalLink className="w-4 h-4" />
                  Go to Directory
                </button>
              </a>
              <button
                onClick={handleMarkSubmitted}
                disabled={updateMutation.isPending}
                className="flex-1 h-12 rounded-xl bg-foreground text-background font-bold text-sm hover:bg-foreground/85 transition-colors disabled:opacity-50"
              >
                {updateMutation.isPending ? "Saving..." : "Mark as Submitted"}
              </button>
            </div>
          </div>

          {/* Right: community stats + logs */}
          <div className="space-y-4">
            {/* Community stats */}
            <div className="bg-card rounded-2xl p-5 card-shadow border border-border">
              <div className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-4">Community Stats</div>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
                    <Users className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Daily Traffic</div>
                    <div className="font-bold text-foreground text-sm">{communityStats.traffic}</div>
                  </div>
                  <span className="ml-auto text-xs font-semibold text-emerald-600 bg-emerald-100 px-1.5 py-0.5 rounded">+12%</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Response Time</div>
                    <div className="font-bold text-foreground text-sm">{communityStats.responseTime}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Domain Rating</div>
                    <div className="font-bold text-foreground text-sm">{communityStats.domainRating}/100</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Pro tip */}
            <div className="bg-primary/5 rounded-2xl p-4 border border-primary/15">
              <div className="flex items-start gap-2.5">
                <Lightbulb className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-xs text-foreground leading-relaxed">
                  <span className="font-semibold">Pro Tip:</span> Launch on a Tuesday or Wednesday for maximum reach, but expect much higher competition.
                </p>
              </div>
            </div>

            {/* Internal logs */}
            <div className="bg-card rounded-2xl p-5 card-shadow border border-border">
              <div className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-4">Internal Logs</div>
              <div className="space-y-3">
                {[
                  { label: "Campaign Created", date: "Oct 24, 2023 • 2:14 PM", active: true },
                  { label: "Tagline Updated", date: "Oct 25, 2023 • 11:05 AM", active: false },
                ].map((log, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${log.active ? "bg-primary" : "bg-muted-foreground/40"}`} />
                    <div>
                      <div className="text-sm font-medium text-foreground">{log.label}</div>
                      <div className="text-xs text-muted-foreground">{log.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Save button */}
            <Button
              onClick={handleSave}
              disabled={updateMutation.isPending}
              className="w-full bg-primary text-white hover:bg-primary/90 rounded-xl h-10 font-semibold text-sm"
            >
              {updateMutation.isPending ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
