import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { AppLayout } from "@/components/AppLayout";
import { type BadgeData } from "@/components/BadgeCard";
import { AddBadgeDialog } from "@/components/AddBadgeDialog";
import { Plus, X, Award } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useSession } from "@/lib/auth-client";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "";

function generateEmbedCode(userId: string): string {
  return `<!-- Executive Horizon Badge Wall -->\n<script src="https://startup.tavalabs.app/api/badges/widget/${userId}"></script>`;
}

export default function BadgeWall() {
  const queryClient = useQueryClient();
  const [addOpen, setAddOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const { data: session } = useSession();

  const { data: badgesData, isLoading } = useQuery({
    queryKey: ["badges"],
    queryFn: () => api.get<BadgeData[]>("/api/badges"),
  });

  const badges = badgesData ?? [];

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/api/badges/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["badges"] });
      toast.success("Badge removed");
    },
  });

  const addMutation = useMutation({
    mutationFn: (badge: { name: string; badgeImageUrl?: string; badgeHtml?: string; websiteUrl?: string }) =>
      api.post<BadgeData>("/api/badges", badge),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["badges"] });
      setAddOpen(false);
      toast.success("Badge added!");
    },
    onError: () => toast.error("Failed to add badge"),
  });

  const userId = session?.user?.id ?? "";
  const embedCode = userId ? generateEmbedCode(userId) : "";

  const handleCopy = async () => {
    await navigator.clipboard.writeText(embedCode);
    setCopied(true);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AppLayout>
      <div className="p-6 lg:p-8 max-w-[1200px] mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-foreground" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
              Badge Wall Builder
            </h1>
            <p className="text-muted-foreground mt-1">Showcase your startup's recognition across the tech ecosystem.</p>
          </div>
        </div>

        {/* Main layout */}
        <div className="grid lg:grid-cols-5 gap-5">
          {/* Left panel */}
          <div className="lg:col-span-2 space-y-4">
            {/* Add new badge */}
            <div className="bg-card rounded-2xl p-6 border border-border" style={{ boxShadow: "0 1px 3px rgba(30,38,80,0.06), 0 4px 12px rgba(30,38,80,0.05)" }}>
              <div className="flex items-center justify-between mb-5">
                <div className="text-[11px] font-bold text-foreground uppercase tracking-[0.12em]">Add New Badge</div>
                <button
                  onClick={() => setAddOpen(true)}
                  className="w-7 h-7 rounded-full bg-primary flex items-center justify-center hover:bg-primary/90 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5 text-white" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.12em] block mb-2">Directory Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Product Hunt, IndieHackers"
                    readOnly
                    onClick={() => setAddOpen(true)}
                    className="w-full px-3.5 py-2.5 bg-background border border-border rounded-xl text-sm text-muted-foreground placeholder:text-muted-foreground/60 focus:outline-none cursor-pointer hover:border-primary/40 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.12em] block mb-2">Badge URL or Embed Code</label>
                  <textarea
                    placeholder="https://api.producthunt.com/widgets/embed-image/v1/featured.svg..."
                    readOnly
                    onClick={() => setAddOpen(true)}
                    className="w-full px-3.5 py-2.5 bg-background border border-border rounded-xl text-sm text-muted-foreground placeholder:text-muted-foreground/60 focus:outline-none h-24 resize-none cursor-pointer hover:border-primary/40 transition-colors"
                  />
                </div>
                <button
                  onClick={() => setAddOpen(true)}
                  className="w-full h-11 bg-primary hover:bg-primary/90 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                  Add to Collection
                </button>
              </div>
            </div>

            {/* Embed snippet */}
            {badges.length > 0 && userId && (
              <div className="bg-card rounded-2xl overflow-hidden border border-border" style={{ boxShadow: "0 1px 3px rgba(30,38,80,0.06), 0 4px 12px rgba(30,38,80,0.05)" }}>
                <div className="flex items-center justify-between px-5 py-3.5 border-b border-border">
                  <div className="flex items-center gap-2">
                    <div className="text-[11px] font-bold text-foreground uppercase tracking-[0.12em]">Embed Snippet</div>
                    <span className="flex items-center gap-1 text-[9px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100 uppercase tracking-widest">
                      <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse inline-block" />
                      Live
                    </span>
                  </div>
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary/80 transition-colors"
                  >
                    <span className="font-mono font-bold">&lt;&gt;</span>
                  </button>
                </div>
                <div className="bg-[#1C2340] p-5 relative">
                  <button
                    onClick={handleCopy}
                    className="absolute top-3 right-3 w-7 h-7 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors"
                  >
                    {copied ? (
                      <svg width="14" height="14" fill="none" stroke="#4ade80" strokeWidth="2" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
                    ) : (
                      <svg width="14" height="14" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                    )}
                  </button>
                  <pre className="text-xs font-mono leading-relaxed whitespace-pre-wrap pr-8 overflow-x-auto">
                    <code>
                      <span className="text-gray-400">{"<!-- Executive Horizon Badge Wall -->"}</span>
                      {"\n"}
                      <span className="text-blue-300">{"<script "}</span>
                      <span className="text-yellow-300">{"src"}</span>
                      <span className="text-blue-300">{"="}</span>
                      <span className="text-green-300">{`"${BACKEND_URL}/api/badges/widget/${userId}"`}</span>
                      <span className="text-blue-300">{">"}</span>
                      <span className="text-blue-300">{"</script>"}</span>
                    </code>
                  </pre>
                </div>
                <div className="px-5 py-3 border-t border-border">
                  <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">Paste once — updates automatically when you add badges</p>
                </div>
              </div>
            )}
          </div>

          {/* Right panel: Visual wall */}
          <div className="lg:col-span-3">
            <div className="bg-card rounded-2xl p-6 card-shadow border border-border h-full">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="font-bold text-foreground" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>Visual Wall Preview</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">Live rendering of your current badge collection.</p>
                </div>
                <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  LIVE
                </span>
              </div>

              {isLoading ? (
                <div className="grid grid-cols-3 gap-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="aspect-square rounded-xl bg-muted animate-pulse" />
                  ))}
                </div>
              ) : badges.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-48 text-center">
                  <Award className="w-10 h-10 text-muted-foreground/30 mb-3" />
                  <p className="text-sm font-medium text-muted-foreground">No badges yet</p>
                  <p className="text-xs text-muted-foreground/60 mt-1 mb-4">Add badges from your listed directories</p>
                  <button onClick={() => setAddOpen(true)} className="flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary/80 transition-colors">
                    <Plus className="w-3.5 h-3.5" /> Add your first badge
                  </button>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    {badges.map((badge) => (
                      <div key={badge.id} className="group relative aspect-square bg-gray-800 rounded-2xl overflow-hidden flex items-center justify-center hover:shadow-md transition-shadow">
                        {badge.badgeImageUrl !== null ? (
                          <img src={badge.badgeImageUrl} alt={badge.name} className="w-full h-full object-contain p-3" />
                        ) : badge.badgeHtml !== null ? (
                          <div dangerouslySetInnerHTML={{ __html: badge.badgeHtml }} className="flex items-center justify-center w-full h-full p-3 scale-75" />
                        ) : (
                          <span className="text-sm font-bold text-white/60 text-center px-2">{badge.name}</span>
                        )}
                        <button
                          onClick={() => deleteMutation.mutate(badge.id)}
                          className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center hover:bg-red-600"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                    <button
                      onClick={() => setAddOpen(true)}
                      className="aspect-square rounded-2xl border-2 border-dashed border-border hover:border-primary hover:bg-primary/5 transition-all flex flex-col items-center justify-center gap-2 text-muted-foreground hover:text-primary"
                    >
                      <Plus className="w-6 h-6" />
                      <span className="text-[10px] font-bold uppercase tracking-widest">New Badge</span>
                    </button>
                  </div>

                  {/* Footer stats */}
                  <div className="pt-4 border-t border-border flex items-center justify-between">
                    <div className="flex -space-x-2">
                      {badges.slice(0, 3).map((badge, i) => (
                        <div key={badge.id} className="w-6 h-6 rounded-full bg-muted border-2 border-card overflow-hidden" style={{ zIndex: 3 - i }}>
                          {badge.badgeImageUrl !== null && (
                            <img src={badge.badgeImageUrl} alt={badge.name} className="w-full h-full object-cover" />
                          )}
                        </div>
                      ))}
                      {badges.length > 3 && (
                        <div className="w-6 h-6 rounded-full bg-primary border-2 border-card flex items-center justify-center">
                          <span className="text-[8px] font-bold text-white">+{badges.length - 3}</span>
                        </div>
                      )}
                    </div>
                    <span className="text-xs text-muted-foreground">Active across {badges.length} total startup directories</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <AddBadgeDialog
        open={addOpen}
        onOpenChange={setAddOpen}
        onAdd={(data) => addMutation.mutate(data)}
        loading={addMutation.isPending}
      />
    </AppLayout>
  );
}
