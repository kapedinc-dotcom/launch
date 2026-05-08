export type WallStyle = "grid" | "list" | "compact" | "masonry";
export type HeaderStyle = "simple" | "gradient" | "minimal" | "bold";

export interface BadgeData {
  id: string;
  name: string;
  badgeImageUrl: string | null;
  badgeHtml: string | null;
  websiteUrl: string | null;
  displayOrder: number;
  isHidden?: boolean;
}

export interface StylePreferences {
  wallStyle: WallStyle;
  headerStyle: HeaderStyle;
}
