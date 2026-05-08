import { useState, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { AppLayout } from "@/components/AppLayout";
import { type DirectoryData } from "@/components/DirectoryCard";
import { CheckCircle2, Clock, Lightbulb, TrendingUp } from "lucide-react";
import { toast } from "sonner";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

type Status = "not_submitted" | "pending" | "submitted" | "listed" | "rejected";

const STATUS_CONFIG: Record<string, { label: string; className: string }> = {
  listed: { label: "LISTED", className: "bg-emerald-100 text-emerald-700 font-bold text-[10px] tracking-wide" },
  submitted: { label: "SUBMITTED", className: "bg-blue-100 text-blue-700 font-bold text-[10px] tracking-wide" },
  pending: { label: "PENDING", className: "bg-blue-100 text-blue-600 font-bold text-[10px] tracking-wide" },
  rejected: { label: "REJECTED", className: "bg-red-100 text-red-600 font-bold text-[10px] tracking-wide" },
  not_submitted: { label: "NOT SUBMITTED", className: "bg-gray-100 text-gray-500 font-bold text-[10px] tracking-wide" },
};

export default function DirectoryTracker() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<Status | "all">("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const { data: directoriesData, isLoading } = useQuery({
    queryKey: ["directories"],
    queryFn: () => api.get<DirectoryData[]>("/api/directories"),
  });

  const directories = directoriesData ?? [];

  const categories = useMemo(() => {
    const cats = new Set(directories.map((d) => d.category).filter((c): c is string => c !== null));
    return ["all", ...Array.from(cats).sort()];
  }, [directories]);

  const filtered = useMemo(() => {
    return directories.filter((d) => {
      const matchesSearch =
        !search ||
        d.name.toLowerCase().includes(search.toLowerCase()) ||
        (d.description?.toLowerCase().includes(search.toLowerCase()) ?? false);
      const status = d.userDirectory?.status ?? "not_submitted";
      const matchesStatus = statusFilter === "all" || status === statusFilter;
      const matchesCategory = categoryFilter === "all" || d.category === categoryFilter;
      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [directories, search, statusFilter, categoryFilter]);

  const statusMutation = useMutation({
    mutationFn: ({ id, status, notes }: { id: string; status: Status; notes?: string }) =>
      api.patch(`/api/directories/${id}/status`, { status, notes }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["directories"] });
      toast.success("Status updated");
    },
    onError: () => toast.error("Failed to update status"),
  });

  // Keep mutation reference to avoid unused variable warning
  void statusMutation;

  const statusCounts = useMemo(() => {
    const counts: Record<string, number> = { all: directories.length };
    directories.forEach((d) => {
      const s = d.userDirectory?.status ?? "not_submitted";
      counts[s] = (counts[s] || 0) + 1;
    });
    return counts;
  }, [directories]);

  const listed = statusCounts["listed"] ?? 0;
  const pending = statusCounts["pending"] ?? 0;
  const total = directories.length;
  const done = (statusCounts["listed"] ?? 0) + (statusCounts["submitted"] ?? 0) + (statusCounts["pending"] ?? 0);
  const progressPct = total > 0 ? Math.round((done / total) * 100) : 0;

  const filterTabs: { value: Status | "all"; label: string }[] = [
    { value: "all", label: "All" },
    { value: "not_submitted", label: "Not Submitted" },
    { value: "pending", label: "Pending" },
    { value: "listed", label: "Listed" },
  ];

  return (
    <AppLayout>
      <div className="p-6 lg:p-8 max-w-[1200px] mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-extrabold text-foreground" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
            Directory Tracker
          </h1>
          <p className="text-muted-foreground mt-1 max-w-xl">
            Manage your startup's presence across major platforms. High-trust editorial oversight for your growth engine.
          </p>
        </div>

        {/* Progress + stats */}
        <div className="grid md:grid-cols-3 gap-4">
          <div className="md:col-span-2 bg-card rounded-2xl p-5 card-shadow border border-border">
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-1">Overall Submission Progress</div>
            <div className="flex items-center justify-between mb-3">
              <div className="text-2xl font-extrabold text-foreground" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
                {progressPct}% Complete
              </div>
              <div className="text-sm text-primary font-semibold">{done} of {total} Directories</div>
            </div>
            <div className="h-2.5 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-1000"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
          <div className="space-y-3">
            <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-100 flex items-center justify-between">
              <div>
                <div className="text-xs font-semibold text-emerald-700 uppercase tracking-widest mb-0.5">Listed</div>
                <div className="text-3xl font-extrabold text-emerald-700" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>{listed}</div>
              </div>
              <CheckCircle2 className="w-6 h-6 text-emerald-400" />
            </div>
            <div className="bg-blue-50 rounded-2xl p-4 border border-blue-100 flex items-center justify-between">
              <div>
                <div className="text-xs font-semibold text-blue-700 uppercase tracking-widest mb-0.5">Pending Review</div>
                <div className="text-3xl font-extrabold text-blue-700" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>{pending}</div>
              </div>
              <Clock className="w-6 h-6 text-blue-300" />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Filter Status:</span>
            <div className="flex gap-1.5 flex-wrap">
              {filterTabs.map((tab) => (
                <button
                  key={tab.value}
                  onClick={() => setStatusFilter(tab.value)}
                  className={cn(
                    "px-4 py-1.5 rounded-full text-xs font-semibold transition-all",
                    statusFilter === tab.value
                      ? "bg-primary text-white"
                      : "bg-card border border-border text-muted-foreground hover:border-primary/30 hover:text-foreground"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Category:</span>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-1.5 bg-card border border-border rounded-lg text-sm text-foreground font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
            >
              {categories.map((c) => (
                <option key={c} value={c}>{c === "all" ? "General" : c}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="bg-card rounded-2xl overflow-hidden card-shadow border border-border">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left px-5 py-3.5 text-xs font-bold text-muted-foreground uppercase tracking-widest">Platform & Category</th>
                <th className="text-left px-5 py-3.5 text-xs font-bold text-muted-foreground uppercase tracking-widest">Status</th>
                <th className="hidden md:table-cell text-left px-5 py-3.5 text-xs font-bold text-muted-foreground uppercase tracking-widest">Last Updated</th>
                <th className="text-right px-5 py-3.5 text-xs font-bold text-muted-foreground uppercase tracking-widest">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {isLoading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <tr key={i}>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-muted animate-pulse" />
                        <div className="space-y-1.5">
                          <div className="h-3.5 w-28 bg-muted rounded animate-pulse" />
                          <div className="h-3 w-20 bg-muted rounded animate-pulse" />
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4"><div className="h-6 w-20 bg-muted rounded-full animate-pulse" /></td>
                    <td className="hidden md:table-cell px-5 py-4"><div className="h-3 w-16 bg-muted rounded animate-pulse" /></td>
                    <td className="px-5 py-4 text-right"><div className="h-7 w-12 bg-muted rounded-lg animate-pulse ml-auto" /></td>
                  </tr>
                ))
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-16 text-center text-muted-foreground text-sm">No directories match your filter.</td>
                </tr>
              ) : (
                filtered.map((directory) => {
                  const status = directory.userDirectory?.status ?? "not_submitted";
                  const statusCfg = STATUS_CONFIG[status] ?? STATUS_CONFIG["not_submitted"];
                  return (
                    <tr key={directory.id} className="hover:bg-muted/30 transition-colors group">
                      <td className="px-5 py-4">
                        <Link to={`/tracker/${directory.id}`} className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center flex-shrink-0 overflow-hidden border border-border">
                            {directory.logoUrl !== null ? (
                              <img src={directory.logoUrl} alt={directory.name} className="w-full h-full object-cover rounded-full" />
                            ) : (
                              <span className="text-xs font-bold text-muted-foreground">{directory.name.slice(0, 2).toUpperCase()}</span>
                            )}
                          </div>
                          <div>
                            <div className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors">{directory.name}</div>
                            <div className="text-xs text-muted-foreground mt-0.5">{directory.category ?? "General"}</div>
                          </div>
                        </Link>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`inline-flex px-2.5 py-1 rounded-full ${statusCfg.className}`}>
                          {statusCfg.label}
                        </span>
                      </td>
                      <td className="hidden md:table-cell px-5 py-4 text-xs text-muted-foreground">
                        {directory.userDirectory !== null ? "Recently" : "Never"}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <Link to={`/tracker/${directory.id}`}>
                          <button className="px-3 py-1.5 bg-card border border-border rounded-lg text-xs font-semibold text-foreground hover:bg-primary hover:text-white hover:border-primary transition-all">
                            Edit
                          </button>
                        </Link>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Load more */}
        {filtered.length > 0 && (
          <div className="flex justify-center py-4">
            <button className="flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80 transition-colors">
              Load 20 More Platforms
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>
            </button>
          </div>
        )}

        {/* Tips */}
        <div className="grid md:grid-cols-2 gap-5">
          <div className="bg-card rounded-2xl p-5 card-shadow border border-border">
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-4">Listing Tips</div>
            <div className="space-y-3">
              {[
                "Ensure your tagline is under 60 characters for Product Hunt SEO.",
                "G2 reviews carry more weight if they are from LinkedIn-verified users.",
              ].map((tip, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Lightbulb className="w-3 h-3 text-primary" />
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{tip}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-card rounded-2xl p-5 card-shadow border border-border">
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">Launch Strategy</div>
            <h4 className="font-bold text-foreground mb-2" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>The "Viral Velocity" Method</h4>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              Our automated sequence suggests submitting to Hacker News at 7:00 AM PST on Tuesdays for maximum traction.
            </p>
            <button className="h-8 px-4 bg-primary text-white rounded-lg text-xs font-semibold hover:bg-primary/90 transition-colors flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5" />
              View Roadmap
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
