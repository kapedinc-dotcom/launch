import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2, Image, Code } from "lucide-react";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (data: {
    name: string;
    badgeImageUrl?: string;
    badgeHtml?: string;
    websiteUrl?: string;
  }) => void;
  loading: boolean;
}

export function AddBadgeDialog({ open, onOpenChange, onAdd, loading }: Props) {
  const [name, setName] = useState("");
  const [badgeImageUrl, setBadgeImageUrl] = useState("");
  const [badgeHtml, setBadgeHtml] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [tab, setTab] = useState("image");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd({
      name: name.trim(),
      badgeImageUrl:
        tab === "image" && badgeImageUrl.trim() ? badgeImageUrl.trim() : undefined,
      badgeHtml: tab === "html" && badgeHtml.trim() ? badgeHtml.trim() : undefined,
      websiteUrl: websiteUrl.trim() || undefined,
    });
  };

  const handleOpenChange = (val: boolean) => {
    if (!val) {
      setName("");
      setBadgeImageUrl("");
      setBadgeHtml("");
      setWebsiteUrl("");
    }
    onOpenChange(val);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        className="sm:max-w-md bg-white border-2 border-black rounded-none p-0 overflow-hidden"
        style={{ boxShadow: "6px 6px 0px hsl(0 0% 4%)", borderRadius: 0 }}
      >
        {/* Dialog header - black strip */}
        <div className="bg-black px-6 py-4 border-b-2 border-black">
          <DialogTitle className="text-white font-bold uppercase tracking-tight text-lg">Add Badge</DialogTitle>
          <DialogDescription className="text-gray-400 text-xs mt-1 font-mono">
            Add a badge from a directory where you've been featured.
          </DialogDescription>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-xs font-bold uppercase tracking-widest">Directory name *</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Product Hunt"
              className="brutal-input h-10"
              required
            />
          </div>

          <Tabs value={tab} onValueChange={setTab}>
            <TabsList className="w-full border-2 border-black rounded-none bg-muted h-auto p-0">
              <TabsTrigger
                value="image"
                className={`flex-1 gap-2 rounded-none border-r border-black py-2.5 font-bold text-xs uppercase tracking-wide data-[state=active]:bg-primary data-[state=active]:text-black data-[state=active]:shadow-none`}
              >
                <Image className="w-3.5 h-3.5" />
                Image URL
              </TabsTrigger>
              <TabsTrigger
                value="html"
                className="flex-1 gap-2 rounded-none py-2.5 font-bold text-xs uppercase tracking-wide data-[state=active]:bg-primary data-[state=active]:text-black data-[state=active]:shadow-none"
              >
                <Code className="w-3.5 h-3.5" />
                HTML embed
              </TabsTrigger>
            </TabsList>
            <TabsContent value="image" className="space-y-2 mt-3">
              <Label htmlFor="imageUrl" className="text-xs font-bold uppercase tracking-widest">Badge image URL</Label>
              <Input
                id="imageUrl"
                value={badgeImageUrl}
                onChange={(e) => setBadgeImageUrl(e.target.value)}
                placeholder="https://..."
                className="brutal-input h-10"
              />
              <p className="text-xs text-muted-foreground font-mono">
                Direct link to the badge image (PNG, SVG, etc.)
              </p>
            </TabsContent>
            <TabsContent value="html" className="space-y-2 mt-3">
              <Label htmlFor="htmlCode" className="text-xs font-bold uppercase tracking-widest">HTML embed code</Label>
              <Textarea
                id="htmlCode"
                value={badgeHtml}
                onChange={(e) => setBadgeHtml(e.target.value)}
                placeholder='<a href="..."><img src="..." /></a>'
                className="brutal-input font-mono text-xs min-h-[80px] resize-none"
              />
              <p className="text-xs text-muted-foreground font-mono">
                Paste the embed code provided by the directory
              </p>
            </TabsContent>
          </Tabs>

          <div className="space-y-2">
            <Label htmlFor="websiteUrl" className="text-xs font-bold uppercase tracking-widest">Directory website URL</Label>
            <Input
              id="websiteUrl"
              value={websiteUrl}
              onChange={(e) => setWebsiteUrl(e.target.value)}
              placeholder="https://producthunt.com/posts/..."
              className="brutal-input h-10"
            />
            <p className="text-xs text-muted-foreground font-mono">Link to your product listing page</p>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t-2 border-black mt-2">
            <button
              type="button"
              onClick={() => handleOpenChange(false)}
              className="px-4 py-2 text-sm font-bold border-2 border-black bg-white hover:bg-muted transition-colors"
              style={{ borderRadius: 0 }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!name.trim() || loading}
              className="brutal-btn-yellow px-4 py-2 text-sm flex items-center gap-2 transition-all duration-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Add badge"}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
