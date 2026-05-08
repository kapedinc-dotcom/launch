import { cn } from "@/lib/utils";

type Status = "not_submitted" | "pending" | "submitted" | "listed" | "rejected";

const filters: { value: Status | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "not_submitted", label: "Not submitted" },
  { value: "pending", label: "Pending" },
  { value: "submitted", label: "Submitted" },
  { value: "listed", label: "Listed" },
  { value: "rejected", label: "Rejected" },
];

interface Props {
  value: Status | "all";
  onChange: (val: Status | "all") => void;
  counts: Record<string, number>;
}

export function StatusFilter({ value, onChange, counts }: Props) {
  return (
    <div className="flex items-center gap-1 flex-wrap">
      {filters.map((f) => {
        const count = f.value === "all" ? counts["all"] : (counts[f.value] ?? 0);
        if (f.value !== "all" && count === 0) return null;
        const active = value === f.value;
        return (
          <button
            key={f.value}
            onClick={() => onChange(f.value)}
            className={cn(
              "px-3 py-1.5 text-xs font-bold transition-all duration-100 border-2 border-black",
              active
                ? "bg-primary text-black brutal-shadow-sm"
                : "bg-white text-foreground hover:bg-muted"
            )}
            style={{ borderRadius: 0 }}
          >
            {f.label}
            <span
              className={cn(
                "ml-1.5 font-mono",
                active ? "text-black/70" : "text-muted-foreground"
              )}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
