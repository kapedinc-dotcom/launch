import { cn } from "@/lib/utils";
import type { BadgeData, WallStyle, HeaderStyle } from "./types";

interface BadgePreviewProps {
  badges: BadgeData[];
  wallStyle: WallStyle;
  headerStyle: HeaderStyle;
}

function BadgePreviewItem({ badge }: { badge: BadgeData }) {
  if (badge.badgeImageUrl !== null) {
    const img = (
      <img
        src={badge.badgeImageUrl}
        alt={badge.name}
        className="h-10 object-contain transition-transform hover:scale-105"
      />
    );
    return badge.websiteUrl !== null ? (
      <a href={badge.websiteUrl} target="_blank" rel="noopener noreferrer">
        {img}
      </a>
    ) : (
      img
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
    <span className="px-3 py-1.5 bg-muted text-muted-foreground text-sm font-medium rounded-md">
      {badge.name}
    </span>
  );
}

function HeaderText({
  style,
  text = "Featured On",
}: {
  style: HeaderStyle;
  text?: string;
}) {
  switch (style) {
    case "simple":
      return (
        <p className="text-sm font-medium text-foreground mb-4">{text}</p>
      );
    case "gradient":
      return (
        <p className="text-lg font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 bg-clip-text text-transparent mb-4">
          {text}
        </p>
      );
    case "minimal":
      return (
        <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-[0.2em] mb-3">
          {text}
        </p>
      );
    case "bold":
      return (
        <p className="text-xl font-black text-foreground mb-4">{text}</p>
      );
    default:
      return (
        <p className="text-sm font-medium text-foreground mb-4">{text}</p>
      );
  }
}

export function BadgePreview({
  badges,
  wallStyle,
  headerStyle,
}: BadgePreviewProps) {
  const visibleBadges = badges.filter((b) => !b.isHidden);

  if (visibleBadges.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-32 text-center">
        <p className="text-sm text-muted-foreground">No visible badges</p>
        <p className="text-xs text-muted-foreground/70 mt-1">
          Add badges or unhide existing ones
        </p>
      </div>
    );
  }

  const getWallClassName = () => {
    switch (wallStyle) {
      case "grid":
        return "grid grid-cols-2 md:grid-cols-3 gap-4";
      case "list":
        return "flex flex-col gap-3";
      case "compact":
        return "flex flex-wrap items-center gap-3";
      case "masonry":
        return "columns-2 md:columns-3 gap-4 space-y-4";
      default:
        return "flex flex-wrap items-center gap-4";
    }
  };

  const getItemClassName = () => {
    switch (wallStyle) {
      case "grid":
        return "flex items-center justify-center p-4 bg-muted/30 rounded-lg min-h-[80px]";
      case "list":
        return "flex items-center gap-3 p-3 bg-muted/30 rounded-lg";
      case "compact":
        return "";
      case "masonry":
        return "inline-flex items-center justify-center p-4 bg-muted/30 rounded-lg break-inside-avoid mb-4";
      default:
        return "";
    }
  };

  return (
    <div className="w-full">
      <HeaderText style={headerStyle} />
      <div className={cn(getWallClassName())}>
        {visibleBadges.map((badge) => (
          <div key={badge.id} className={cn(getItemClassName())}>
            <BadgePreviewItem badge={badge} />
            {wallStyle === "list" && (
              <span className="text-sm text-muted-foreground">{badge.name}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
