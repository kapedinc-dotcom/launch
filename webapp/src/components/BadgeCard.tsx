import { Trash2, ExternalLink, Image } from "lucide-react";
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

export interface BadgeData {
  id: string;
  name: string;
  badgeImageUrl: string | null;
  badgeHtml: string | null;
  websiteUrl: string | null;
  displayOrder: number;
}

interface Props {
  badge: BadgeData;
  onDelete: () => void;
}

export function BadgeCard({ badge, onDelete }: Props) {
  return (
    <div className="bg-white border-2 border-black brutal-shadow group transition-all duration-100 hover:shadow-[6px_6px_0px_hsl(0_0%_4%)] hover:-translate-x-0.5 hover:-translate-y-0.5">
      {/* Badge preview */}
      <div className="h-24 flex items-center justify-center bg-gray-50 border-b-2 border-black p-4 relative">
        <div className="absolute inset-3 border-2 border-dashed border-gray-300 flex items-center justify-center">
          {badge.badgeImageUrl !== null ? (
            <img
              src={badge.badgeImageUrl}
              alt={badge.name}
              className="max-h-full max-w-full object-contain"
            />
          ) : badge.badgeHtml !== null ? (
            <div
              dangerouslySetInnerHTML={{ __html: badge.badgeHtml }}
              className="flex items-center justify-center scale-75"
            />
          ) : (
            <div className="flex flex-col items-center gap-1 text-gray-400">
              <Image className="w-6 h-6" />
              <span className="text-xs font-mono">{badge.name}</span>
            </div>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="p-4 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="font-bold text-sm text-foreground truncate uppercase tracking-tight">{badge.name}</p>
          {badge.websiteUrl !== null && (
            <a
              href={badge.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-muted-foreground hover:text-secondary flex items-center gap-1 mt-0.5 transition-colors font-mono"
            >
              {new URL(badge.websiteUrl).hostname.replace("www.", "")}
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
          <p className="text-xs text-muted-foreground mt-1 font-mono">
            {badge.badgeImageUrl !== null
              ? "Image badge"
              : badge.badgeHtml !== null
              ? "HTML embed"
              : "Text badge"}
          </p>
        </div>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              size="sm"
              variant="ghost"
              className="h-7 w-7 p-0 text-muted-foreground hover:text-destructive hover:bg-destructive/10 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 rounded-none border border-black"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent className="border-2 border-black rounded-none brutal-shadow bg-white">
            <AlertDialogHeader>
              <AlertDialogTitle className="font-bold uppercase">Remove badge?</AlertDialogTitle>
              <AlertDialogDescription className="font-mono text-sm">
                This will remove "{badge.name}" from your Featured On section.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className="border-2 border-black rounded-none font-bold">Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={onDelete}
                className="bg-destructive text-white border-2 border-black rounded-none font-bold brutal-shadow-sm"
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
