import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Clock, Pin, RotateCcw, Share2, Star, Tag, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { NotePublic } from "../../types";

interface Props {
  note: NotePublic;
  onClose: () => void;
}

function formatDate(ts: bigint): string {
  return new Date(Number(ts)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// Very simple markdown-to-HTML renderer (headings, bold, lists)
function renderMarkdown(md: string): string {
  return md
    .replace(
      /^### (.+)$/gm,
      '<h3 class="text-sm font-semibold text-foreground mt-3 mb-1">$1</h3>',
    )
    .replace(
      /^## (.+)$/gm,
      '<h2 class="text-base font-semibold text-foreground mt-4 mb-1.5">$1</h2>',
    )
    .replace(
      /^# (.+)$/gm,
      '<h1 class="text-lg font-bold text-foreground mt-4 mb-2">$1</h1>',
    )
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(
      /`(.+?)`/g,
      '<code class="bg-muted px-1 rounded text-primary text-xs font-mono">$1</code>',
    )
    .replace(
      /^- (.+)$/gm,
      '<li class="ml-4 list-disc text-foreground/80">$1</li>',
    )
    .replace(/\n/g, "<br />");
}

export function NoteModal({ note, onClose }: Props) {
  const [tab, setTab] = useState<"preview" | "versions">("preview");
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        ref={overlayRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
        onClick={handleOverlayClick}
        data-ocid="note-modal-overlay"
      >
        <motion.dialog
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.97 }}
          transition={{ type: "spring", stiffness: 340, damping: 30 }}
          className="w-full sm:max-w-2xl bg-card border border-border rounded-t-2xl sm:rounded-2xl shadow-2xl flex flex-col max-h-[90vh] p-0 m-0 open:flex"
          aria-label={note.title}
          open
        >
          {/* Header */}
          <div className="flex items-start gap-3 p-5 border-b border-border flex-shrink-0">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge
                  variant="outline"
                  className="text-[10px] px-1.5 py-0 border-primary/30 text-primary bg-primary/5 flex-shrink-0"
                >
                  Note
                </Badge>
                {note.isPinned && (
                  <Pin className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                )}
                {note.isFavorite && (
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 flex-shrink-0" />
                )}
              </div>
              <h2 className="font-display font-bold text-foreground text-lg mt-1 leading-snug break-words">
                {note.title}
              </h2>
              <div className="flex items-center gap-2 mt-1.5 text-xs text-muted-foreground">
                <Clock className="w-3 h-3" />
                <span>Updated {formatDate(note.updatedAt)}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close note preview"
              data-ocid="note-modal-close"
              className="flex-shrink-0 w-8 h-8 rounded-lg bg-muted hover:bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-border flex-shrink-0 px-5">
            {(["preview", "versions"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                data-ocid={`note-modal-tab-${t}`}
                className={`py-2.5 px-3 text-xs font-medium border-b-2 transition-smooth capitalize -mb-px ${
                  tab === t
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {t}
                {t === "versions" && note.versions.length > 0 && (
                  <span className="ml-1.5 bg-muted text-muted-foreground rounded-full px-1.5 py-0.5 text-[10px]">
                    {note.versions.length}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Body */}
          <ScrollArea className="flex-1 min-h-0">
            {tab === "preview" && (
              <div className="p-5">
                {/* Tags */}
                {note.tags.length > 0 && (
                  <div className="flex items-center gap-2 flex-wrap mb-4">
                    <Tag className="w-3.5 h-3.5 text-muted-foreground" />
                    {note.tags.map((tag) => (
                      <span key={tag} className="badge-accent text-xs">
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
                {/* Content */}
                <div
                  className="prose-sm text-foreground/90 text-sm leading-relaxed"
                  // biome-ignore lint/security/noDangerouslySetInnerHtml: controlled internal markdown
                  dangerouslySetInnerHTML={{
                    __html: renderMarkdown(note.content),
                  }}
                />
              </div>
            )}
            {tab === "versions" && (
              <div className="p-5 space-y-3">
                {note.versions.length === 0 ? (
                  <div className="py-8 text-center text-muted-foreground text-sm">
                    No version history yet. Changes are saved automatically.
                  </div>
                ) : (
                  note.versions.map((v, i) => (
                    <div
                      key={Number(v.savedAt)}
                      className="p-3 rounded-lg border border-border bg-background space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                          <RotateCcw className="w-3 h-3" />
                          Version {note.versions.length - i} ·{" "}
                          {formatDate(v.savedAt)}
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                        {v.content.slice(0, 200)}
                        {v.content.length > 200 ? "…" : ""}
                      </p>
                    </div>
                  ))
                )}
              </div>
            )}
          </ScrollArea>

          {/* Footer actions */}
          <div className="flex items-center gap-2 p-4 border-t border-border flex-shrink-0 bg-card rounded-b-2xl">
            {note.shareToken && (
              <Button
                variant="outline"
                size="sm"
                className="gap-1.5"
                onClick={() => {
                  navigator.clipboard.writeText(
                    `${window.location.origin}/share/${note.shareToken}`,
                  );
                }}
                data-ocid="note-modal-copy-link"
              >
                <Share2 className="w-3.5 h-3.5" />
                Copy Link
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              className="ml-auto"
              onClick={onClose}
              data-ocid="note-modal-cancel"
            >
              Close
            </Button>
          </div>
        </motion.dialog>
      </motion.div>
    </AnimatePresence>
  );
}
