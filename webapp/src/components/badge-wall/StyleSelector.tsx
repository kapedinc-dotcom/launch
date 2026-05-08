import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import type { WallStyle, HeaderStyle } from "./types";

interface StyleSelectorProps {
  wallStyle: WallStyle;
  headerStyle: HeaderStyle;
  onWallStyleChange: (style: WallStyle) => void;
  onHeaderStyleChange: (style: HeaderStyle) => void;
}

function GridPreview() {
  const colors = ["bg-blue-400", "bg-emerald-400", "bg-orange-400", "bg-pink-400", "bg-violet-400", "bg-cyan-400"];
  return (
    <div className="grid grid-cols-3 gap-1 w-full">
      {colors.map((c, i) => (
        <div key={i} className={cn("rounded h-4 opacity-80", c)} />
      ))}
    </div>
  );
}

function ListPreview() {
  const items = [
    { color: "bg-blue-400", w: "w-3/4" },
    { color: "bg-emerald-400", w: "w-full" },
    { color: "bg-orange-400", w: "w-2/3" },
  ];
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-1.5">
          <div className={cn("h-3 w-3 rounded-sm flex-shrink-0 opacity-80", item.color)} />
          <div className={cn("h-2 rounded-full opacity-50 bg-muted-foreground", item.w)} />
        </div>
      ))}
    </div>
  );
}

function CompactPreview() {
  const pills = ["bg-blue-400", "bg-pink-400", "bg-emerald-400", "bg-orange-400", "bg-violet-400"];
  return (
    <div className="flex flex-wrap gap-1 w-full">
      {pills.map((c, i) => (
        <div key={i} className={cn("h-3 rounded-full opacity-75", c, i % 2 === 0 ? "w-8" : "w-6")} />
      ))}
    </div>
  );
}

function MasonryPreview() {
  return (
    <div className="flex gap-1 w-full">
      <div className="flex flex-col gap-1 flex-1">
        <div className="h-6 rounded bg-blue-400 opacity-75" />
        <div className="h-4 rounded bg-pink-400 opacity-75" />
      </div>
      <div className="flex flex-col gap-1 flex-1">
        <div className="h-3 rounded bg-emerald-400 opacity-75" />
        <div className="h-7 rounded bg-orange-400 opacity-75" />
      </div>
      <div className="flex flex-col gap-1 flex-1">
        <div className="h-5 rounded bg-violet-400 opacity-75" />
        <div className="h-4 rounded bg-cyan-400 opacity-75" />
      </div>
    </div>
  );
}

const wallStyles: {
  value: WallStyle;
  label: string;
  description: string;
  preview: React.ReactNode;
  accent: string;
}[] = [
  {
    value: "grid",
    label: "Gallery",
    description: "Even grid, all badges share the spotlight",
    preview: <GridPreview />,
    accent: "from-blue-500 to-cyan-500",
  },
  {
    value: "list",
    label: "Timeline",
    description: "Stacked rows, badge name beside icon",
    preview: <ListPreview />,
    accent: "from-emerald-500 to-teal-500",
  },
  {
    value: "compact",
    label: "Tag Cloud",
    description: "Dense pill clusters, great for many badges",
    preview: <CompactPreview />,
    accent: "from-pink-500 to-rose-500",
  },
  {
    value: "masonry",
    label: "Mosaic",
    description: "Varied heights, organic & editorial feel",
    preview: <MasonryPreview />,
    accent: "from-violet-500 to-purple-500",
  },
];

const headerStyles: {
  value: HeaderStyle;
  label: string;
  subtitle: string;
  preview: React.ReactNode;
}[] = [
  {
    value: "simple",
    label: "Clean",
    subtitle: "Understated, lets badges shine",
    preview: (
      <span
        style={{ fontFamily: "system-ui, sans-serif" }}
        className="text-sm font-semibold text-foreground"
      >
        Featured On
      </span>
    ),
  },
  {
    value: "gradient",
    label: "Aurora",
    subtitle: "Vivid gradient — eye-catching",
    preview: (
      <span
        className="text-sm font-bold bg-gradient-to-r from-fuchsia-500 via-pink-500 to-orange-400 bg-clip-text text-transparent"
        style={{ fontFamily: "system-ui, sans-serif" }}
      >
        Featured On
      </span>
    ),
  },
  {
    value: "minimal",
    label: "Whisper",
    subtitle: "Tiny caps, refined and editorial",
    preview: (
      <span
        className="text-[9px] font-bold tracking-[0.25em] uppercase text-muted-foreground"
        style={{ fontFamily: "system-ui, sans-serif" }}
      >
        Featured On
      </span>
    ),
  },
  {
    value: "bold",
    label: "Impact",
    subtitle: "Maximum weight, zero apologies",
    preview: (
      <span
        className="text-base font-black text-foreground leading-none"
        style={{ fontFamily: "system-ui, sans-serif", letterSpacing: "-0.03em" }}
      >
        Featured On
      </span>
    ),
  },
];

export function StyleSelector({
  wallStyle,
  headerStyle,
  onWallStyleChange,
  onHeaderStyleChange,
}: StyleSelectorProps) {
  return (
    <div className="space-y-7">
      {/* Wall Layout */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.14em]">
            Layout
          </span>
          <div className="flex-1 h-px bg-border" />
        </div>
        <div className="grid grid-cols-2 gap-2">
          {wallStyles.map((style) => {
            const active = wallStyle === style.value;
            return (
              <button
                key={style.value}
                onClick={() => onWallStyleChange(style.value)}
                className={cn(
                  "relative flex flex-col gap-2.5 p-3 rounded-xl border-2 transition-all duration-200 text-left group overflow-hidden",
                  active
                    ? "border-primary bg-primary/5 shadow-sm"
                    : "border-border hover:border-primary/40 bg-card hover:bg-accent/30"
                )}
              >
                {active && (
                  <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-primary flex items-center justify-center">
                    <Check className="w-2.5 h-2.5 text-primary-foreground" />
                  </div>
                )}
                {/* Accent bar */}
                <div
                  className={cn(
                    "absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r opacity-0 transition-opacity",
                    style.accent,
                    active ? "opacity-100" : "group-hover:opacity-60"
                  )}
                />
                <div className="w-full pt-1">{style.preview}</div>
                <div>
                  <p className="text-xs font-bold">{style.label}</p>
                  <p className="text-[10px] text-muted-foreground leading-tight mt-0.5">
                    {style.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Header Style */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.14em]">
            Heading
          </span>
          <div className="flex-1 h-px bg-border" />
        </div>
        <div className="grid grid-cols-2 gap-2">
          {headerStyles.map((style) => {
            const active = headerStyle === style.value;
            return (
              <button
                key={style.value}
                onClick={() => onHeaderStyleChange(style.value)}
                className={cn(
                  "relative flex flex-col gap-2 p-3 rounded-xl border-2 transition-all duration-200 text-left group",
                  active
                    ? "border-primary bg-primary/5 shadow-sm"
                    : "border-border hover:border-primary/40 bg-card hover:bg-accent/30"
                )}
              >
                {active && (
                  <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-primary flex items-center justify-center">
                    <Check className="w-2.5 h-2.5 text-primary-foreground" />
                  </div>
                )}
                <div className="h-6 flex items-center">{style.preview}</div>
                <div>
                  <p className="text-xs font-bold">{style.label}</p>
                  <p className="text-[10px] text-muted-foreground leading-tight">
                    {style.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
