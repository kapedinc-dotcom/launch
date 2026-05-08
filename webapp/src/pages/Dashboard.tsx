import { useState, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { AppLayout } from "@/components/AppLayout";
import { DirectoryCard, type DirectoryData } from "@/components/DirectoryCard";
import { StatusFilter } from "@/components/StatusFilter";
import { Input } from "@/components/ui/input";
import { Search, LayoutGrid, List } from "lucide-react";
import { toast } from "sonner";

type Status = "not_submitted" | "pending" | "submitted" | "listed" | "rejected";

export default function Dashboard() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<Status | "all">("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [view, setView] = useState<"grid" | "list">("grid");

  const { data: directoriesData, isLoading } = useQuery({
    queryKey: ["directories"],
    queryFn: () => api.get<DirectoryData[]>("/api/directories"),
  });

  const directories = directoriesData ?? [];

  const categories = useMemo(() => {
    const cats = new Set(
      directories.map((d) => d.category).filter((c): c is string => c !== null)
    );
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

  const statusCounts = useMemo(() => {
    const counts: Record<string, number> = { all: directories.length };
    directories.forEach((d) => {
      const s = d.userDirectory?.status ?? "not_submitted";
      counts[s] = (counts[s] || 0) + 1;
    });
    return counts;
  }, [directories]);

  const progressCount =
    (statusCounts["listed"] ?? 0) +
    (statusCounts["submitted"] ?? 0) +
    (statusCounts["pending"] ?? 0);

  const progressPct = directories.length > 0 ? (progressCount / directories.length) * 100 : 0;

  return (
    <AppLayout>
      <div className="p-6 lg:p-8 max-w-[1400px] mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground uppercase tracking-tight">Directory Tracker</h1>
            <p className="text-muted-foreground text-sm mt-1 font-mono">
              {statusCounts["listed"] ?? 0} listed &middot; {statusCounts["submitted"] ?? 0} submitted &middot;{" "}
              {statusCounts["not_submitted"] ?? directories.length} remaining
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setView("grid")}
              className={`p-2 border-2 border-black transition-all duration-100 ${
                view === "grid"
                  ? "bg-primary text-black brutal-shadow-sm"
                  : "bg-white text-muted-foreground hover:bg-muted"
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setView("list")}
              className={`p-2 border-2 border-black transition-all duration-100 ${
                view === "list"
                  ? "bg-primary text-black brutal-shadow-sm"
                  : "bg-white text-muted-foreground hover:bg-muted"
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Stats bar + Progress */}
        <div className="border-2 border-black brutal-shadow bg-white">
          {/* Stats row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 border-b-2 border-black">
            {[
              { label: "LISTED", value: statusCounts["listed"] ?? 0, color: "bg-black text-white" },
              { label: "SUBMITTED", value: statusCounts["submitted"] ?? 0, color: "bg-secondary text-white" },
              { label: "PENDING", value: statusCounts["pending"] ?? 0, color: "bg-primary text-black" },
              { label: "REJECTED", value: statusCounts["rejected"] ?? 0, color: "bg-destructive text-white" },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className={`p-4 ${stat.color} ${i < 3 ? "border-r-2 border-black" : ""}`}
              >
                <div className="text-2xl font-bold font-mono">{stat.value}</div>
                <div className="text-xs font-bold uppercase tracking-widest opacity-80">{stat.label}</div>
              </div>
            ))}
          </div>
          {/* Progress bar */}
          <div className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-widest text-foreground">Submission Progress</span>
              <span className="text-xs font-mono font-bold text-muted-foreground">
                {progressCount} / {directories.length}
              </span>
            </div>
            <div className="h-4 bg-muted border-2 border-black overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-1000 ease-out border-r-2 border-black"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search directories..."
              className="brutal-input pl-9 h-10"
            />
          </div>
          <StatusFilter value={statusFilter} onChange={setStatusFilter} counts={statusCounts} />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 bg-white border-2 border-black text-sm text-foreground font-bold focus:outline-none focus:ring-2 focus:ring-primary"
            style={{ borderRadius: 0 }}
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c === "all" ? "All Categories" : c}
              </option>
            ))}
          </select>
        </div>

        {/* Grid/List */}
        {isLoading ? (
          <div
            className={
              view === "grid"
                ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
                : "space-y-3"
            }
          >
            {Array.from({ length: 9 }).map((_, i) => (
              <div
                key={i}
                className="bg-white border-2 border-black brutal-shadow p-5 animate-pulse"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-muted flex-shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-muted w-2/3" />
                    <div className="h-3 bg-muted w-full" />
                    <div className="h-3 bg-muted w-4/5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 border-2 border-black brutal-shadow bg-white">
            <LayoutGrid className="w-12 h-12 mx-auto mb-4 opacity-20" />
            <p className="text-lg font-bold uppercase">No directories found</p>
            <p className="text-sm mt-1 text-muted-foreground font-mono">Try adjusting your filters</p>
          </div>
        ) : (
          <div
            key={view}
            className={
              view === "grid"
                ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
                : "space-y-3"
            }
          >
            {filtered.map((directory) => (
              <div key={directory.id}>
                <DirectoryCard
                  directory={directory}
                  view={view}
                  onStatusChange={(status, notes) =>
                    statusMutation.mutate({ id: directory.id, status, notes })
                  }
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
