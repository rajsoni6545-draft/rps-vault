import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import {
  AlertCircle,
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Eye,
  Filter,
  Loader2,
  Lock,
  Pencil,
  Share2,
  Star,
  Trash2,
  Upload,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { DeletePasswordModal } from "../components/DeletePasswordModal";
import {
  FileLockModal,
  type FileLockMode,
  LockBadge,
  isItemLocked,
} from "../components/FileLockModal";
import { FilePreviewModal } from "../components/FilePreviewModal";
import {
  formatBytes,
  getFileIcon,
  getFileTypeLabel,
  isAllowedFile,
} from "../components/fileUtils";
import {
  cleanStaleUploadSessions,
  markUploadFinished,
  markUploadStarted,
  useCleanupIncompleteUploads,
  useDeleteFile,
  useDeleteFileById,
  useDownloadFile,
  useFiles,
  useMarkFileCompressed,
  useRenameFile,
  useRevokeFileShare,
  useSetFileSubject,
  useShareFile,
  useStorageStats,
  useToggleFileFavorite,
  useUploadFile,
} from "../hooks/useBackend";
import type { FilePublic } from "../types";

// ─── Types ────────────────────────────────────────────────────────────────────

type UploadStatus =
  | "queued"
  | "uploading"
  | "processing"
  | "retrying"
  | "done"
  | "error"
  | "cancelled";

interface UploadItem {
  id: string;
  file: File;
  progress: number;
  status: UploadStatus;
  error?: string;
  retryCount: number;
  abortController: AbortController;
  /** fileId assigned by the backend after the first chunk is uploaded.
   *  Used to resume the upload from the last successful chunk on retry,
   *  instead of restarting from chunk 0 and creating a duplicate partial file. */
  backendFileId?: bigint;
}

type FilterType = "all" | "favorites" | "compressed" | "pdf" | "image" | "doc";
type CompressionState = "idle" | "compressing" | "done";
type SortKey = "name" | "size" | "date" | "views";
type SortDir = "asc" | "desc";

// ─── View counter helpers ─────────────────────────────────────────────────────

const VIEW_STORE_KEY = "rps_file_views";
const SORT_STORE_KEY = "rps_file_sort";

function loadViewCounts(): Record<string, number> {
  try {
    const raw = localStorage.getItem(VIEW_STORE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, number>) : {};
  } catch {
    return {};
  }
}

function saveViewCounts(counts: Record<string, number>): void {
  try {
    localStorage.setItem(VIEW_STORE_KEY, JSON.stringify(counts));
  } catch {
    // Non-blocking
  }
}

function loadSortPref(): { key: SortKey; dir: SortDir } {
  try {
    const raw = localStorage.getItem(SORT_STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { key: SortKey; dir: SortDir };
      if (parsed.key && parsed.dir) return parsed;
    }
  } catch {
    // ignore
  }
  return { key: "date", dir: "desc" };
}

// ─── Subject definitions ──────────────────────────────────────────────────────

interface SubjectDef {
  name: string;
  emoji: string;
  gradient: string;
}

const SUBJECTS: SubjectDef[] = [
  { name: "General", emoji: "📁", gradient: "from-slate-600 to-slate-700" },
  { name: "Geography", emoji: "🌍", gradient: "from-teal-600 to-teal-700" },
  { name: "Civics", emoji: "🏛️", gradient: "from-blue-600 to-blue-700" },
  { name: "History", emoji: "📜", gradient: "from-amber-700 to-orange-800" },
  { name: "Economics", emoji: "📈", gradient: "from-yellow-500 to-yellow-600" },
  { name: "Biology", emoji: "🧬", gradient: "from-green-600 to-green-700" },
  { name: "Chemistry", emoji: "🧪", gradient: "from-purple-600 to-purple-700" },
  { name: "Physics", emoji: "⚡", gradient: "from-indigo-600 to-indigo-700" },
  { name: "English", emoji: "📖", gradient: "from-rose-600 to-rose-700" },
  { name: "Maths", emoji: "📐", gradient: "from-teal-700 to-teal-800" },
  { name: "Hindi", emoji: "🇮🇳", gradient: "from-orange-600 to-orange-700" },
  { name: "Sanskrit", emoji: "🕉️", gradient: "from-violet-600 to-violet-700" },
  { name: "IT", emoji: "💻", gradient: "from-gray-600 to-gray-700" },
  { name: "AI", emoji: "🤖", gradient: "from-purple-700 to-purple-800" },
];

// ─── Error classifier ─────────────────────────────────────────────────────────
// Rules:
// • NEVER show "may be too large" unless the IC itself returned a genuine
//   payload-too-large error (explicit error code or message).
// • Show the real error message for all other failures.
// • Transient errors (network, timeout) must retry — classifier is only called
//   when producing a final user-facing string after retries are exhausted.

function classifyError(err: unknown): string {
  console.error("Raw upload error:", err);

  if (err instanceof DOMException && err.name === "AbortError") {
    return "Upload cancelled.";
  }

  const msg = err instanceof Error ? err.message.toLowerCase() : "";
  const rawMsg = err instanceof Error ? err.message : String(err);

  // ── Genuine IC payload-too-large ──────────────────────────────────────────
  // Only triggered when the IC replica explicitly rejects the message because
  // the encoded Candid payload exceeds the IC per-message limit.
  if (
    msg.includes("payload too large") ||
    msg.includes("message too large") ||
    msg.includes("request too large") ||
    msg.includes("(code 4)") ||
    msg.includes("ic0504") ||
    msg.includes("upload chunk was too large")
  ) {
    return "Upload chunk was too large for the system. Reducing chunk size and retrying.";
  }

  // ── File type / validation ─────────────────────────────────────────────────
  if (
    msg.includes("file type not allowed") ||
    msg.includes("unsupported file type") ||
    msg.includes("unsupported type") ||
    msg.includes("file type not supported") ||
    msg.includes("type not allowed")
  ) {
    return "File type not supported.";
  }

  // ── Timeout ───────────────────────────────────────────────────────────────
  if (msg.includes("timed out") || msg.includes("timeout")) {
    if (rawMsg && rawMsg.length > 0 && rawMsg.length < 300) return rawMsg;
    return "Upload timed out. Check your connection and retry.";
  }

  // ── Network / fetch ───────────────────────────────────────────────────────
  if (
    msg.includes("network") ||
    msg.includes("fetch") ||
    msg.includes("failed to fetch") ||
    msg.includes("networkerror") ||
    msg.includes("connection")
  ) {
    return "Upload failed. Check your connection and try again.";
  }

  // ── Backend not ready ─────────────────────────────────────────────────────
  if (msg.includes("backend not ready")) {
    return "Backend is not ready yet. Please wait a moment and try again.";
  }

  // ── Auth / quota / canister rejection ────────────────────────────────────
  if (
    msg.includes("access denied") ||
    msg.includes("not authorized") ||
    msg.includes("authorization")
  ) {
    return "Upload permission denied. Please refresh and try again.";
  }
  if (msg.includes("quota exceeded")) {
    return "Storage quota exceeded. Please free up space.";
  }
  if (msg.includes("canister rejected")) {
    return "The server rejected the upload. Please try again.";
  }

  // ── Fallback: show real message if short enough ───────────────────────────
  if (rawMsg && rawMsg.length > 0 && rawMsg.length < 300) {
    return `Upload failed: ${rawMsg}`;
  }
  return "Upload failed. Please try again.";
}

// ─── Storage Usage Bar ────────────────────────────────────────────────────────

function StorageBar() {
  const { data: stats, isLoading } = useStorageStats();
  const used = stats ? Number(stats.used) : 0;
  const total = stats ? Number(stats.total) : 1073741824;
  const pct = total > 0 ? Math.min((used / total) * 100, 100) : 0;
  const color =
    pct > 80 ? "bg-destructive" : pct > 60 ? "bg-yellow-500" : "bg-primary";

  return (
    <div className="flex items-center gap-2.5" data-ocid="storage-bar">
      <div className="w-28 h-1.5 bg-muted rounded-full overflow-hidden">
        <motion.div
          className={cn("h-full rounded-full", color)}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </div>
      <span className="text-xs text-muted-foreground whitespace-nowrap">
        {isLoading
          ? "Calculating…"
          : `${formatBytes(used)} / ${formatBytes(total)}`}
      </span>
    </div>
  );
}

// ─── Subject Selector ─────────────────────────────────────────────────────────

interface SubjectSelectorProps {
  value: string;
  onChange: (subject: string) => void;
}

function SubjectSelector({ value, onChange }: SubjectSelectorProps) {
  return (
    <div className="flex items-center gap-3 flex-wrap">
      <label
        htmlFor="subject-select"
        className="text-sm font-medium text-foreground whitespace-nowrap"
      >
        📚 Select Subject
      </label>
      <select
        id="subject-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        data-ocid="subject-select"
        className="flex-1 min-w-40 max-w-xs h-9 rounded-lg border border-primary/40 bg-card/80 text-sm text-foreground px-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-smooth cursor-pointer"
      >
        {SUBJECTS.map((s) => (
          <option key={s.name} value={s.name}>
            {s.emoji} {s.name}
          </option>
        ))}
      </select>
    </div>
  );
}

// ─── Drop Zone ────────────────────────────────────────────────────────────────

interface DropZoneProps {
  onFiles: (files: File[]) => void;
  disabled?: boolean;
}

function DropZone({ onFiles, disabled = false }: DropZoneProps) {
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      if (disabled) return;
      const dropped = Array.from(e.dataTransfer.files);
      if (dropped.length > 0) onFiles(dropped);
    },
    [onFiles, disabled],
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled) return;
    const selected = Array.from(e.target.files ?? []);
    if (selected.length > 0) onFiles(selected);
    e.target.value = "";
  };

  return (
    <motion.div
      animate={
        disabled
          ? { opacity: 0.5, scale: 1 }
          : dragOver
            ? {
                scale: 1.015,
                boxShadow:
                  "0 0 0 2px oklch(0.72 0.18 142 / 0.5), 0 0 32px oklch(0.72 0.18 142 / 0.18)",
              }
            : { scale: 1, opacity: 1, boxShadow: "none" }
      }
      transition={{ type: "spring", stiffness: 380, damping: 28 }}
      onDragOver={(e) => {
        e.preventDefault();
        if (!disabled) setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
      data-ocid="drop-zone"
      className={cn(
        "relative flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed",
        "py-10 px-6 select-none transition-colors duration-200",
        disabled
          ? "border-border bg-muted/20 cursor-not-allowed"
          : dragOver
            ? "border-primary bg-primary/5"
            : "border-border hover:border-primary/50 hover:bg-muted/30 bg-card/50",
      )}
    >
      {!disabled && (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          aria-label="Click to browse files for upload"
          className="absolute inset-0 w-full h-full cursor-pointer rounded-xl opacity-0"
        />
      )}
      <input
        ref={inputRef}
        type="file"
        multiple
        accept="*/*"
        className="hidden"
        onChange={handleChange}
        disabled={disabled}
      />
      <div
        className={cn(
          "w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-200",
          disabled
            ? "bg-muted text-muted-foreground/40"
            : dragOver
              ? "bg-primary/15 text-primary"
              : "bg-muted text-muted-foreground",
        )}
      >
        {disabled ? (
          <Loader2 className="w-5 h-5 animate-spin" />
        ) : (
          <Upload className="w-5 h-5" />
        )}
      </div>
      <div className="text-center">
        <p className="font-semibold text-foreground text-sm">
          {disabled
            ? "Uploading in progress…"
            : dragOver
              ? "Drop files here"
              : "Drag & drop files"}
        </p>
        {!disabled && (
          <p className="text-xs text-muted-foreground mt-0.5">
            or{" "}
            <span className="text-primary underline-offset-2 underline">
              click to browse
            </span>
          </p>
        )}
        {disabled && (
          <p className="text-xs text-muted-foreground mt-0.5">
            Wait for current uploads to finish
          </p>
        )}
      </div>
      {!disabled && (
        <>
          <div className="flex flex-wrap justify-center gap-1.5 mt-1">
            {["PDF", "DOCX", "PPT", "XLS", "PNG", "MP4", "ZIP", "& more"].map(
              (ext) => (
                <span
                  key={ext}
                  className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-muted text-muted-foreground border border-border"
                >
                  {ext}
                </span>
              ),
            )}
          </div>
          <p className="text-[11px] text-muted-foreground/70">
            All file types accepted
          </p>
        </>
      )}
    </motion.div>
  );
}

// ─── Upload Queue Item ────────────────────────────────────────────────────────

const CHUNK_SIZE_BYTES = 1.5 * 1024 * 1024; // 1.5 MB — must match CHUNK_SIZE in useBackend.ts

interface UploadQueueItemProps {
  item: UploadItem;
  onDismiss: (id: string) => void;
  onCancel: (id: string) => void;
  onRetry: (id: string) => void;
}

function UploadQueueItem({
  item,
  onDismiss,
  onCancel,
  onRetry,
}: UploadQueueItemProps) {
  // ── Chunk progress calculation ────────────────────────────────────────────
  // Derived purely from progress % — never touches upload logic.
  // Phase 0-10%: Preparing. Phase 10-95%: chunk X of Y. Phase 95-100%: Finalizing.
  // When the item has a backendFileId at the point of the first retrying/uploading
  // status change, we show "Resuming from chunk X" instead of "Uploading chunk X".
  const chunkLabel = (() => {
    try {
      if (item.status !== "uploading" && item.status !== "retrying")
        return null;
      const p = item.progress;
      if (p < 10) return "Preparing…";
      if (p >= 95) return "Finalizing…";
      const totalChunks = Math.max(
        1,
        Math.ceil(item.file.size / CHUNK_SIZE_BYTES),
      );
      const chunkRatio = (p - 10) / 85;
      const currentChunk = Math.min(
        Math.max(1, Math.ceil(chunkRatio * totalChunks)),
        totalChunks,
      );
      const verb =
        item.backendFileId !== undefined && item.retryCount > 0
          ? "Resuming from chunk"
          : "Uploading chunk";
      return `${verb} ${currentChunk} of ${totalChunks}`;
    } catch {
      return null;
    }
  })();

  const statusLabel = () => {
    if (item.status === "queued") return "Waiting in queue…";
    if (item.status === "retrying") {
      return `Retrying (${item.retryCount}/${MAX_RETRIES})…`;
    }
    if (item.status === "uploading") {
      return item.progress < 90
        ? `Uploading file… ${item.progress}%`
        : `Uploading file… ${item.progress}%`;
    }
    if (item.status === "processing") return "Processing file…";
    if (item.status === "done") return "Done!";
    if (item.status === "cancelled") return "Cancelled";
    return item.error ?? "Upload failed. Please try again.";
  };

  const isActive =
    item.status === "uploading" ||
    item.status === "processing" ||
    item.status === "retrying";
  const isDismissible = !isActive;

  return (
    <motion.div
      key={item.id}
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, height: 0, marginBottom: 0 }}
      transition={{ duration: 0.2 }}
      className="flex items-center gap-3 px-4 py-2.5 rounded-lg bg-card border border-border"
      data-ocid={`upload-item.${item.id}`}
    >
      {/* Status icon */}
      <div className="shrink-0">
        {isActive && <Loader2 className="w-4 h-4 text-primary animate-spin" />}
        {item.status === "done" && (
          <CheckCircle2 className="w-4 h-4 text-primary" />
        )}
        {item.status === "error" && (
          <AlertCircle className="w-4 h-4 text-destructive" />
        )}
        {item.status === "cancelled" && (
          <X className="w-4 h-4 text-muted-foreground" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className="text-sm text-foreground truncate">{item.file.name}</p>

        {/* Progress bar + percentage */}
        {isActive && (
          <div className="mt-1.5 flex items-center gap-2">
            <div className="flex-1 h-1 bg-muted rounded-full overflow-hidden">
              <motion.div
                className={cn(
                  "h-full rounded-full",
                  item.status === "retrying"
                    ? "bg-yellow-500"
                    : item.status === "processing"
                      ? "bg-primary/60 animate-pulse"
                      : "bg-primary",
                )}
                animate={{ width: `${item.progress}%` }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              />
            </div>
            {/* Percentage indicator — isolated in try/catch, never crashes vault */}
            {(() => {
              try {
                if (item.status === "uploading" || item.status === "retrying") {
                  return (
                    <span className="shrink-0 text-[11px] font-mono font-semibold text-primary tabular-nums w-8 text-right">
                      {Math.round(item.progress)}%
                    </span>
                  );
                }
                return null;
              } catch {
                return null;
              }
            })()}
          </div>
        )}
        {/* Chunk counter — only when uploading or retrying, isolated in try/catch above */}
        {(item.status === "uploading" || item.status === "retrying") &&
          chunkLabel && (
            <p className="text-xs text-primary/70 mt-0.5 font-mono">
              {chunkLabel}
            </p>
          )}
        {!isActive && (
          <p
            className={cn(
              "text-xs mt-0.5",
              item.status === "done"
                ? "text-primary"
                : item.status === "cancelled"
                  ? "text-muted-foreground"
                  : "text-destructive",
            )}
          >
            {statusLabel()}
          </p>
        )}
        {isActive && !chunkLabel && (
          <p className="text-xs text-muted-foreground mt-0.5">
            {statusLabel()}
          </p>
        )}
      </div>

      {/* Actions */}
      {isActive && (
        <button
          type="button"
          onClick={() => onCancel(item.id)}
          className="shrink-0 flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive transition-colors px-1.5 py-0.5 rounded border border-border/60 hover:border-destructive/40"
          aria-label="Cancel upload"
          data-ocid={`upload-cancel.${item.id}`}
        >
          <X className="w-3 h-3" />
          Cancel
        </button>
      )}
      {item.status === "error" && (
        <button
          type="button"
          onClick={() => onRetry(item.id)}
          className="shrink-0 flex items-center gap-1 text-xs text-primary hover:text-primary/80 transition-colors px-1.5 py-0.5 rounded border border-primary/40 hover:border-primary/60"
          aria-label="Retry upload"
          data-ocid={`upload-retry.${item.id}`}
        >
          <Loader2 className="w-3 h-3" />
          Retry
        </button>
      )}
      {isDismissible && (
        <button
          type="button"
          onClick={() => onDismiss(item.id)}
          className="shrink-0 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Dismiss"
          data-ocid={`upload-dismiss.${item.id}`}
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </motion.div>
  );
}

// ─── Upload Queue ─────────────────────────────────────────────────────────────

function UploadQueue({
  items,
  onDismiss,
  onCancel,
  onRetry,
}: {
  items: UploadItem[];
  onDismiss: (id: string) => void;
  onCancel: (id: string) => void;
  onRetry: (id: string) => void;
}) {
  if (items.length === 0) return null;
  return (
    <div className="space-y-2" data-ocid="upload-queue">
      {items.map((item) => (
        <UploadQueueItem
          key={item.id}
          item={item}
          onDismiss={onDismiss}
          onCancel={onCancel}
          onRetry={onRetry}
        />
      ))}
    </div>
  );
}

// ─── File Row ─────────────────────────────────────────────────────────────────

interface FileRowProps {
  file: FilePublic;
  compressionState: CompressionState;
  isDownloading: boolean;
  viewCount: number;
  onCompress: () => void;
  onDelete: () => void;
  onDownload: () => Promise<void>;
  onPreview: () => void;
  onToggleFavorite: () => void;
  onShare: () => void;
  onRevokeShare: () => void;
  onRename: (name: string) => void;
  onLock: () => void;
}

function FileRow({
  file,
  compressionState,
  isDownloading,
  viewCount,
  onCompress,
  onDelete,
  onDownload,
  onPreview,
  onToggleFavorite,
  onShare,
  onRevokeShare,
  onRename,
  onLock,
}: FileRowProps) {
  const [renaming, setRenaming] = useState(false);
  const [renameVal, setRenameVal] = useState(file.name);
  const [showShareUrl, setShowShareUrl] = useState(false);
  const [copied, setCopied] = useState(false);

  const Icon = getFileIcon(file.fileType);
  const shareUrl = file.shareToken
    ? `${window.location.origin}/share/${file.shareToken}`
    : "";

  const submitRename = () => {
    const trimmed = renameVal.trim();
    if (trimmed && trimmed !== file.name) onRename(trimmed);
    setRenaming(false);
  };

  const copyShareUrl = async () => {
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sizeDelta =
    file.isCompressed &&
    Number(file.compressedSize) > 0 &&
    Number(file.originalSize) > 0
      ? Math.round(
          (1 - Number(file.compressedSize) / Number(file.originalSize)) * 100,
        )
      : null;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.18 }}
      className="group flex flex-col gap-2 rounded-xl border border-border bg-card px-4 py-3 hover:border-primary/30 hover:bg-card/80 transition-smooth"
      data-ocid="file-row"
    >
      <div className="flex items-center gap-3">
        {/* Icon */}
        <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/15 flex items-center justify-center shrink-0">
          <Icon className="w-4 h-4 text-primary" />
        </div>

        {/* Name + meta */}
        <div className="flex-1 min-w-0">
          {renaming ? (
            <div className="flex items-center gap-2">
              <Input
                autoFocus
                value={renameVal}
                onChange={(e) => setRenameVal(e.target.value)}
                onBlur={submitRename}
                onKeyDown={(e) => {
                  if (e.key === "Enter") submitRename();
                  if (e.key === "Escape") {
                    setRenaming(false);
                    setRenameVal(file.name);
                  }
                }}
                className="h-7 text-sm py-0 bg-background"
                data-ocid="rename-input"
              />
            </div>
          ) : (
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <p
                className="font-medium text-sm text-foreground leading-tight"
                title={file.name}
                style={{
                  wordBreak: "normal",
                  overflowWrap: "break-word",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  maxWidth: "100%",
                  display: "block",
                }}
              >
                {/* fallback: name → fileName → 'Unnamed File' */}
                {file.name ||
                  (file as FilePublic & { fileName?: string }).fileName ||
                  "Unnamed File"}
              </p>
              <LockBadge itemId={file.id} />
            </div>
          )}
          <div className="flex items-center gap-2 mt-0.5 flex-wrap">
            <span className="text-xs text-muted-foreground">
              {formatBytes(Number(file.size))}
            </span>
            <span className="text-muted-foreground/30">·</span>
            <span className="text-xs text-muted-foreground">
              {new Date(
                Number(file.uploadedAt / 1_000_000n),
              ).toLocaleDateString()}
            </span>
            <Badge
              variant="outline"
              className="text-[10px] px-1 py-0 h-4 font-mono uppercase"
            >
              {getFileTypeLabel(file.fileType)}
            </Badge>
            {file.subject && file.subject !== "General" && (
              <Badge className="text-[10px] px-1.5 py-0 h-4 bg-primary/10 text-primary border-primary/20">
                {SUBJECTS.find((s) => s.name === file.subject)?.emoji ?? "📁"}{" "}
                {file.subject}
              </Badge>
            )}
            {viewCount > 0 && (
              <span className="flex items-center gap-0.5 text-[10px] text-muted-foreground/70">
                <Eye className="w-2.5 h-2.5" />
                {viewCount}
              </span>
            )}
            {file.isCompressed && (
              <Badge className="text-[10px] px-1.5 py-0 h-4 bg-primary/10 text-primary border-primary/20">
                <Zap className="w-2.5 h-2.5 mr-0.5" />
                {sizeDelta !== null ? `−${sizeDelta}%` : "Compressed"}
              </Badge>
            )}
            {compressionState === "compressing" && (
              <Badge className="text-[10px] px-1.5 py-0 h-4 bg-yellow-500/10 text-yellow-400 border-yellow-500/20 animate-pulse">
                Compressing…
              </Badge>
            )}
            {file.shareToken && (
              <Badge className="text-[10px] px-1.5 py-0 h-4 bg-blue-500/10 text-blue-400 border-blue-500/20">
                <Share2 className="w-2.5 h-2.5 mr-0.5" />
                Shared
              </Badge>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150 shrink-0">
          <Button
            size="icon"
            variant="ghost"
            onClick={onToggleFavorite}
            className={cn(
              "h-7 w-7",
              file.isFavorite
                ? "text-yellow-400"
                : "text-muted-foreground hover:text-yellow-400",
            )}
            aria-label="Toggle favorite"
            data-ocid="favorite-btn"
          >
            <Star
              className="w-3.5 h-3.5"
              fill={file.isFavorite ? "currentColor" : "none"}
            />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={onPreview}
            className="h-7 w-7 text-muted-foreground hover:text-foreground"
            aria-label="Preview"
            data-ocid="preview-btn"
          >
            <Eye className="w-3.5 h-3.5" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={onDownload}
            disabled={isDownloading}
            className={cn(
              "h-7 w-7",
              isDownloading
                ? "text-primary"
                : "text-muted-foreground hover:text-primary",
            )}
            aria-label="Download"
            data-ocid="download-btn"
          >
            {isDownloading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Download className="w-3.5 h-3.5" />
            )}
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={() => setRenaming(true)}
            className="h-7 w-7 text-muted-foreground hover:text-foreground"
            aria-label="Rename"
            data-ocid="rename-btn"
          >
            <Pencil className="w-3.5 h-3.5" />
          </Button>
          {!file.isCompressed && (
            <Button
              size="icon"
              variant="ghost"
              onClick={onCompress}
              disabled={compressionState === "compressing"}
              className="h-7 w-7 text-muted-foreground hover:text-yellow-400"
              aria-label="Compress"
              data-ocid="compress-btn"
            >
              <Zap className="w-3.5 h-3.5" />
            </Button>
          )}
          <Button
            size="icon"
            variant="ghost"
            onClick={() => {
              if (file.shareToken) {
                setShowShareUrl((v) => !v);
              } else {
                onShare();
                setTimeout(() => setShowShareUrl(true), 400);
              }
            }}
            className={cn(
              "h-7 w-7",
              file.shareToken
                ? "text-blue-400"
                : "text-muted-foreground hover:text-blue-400",
            )}
            aria-label="Share"
            data-ocid="share-btn"
          >
            <Share2 className="w-3.5 h-3.5" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={onDelete}
            className="h-7 w-7 text-muted-foreground hover:text-destructive"
            aria-label="Delete"
            data-ocid="delete-btn"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={onLock}
            className={cn(
              "h-7 w-7",
              isItemLocked(file.id)
                ? "text-primary"
                : "text-muted-foreground hover:text-primary",
            )}
            aria-label={isItemLocked(file.id) ? "Manage lock" : "Set lock"}
            data-ocid="file-lock-btn"
          >
            <Lock className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>

      {/* Share URL panel */}
      <AnimatePresence>
        {showShareUrl && file.shareToken && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div
              className="flex items-center gap-2 pt-1 pl-12"
              data-ocid="share-url-panel"
            >
              <div className="flex-1 min-w-0 flex items-center gap-2 bg-muted/50 border border-border rounded-lg px-3 py-1.5">
                <span className="text-xs text-muted-foreground truncate flex-1 font-mono">
                  {shareUrl}
                </span>
                <button
                  type="button"
                  onClick={copyShareUrl}
                  className="shrink-0 text-muted-foreground hover:text-primary transition-colors"
                  aria-label="Copy link"
                  data-ocid="copy-link-btn"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-primary" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  onRevokeShare();
                  setShowShareUrl(false);
                }}
                className="h-7 text-xs text-destructive hover:text-destructive px-2 shrink-0"
                data-ocid="revoke-share-btn"
              >
                Revoke
              </Button>
              <button
                type="button"
                onClick={() => setShowShareUrl(false)}
                className="shrink-0 text-muted-foreground hover:text-foreground"
                aria-label="Close share panel"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── Subject Grid ─────────────────────────────────────────────────────────────

interface SubjectGridProps {
  files: FilePublic[];
  activeSubject: string | null;
  onSelectSubject: (subject: string | null) => void;
}

function SubjectGrid({
  files,
  activeSubject,
  onSelectSubject,
}: SubjectGridProps) {
  // Wrapped in try/catch so any crash here is fully isolated — never affects FilesPage
  try {
    const countForSubject = (name: string) => {
      if (name === "All Files") return files.length;
      return files.filter((f) => (f.subject ?? "General") === name).length;
    };

    const allSubjectCards = [
      {
        name: "All Files",
        emoji: "📂",
        gradient: "from-slate-500 to-slate-600",
      },
      ...SUBJECTS,
    ];

    return (
      <div className="mt-8" data-ocid="subject-grid-section">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg font-bold text-foreground">
            📚 Subjects
          </h2>
          {activeSubject && (
            <button
              type="button"
              onClick={() => onSelectSubject(null)}
              className="flex items-center gap-1.5 text-xs text-primary hover:text-primary/80 transition-colors"
              data-ocid="subject-back-button"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              All Files
            </button>
          )}
        </div>

        <div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3"
          data-ocid="subject-grid"
        >
          {allSubjectCards.map((subject, index) => {
            const count = countForSubject(subject.name);
            const isActive =
              subject.name === "All Files"
                ? activeSubject === null
                : activeSubject === subject.name;

            return (
              <motion.button
                key={subject.name}
                type="button"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, delay: index * 0.03 }}
                onClick={() =>
                  onSelectSubject(
                    subject.name === "All Files" ? null : subject.name,
                  )
                }
                className={cn(
                  "relative flex flex-col items-start gap-2 rounded-xl p-3.5 text-left transition-smooth overflow-hidden",
                  `bg-gradient-to-br ${subject.gradient}`,
                  isActive
                    ? "ring-2 ring-white/40 scale-[1.02]"
                    : "hover:scale-[1.015] hover:ring-1 hover:ring-white/20",
                )}
                data-ocid={`subject-card.${subject.name.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {/* Subtle top-right shine */}
                <div className="absolute top-0 right-0 w-12 h-12 rounded-full bg-white/10 -translate-y-4 translate-x-4 pointer-events-none" />

                <span
                  className="text-2xl leading-none"
                  role="img"
                  aria-label={subject.name}
                >
                  {subject.emoji}
                </span>
                <div className="w-full">
                  <p className="text-white font-semibold text-sm leading-tight">
                    {subject.name}
                  </p>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-white/70 text-xs">
                      {count} file{count !== 1 ? "s" : ""}
                    </span>
                    {isActive && (
                      <span className="text-[10px] bg-white/20 text-white px-1.5 py-0.5 rounded-full font-medium">
                        Active
                      </span>
                    )}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    );
  } catch {
    // Isolated failure — never crash the parent
    return null;
  }
}

// ─── Main Page ────────────────────────────────────────────────────────────────

const FILTERS: { key: FilterType; label: string }[] = [
  { key: "all", label: "All" },
  { key: "favorites", label: "Favorites" },
  { key: "compressed", label: "Compressed" },
  { key: "pdf", label: "PDF" },
  { key: "image", label: "Images" },
  { key: "doc", label: "Docs" },
];

// Per-file download progress state — isolated from upload state
interface DownloadItemState {
  fileId: string;
  fileName: string;
  state: "starting" | "in_progress" | "paused" | "completed" | "failed";
  percentage: number;
  speed: number;
  timeRemaining: number;
  loaded: number;
  total: number;
}

// ─── Download Progress Panel ─────────────────────────────────────────────

function formatSpeed(bps: number): string {
  if (bps >= 1_000_000) return `${(bps / 1_000_000).toFixed(1)} MB/s`;
  if (bps >= 1_000) return `${(bps / 1_000).toFixed(0)} KB/s`;
  return `${Math.round(bps)} B/s`;
}

function formatTimeRemaining(seconds: number): string {
  if (seconds <= 0 || !Number.isFinite(seconds)) return "";
  if (seconds < 60) return `${Math.ceil(seconds)}s remaining`;
  return `${Math.ceil(seconds / 60)}m remaining`;
}

function DownloadProgressPanel({
  items,
  onDismiss,
}: {
  items: DownloadItemState[];
  onDismiss: (fileId: string) => void;
}) {
  const visible = items.filter(
    (it) => it.state !== "completed" || it.percentage === 100,
  );
  if (visible.length === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 24 }}
        transition={{ duration: 0.2 }}
        className="fixed bottom-24 right-6 z-40 flex flex-col gap-2 max-w-xs sm:max-w-sm sm:bottom-6 w-full"
        data-ocid="download-progress-panel"
      >
        {visible.map((item) => (
          <div
            key={item.fileId}
            className="rounded-xl border border-border bg-card/95 backdrop-blur shadow-lg px-4 py-3 flex flex-col gap-2"
            data-ocid={`download-progress.${item.fileId}`}
          >
            <div className="flex items-center justify-between gap-3 min-w-0">
              <div className="flex items-center gap-2 min-w-0">
                {item.state === "completed" ? (
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                ) : item.state === "failed" ? (
                  <AlertCircle className="w-4 h-4 text-destructive shrink-0" />
                ) : (
                  <Loader2 className="w-4 h-4 text-primary animate-spin shrink-0" />
                )}
                <p className="text-sm font-medium text-foreground truncate min-w-0">
                  {item.fileName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onDismiss(item.fileId)}
                className="shrink-0 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Dismiss"
                data-ocid="download-progress.close_button"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Progress bar */}
            {(item.state === "in_progress" ||
              item.state === "starting" ||
              item.state === "paused") && (
              <div className="space-y-1">
                <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    className={cn(
                      "h-full rounded-full",
                      item.state === "paused" ? "bg-yellow-500" : "bg-primary",
                    )}
                    animate={{ width: `${item.percentage}%` }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                  <span>
                    {item.state === "paused"
                      ? "Paused"
                      : item.state === "starting"
                        ? "Starting…"
                        : `${item.percentage}% — ${formatSpeed(item.speed)}`}
                  </span>
                  <span>{formatTimeRemaining(item.timeRemaining)}</span>
                </div>
              </div>
            )}

            {item.state === "completed" && (
              <p className="text-xs text-primary">Download complete ✓</p>
            )}
            {item.state === "failed" && (
              <p className="text-xs text-destructive">
                Download failed. Try again.
              </p>
            )}
          </div>
        ))}
      </motion.div>
    </AnimatePresence>
  );
}

const MAX_RETRIES = 5;
const RETRY_DELAYS_MS = [2000, 4000, 8000, 12000, 16000];

export default function FilesPage() {
  const { data: files = [], isLoading } = useFiles();
  const deleteFile = useDeleteFile();
  const renameFile = useRenameFile();
  const compressFile = useMarkFileCompressed();
  const toggleFavorite = useToggleFileFavorite();
  const shareFile = useShareFile();
  const revokeShare = useRevokeFileShare();
  const downloadFile = useDownloadFile();
  const uploadFile = useUploadFile();
  const setFileSubject = useSetFileSubject();
  const deleteFileById = useDeleteFileById();

  // On mount: clean up any incomplete uploads left by a previous session
  // (prevents ghost storage accumulation when uploads were abandoned).
  // This is a no-op if there are no pending uploads to clean up.
  useCleanupIncompleteUploads();

  // On mount: clean up any upload sessions in localStorage that are older
  // than 24 hours — prevents stale session data from accumulating.
  useEffect(() => {
    try {
      cleanStaleUploadSessions();
    } catch {
      // Non-blocking — ghost session cleanup must never crash the vault
    }
  }, []);

  const [uploads, setUploads] = useState<UploadItem[]>([]);
  const [compressionStates, setCompressionStates] = useState<
    Record<string, CompressionState>
  >({});
  const [downloadingIds, setDownloadingIds] = useState<Set<string>>(new Set());
  const [downloadStates, setDownloadStates] = useState<
    Record<string, DownloadItemState>
  >({});

  const [deleteTarget, setDeleteTarget] = useState<FilePublic | null>(null);
  const [previewTarget, setPreviewTarget] = useState<FilePublic | null>(null);
  const [filter, setFilter] = useState<FilterType>("all");
  const [search, setSearch] = useState("");
  const [selectedSubject, setSelectedSubject] = useState<string>("General");
  const [activeSubjectFilter, setActiveSubjectFilter] = useState<string | null>(
    null,
  );
  const [lockTarget, setLockTarget] = useState<FilePublic | null>(null);
  const [lockMode, setLockMode] = useState<FileLockMode>("set");

  // ── View counter (localStorage, no double-count per session) ────────────────
  const [viewCounts, setViewCounts] = useState<Record<string, number>>(() =>
    loadViewCounts(),
  );
  const sessionViewedRef = useRef<Set<string>>(new Set());

  const incrementViewCount = useCallback((fileId: string) => {
    if (sessionViewedRef.current.has(fileId)) return;
    sessionViewedRef.current.add(fileId);
    setViewCounts((prev) => {
      const next = { ...prev, [fileId]: (prev[fileId] ?? 0) + 1 };
      saveViewCounts(next);
      return next;
    });
  }, []);

  // ── Sort state (persisted to localStorage) ──────────────────────────────────
  const [sortKey, setSortKey] = useState<SortKey>(() => loadSortPref().key);
  const [sortDir, setSortDir] = useState<SortDir>(() => loadSortPref().dir);

  const handleSort = useCallback(
    (key: SortKey) => {
      setSortKey((prev) => {
        const nextDir =
          prev === key ? (sortDir === "asc" ? "desc" : "asc") : "asc";
        setSortDir(nextDir);
        try {
          localStorage.setItem(
            SORT_STORE_KEY,
            JSON.stringify({ key, dir: nextDir }),
          );
        } catch {
          // Non-blocking
        }
        return key;
      });
    },
    [sortDir],
  );

  // ── Large-file informational notice ────────────────────────────────────────
  // Listens for the 'rps:large-file-notice' event dispatched by useUploadFile
  // when a file above 100MB is detected. Shows an informational toast (NOT
  // an error). This is purely additive — never crashes the vault.
  useEffect(() => {
    const handler = (e: Event) => {
      try {
        const detail = (e as CustomEvent<{ message: string }>).detail;
        if (detail?.message) {
          toast.info(detail.message, { duration: 6000 });
        }
      } catch {
        // Non-blocking — notice failure must never affect upload
      }
    };
    window.addEventListener("rps:large-file-notice", handler);
    return () => window.removeEventListener("rps:large-file-notice", handler);
  }, []);

  // True when any upload is actively in progress
  const isUploading = uploads.some(
    (u) =>
      u.status === "uploading" ||
      u.status === "retrying" ||
      u.status === "processing" ||
      u.status === "queued",
  );

  // ── Upload a single file with retry logic ──────────────────────────────────
  const uploadSingleFile = useCallback(
    async (
      uid: string,
      file: File,
      initialAbortController: AbortController,
      subjectAtUploadTime: string,
      resumeBackendFileId?: bigint,
    ) => {
      let activeController = initialAbortController;
      // Track which backend fileId to resume from. Updated after the first chunk
      // succeeds so subsequent retries can resume rather than restart from 0.
      let activeResumeFileId: bigint | undefined = resumeBackendFileId;
      // Last confirmed chunk-phase progress (10→95 range). Used to roll back
      // the progress bar accurately if markUploadComplete fails, instead of
      // freezing at 95% or jumping to 100% incorrectly.
      let lastConfirmedChunkPct = resumeBackendFileId !== undefined ? 10 : 0;

      for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
        if (attempt > 0) {
          const freshController = new AbortController();
          if (activeController.signal.aborted) {
            setUploads((prev) =>
              prev.map((u) =>
                u.id === uid
                  ? { ...u, status: "cancelled", error: "Upload cancelled." }
                  : u,
              ),
            );
            return;
          }
          activeController = freshController;

          // Get current fileId to pass to retry (so it can resume)
          let currentFileId: bigint | undefined;
          setUploads((prev) => {
            const item = prev.find((u) => u.id === uid);
            currentFileId = item?.backendFileId;
            return prev.map((u) =>
              u.id === uid
                ? {
                    ...u,
                    abortController: freshController,
                    status: "retrying" as UploadStatus,
                    retryCount: attempt,
                    // DO NOT reset progress — keep current progress so user sees resume
                  }
                : u,
            );
          });
          // Use the fileId we captured above for this retry attempt
          if (currentFileId !== undefined) {
            activeResumeFileId = currentFileId;
          }

          await new Promise<void>((resolve) => {
            const delay = RETRY_DELAYS_MS[attempt - 1] ?? 2000;
            const t = setTimeout(resolve, delay);
            freshController.signal.addEventListener("abort", () => {
              clearTimeout(t);
              resolve();
            });
          });
          if (activeController.signal.aborted) break;
        }

        const signal = activeController.signal;

        try {
          const result = await uploadFile(
            file,
            signal,
            (pct) => {
              // Clamp to [lastConfirmedChunkPct, 95] during chunk transfer
              // so progress never goes backward on resume, and never hits
              // 100% before markUploadComplete actually succeeds.
              const clamped = Math.min(
                Math.max(pct, lastConfirmedChunkPct),
                95,
              );
              if (pct >= 10 && pct < 95) {
                lastConfirmedChunkPct = clamped;
              }
              setUploads((prev) =>
                prev.map((u) =>
                  u.id === uid
                    ? { ...u, progress: Math.max(u.progress, clamped) }
                    : u,
                ),
              );
            },
            activeResumeFileId,
          );

          // Store the backendFileId returned by the upload so retries can resume
          activeResumeFileId = result.fileId;
          setUploads((prev) =>
            prev.map((u) =>
              u.id === uid ? { ...u, backendFileId: result.fileId } : u,
            ),
          );

          // ADDITIVE: tag the file with the selected subject after upload succeeds.
          // This does NOT modify upload flow — it's a separate call after completion.
          if (result.file?.id && subjectAtUploadTime !== "General") {
            try {
              await setFileSubject.mutateAsync({
                fileId: result.file.id,
                subject: subjectAtUploadTime,
              });
            } catch (subjectErr) {
              // Non-blocking — subject tagging failure must not crash the vault
              if (import.meta.env.DEV)
                console.warn("[subject tag] failed:", subjectErr);
            }
          }

          // Show "Processing file…" at 95% briefly
          setUploads((prev) =>
            prev.map((u) =>
              u.id === uid ? { ...u, progress: 95, status: "processing" } : u,
            ),
          );

          await new Promise<void>((resolve) => {
            const t = setTimeout(resolve, 300);
            signal.addEventListener("abort", () => {
              clearTimeout(t);
              resolve();
            });
          });

          if (signal.aborted) {
            setUploads((prev) =>
              prev.map((u) =>
                u.id === uid
                  ? { ...u, status: "cancelled", error: "Upload cancelled." }
                  : u,
              ),
            );
            return;
          }

          setUploads((prev) =>
            prev.map((u) =>
              u.id === uid ? { ...u, progress: 100, status: "done" } : u,
            ),
          );
          toast.success(`${file.name} uploaded successfully!`, {
            icon: "✅",
          });
          return;
        } catch (err) {
          if (err instanceof DOMException && err.name === "AbortError") {
            setUploads((prev) =>
              prev.map((u) =>
                u.id === uid
                  ? { ...u, status: "cancelled", error: "Upload cancelled." }
                  : u,
              ),
            );
            return;
          }

          // Roll back progress bar to last confirmed chunk % so the UI
          // accurately shows where the resume will continue from, not a
          // frozen or misleading value.
          setUploads((prev) =>
            prev.map((u) =>
              u.id === uid
                ? {
                    ...u,
                    progress: Math.max(
                      lastConfirmedChunkPct,
                      u.progress < 95 ? u.progress : lastConfirmedChunkPct,
                    ),
                  }
                : u,
            ),
          );

          const errMsg = err instanceof Error ? err.message.toLowerCase() : "";
          // ── Permanent (non-retryable) errors ───────────────────────────────
          // Only skip retries for errors that are definitively permanent:
          //   • Empty file / zero-byte validation
          //   • File type rejection
          //   • Auth / quota / canister rejection
          // DO NOT include "too large" here — a generic "too large" substring
          // can come from many sources (browser memory, etc.) and is NOT always
          // a genuine IC size rejection. Genuine IC size errors will have
          // "payload too large" / "message too large" / "ic0504" in the message,
          // which the error classifier handles separately.
          const isValidationError =
            errMsg.includes("empty file") ||
            errMsg.includes("file type not allowed") ||
            errMsg.includes("unsupported file type") ||
            errMsg.includes("type not allowed");

          const isCanisterRejection =
            errMsg.includes("canister rejected") ||
            errMsg.includes("access denied") ||
            errMsg.includes("authorization") ||
            errMsg.includes("quota exceeded") ||
            errMsg.includes("not authorized");

          if (isValidationError || isCanisterRejection) {
            const errorMsg = classifyError(err);
            // Permanent rejection — delete any partial file to prevent ghost storage
            if (activeResumeFileId !== undefined) {
              deleteFileById.mutate(activeResumeFileId);
              markUploadFinished(activeResumeFileId);
            }
            setUploads((prev) =>
              prev.map((u) =>
                u.id === uid ? { ...u, status: "error", error: errorMsg } : u,
              ),
            );
            toast.error(errorMsg);
            return;
          }

          const isLastAttempt = attempt >= MAX_RETRIES;
          if (isLastAttempt) {
            const errorMsg =
              attempt > 0
                ? `Upload failed after ${MAX_RETRIES + 1} attempts. ${classifyError(err)}`
                : classifyError(err);
            // All retries exhausted — clean up any partial file on the backend
            // so it does NOT appear as ghost storage in the storage bar.
            if (activeResumeFileId !== undefined) {
              try {
                deleteFileById.mutate(activeResumeFileId);
                markUploadFinished(activeResumeFileId);
              } catch {
                // Non-blocking — ghost cleanup must not prevent the error from showing
              }
            }
            setUploads((prev) =>
              prev.map((u) =>
                u.id === uid
                  ? { ...u, status: "error", error: errorMsg, progress: 0 }
                  : u,
              ),
            );
            toast.error(errorMsg);
            return;
          }
          console.warn(
            `[upload] Retry attempt ${attempt + 1}/${MAX_RETRIES} for "${file.name}":`,
            err,
          );
        }
      }
    },
    [uploadFile, setFileSubject, deleteFileById],
  );

  // ── Handle incoming files from drop zone — sequential queue ───────────────
  const handleFiles = useCallback(
    async (incoming: File[]) => {
      const toUpload: UploadItem[] = [];
      // Capture the subject at the moment the user drops/selects files
      const subjectSnapshot = selectedSubject;

      for (const file of incoming) {
        const validation = isAllowedFile(file);
        if (!validation.ok) {
          toast.error(validation.error);
          continue;
        }

        const dup = files.find((f) => f.name === file.name);
        if (dup) {
          toast.warning(`"${file.name}" already exists in your vault.`);
        }

        const uid = `upload_${Date.now()}_${Math.random().toString(36).slice(2)}`;
        const abortController = new AbortController();
        toUpload.push({
          id: uid,
          file,
          progress: 0,
          status: toUpload.length === 0 ? "uploading" : "queued",
          retryCount: 0,
          abortController,
        });
      }

      if (toUpload.length === 0) return;

      setUploads((prev) => [...prev, ...toUpload]);

      for (const item of toUpload) {
        setUploads((prev) =>
          prev.map((u) =>
            u.id === item.id && u.status === "queued"
              ? { ...u, status: "uploading" }
              : u,
          ),
        );
        await uploadSingleFile(
          item.id,
          item.file,
          item.abortController,
          subjectSnapshot,
        );
      }
    },
    [files, uploadSingleFile, selectedSubject],
  );

  // ── Cancel an in-progress upload ───────────────────────────────────────────
  const cancelUpload = useCallback((id: string) => {
    setUploads((prev) => {
      const item = prev.find((u) => u.id === id);
      item?.abortController.abort();
      return prev;
    });
  }, []);

  // ── Retry a failed upload — RESUMES from last uploaded chunk ─────────────
  // Instead of resetting to 0% and restarting, we pass the existing backendFileId
  // so the upload hook can query getUploadedSize and continue from where it stopped.
  // This prevents partial files from appearing in the vault and progress from resetting.
  const retryUpload = useCallback(
    (id: string) => {
      setUploads((prev) => {
        const item = prev.find((u) => u.id === id);
        if (!item || item.status !== "error") return prev;
        const freshController = new AbortController();
        const updated = prev.map((u) =>
          u.id === id
            ? {
                ...u,
                status: "uploading" as UploadStatus,
                // DO NOT reset progress to 0 — keep the last known progress
                // so the user can see the upload is resuming, not restarting.
                error: undefined,
                retryCount: 0,
                abortController: freshController,
              }
            : u,
        );
        // Pass the backendFileId so the upload resumes from last chunk
        const resumeId = item.backendFileId;
        Promise.resolve().then(() => {
          uploadSingleFile(
            item.id,
            item.file,
            freshController,
            selectedSubject,
            resumeId,
          );
        });
        return updated;
      });
    },
    [uploadSingleFile, selectedSubject],
  );

  const dismissUpload = useCallback(
    (id: string) => setUploads((prev) => prev.filter((u) => u.id !== id)),
    [],
  );

  // ── Compress ───────────────────────────────────────────────────────────────
  const handleCompress = async (id: string) => {
    setCompressionStates((prev) => ({ ...prev, [id]: "compressing" }));
    await compressFile.mutateAsync(id);
    setCompressionStates((prev) => ({ ...prev, [id]: "done" }));
    toast.success("File compressed successfully!");
  };

  // ── Download with real progress tracking ──────────────────────────────
  const handleDownload = async (file: FilePublic) => {
    if (downloadingIds.has(file.id)) return;
    setDownloadingIds((prev) => new Set(prev).add(file.id));
    const displayName = file.name || file.id;
    setDownloadStates((prev) => ({
      ...prev,
      [file.id]: {
        fileId: file.id,
        fileName: displayName,
        state: "starting",
        percentage: 0,
        speed: 0,
        timeRemaining: 0,
        loaded: 0,
        total: 0,
      },
    }));
    try {
      await downloadFile.mutateAsync({
        id: file.id,
        name: file.name,
        fileType: file.fileType,
        publicUrl: file.publicUrl,
        onProgress: (info) => {
          setDownloadStates((prev) => ({
            ...prev,
            [file.id]: {
              fileId: file.id,
              fileName: displayName,
              state: info.state,
              percentage: info.percentage,
              speed: info.speed,
              timeRemaining: info.timeRemaining,
              loaded: info.loaded,
              total: info.total,
            },
          }));
        },
      });
      setDownloadStates((prev) => ({
        ...prev,
        [file.id]: {
          ...(prev[file.id] ?? {
            fileId: file.id,
            fileName: displayName,
            speed: 0,
            timeRemaining: 0,
            loaded: 0,
            total: 0,
          }),
          state: "completed",
          percentage: 100,
        },
      }));
      setTimeout(
        () =>
          setDownloadStates((prev) => {
            const n = { ...prev };
            delete n[file.id];
            return n;
          }),
        3000,
      );
    } catch {
      setDownloadStates((prev) => ({
        ...prev,
        [file.id]: {
          ...(prev[file.id] ?? {
            fileId: file.id,
            fileName: displayName,
            speed: 0,
            timeRemaining: 0,
            loaded: 0,
            total: 0,
          }),
          state: "failed",
          percentage: 0,
        },
      }));
      toast.error(`Failed to download ${displayName}. Please try again.`);
    } finally {
      setDownloadingIds((prev) => {
        const next = new Set(prev);
        next.delete(file.id);
        return next;
      });
    }
  };

  // ── Share ──────────────────────────────────────────────────────────────────
  const handleShare = async (id: string) => {
    await shareFile.mutateAsync(id);
    toast.success("Share link generated!");
  };

  // ── Filter (type + search + subject) ──────────────────────────────────────
  const filteredFiles = files.filter((f) => {
    const ft = f.fileType.toLowerCase();
    const matchSearch =
      !search || f.name.toLowerCase().includes(search.toLowerCase());
    if (!matchSearch) return false;

    // Subject filter takes priority when active
    if (activeSubjectFilter !== null) {
      return (f.subject ?? "General") === activeSubjectFilter;
    }

    if (filter === "favorites") return f.isFavorite;
    if (filter === "compressed") return f.isCompressed;
    if (filter === "pdf") return ft === "pdf";
    if (filter === "image")
      return ["png", "jpg", "jpeg", "gif", "webp"].includes(ft);
    if (filter === "doc")
      return ["doc", "docx", "ppt", "pptx", "txt"].includes(ft);
    return true;
  });

  // ── Sort ───────────────────────────────────────────────────────────────────
  const sortedFiles = [...filteredFiles].sort((a, b) => {
    let cmp = 0;
    if (sortKey === "name") {
      cmp = a.name.localeCompare(b.name);
    } else if (sortKey === "size") {
      cmp = Number(a.size) - Number(b.size);
    } else if (sortKey === "date") {
      cmp = Number(a.uploadedAt) - Number(b.uploadedAt);
    } else if (sortKey === "views") {
      cmp = (viewCounts[a.id] ?? 0) - (viewCounts[b.id] ?? 0);
    }
    return sortDir === "asc" ? cmp : -cmp;
  });

  return (
    <div className="flex flex-col gap-0 min-h-full">
      {/* Page header */}
      <div className="sticky top-0 z-10 bg-card border-b border-border px-6 py-4">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">
              Files
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              {files.length} file{files.length !== 1 ? "s" : ""} stored
            </p>
          </div>
          <StorageBar />
        </div>

        {/* Search + filters */}
        <div className="flex items-center gap-3 mt-4 flex-wrap">
          <div className="relative flex-1 min-w-48 max-w-xs">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
            <Input
              placeholder="Search files…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-8 text-sm bg-background"
              data-ocid="file-search-input"
            />
          </div>
          <div
            className="flex items-center gap-1.5 flex-wrap"
            data-ocid="filter-tabs"
          >
            {FILTERS.map(({ key, label }) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setFilter(key);
                  setActiveSubjectFilter(null); // clear subject filter when using type filters
                }}
                className={cn(
                  "px-3 py-1 rounded-full text-xs font-medium transition-smooth",
                  filter === key && activeSubjectFilter === null
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/70 hover:text-foreground",
                )}
                data-ocid={`filter-${key}`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Sort controls */}
          <div
            className="flex items-center gap-1 ml-auto"
            data-ocid="sort-controls"
          >
            <span className="text-[10px] text-muted-foreground/60 mr-0.5 hidden sm:inline">
              Sort:
            </span>
            {(["name", "size", "date", "views"] as SortKey[]).map((key) => {
              const labels: Record<SortKey, string> = {
                name: "Name",
                size: "Size",
                date: "Date",
                views: "Views",
              };
              const active = sortKey === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleSort(key)}
                  className={cn(
                    "flex items-center gap-0.5 px-2.5 py-1 rounded-full text-[11px] font-medium transition-smooth",
                    active
                      ? "bg-primary/15 text-primary border border-primary/30"
                      : "bg-muted text-muted-foreground hover:bg-muted/70 hover:text-foreground",
                  )}
                  data-ocid={`sort-${key}`}
                >
                  {labels[key]}
                  {active &&
                    (sortDir === "asc" ? (
                      <ArrowUp className="w-2.5 h-2.5 ml-0.5" />
                    ) : (
                      <ArrowDown className="w-2.5 h-2.5 ml-0.5" />
                    ))}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 p-6 space-y-5">
        {/* Subject selector — ABOVE drop zone */}
        <SubjectSelector
          value={selectedSubject}
          onChange={setSelectedSubject}
        />

        {/* Drop zone — disabled while uploading */}
        <DropZone onFiles={handleFiles} disabled={isUploading} />

        {/* Upload queue */}
        <AnimatePresence mode="popLayout">
          {uploads.length > 0 && (
            <motion.div
              key="upload-queue"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <UploadQueue
                items={uploads}
                onDismiss={dismissUpload}
                onCancel={cancelUpload}
                onRetry={retryUpload}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Active subject filter banner */}
        {activeSubjectFilter && (
          <div className="flex items-center gap-2 py-2">
            <button
              type="button"
              onClick={() => setActiveSubjectFilter(null)}
              className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
              data-ocid="subject-filter-back"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to All Files
            </button>
            <span className="text-muted-foreground/40">·</span>
            <span className="text-sm font-semibold text-foreground">
              {SUBJECTS.find((s) => s.name === activeSubjectFilter)?.emoji}{" "}
              {activeSubjectFilter}
            </span>
            <Badge className="text-[10px] px-1.5 py-0 h-4 bg-primary/10 text-primary border-primary/20">
              {filteredFiles.length} file{filteredFiles.length !== 1 ? "s" : ""}
            </Badge>
          </div>
        )}

        {/* Files list */}
        {isLoading ? (
          <div className="space-y-3">
            {[0, 1, 2].map((i) => (
              <Skeleton key={i} className="h-16 w-full rounded-xl" />
            ))}
          </div>
        ) : sortedFiles.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center justify-center gap-4 py-16 text-center"
            data-ocid="files-empty-state"
          >
            <div className="w-20 h-20 rounded-2xl bg-primary/10 border-2 border-dashed border-primary/30 flex items-center justify-center">
              <Upload className="w-9 h-9 text-primary/60" />
            </div>
            <div>
              <p className="font-display font-semibold text-foreground text-lg">
                {search || filter !== "all" || activeSubjectFilter
                  ? "No files match your filters"
                  : "Your vault is empty"}
              </p>
              <p className="text-sm text-muted-foreground mt-1.5 max-w-xs mx-auto">
                {search || filter !== "all" || activeSubjectFilter
                  ? "Try clearing the search or changing the filter"
                  : "Drop files here or click the zone above to upload your first file"}
              </p>
            </div>
            {!search && filter === "all" && !activeSubjectFilter && (
              <p className="text-xs text-muted-foreground/60">
                Supports all file types
              </p>
            )}
          </motion.div>
        ) : (
          <AnimatePresence mode="popLayout">
            <div className="space-y-2">
              {sortedFiles.map((file) => (
                <FileRow
                  key={file.id}
                  file={file}
                  compressionState={compressionStates[file.id] ?? "idle"}
                  isDownloading={downloadingIds.has(file.id)}
                  viewCount={viewCounts[file.id] ?? 0}
                  onCompress={() => handleCompress(file.id)}
                  onDelete={() => setDeleteTarget(file)}
                  onDownload={() => {
                    incrementViewCount(file.id);
                    return handleDownload(file);
                  }}
                  onPreview={() => {
                    incrementViewCount(file.id);
                    setPreviewTarget(file);
                  }}
                  onToggleFavorite={() => toggleFavorite.mutate(file.id)}
                  onShare={() => handleShare(file.id)}
                  onRevokeShare={() => revokeShare.mutate(file.id)}
                  onRename={(name) => renameFile.mutate({ id: file.id, name })}
                  onLock={() => {
                    setLockTarget(file);
                    setLockMode(isItemLocked(file.id) ? "unlock" : "set");
                  }}
                />
              ))}
            </div>
          </AnimatePresence>
        )}

        {/* Subject grid — at the bottom of the vault */}
        <SubjectGrid
          files={files}
          activeSubject={activeSubjectFilter}
          onSelectSubject={setActiveSubjectFilter}
        />
      </div>

      {/* Download progress panel — fixed bottom-right, isolated from upload */}
      <DownloadProgressPanel
        items={Object.values(downloadStates)}
        onDismiss={(fileId) =>
          setDownloadStates((prev) => {
            const next = { ...prev };
            delete next[fileId];
            return next;
          })
        }
      />

      {/* Preview modal */}
      <FilePreviewModal
        file={previewTarget}
        open={!!previewTarget}
        onClose={() => setPreviewTarget(null)}
        onDownload={handleDownload}
      />

      {/* Delete confirmation — password protected */}
      <DeletePasswordModal
        open={!!deleteTarget}
        itemName={deleteTarget?.name ?? ""}
        itemType="file"
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            deleteFile.mutate(deleteTarget.id);
            setDeleteTarget(null);
          }
        }}
      />

      {/* File lock modal — isolated, does not affect upload/delete */}
      {lockTarget && (
        <FileLockModal
          open={!!lockTarget}
          mode={lockMode}
          itemId={lockTarget.id}
          itemName={lockTarget.name}
          onClose={() => setLockTarget(null)}
        />
      )}
    </div>
  );
}
