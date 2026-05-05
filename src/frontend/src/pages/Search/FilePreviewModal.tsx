import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Download, FileText, Share2, Star, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";
import type { FilePublic } from "../../types";

interface Props {
  file: FilePublic;
  onClose: () => void;
}

function formatFileSize(bytes: bigint): string {
  const n = Number(bytes);
  if (n < 1024) return `${n} B`;
  if (n < 1048576) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1048576).toFixed(1)} MB`;
}

function formatDate(ts: bigint): string {
  return new Date(Number(ts)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function getMimeType(fileType: string): string {
  const map: Record<string, string> = {
    pdf: "application/pdf",
    docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    doc: "application/msword",
    pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    ppt: "application/vnd.ms-powerpoint",
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    xls: "application/vnd.ms-excel",
    txt: "text/plain",
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    gif: "image/gif",
    webp: "image/webp",
  };
  return map[fileType.toLowerCase()] ?? "application/octet-stream";
}

const EXT_COLORS: Record<string, string> = {
  pdf: "text-red-400 bg-red-400/10 border-red-400/20",
  docx: "text-blue-400 bg-blue-400/10 border-blue-400/20",
  doc: "text-blue-400 bg-blue-400/10 border-blue-400/20",
  pptx: "text-orange-400 bg-orange-400/10 border-orange-400/20",
  ppt: "text-orange-400 bg-orange-400/10 border-orange-400/20",
  xlsx: "text-teal-400 bg-teal-400/10 border-teal-400/20",
  xls: "text-teal-400 bg-teal-400/10 border-teal-400/20",
};

export function FilePreviewModal({ file, onClose }: Props) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const ext = file.fileType.toUpperCase();
  const colorClass =
    EXT_COLORS[file.fileType] ?? "text-muted-foreground bg-muted border-border";
  const isImage = ["png", "jpg", "jpeg", "gif", "webp"].includes(
    file.fileType.toLowerCase(),
  );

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

  const handleDownload = () => {
    // Create a simulated download blob with the correct MIME type
    const mimeType = getMimeType(file.fileType);
    const blob = new Blob(
      [
        `[${file.name} — ${formatFileSize(file.size)} — Downloaded from RPS Vault]`,
      ],
      { type: mimeType },
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopyLink = () => {
    if (file.shareToken) {
      navigator.clipboard.writeText(
        `${window.location.origin}/share/${file.shareToken}`,
      );
    }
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
        data-ocid="file-modal-overlay"
      >
        <motion.dialog
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.97 }}
          transition={{ type: "spring", stiffness: 340, damping: 30 }}
          className="w-full sm:max-w-lg bg-card border border-border rounded-t-2xl sm:rounded-2xl shadow-2xl flex flex-col p-0 m-0 open:flex"
          aria-label={file.name}
          open
        >
          {/* Header */}
          <div className="flex items-start gap-3 p-5 border-b border-border">
            <div
              className={`w-12 h-12 rounded-xl border flex items-center justify-center font-mono text-sm font-bold flex-shrink-0 ${colorClass}`}
            >
              {ext.slice(0, 4)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge
                  variant="outline"
                  className="text-[10px] px-1.5 py-0 border-border text-muted-foreground flex-shrink-0"
                >
                  File
                </Badge>
                {file.isFavorite && (
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 flex-shrink-0" />
                )}
                {file.isCompressed && (
                  <Badge
                    variant="outline"
                    className="text-[10px] px-1.5 py-0 border-primary/20 text-primary/70 flex-shrink-0"
                  >
                    Compressed
                  </Badge>
                )}
              </div>
              <h2 className="font-display font-bold text-foreground text-base mt-1 leading-snug break-all">
                {file.name}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close file preview"
              data-ocid="file-modal-close"
              className="flex-shrink-0 w-8 h-8 rounded-lg bg-muted hover:bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Preview area */}
          <div className="p-5 space-y-4">
            {isImage ? (
              <div className="w-full h-40 rounded-xl bg-muted border border-border flex items-center justify-center overflow-hidden">
                <img
                  src="/assets/images/placeholder.svg"
                  alt={file.name}
                  className="max-h-full max-w-full object-contain opacity-40"
                />
              </div>
            ) : (
              <div className="w-full h-40 rounded-xl bg-muted border border-border flex flex-col items-center justify-center gap-3">
                <div
                  className={`w-16 h-16 rounded-2xl border-2 flex items-center justify-center font-mono text-lg font-bold ${colorClass}`}
                >
                  {ext.slice(0, 4)}
                </div>
                <p className="text-xs text-muted-foreground">
                  Preview not available for {ext} files
                </p>
              </div>
            )}

            {/* File details grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-background border border-border">
                <p className="text-[10px] text-muted-foreground uppercase tracking-wide mb-0.5">
                  Size
                </p>
                <p className="text-sm font-medium text-foreground">
                  {formatFileSize(file.size)}
                </p>
                {file.isCompressed && (
                  <p className="text-[10px] text-primary mt-0.5">
                    Original: {formatFileSize(file.originalSize)}
                  </p>
                )}
              </div>
              <div className="p-3 rounded-lg bg-background border border-border">
                <p className="text-[10px] text-muted-foreground uppercase tracking-wide mb-0.5">
                  Uploaded
                </p>
                <p className="text-sm font-medium text-foreground">
                  {formatDate(file.uploadedAt)}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-background border border-border">
                <p className="text-[10px] text-muted-foreground uppercase tracking-wide mb-0.5">
                  Type
                </p>
                <p className="text-sm font-medium text-foreground uppercase">
                  {file.fileType}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-background border border-border">
                <p className="text-[10px] text-muted-foreground uppercase tracking-wide mb-0.5">
                  Status
                </p>
                <div className="flex items-center gap-1.5">
                  <div
                    className={`w-1.5 h-1.5 rounded-full ${file.isCompressed ? "bg-primary" : "bg-muted-foreground"}`}
                  />
                  <p className="text-sm font-medium text-foreground">
                    {file.isCompressed ? "Compressed" : "Original"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer actions */}
          <div className="flex items-center gap-2 p-4 border-t border-border flex-shrink-0 bg-card rounded-b-2xl">
            <Button
              onClick={handleDownload}
              className="gap-1.5 flex-1 sm:flex-none"
              data-ocid="file-modal-download"
            >
              <Download className="w-3.5 h-3.5" />
              Download
            </Button>
            {file.shareToken && (
              <Button
                variant="outline"
                size="sm"
                className="gap-1.5"
                onClick={handleCopyLink}
                data-ocid="file-modal-copy-link"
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
              data-ocid="file-modal-cancel"
            >
              Close
            </Button>
          </div>
        </motion.dialog>
      </motion.div>
    </AnimatePresence>
  );
}
