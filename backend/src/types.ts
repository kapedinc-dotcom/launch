import { z } from "zod";

export const DirectorySchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().nullable(),
  url: z.string(),
  logoUrl: z.string().nullable(),
  isPaid: z.boolean(),
  price: z.number().nullable(),
  category: z.string().nullable(),
  tags: z.string().nullable(),
  domainAuthority: z.number().nullable(),
  traffic: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
});
export type Directory = z.infer<typeof DirectorySchema>;

export const StatusEnum = z.enum(["not_submitted", "pending", "submitted", "listed", "rejected"]);
export type Status = z.infer<typeof StatusEnum>;

export const UserDirectorySchema = z.object({
  id: z.string(),
  userId: z.string(),
  directoryId: z.string(),
  status: StatusEnum,
  notes: z.string().nullable(),
  submittedAt: z.string().nullable(),
  listedAt: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  directory: DirectorySchema.optional(),
});
export type UserDirectory = z.infer<typeof UserDirectorySchema>;

export const DirectoryWithStatusSchema = DirectorySchema.extend({
  userDirectory: UserDirectorySchema.nullable(),
});
export type DirectoryWithStatus = z.infer<typeof DirectoryWithStatusSchema>;

export const BadgeSchema = z.object({
  id: z.string(),
  userId: z.string(),
  name: z.string(),
  badgeImageUrl: z.string().nullable(),
  badgeHtml: z.string().nullable(),
  websiteUrl: z.string().nullable(),
  displayOrder: z.number(),
  isHidden: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
});
export type Badge = z.infer<typeof BadgeSchema>;

export const UpdateStatusSchema = z.object({
  status: StatusEnum,
  notes: z.string().optional(),
});

export const CreateBadgeSchema = z.object({
  name: z.string().min(1),
  badgeImageUrl: z.string().optional(),
  badgeHtml: z.string().optional(),
  websiteUrl: z.string().optional(),
});

export const UpdateBadgeSchema = z.object({
  name: z.string().min(1).optional(),
  badgeImageUrl: z.string().optional(),
  badgeHtml: z.string().optional(),
  websiteUrl: z.string().optional(),
  displayOrder: z.number().optional(),
  isHidden: z.boolean().optional(),
});

export const WallStyleEnum = z.enum(["grid", "list", "compact", "masonry"]);
export type WallStyle = z.infer<typeof WallStyleEnum>;

export const HeaderStyleEnum = z.enum(["simple", "gradient", "minimal", "bold"]);
export type HeaderStyle = z.infer<typeof HeaderStyleEnum>;

export const BadgeWallStyleSchema = z.object({
  wallStyle: WallStyleEnum,
  headerStyle: HeaderStyleEnum,
});
export type BadgeWallStyle = z.infer<typeof BadgeWallStyleSchema>;

export const UpdateBadgeWallStyleSchema = z.object({
  wallStyle: WallStyleEnum.optional(),
  headerStyle: HeaderStyleEnum.optional(),
});
export type UpdateBadgeWallStyle = z.infer<typeof UpdateBadgeWallStyleSchema>;

export const ReorderBadgesSchema = z.object({
  badges: z.array(z.object({
    id: z.string(),
    displayOrder: z.number(),
  })),
});
export type ReorderBadges = z.infer<typeof ReorderBadgesSchema>;
