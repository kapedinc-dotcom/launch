import { useState } from "react";
import { Copy, Check, Code } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "";

interface EmbedCodeSectionProps {
  userId: string;
}

export function EmbedCodeSection({ userId }: EmbedCodeSectionProps) {
  const [copied, setCopied] = useState(false);

  const embedCode = `<!-- Badge Wall Widget -->\n<script src="https://startup.tavalabs.app/api/badges/widget/${userId}"></script>`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(embedCode);
    setCopied(true);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-card rounded-2xl overflow-hidden border border-border">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <div className="flex items-center gap-2">
          <Code className="w-4 h-4 text-muted-foreground" />
          <span className="text-xs font-bold uppercase tracking-[0.08em]">
            Embed Code
          </span>
          <span className="flex items-center gap-1 text-[9px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100 uppercase tracking-widest">
            <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse inline-block" />
            Live
          </span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          className="h-7 text-xs gap-1.5"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3" />
              Copied
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              Copy
            </>
          )}
        </Button>
      </div>
      <div className="bg-[#1C2340] p-4 relative">
        <pre className="text-xs font-mono leading-relaxed whitespace-pre-wrap overflow-x-auto">
          <code>
            <span className="text-gray-400">{"<!-- Badge Wall Widget -->"}</span>
            {"\n"}
            <span className="text-blue-300">{"<script "}</span>
            <span className="text-yellow-300">{"src"}</span>
            <span className="text-blue-300">{"="}</span>
            <span className="text-green-300">{`"https://startup.tavalabs.app/api/badges/widget/${userId}"`}</span>
            <span className="text-blue-300">{">"}</span>
            <span className="text-blue-300">{"</script>"}</span>
          </code>
        </pre>
      </div>
      <div className="px-4 py-2.5 border-t border-border bg-muted/30">
        <p className="text-[10px] text-muted-foreground">
          Paste this code on your website. Style changes are saved and will be reflected automatically.
        </p>
      </div>
    </div>
  );
}
