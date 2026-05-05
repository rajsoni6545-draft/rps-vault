import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  Check,
  ChevronDown,
  Copy,
  Download,
  Edit3,
  Eye,
  FileText,
  History,
  Link2Off,
  Lock,
  Pin,
  Plus,
  RotateCcw,
  Search,
  Share2,
  Star,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useMemo, useState } from "react";
import { toast } from "sonner";
import { DeletePasswordModal } from "../components/DeletePasswordModal";
import {
  FileLockModal,
  type FileLockMode,
  LockBadge,
  isItemLocked,
  requiresUnlock,
} from "../components/FileLockModal";
import { NoteAnalyzer } from "../components/NoteAnalyzer";
import {
  useAddNote,
  useDeleteNote,
  useEditNote,
  useNotes,
  useRestoreNoteVersion,
  useRevokeNoteShare,
  useShareNote,
  useToggleNoteFavorite,
  useToggleNotePin,
} from "../hooks/useBackend";
import type { NotePublic, NoteVersion } from "../types";

// ─── Helpers ──────────────────────────────────────────────────────────────────
function formatDate(ts: bigint): string {
  return new Date(Number(ts / 1_000_000n)).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
function formatTime(ts: bigint): string {
  return new Date(Number(ts / 1_000_000n)).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// ─── Note Card ─────────────────────────────────────────────────────────────────
interface NoteCardProps {
  note: NotePublic;
  index: number;
  onEdit: (note: NotePublic) => void;
  onPreview: (note: NotePublic) => void;
  onHistory: (note: NotePublic) => void;
  onDelete: (note: NotePublic) => void;
  onShare: (note: NotePublic) => void;
  onAnalyze: (note: NotePublic) => void;
  onLock: (note: NotePublic) => void;
}

function NoteCard({
  note,
  index,
  onEdit,
  onPreview,
  onHistory,
  onDelete,
  onShare,
  onAnalyze,
  onLock,
}: NoteCardProps) {
  const togglePin = useToggleNotePin();
  const toggleFav = useToggleNoteFavorite();

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{
        duration: 0.28,
        delay: index * 0.04,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative group flex flex-col bg-card border border-border rounded-xl overflow-hidden hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-smooth"
      data-ocid="note-card"
    >
      {/* Pin ribbon */}
      {note.isPinned && (
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-primary rounded-t-xl" />
      )}

      <div className="flex-1 p-4">
        {/* Title row */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-display font-semibold text-foreground text-base leading-snug line-clamp-2">
              {note.title}
            </h3>
            <div className="mt-1">
              <LockBadge itemId={note.id} />
            </div>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => toggleFav.mutate(note.id)}
              className="p-1 rounded transition-smooth opacity-60 hover:opacity-100"
              aria-label={note.isFavorite ? "Unstar" : "Star"}
              data-ocid="note-favorite-toggle"
            >
              <Star
                size={15}
                className={
                  note.isFavorite
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-muted-foreground"
                }
              />
            </button>
            <button
              type="button"
              onClick={() => togglePin.mutate(note.id)}
              className="p-1 rounded transition-smooth opacity-60 hover:opacity-100"
              aria-label={note.isPinned ? "Unpin" : "Pin"}
              data-ocid="note-pin-toggle"
            >
              <Pin
                size={15}
                className={
                  note.isPinned
                    ? "fill-primary text-primary"
                    : "text-muted-foreground"
                }
              />
            </button>
          </div>
        </div>

        {/* Content preview */}
        <p className="text-muted-foreground text-sm line-clamp-3 leading-relaxed mb-3">
          {note.content.replace(/#+\s?/g, "").replace(/\n/g, " ")}
        </p>

        {/* Tags */}
        {note.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {note.tags.map((tag) => (
              <span key={tag} className="badge-accent">
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Meta */}
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span>Updated {formatDate(note.updatedAt)}</span>
          {note.versions.length > 0 && (
            <>
              <span>·</span>
              <span>
                {note.versions.length} version
                {note.versions.length !== 1 ? "s" : ""}
              </span>
            </>
          )}
          {note.shareToken && (
            <>
              <span>·</span>
              <Share2 size={11} className="text-primary" />
              <span className="text-primary">Shared</span>
            </>
          )}
        </div>
      </div>

      {/* Action bar — visible on hover */}
      <div className="border-t border-border/60 px-3 py-2 bg-muted/30 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-smooth">
        <Button
          variant="ghost"
          size="sm"
          className="h-7 px-2 text-xs"
          onClick={() => onPreview(note)}
          data-ocid="note-preview-btn"
        >
          <Eye size={13} className="mr-1" /> Preview
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="h-7 px-2 text-xs"
          onClick={() => onEdit(note)}
          data-ocid="note-edit-btn"
        >
          <Edit3 size={13} className="mr-1" /> Edit
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="h-7 px-2 text-xs"
          onClick={() => onHistory(note)}
          data-ocid="note-history-btn"
        >
          <History size={13} className="mr-1" /> History
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="h-7 px-2 text-xs"
          onClick={() => onShare(note)}
          data-ocid="note-share-btn"
        >
          <Share2 size={13} className="mr-1" /> Share
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="h-7 px-2 text-xs"
          onClick={() => onAnalyze(note)}
          data-ocid="note-analyze-btn"
          aria-label="Analyze note"
        >
          🔍
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="h-7 px-2 text-xs"
          onClick={() => onLock(note)}
          data-ocid="note-lock-btn"
          aria-label={isItemLocked(note.id) ? "Manage lock" : "Set lock"}
        >
          <Lock
            size={13}
            className={
              isItemLocked(note.id) ? "text-primary" : "text-muted-foreground"
            }
          />
        </Button>
        <div className="flex-1" />
        <Button
          variant="ghost"
          size="sm"
          className="h-7 px-2 text-xs text-destructive hover:text-destructive"
          onClick={() => onDelete(note)}
          data-ocid="note-delete-btn"
        >
          <Trash2 size={13} />
        </Button>
      </div>
    </motion.div>
  );
}

// ─── Add / Edit Modal ─────────────────────────────────────────────────────────
interface NoteFormModalProps {
  open: boolean;
  note?: NotePublic | null;
  existingTitles: string[];
  onClose: () => void;
}

function NoteFormModal({
  open,
  note,
  existingTitles,
  onClose,
}: NoteFormModalProps) {
  const [title, setTitle] = useState(note?.title ?? "");
  const [content, setContent] = useState(note?.content ?? "");
  const [tagsStr, setTagsStr] = useState((note?.tags ?? []).join(", "));
  const [dupWarn, setDupWarn] = useState(false);

  const addNote = useAddNote();
  const editNote = useEditNote();
  const isEdit = !!note;

  const handleOpen = useCallback(() => {
    setTitle(note?.title ?? "");
    setContent(note?.content ?? "");
    setTagsStr((note?.tags ?? []).join(", "));
    setDupWarn(false);
  }, [note]);

  const handleSave = async () => {
    const trimTitle = title.trim();
    const trimContent = content.trim();
    if (!trimTitle || !trimContent) {
      toast.error("Title and content are required.");
      return;
    }
    // Duplicate detection for new notes only
    const isDup =
      !isEdit &&
      existingTitles.some((t) => t.toLowerCase() === trimTitle.toLowerCase());
    if (isDup && !dupWarn) {
      setDupWarn(true);
      return;
    }
    const tags = tagsStr
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    if (isEdit) {
      await editNote.mutateAsync({
        id: note.id,
        title: trimTitle,
        content: trimContent,
        tags,
      });
      toast.success("Note updated.");
    } else {
      await addNote.mutateAsync({
        title: trimTitle,
        content: trimContent,
        tags,
      });
      toast.success("Note created.");
    }
    onClose();
  };

  const isPending = addNote.isPending || editNote.isPending;

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        if (!v) onClose();
      }}
    >
      <DialogContent
        className="bg-card border-border max-w-2xl w-full"
        onOpenAutoFocus={() => handleOpen()}
      >
        <DialogHeader>
          <DialogTitle className="font-display text-lg">
            {isEdit ? "Edit Note" : "New Note"}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div>
            <label
              htmlFor="note-title"
              className="text-sm font-medium text-foreground mb-1.5 block"
            >
              Title
            </label>
            <Input
              id="note-title"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setDupWarn(false);
              }}
              placeholder="Note title…"
              className="bg-background"
              data-ocid="note-title-input"
            />
            {dupWarn && (
              <p className="text-xs text-yellow-400 mt-1.5 flex items-center gap-1">
                <span>⚠️</span> A note with this title already exists. Save
                anyway?
              </p>
            )}
          </div>
          <div>
            <label
              htmlFor="note-content"
              className="text-sm font-medium text-foreground mb-1.5 block"
            >
              Content
            </label>
            <Textarea
              id="note-content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your note… (markdown supported)"
              className="bg-background min-h-[200px] font-mono text-sm resize-y"
              data-ocid="note-content-input"
            />
          </div>
          <div>
            <label
              htmlFor="note-tags"
              className="text-sm font-medium text-foreground mb-1.5 flex items-center gap-1.5"
            >
              <Tag size={13} /> Tags{" "}
              <span className="text-muted-foreground font-normal">
                (comma separated)
              </span>
            </label>
            <Input
              id="note-tags"
              value={tagsStr}
              onChange={(e) => setTagsStr(e.target.value)}
              placeholder="physics, chapter-5, important"
              className="bg-background"
              data-ocid="note-tags-input"
            />
          </div>
        </div>
        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose} disabled={isPending}>
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={isPending}
            data-ocid="note-save-btn"
          >
            {isPending
              ? "Saving…"
              : dupWarn
                ? "Save Anyway"
                : isEdit
                  ? "Save Changes"
                  : "Create Note"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Preview Modal ─────────────────────────────────────────────────────────────
interface PreviewModalProps {
  note: NotePublic | null;
  onClose: () => void;
  overrideContent?: string;
  readOnly?: boolean;
  title?: string;
}

function PreviewModal({
  note,
  onClose,
  overrideContent,
  readOnly,
  title,
}: PreviewModalProps) {
  if (!note) return null;
  const displayContent = overrideContent ?? note.content;
  const displayTitle = title ?? note.title;

  const handleDownload = () => {
    const blob = new Blob(
      [
        `${displayTitle}\n${"=".repeat(displayTitle.length)}\n\n${displayContent}`,
      ],
      {
        type: "text/plain;charset=utf-8",
      },
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${displayTitle.replace(/[^a-z0-9]/gi, "_")}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("Download started.");
  };

  // Render markdown-ish content
  const renderContent = (text: string) => {
    return text.split("\n").map((line, idx) => {
      const key = `line-${idx}-${line.slice(0, 8)}`;
      if (/^###\s/.test(line))
        return (
          <h4
            key={key}
            className="font-display font-semibold text-base text-foreground mt-4 mb-1"
          >
            {line.replace(/^###\s/, "")}
          </h4>
        );
      if (/^##\s/.test(line))
        return (
          <h3
            key={key}
            className="font-display font-bold text-lg text-foreground mt-5 mb-1.5"
          >
            {line.replace(/^##\s/, "")}
          </h3>
        );
      if (/^#\s/.test(line))
        return (
          <h2
            key={key}
            className="font-display font-bold text-xl text-foreground mt-6 mb-2"
          >
            {line.replace(/^#\s/, "")}
          </h2>
        );
      if (/^- /.test(line))
        return (
          <li key={key} className="ml-4 text-foreground/90 text-sm list-disc">
            {line.replace(/^- /, "")}
          </li>
        );
      if (line === "") return <div key={key} className="h-2" />;
      return (
        <p key={key} className="text-foreground/90 text-sm leading-relaxed">
          {line}
        </p>
      );
    });
  };

  return (
    <Dialog
      open={!!note}
      onOpenChange={(v) => {
        if (!v) onClose();
      }}
    >
      <DialogContent className="bg-card border-border max-w-2xl w-full max-h-[85vh] flex flex-col">
        <DialogHeader className="shrink-0">
          <DialogTitle className="font-display text-lg pr-8">
            {readOnly ? (
              <span className="flex items-center gap-2">
                <History size={16} className="text-primary" />
                {displayTitle}
                <Badge variant="secondary" className="text-xs">
                  Past Version
                </Badge>
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <FileText size={16} className="text-primary" />
                {displayTitle}
              </span>
            )}
          </DialogTitle>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto border border-border/60 rounded-lg bg-background/50 p-4 my-2 min-h-[200px]">
          <div className="space-y-0.5">{renderContent(displayContent)}</div>
        </div>

        <DialogFooter className="gap-2 shrink-0">
          {note.tags.length > 0 && !readOnly && (
            <div className="flex items-center gap-1.5 flex-1 flex-wrap">
              {note.tags.map((t) => (
                <span key={t} className="badge-accent">
                  {t}
                </span>
              ))}
            </div>
          )}
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          {!readOnly && (
            <Button onClick={handleDownload} data-ocid="note-download-btn">
              <Download size={14} className="mr-1.5" /> Download .txt
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Version History Panel ────────────────────────────────────────────────────
interface VersionHistoryModalProps {
  note: NotePublic | null;
  onClose: () => void;
}

function VersionHistoryModal({ note, onClose }: VersionHistoryModalProps) {
  const [viewingVersion, setViewingVersion] = useState<NoteVersion | null>(
    null,
  );
  const [confirmRestore, setConfirmRestore] = useState<number | null>(null);
  const restore = useRestoreNoteVersion();

  if (!note) return null;

  const handleRestore = async (versionIndex: number) => {
    await restore.mutateAsync({ id: note.id, versionIndex });
    toast.success("Version restored successfully.");
    setConfirmRestore(null);
    onClose();
  };

  return (
    <>
      <Dialog
        open={!!note && !viewingVersion && confirmRestore === null}
        onOpenChange={(v) => {
          if (!v) onClose();
        }}
      >
        <DialogContent className="bg-card border-border max-w-xl w-full max-h-[80vh] flex flex-col">
          <DialogHeader className="shrink-0">
            <DialogTitle className="font-display flex items-center gap-2">
              <History size={16} className="text-primary" />
              Version History
              <span className="text-muted-foreground font-normal text-sm">
                · {note.title}
              </span>
            </DialogTitle>
          </DialogHeader>

          {note.versions.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center py-12 text-center">
              <History size={32} className="text-muted-foreground/40 mb-3" />
              <p className="text-muted-foreground text-sm">
                No past versions yet.
              </p>
              <p className="text-muted-foreground/60 text-xs mt-1">
                Versions are saved each time you edit.
              </p>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto space-y-2 py-1 pr-1">
              {note.versions.map((v, vIdx) => (
                <motion.div
                  key={`version-${vIdx}-${String(v.savedAt)}`}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: vIdx * 0.05 }}
                  className="flex items-center justify-between gap-3 border border-border/60 rounded-lg p-3 bg-background/40 hover:border-border transition-smooth"
                  data-ocid="version-row"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">
                      Version {note.versions.length - vIdx}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {formatTime(v.savedAt)}
                    </p>
                    <p className="text-xs text-muted-foreground/70 mt-1 line-clamp-1 font-mono">
                      {v.content.slice(0, 80)}…
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 px-2 text-xs"
                      onClick={() => setViewingVersion(v)}
                      data-ocid="version-view-btn"
                    >
                      <Eye size={12} className="mr-1" /> View
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 px-2 text-xs text-primary hover:text-primary"
                      onClick={() => setConfirmRestore(vIdx)}
                      data-ocid="version-restore-btn"
                    >
                      <RotateCcw size={12} className="mr-1" /> Restore
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          <DialogFooter className="shrink-0">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View past version */}
      {viewingVersion && (
        <PreviewModal
          note={note}
          onClose={() => setViewingVersion(null)}
          overrideContent={viewingVersion.content}
          readOnly
          title={`${note.title} — Past Version`}
        />
      )}

      {/* Confirm restore */}
      <AlertDialog
        open={confirmRestore !== null}
        onOpenChange={(v) => {
          if (!v) setConfirmRestore(null);
        }}
      >
        <AlertDialogContent className="bg-card border-border">
          <AlertDialogHeader>
            <AlertDialogTitle>Restore this version?</AlertDialogTitle>
            <AlertDialogDescription>
              The current content will be saved as a new version before
              restoring. This action cannot be undone directly.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() =>
                confirmRestore !== null && handleRestore(confirmRestore)
              }
              disabled={restore.isPending}
              data-ocid="version-restore-confirm-btn"
            >
              {restore.isPending ? "Restoring…" : "Restore Version"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

// ─── Share Modal ──────────────────────────────────────────────────────────────
interface ShareModalProps {
  note: NotePublic | null;
  onClose: () => void;
}

function ShareModal({ note, onClose }: ShareModalProps) {
  const [copied, setCopied] = useState(false);
  const share = useShareNote();
  const revoke = useRevokeNoteShare();

  if (!note) return null;

  const shareUrl = note.shareToken
    ? `${window.location.origin}/share/${note.shareToken}`
    : null;

  const handleCopy = () => {
    if (!shareUrl) return;
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast.success("Link copied to clipboard.");
    });
  };

  const handleGenerate = async () => {
    await share.mutateAsync(note.id);
    toast.success("Share link generated.");
  };

  const handleRevoke = async () => {
    await revoke.mutateAsync(note.id);
    toast.success("Share link revoked.");
    onClose();
  };

  return (
    <Dialog
      open={!!note}
      onOpenChange={(v) => {
        if (!v) onClose();
      }}
    >
      <DialogContent className="bg-card border-border max-w-md w-full">
        <DialogHeader>
          <DialogTitle className="font-display flex items-center gap-2">
            <Share2 size={16} className="text-primary" /> Share Note
          </DialogTitle>
        </DialogHeader>

        <div className="py-2 space-y-4">
          <p className="text-sm text-muted-foreground">
            Share{" "}
            <span className="text-foreground font-medium">"{note.title}"</span>{" "}
            with a public link.
          </p>

          {shareUrl ? (
            <div className="space-y-3">
              <div className="flex items-center gap-2 p-3 bg-background border border-border rounded-lg">
                <input
                  readOnly
                  value={shareUrl}
                  className="flex-1 min-w-0 text-xs text-foreground bg-transparent outline-none font-mono"
                  data-ocid="share-url-input"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 px-2 shrink-0"
                  onClick={handleCopy}
                  data-ocid="share-copy-btn"
                >
                  {copied ? (
                    <Check size={13} className="text-primary" />
                  ) : (
                    <Copy size={13} />
                  )}
                </Button>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="w-full text-destructive border-destructive/40 hover:bg-destructive/10"
                onClick={handleRevoke}
                disabled={revoke.isPending}
                data-ocid="share-revoke-btn"
              >
                <Link2Off size={13} className="mr-1.5" />
                {revoke.isPending ? "Revoking…" : "Revoke Share Link"}
              </Button>
            </div>
          ) : (
            <Button
              className="w-full"
              onClick={handleGenerate}
              disabled={share.isPending}
              data-ocid="share-generate-btn"
            >
              <Share2 size={14} className="mr-1.5" />
              {share.isPending ? "Generating…" : "Generate Share Link"}
            </Button>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────
function NoteCardSkeleton() {
  return (
    <div className="bg-card border border-border rounded-xl p-4 space-y-3">
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-3 w-full" />
      <Skeleton className="h-3 w-2/3" />
      <div className="flex gap-2 pt-1">
        <Skeleton className="h-5 w-14 rounded-full" />
        <Skeleton className="h-5 w-18 rounded-full" />
      </div>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function NotesPage() {
  const { data: notes = [], isLoading } = useNotes();
  const deleteNoteMutation = useDeleteNote();

  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [showFavOnly, setShowFavOnly] = useState(false);

  // Modal state
  const [addOpen, setAddOpen] = useState(false);
  const [editNote, setEditNote] = useState<NotePublic | null>(null);
  const [previewNote, setPreviewNote] = useState<NotePublic | null>(null);
  const [historyNote, setHistoryNote] = useState<NotePublic | null>(null);
  const [deleteNote, setDeleteNote] = useState<NotePublic | null>(null);
  const [shareNote, setShareNote] = useState<NotePublic | null>(null);
  const [analyzeNote, setAnalyzeNote] = useState<NotePublic | null>(null);
  const [lockNote, setLockNote] = useState<NotePublic | null>(null);
  const [lockMode, setLockMode] = useState<FileLockMode>("set");

  // All tags
  const allTags = useMemo(() => {
    const set = new Set<string>();
    for (const n of notes) {
      for (const t of n.tags) {
        set.add(t);
      }
    }
    return Array.from(set).sort();
  }, [notes]);

  // Filtered + sorted notes: pinned first
  const filtered = useMemo(() => {
    let result = notes;
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.content.toLowerCase().includes(q) ||
          n.tags.some((t) => t.toLowerCase().includes(q)),
      );
    }
    if (activeTag) result = result.filter((n) => n.tags.includes(activeTag));
    if (showFavOnly) result = result.filter((n) => n.isFavorite);
    // Pinned first
    return [...result].sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return Number(b.updatedAt) - Number(a.updatedAt);
    });
  }, [notes, search, activeTag, showFavOnly]);

  const existingTitles = notes.map((n) => n.title);

  return (
    <div className="flex flex-col min-h-full">
      {/* Header bar */}
      <div className="sticky top-0 z-10 bg-card/95 backdrop-blur-sm border-b border-border px-4 sm:px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 flex-wrap">
          <div>
            <h1 className="font-display text-xl font-bold text-foreground">
              Notes
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              {notes.length} note{notes.length !== 1 ? "s" : ""}
              {notes.filter((n) => n.isPinned).length > 0 &&
                ` · ${notes.filter((n) => n.isPinned).length} pinned`}
            </p>
          </div>
          <Button onClick={() => setAddOpen(true)} data-ocid="add-note-btn">
            <Plus size={15} className="mr-1.5" /> New Note
          </Button>
        </div>

        {/* Search + Filters */}
        <div className="max-w-7xl mx-auto mt-3 space-y-2">
          <div className="relative">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search notes…"
              className="pl-9 bg-background h-9 text-sm"
              data-ocid="notes-search-input"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X size={13} />
              </button>
            )}
          </div>

          {/* Tag chips + favorites toggle */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setShowFavOnly(!showFavOnly)}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border transition-smooth ${
                showFavOnly
                  ? "bg-yellow-400/15 border-yellow-400/40 text-yellow-400"
                  : "border-border text-muted-foreground hover:border-foreground/30"
              }`}
              data-ocid="notes-filter-favorites"
            >
              <Star
                size={11}
                className={showFavOnly ? "fill-yellow-400" : ""}
              />{" "}
              Favorites
            </button>

            {allTags.map((tag) => (
              <button
                type="button"
                key={tag}
                onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border transition-smooth ${
                  activeTag === tag
                    ? "bg-primary/15 border-primary/40 text-primary"
                    : "border-border text-muted-foreground hover:border-foreground/30"
                }`}
                data-ocid="notes-filter-tag"
              >
                <Tag size={10} /> {tag}
              </button>
            ))}

            {(activeTag || showFavOnly || search) && (
              <button
                type="button"
                onClick={() => {
                  setActiveTag(null);
                  setShowFavOnly(false);
                  setSearch("");
                }}
                className="px-3 py-1 rounded-full text-xs border border-border/60 text-muted-foreground hover:text-foreground transition-smooth flex items-center gap-1"
              >
                <X size={10} /> Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 sm:p-6">
        <div className="max-w-7xl mx-auto">
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {(["sk1", "sk2", "sk3", "sk4", "sk5", "sk6"] as const).map(
                (k) => (
                  <NoteCardSkeleton key={k} />
                ),
              )}
            </div>
          ) : filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center py-24 text-center"
              data-ocid="notes-empty-state"
            >
              <div className="w-20 h-20 rounded-2xl bg-primary/10 border-2 border-dashed border-primary/30 flex items-center justify-center mb-5">
                <FileText size={36} className="text-primary/60" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                {search || activeTag || showFavOnly
                  ? "No matching notes"
                  : "No notes yet"}
              </h3>
              <p className="text-muted-foreground text-sm max-w-xs mb-6">
                {search || activeTag || showFavOnly
                  ? "Try adjusting your search or filters."
                  : "Create your first note to get started. Capture ideas, formulas, and study notes here."}
              </p>
              {!search && !activeTag && !showFavOnly && (
                <Button
                  size="lg"
                  onClick={() => setAddOpen(true)}
                  data-ocid="empty-state-create-btn"
                  className="gap-2"
                >
                  <Plus size={16} /> Create Your First Note
                </Button>
              )}
            </motion.div>
          ) : (
            <>
              {/* Pinned section label */}
              {filtered.some((n) => n.isPinned) && (
                <div className="flex items-center gap-2 mb-3">
                  <Pin size={12} className="text-primary" />
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Pinned
                  </span>
                  <ChevronDown size={12} className="text-muted-foreground" />
                </div>
              )}

              <AnimatePresence mode="popLayout">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filtered.map((note, i) => (
                    <NoteCard
                      key={note.id}
                      note={note}
                      index={i}
                      onEdit={setEditNote}
                      onPreview={setPreviewNote}
                      onHistory={setHistoryNote}
                      onDelete={setDeleteNote}
                      onShare={setShareNote}
                      onAnalyze={setAnalyzeNote}
                      onLock={(n) => {
                        setLockNote(n);
                        setLockMode(isItemLocked(n.id) ? "unlock" : "set");
                      }}
                    />
                  ))}
                </div>
              </AnimatePresence>
            </>
          )}
        </div>
      </div>

      {/* Modals */}
      <NoteFormModal
        open={addOpen}
        existingTitles={existingTitles}
        onClose={() => setAddOpen(false)}
      />
      <NoteFormModal
        open={!!editNote}
        note={editNote}
        existingTitles={existingTitles.filter((t) => t !== editNote?.title)}
        onClose={() => setEditNote(null)}
      />
      <PreviewModal note={previewNote} onClose={() => setPreviewNote(null)} />
      <VersionHistoryModal
        note={historyNote}
        onClose={() => setHistoryNote(null)}
      />
      <ShareModal note={shareNote} onClose={() => setShareNote(null)} />
      {/* Note Analyzer side panel */}
      {analyzeNote && (
        <NoteAnalyzer
          note={analyzeNote}
          onClose={() => setAnalyzeNote(null)}
          onAcceptTags={(note, suggestedTags) => {
            // Pre-fill tags in the edit modal without auto-saving
            setAnalyzeNote(null);
            setEditNote({
              ...note,
              tags: [...new Set([...note.tags, ...suggestedTags])],
            });
          }}
        />
      )}
      <DeletePasswordModal
        open={!!deleteNote}
        itemName={deleteNote?.title ?? ""}
        itemType="note"
        onCancel={() => setDeleteNote(null)}
        onConfirm={async () => {
          if (!deleteNote) return;
          await deleteNoteMutation.mutateAsync(deleteNote.id);
          toast.success("Note deleted.");
          setDeleteNote(null);
        }}
      />
      {/* File lock modal — isolated, does not affect note CRUD */}
      {lockNote && (
        <FileLockModal
          open={!!lockNote}
          mode={lockMode}
          itemId={lockNote.id}
          itemName={lockNote.title}
          onClose={() => setLockNote(null)}
        />
      )}
    </div>
  );
}
