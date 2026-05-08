import React from "react";
import { ExternalLink, ChevronDown, Check, Clock, X, Send, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type Status = "not_submitted" | "pending" | "submitted" | "listed" | "rejected";

export interface DirectoryData {
  id: string;
  name: string;
  description: string | null;
  url: string;
  logoUrl: string | null;
  isPaid: boolean;
  price: number | null;
  category: string | null;
  domainAuthority: number | null;
  traffic: string | null;
  userDirectory: {
    status: Status;
    notes: string | null;
    submittedAt: string | null;
    listedAt: string | null;
  } | null;
}

const statusConfig: Record<
  Status,
  { label: string; color: string; bg: string; border: string; icon: React.ElementType }
> = {
  not_submitted: {
    label: "Not submitted",
    color: "text-muted-foreground",
    bg: "bg-white",
    border: "border-black",
    icon: Minus,
  },
  pending: {
    label: "Pending",
    color: "text-black",
    bg: "bg-primary",
    border: "border-black",
    icon: Clock,
  },
  submitted: {
    label: "Submitted",
    color: "text-white",
    bg: "bg-secondary",
    border: "border-black",
    icon: Send,
  },
  listed: {
    label: "Listed",
    color: "text-white",
    bg: "bg-black",
    border: "border-black",
    icon: Check,
  },
  rejected: {
    label: "Rejected",
    color: "text-white",
    bg: "bg-destructive",
    border: "border-black",
    icon: X,
  },
};

const allStatuses: Status[] = ["not_submitted", "pending", "submitted", "listed", "rejected"];

interface Props {
  directory: DirectoryData;
  view: "grid" | "list";
  onStatusChange: (status: Status, notes?: string) => void;
}

function DirectoryLogo({ name, logoUrl, url }: { name: string; logoUrl?: string | null; url: string }) {
  const [imgSrc, setImgSrc] = React.useState<string | null>(null);
  const [failed, setFailed] = React.useState(false);

  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  React.useEffect(() => {
    if (logoUrl) {
      setImgSrc(logoUrl);
      return;
    }
    try {
      const domain = new URL(url).hostname.replace("www.", "");
      setImgSrc(`https://logo.clearbit.com/${domain}`);
    } catch {
      setFailed(true);
    }
  }, [logoUrl, url]);

  const handleError = () => {
    if (imgSrc && imgSrc.includes("clearbit")) {
      try {
        const domain = new URL(url).hostname;
        setImgSrc(`https://www.google.com/s2/favicons?domain=${domain}&sz=64`);
      } catch {
        setFailed(true);
      }
    } else {
      setFailed(true);
    }
  };

  if (imgSrc && !failed) {
    return (
      <img
        src={imgSrc}
        alt={name}
        className="w-10 h-10 object-contain bg-white border-2 border-black flex-shrink-0 p-0.5"
        onError={handleError}
      />
    );
  }

  return (
    <div className="w-10 h-10 bg-muted border-2 border-black flex items-center justify-center text-sm font-bold text-foreground flex-shrink-0 font-mono">
      {initials}
    </div>
  );
}

export function DirectoryCard({ directory, view, onStatusChange }: Props) {
  const status = directory.userDirectory?.status ?? "not_submitted";

  if (view === "list") {
    return (
      <div className="bg-white border-2 border-black px-5 py-3.5 flex items-center gap-4 transition-all duration-100 group hover:brutal-shadow-sm hover:-translate-x-0.5 hover:-translate-y-0.5">
        <DirectoryLogo name={directory.name} logoUrl={directory.logoUrl} url={directory.url} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-bold text-foreground">{directory.name}</span>
            {directory.category !== null && (
              <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 border border-black font-mono">
                {directory.category}
              </span>
            )}
            {directory.isPaid && directory.price !== null && (
              <span className="text-xs text-black bg-primary px-2 py-0.5 border border-black font-bold font-mono">
                ${directory.price}
              </span>
            )}
          </div>
          <p className="text-sm text-muted-foreground truncate mt-0.5">{directory.description}</p>
        </div>
        <div className="flex items-center gap-3 flex-shrink-0">
          {directory.domainAuthority !== null && (
            <span className="text-xs text-muted-foreground hidden xl:block font-mono font-bold">
              DA {directory.domainAuthority}
            </span>
          )}
          <a
            href={directory.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors opacity-0 group-hover:opacity-100"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
          <StatusDropdown status={status} onStatusChange={onStatusChange} />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border-2 border-black p-5 flex flex-col gap-4 transition-all duration-100 group brutal-shadow hover:shadow-[6px_6px_0px_hsl(0_0%_4%)] hover:-translate-x-0.5 hover:-translate-y-0.5 h-full">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <DirectoryLogo name={directory.name} logoUrl={directory.logoUrl} url={directory.url} />
          <div className="min-w-0">
            <div className="font-bold text-foreground leading-tight">{directory.name}</div>
            <a
              href={directory.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-muted-foreground hover:text-secondary transition-colors flex items-center gap-1 mt-0.5 font-mono"
            >
              {new URL(directory.url).hostname.replace("www.", "")}
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
        <StatusDropdown status={status} onStatusChange={onStatusChange} compact />
      </div>

      {/* Description */}
      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 flex-1">
        {directory.description}
      </p>

      {/* Footer */}
      <div className="flex items-center gap-2 flex-wrap pt-2 border-t-2 border-black">
        {directory.category !== null && (
          <span className="text-xs bg-muted text-muted-foreground px-2 py-1 border border-black font-mono">
            {directory.category}
          </span>
        )}
        {directory.isPaid && directory.price !== null ? (
          <span className="text-xs bg-primary text-black px-2 py-1 border border-black font-bold font-mono">
            ${directory.price}
          </span>
        ) : (
          <span className="text-xs bg-black text-white px-2 py-1 font-bold font-mono">
            FREE
          </span>
        )}
        {directory.domainAuthority !== null && (
          <span className="text-xs bg-muted text-muted-foreground px-2 py-1 border border-black font-mono">
            DA {directory.domainAuthority}
          </span>
        )}
        {directory.traffic !== null && (
          <span className="text-xs bg-muted text-muted-foreground px-2 py-1 border border-black font-mono">
            {directory.traffic}
          </span>
        )}
      </div>
    </div>
  );
}

function StatusDropdown({
  status,
  onStatusChange,
  compact = false,
}: {
  status: Status;
  onStatusChange: (status: Status, notes?: string) => void;
  compact?: boolean;
}) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className={cn(
            "flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold transition-all duration-100 border-2 flex-shrink-0",
            config.bg,
            config.color,
            config.border
          )}
          style={{ borderRadius: 0 }}
        >
          <Icon className="w-3 h-3" />
          {!compact && <span>{config.label}</span>}
          <ChevronDown className="w-3 h-3 opacity-70" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44 border-2 border-black rounded-none brutal-shadow bg-white">
        {allStatuses.map((s) => {
          const cfg = statusConfig[s];
          const SIcon = cfg.icon;
          return (
            <DropdownMenuItem
              key={s}
              onClick={() => onStatusChange(s)}
              className={cn("flex items-center gap-2 rounded-none font-bold", s === status && "bg-muted")}
            >
              <div className={cn("w-3 h-3 border border-black flex items-center justify-center", cfg.bg)}>
                <SIcon className={cn("w-2 h-2", cfg.color === "text-white" ? "text-white" : "text-black")} />
              </div>
              <span>{cfg.label}</span>
              {s === status && <Check className="w-3 h-3 ml-auto text-black" />}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
