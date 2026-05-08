import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { AppLayout } from "@/components/AppLayout";
import { BadgeCard, type BadgeData } from "@/components/BadgeCard";
import { AddBadgeDialog } from "@/components/AddBadgeDialog";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Award, Plus, Code, Copy, Check } from "lucide-react";

export default function FeaturedOn() {
  const queryClient = useQueryClient();
  const [addOpen, setAddOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showCode, setShowCode] = useState(false);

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
    mutationFn: (badge: {
      name: string;
      badgeImageUrl?: string;
      badgeHtml?: string;
      websiteUrl?: string;
    }) => api.post<BadgeData>("/api/badges", badge),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["badges"] });
      setAddOpen(false);
      toast.success("Badge added!");
    },
    onError: () => toast.error("Failed to add badge"),
  });

  const embedCode = generateEmbedCode(badges);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(embedCode);
    setCopied(true);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AppLayout>
      <div className="p-6 lg:p-8 max-w-[1200px] mx-auto space-y-8">
        {/* Header - black strip */}
        <div className="border-2 border-black brutal-shadow bg-black text-white px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold uppercase tracking-tight">FEATURED ON</h1>
            <p className="text-gray-400 text-sm mt-1 font-mono">
              Collect badges and generate an embed widget for your website
            </p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            {badges.length > 0 && (
              <button
                onClick={() => setShowCode(!showCode)}
                className="brutal-btn-blue px-4 py-2 text-sm flex items-center gap-2 transition-all duration-100"
              >
                <Code className="w-4 h-4" />
                {showCode ? "Hide code" : "Get code"}
              </button>
            )}
            <button
              onClick={() => setAddOpen(true)}
              className="brutal-btn-yellow px-4 py-2 text-sm flex items-center gap-2 transition-all duration-100"
            >
              <Plus className="w-4 h-4" />
              Add badge
            </button>
          </div>
        </div>

        {/* Code snippet - terminal style */}
        {showCode && badges.length > 0 && (
          <div className="border-2 border-black brutal-shadow overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b-2 border-black bg-black">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-primary" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <span className="text-sm font-bold text-primary font-mono ml-2">embed.html</span>
              </div>
              <button
                onClick={handleCopy}
                className="brutal-btn-yellow px-3 py-1 text-xs flex items-center gap-1 transition-all duration-100"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    Copy
                  </>
                )}
              </button>
            </div>
            <pre className="p-4 text-xs font-mono text-primary bg-black overflow-x-auto leading-relaxed">
              <code>{embedCode}</code>
            </pre>
          </div>
        )}

        {/* Preview section */}
        {badges.length > 0 && (
          <div className="border-2 border-black brutal-shadow overflow-hidden bg-white">
            <div className="px-5 py-3 border-b-2 border-black bg-black flex items-center justify-between">
              <span className="text-sm font-bold text-white uppercase tracking-widest font-mono">YOUR WEBSITE</span>
              <span className="text-xs text-gray-400 font-mono">
                {badges.length} badge{badges.length !== 1 ? "s" : ""}
              </span>
            </div>
            <div className="p-6">
              <p className="text-xs text-muted-foreground mb-4 uppercase tracking-widest font-bold font-mono">
                As featured on:
              </p>
              <div className="border-2 border-dashed border-black p-6 bg-gray-50">
                <div className="flex flex-wrap gap-4 items-center">
                  {badges.map((badge) => (
                    <BadgePreviewItem key={badge.id} badge={badge} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Badge management grid */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-0.5 flex-1 bg-black" />
            <span className="text-xs font-bold uppercase tracking-widest text-foreground px-2 font-mono">Your Badges</span>
            <div className="h-0.5 flex-1 bg-black" />
          </div>
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="bg-white border-2 border-black brutal-shadow p-5 animate-pulse h-32"
                />
              ))}
            </div>
          ) : badges.length === 0 ? (
            <div className="text-center py-20 border-2 border-dashed border-black bg-white">
              <Award className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-30" />
              <p className="text-lg font-bold uppercase">No badges yet</p>
              <p className="text-sm text-muted-foreground mt-1 mb-6 font-mono">
                Add badges from directories where you've been listed
              </p>
              <button
                onClick={() => setAddOpen(true)}
                className="brutal-btn-yellow px-6 py-2 text-sm flex items-center gap-2 mx-auto transition-all duration-100"
              >
                <Plus className="w-4 h-4" />
                Add your first badge
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {badges.map((badge) => (
                <BadgeCard
                  key={badge.id}
                  badge={badge}
                  onDelete={() => deleteMutation.mutate(badge.id)}
                />
              ))}
            </div>
          )}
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

function BadgePreviewItem({ badge }: { badge: BadgeData }) {
  if (badge.badgeImageUrl !== null) {
    return badge.websiteUrl !== null ? (
      <a href={badge.websiteUrl} target="_blank" rel="noopener noreferrer">
        <img src={badge.badgeImageUrl} alt={badge.name} className="h-10 object-contain" />
      </a>
    ) : (
      <img src={badge.badgeImageUrl} alt={badge.name} className="h-10 object-contain" />
    );
  }
  if (badge.badgeHtml !== null) {
    return (
      <div
        dangerouslySetInnerHTML={{ __html: badge.badgeHtml }}
        className="flex items-center"
      />
    );
  }
  return (
    <div className="px-3 py-1.5 bg-black text-white text-sm font-bold border-2 border-black font-mono">
      {badge.name}
    </div>
  );
}

function generateEmbedCode(badges: BadgeData[]): string {
  if (badges.length === 0) return "";

  const items = badges
    .map((b) => {
      if (b.badgeHtml !== null) return `    ${b.badgeHtml.trim()}`;
      if (b.badgeImageUrl !== null) {
        if (b.websiteUrl !== null) {
          return `    <a href="${b.websiteUrl}" target="_blank" rel="noopener noreferrer">\n      <img src="${b.badgeImageUrl}" alt="${b.name}" style="height: 40px; object-fit: contain;" />\n    </a>`;
        }
        return `    <img src="${b.badgeImageUrl}" alt="${b.name}" style="height: 40px; object-fit: contain;" />`;
      }
      return `    <span style="padding: 6px 12px; background: #f3f4f6; border-radius: 8px; font-size: 14px; font-weight: 500; color: #374151;">${b.name}</span>`;
    })
    .join("\n");

  return `<!-- Featured On - LaunchTrack -->
<div style="display: flex; align-items: center; gap: 16px; flex-wrap: wrap;">
${items}
</div>`;
}
