import { BadgePreview } from "./BadgePreview";
import type { BadgeData, WallStyle, HeaderStyle } from "./types";

interface LivePreviewPanelProps {
  badges: BadgeData[];
  wallStyle: WallStyle;
  headerStyle: HeaderStyle;
}

export function LivePreviewPanel({
  badges,
  wallStyle,
  headerStyle,
}: LivePreviewPanelProps) {
  return (
    <div className="bg-card rounded-2xl border border-border overflow-hidden h-full flex flex-col">
      {/* Browser chrome simulation */}
      <div className="px-4 py-2.5 border-b border-border bg-muted/30 flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
        </div>
        <div className="flex-1 ml-3">
          <div className="bg-background rounded-md px-3 py-1 text-xs text-muted-foreground flex items-center gap-2 max-w-xs">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <span className="truncate">yourwebsite.com</span>
          </div>
        </div>
        <span className="flex items-center gap-1.5 text-[9px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100 uppercase tracking-widest">
          <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse inline-block" />
          Live
        </span>
      </div>

      {/* Mock website content */}
      <div className="flex-1 p-6 overflow-auto">
        {/* Fake website header */}
        <div className="mb-6 pb-4 border-b border-border">
          <div className="h-3 w-24 bg-muted rounded" />
          <div className="flex gap-4 mt-3">
            <div className="h-2 w-12 bg-muted/60 rounded" />
            <div className="h-2 w-16 bg-muted/60 rounded" />
            <div className="h-2 w-10 bg-muted/60 rounded" />
          </div>
        </div>

        {/* Fake hero section */}
        <div className="mb-8">
          <div className="h-4 w-3/4 bg-muted rounded mb-2" />
          <div className="h-4 w-1/2 bg-muted rounded mb-4" />
          <div className="h-2 w-full bg-muted/40 rounded mb-1" />
          <div className="h-2 w-5/6 bg-muted/40 rounded" />
        </div>

        {/* Badge wall preview - this is the real content */}
        <div className="p-4 bg-background rounded-xl border-2 border-dashed border-primary/30 transition-all duration-300">
          <BadgePreview
            badges={badges}
            wallStyle={wallStyle}
            headerStyle={headerStyle}
          />
        </div>

        {/* More fake content */}
        <div className="mt-8">
          <div className="h-3 w-1/3 bg-muted rounded mb-3" />
          <div className="grid grid-cols-3 gap-3">
            <div className="h-16 bg-muted/40 rounded" />
            <div className="h-16 bg-muted/40 rounded" />
            <div className="h-16 bg-muted/40 rounded" />
          </div>
        </div>
      </div>
    </div>
  );
}
