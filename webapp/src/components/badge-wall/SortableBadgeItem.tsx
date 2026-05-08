import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Eye, EyeOff, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { cn } from "@/lib/utils";
import type { BadgeData } from "./types";

interface SortableBadgeItemProps {
  badge: BadgeData;
  onToggleVisibility: (id: string, isHidden: boolean) => void;
  onDelete: (id: string) => void;
}

export function SortableBadgeItem({
  badge,
  onToggleVisibility,
  onDelete,
}: SortableBadgeItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: badge.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const isHidden = badge.isHidden ?? false;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "flex items-center gap-3 p-3 bg-card rounded-xl border border-border transition-all duration-200",
        isDragging && "shadow-lg ring-2 ring-primary/20 z-50",
        isHidden && "opacity-60"
      )}
    >
      {/* Drag handle */}
      <button
        {...attributes}
        {...listeners}
        className="flex-shrink-0 touch-none cursor-grab active:cursor-grabbing p-1 -m-1 rounded hover:bg-muted transition-colors"
      >
        <GripVertical className="w-4 h-4 text-muted-foreground" />
      </button>

      {/* Badge preview */}
      <div className="w-12 h-12 flex-shrink-0 bg-muted/50 rounded-lg flex items-center justify-center overflow-hidden">
        {badge.badgeImageUrl !== null ? (
          <img
            src={badge.badgeImageUrl}
            alt={badge.name}
            className="max-w-full max-h-full object-contain p-1"
          />
        ) : badge.badgeHtml !== null ? (
          <div
            dangerouslySetInnerHTML={{ __html: badge.badgeHtml }}
            className="scale-[0.3] transform-origin-center"
          />
        ) : (
          <span className="text-[8px] font-medium text-muted-foreground text-center px-1">
            {badge.name}
          </span>
        )}
      </div>

      {/* Badge name */}
      <div className="flex-1 min-w-0">
        <p
          className={cn(
            "text-sm font-medium truncate",
            isHidden && "line-through text-muted-foreground"
          )}
        >
          {badge.name}
        </p>
        {badge.websiteUrl !== null && (
          <p className="text-xs text-muted-foreground truncate">
            {new URL(badge.websiteUrl).hostname.replace("www.", "")}
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 flex-shrink-0">
        <Button
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0"
          onClick={() => onToggleVisibility(badge.id, !isHidden)}
        >
          {isHidden ? (
            <EyeOff className="w-4 h-4 text-muted-foreground" />
          ) : (
            <Eye className="w-4 h-4 text-foreground" />
          )}
        </Button>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Remove badge?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently remove "{badge.name}" from your badge wall.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={() => onDelete(badge.id)}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                Remove
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
