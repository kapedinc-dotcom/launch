import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { api } from "@/lib/api";
import { AppLayout } from "@/components/AppLayout";
import { AddBadgeDialog } from "@/components/AddBadgeDialog";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Plus, Award, Settings2 } from "lucide-react";
import { useSession } from "@/lib/auth-client";

import { SortableBadgeItem } from "@/components/badge-wall/SortableBadgeItem";
import { StyleSelector } from "@/components/badge-wall/StyleSelector";
import { LivePreviewPanel } from "@/components/badge-wall/LivePreviewPanel";
import { EmbedCodeSection } from "@/components/badge-wall/EmbedCodeSection";
import type {
  BadgeData,
  WallStyle,
  HeaderStyle,
  StylePreferences,
} from "@/components/badge-wall/types";

export default function BadgeWallManager() {
  const queryClient = useQueryClient();
  const { data: session } = useSession();
  const [addOpen, setAddOpen] = useState(false);
  const [showStyleSettings, setShowStyleSettings] = useState(false);

  // Local state for optimistic updates
  const [localBadges, setLocalBadges] = useState<BadgeData[]>([]);
  const [wallStyle, setWallStyle] = useState<WallStyle>("grid");
  const [headerStyle, setHeaderStyle] = useState<HeaderStyle>("simple");

  // Fetch badges
  const { data: badgesData, isLoading: badgesLoading } = useQuery({
    queryKey: ["badges"],
    queryFn: () => api.get<BadgeData[]>("/api/badges"),
  });

  // Fetch style preferences
  const { data: styleData } = useQuery({
    queryKey: ["badges-style"],
    queryFn: () => api.get<StylePreferences>("/api/badges/style"),
  });

  // Sync fetched data to local state
  useEffect(() => {
    if (badgesData) {
      setLocalBadges(badgesData);
    }
  }, [badgesData]);

  useEffect(() => {
    if (styleData) {
      setWallStyle(styleData.wallStyle);
      setHeaderStyle(styleData.headerStyle);
    }
  }, [styleData]);

  // Mutations
  const updateBadgeMutation = useMutation({
    mutationFn: ({ id, isHidden }: { id: string; isHidden: boolean }) =>
      api.put<BadgeData>(`/api/badges/${id}`, { isHidden }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["badges"] });
    },
    onError: () => toast.error("Failed to update badge"),
  });

  const reorderMutation = useMutation({
    mutationFn: (badges: { id: string; displayOrder: number }[]) =>
      api.put("/api/badges/reorder", { badges }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["badges"] });
    },
    onError: () => toast.error("Failed to reorder badges"),
  });

  const updateStyleMutation = useMutation({
    mutationFn: (data: { wallStyle: WallStyle; headerStyle: HeaderStyle }) =>
      api.put("/api/badges/style", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["badges-style"] });
      toast.success("Style preferences saved");
    },
    onError: () => toast.error("Failed to save style preferences"),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/api/badges/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["badges"] });
      toast.success("Badge removed");
    },
    onError: () => toast.error("Failed to remove badge"),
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

  // DnD sensors
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Handle drag end
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = localBadges.findIndex((b) => b.id === active.id);
      const newIndex = localBadges.findIndex((b) => b.id === over.id);

      const newBadges = arrayMove(localBadges, oldIndex, newIndex);
      setLocalBadges(newBadges);

      // Send reorder request
      const reorderData = newBadges.map((badge, index) => ({
        id: badge.id,
        displayOrder: index,
      }));
      reorderMutation.mutate(reorderData);
    }
  };

  // Handle visibility toggle with optimistic update
  const handleToggleVisibility = (id: string, isHidden: boolean) => {
    setLocalBadges((prev) =>
      prev.map((badge) =>
        badge.id === id ? { ...badge, isHidden } : badge
      )
    );
    updateBadgeMutation.mutate({ id, isHidden });
  };

  // Handle style changes with debounced save
  const handleWallStyleChange = (style: WallStyle) => {
    setWallStyle(style);
    updateStyleMutation.mutate({ wallStyle: style, headerStyle });
  };

  const handleHeaderStyleChange = (style: HeaderStyle) => {
    setHeaderStyle(style);
    updateStyleMutation.mutate({ wallStyle, headerStyle: style });
  };

  const userId = session?.user?.id ?? "";

  return (
    <AppLayout>
      <div className="p-4 lg:p-6 max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1
              className="text-2xl lg:text-3xl font-extrabold text-foreground"
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            >
              Badge Wall Manager
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Customize and preview your badge wall embed
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="lg:hidden"
              onClick={() => setShowStyleSettings(!showStyleSettings)}
            >
              <Settings2 className="w-4 h-4 mr-1.5" />
              Styles
            </Button>
            <Button
              onClick={() => setAddOpen(true)}
              className="gap-1.5"
              size="sm"
            >
              <Plus className="w-4 h-4" />
              Add Badge
            </Button>
          </div>
        </div>

        {/* Main layout */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Left panel - Badge management */}
          <div className="space-y-6">
            {/* Style controls (visible on mobile when toggled) */}
            <div className={`lg:hidden ${showStyleSettings ? "block" : "hidden"}`}>
              <div className="bg-card rounded-2xl p-5 border border-border">
                <StyleSelector
                  wallStyle={wallStyle}
                  headerStyle={headerStyle}
                  onWallStyleChange={handleWallStyleChange}
                  onHeaderStyleChange={handleHeaderStyleChange}
                />
              </div>
            </div>

            {/* Style controls for desktop */}
            <div className="hidden lg:block">
              <div className="bg-card rounded-2xl p-5 border border-border">
                <div className="flex items-center gap-2 mb-4">
                  <Settings2 className="w-4 h-4 text-muted-foreground" />
                  <span className="text-xs font-bold uppercase tracking-[0.08em]">
                    Style Settings
                  </span>
                </div>
                <StyleSelector
                  wallStyle={wallStyle}
                  headerStyle={headerStyle}
                  onWallStyleChange={handleWallStyleChange}
                  onHeaderStyleChange={handleHeaderStyleChange}
                />
              </div>
            </div>

            {/* Badge list */}
            <div className="bg-card rounded-2xl p-5 border border-border">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.08em]">
                    Your Badges
                  </span>
                  <span className="ml-2 text-xs text-muted-foreground">
                    ({localBadges.length} total)
                  </span>
                </div>
                <span className="text-[10px] text-muted-foreground">
                  Drag to reorder
                </span>
              </div>

              {badgesLoading ? (
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="h-16 bg-muted/50 rounded-xl animate-pulse"
                    />
                  ))}
                </div>
              ) : localBadges.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <Award className="w-10 h-10 text-muted-foreground/30 mb-3" />
                  <p className="text-sm font-medium text-muted-foreground">
                    No badges yet
                  </p>
                  <p className="text-xs text-muted-foreground/70 mt-1 mb-4">
                    Add badges from directories where you have been featured
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setAddOpen(true)}
                    className="gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add your first badge
                  </Button>
                </div>
              ) : (
                <DndContext
                  sensors={sensors}
                  collisionDetection={closestCenter}
                  onDragEnd={handleDragEnd}
                >
                  <SortableContext
                    items={localBadges.map((b) => b.id)}
                    strategy={verticalListSortingStrategy}
                  >
                    <div className="space-y-2">
                      {localBadges.map((badge) => (
                        <SortableBadgeItem
                          key={badge.id}
                          badge={badge}
                          onToggleVisibility={handleToggleVisibility}
                          onDelete={(id) => deleteMutation.mutate(id)}
                        />
                      ))}
                    </div>
                  </SortableContext>
                </DndContext>
              )}
            </div>

            {/* Embed code */}
            {localBadges.length > 0 && userId && (
              <EmbedCodeSection userId={userId} />
            )}
          </div>

          {/* Right panel - Live preview */}
          <div className="lg:sticky lg:top-6 lg:self-start">
            <LivePreviewPanel
              badges={localBadges}
              wallStyle={wallStyle}
              headerStyle={headerStyle}
            />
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
