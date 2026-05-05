import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import {
  Download,
  FileText,
  FileType2,
  Loader2,
  Presentation,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { FilePublic } from "../types";
import { formatBytes, getFileIcon, getFileTypeLabel } from "./fileUtils";

interface FilePreviewModalProps {
  file: FilePublic | null;
  open: boolean;
  onClose: () => void;
  onDownload: (file: FilePublic) => Promise<void>;
}

const PREVIEWABLE_IMAGES = ["png", "jpg", "jpeg", "gif", "webp", "svg"];
const PREVIEWABLE_PDFS = ["pdf"];
const PREVIEWABLE_TEXT = ["txt"];

function isPreviewImage(ft: string) {
  return PREVIEWABLE_IMAGES.includes(ft.toLowerCase());
}
function isPreviewPdf(ft: string) {
  return PREVIEWABLE_PDFS.includes(ft.toLowerCase());
}
function isPreviewText(ft: string) {
  return PREVIEWABLE_TEXT.includes(ft.toLowerCase());
}

export function FilePreviewModal({
  file,
  open,
  onClose,
  onDownload,
}: FilePreviewModalProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [textContent, setTextContent] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const previewUrlRef = useRef<string | null>(null);

  const handleDownload = async () => {
    if (!file || isDownloading) return;
    setIsDownloading(true);
    try {
      await onDownload(file);
    } finally {
      setIsDownloading(false);
    }
  };

  useEffect(() => {
    if (!file || !open) {
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
        previewUrlRef.current = null;
      }
      setPreviewUrl(null);
      setTextContent(null);
      return;
    }

    setLoading(true);
    const ft = file.fileType.toLowerCase();

    if (isPreviewImage(ft)) {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400">
        <rect width="600" height="400" fill="#1a2035"/>
        <text x="300" y="190" text-anchor="middle" fill="#22c55e" font-family="monospace" font-size="18">${file.name}</text>
        <text x="300" y="220" text-anchor="middle" fill="#64748b" font-family="monospace" font-size="13">${formatBytes(Number(file.size))}</text>
        <rect x="240" y="250" width="120" height="4" rx="2" fill="#22c55e" opacity="0.3"/>
      </svg>`;
      const blob = new Blob([svg], { type: "image/svg+xml" });
      const url = URL.createObjectURL(blob);
      previewUrlRef.current = url;
      setPreviewUrl(url);
      setLoading(false);
    } else if (isPreviewPdf(ft)) {
      // PDF preview is not available in browser without a worker.
      // Show a clean fallback — no raw errors, no fake worker messages.
      setPreviewUrl(null);
      setTextContent(null);
      setLoading(false);
    } else if (isPreviewText(ft)) {
      setTextContent(
        `Text File: ${file.name}\n\n[Preview not available in mock mode]\nDownload the file to view its contents.`,
      );
      setLoading(false);
    } else {
      setLoading(false);
    }

    return () => {
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
        previewUrlRef.current = null;
      }
    };
  }, [file, open]);

  if (!file) return null;

  const ft = file.fileType.toLowerCase();
  const canPreview =
    isPreviewImage(ft) || isPreviewPdf(ft) || isPreviewText(ft);
  const Icon = getFileIcon(file.fileType);

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        className="max-w-3xl w-full bg-card border border-border p-0 overflow-hidden gap-0"
        data-ocid="file-preview-modal"
      >
        {/* Header */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-border bg-muted/30">
          <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
            <Icon className="w-4 h-4 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <p
              className="font-display font-semibold text-foreground text-sm break-words line-clamp-2"
              title={file.name}
            >
              {file.name}
            </p>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xs text-muted-foreground">
                {formatBytes(Number(file.size))}
              </span>
              <span className="text-muted-foreground/40">·</span>
              <Badge variant="secondary" className="text-xs px-1.5 py-0">
                {getFileTypeLabel(file.fileType)}
              </Badge>
              {file.isCompressed && (
                <Badge className="text-xs px-1.5 py-0 bg-primary/10 text-primary border-primary/20">
                  Compressed
                </Badge>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              onClick={handleDownload}
              disabled={isDownloading}
              className="gap-1.5 bg-primary text-primary-foreground hover:bg-primary/90"
              data-ocid="preview-download-btn"
            >
              {isDownloading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Downloading…
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" />
                  Download
                </>
              )}
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={onClose}
              className="h-8 w-8 text-muted-foreground hover:text-foreground"
              aria-label="Close preview"
              data-ocid="preview-close-btn"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Preview content */}
        <div className="min-h-[380px] max-h-[70vh] flex items-center justify-center bg-background relative">
          {loading ? (
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
          ) : canPreview ? (
            <>
              {isPreviewImage(ft) && previewUrl && (
                <img
                  src={previewUrl}
                  alt={file.name}
                  className="max-w-full max-h-[65vh] object-contain"
                />
              )}
              {isPreviewText(ft) && textContent && (
                <ScrollArea className="w-full h-[65vh] p-6">
                  <pre
                    className={cn(
                      "whitespace-pre-wrap break-words text-sm leading-relaxed font-mono",
                      "text-foreground",
                    )}
                  >
                    {textContent}
                  </pre>
                </ScrollArea>
              )}
              {isPreviewPdf(ft) && (
                /* PDF preview is handled as a friendly "download to view" fallback
                   to avoid any pdf.js worker errors ("Setting up fake worker failed"). */
                <div className="flex flex-col items-center gap-4 p-12 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <FileText className="w-7 h-7 text-primary/60" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm mb-1">
                      PDF preview unavailable
                    </p>
                    <p className="text-muted-foreground text-xs max-w-xs">
                      Use the Download button to view this PDF in your preferred
                      reader.
                    </p>
                  </div>
                  <Button
                    onClick={handleDownload}
                    disabled={isDownloading}
                    className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90 mt-2"
                    data-ocid="preview-pdf-download-btn"
                  >
                    {isDownloading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Downloading…
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4" />
                        Download PDF
                      </>
                    )}
                  </Button>
                </div>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center gap-4 p-12 text-center">
              <div className="w-16 h-16 rounded-2xl bg-muted/50 border border-border flex items-center justify-center">
                {ft === "ppt" || ft === "pptx" ? (
                  <Presentation className="w-7 h-7 text-muted-foreground" />
                ) : ft === "doc" || ft === "docx" ? (
                  <FileType2 className="w-7 h-7 text-muted-foreground" />
                ) : (
                  <FileText className="w-7 h-7 text-muted-foreground" />
                )}
              </div>
              <div>
                <p className="font-semibold text-foreground text-sm mb-1">
                  Preview not available
                </p>
                <p className="text-muted-foreground text-xs max-w-xs">
                  {ft === "pptx" || ft === "ppt"
                    ? "Download the file to view it in your presentation app."
                    : ft === "docx" || ft === "doc"
                      ? "Download the file to open it in your word processor."
                      : "This file type cannot be previewed in the browser."}
                </p>
              </div>
              <Button
                onClick={handleDownload}
                disabled={isDownloading}
                className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90 mt-2"
                data-ocid="preview-download-to-device-btn"
              >
                {isDownloading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Downloading…
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    Download to Device
                  </>
                )}
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
