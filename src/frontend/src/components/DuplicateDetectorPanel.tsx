/**
 * DuplicateDetectorPanel — Scans files and notes for duplicates on demand.
 * Shows comparison view with keep-both / delete-one / ignore options.
 * Wrapped in SectionErrorBoundary — failure does not affect vault.
 */

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Copy,
  FileText,
  NotebookText,
  ScanSearch,
  Trash2,
  X,
} from "lucide-react";
import {
  type DuplicateGroup,
  useDuplicateDetector,
} from "../hooks/useDuplicateDetector";
import type { FilePublic, NotePublic } from "../types";
import { SectionErrorBoundary } from "./SectionErrorBoundary";

interface Props {
  files: FilePublic[];
  notes: NotePublic[];
  onClose: () => void;
  onDeleteFile?: (id: string) => void;
  onDeleteNote?: (id: string) => void;
}

function formatSize(bytes: bigint): string {
  const n = Number(bytes);
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}

function DuplicateGroupCard({
  group,
  onIgnore,
  onDeleteItem,
}: {
  group: DuplicateGroup;
  onIgnore: () => void;
  onDeleteItem?: (id: string) => void;
}) {
  const label = group.reason === "name" ? "Same name" : "Same file size";

  return (
    <div className="rounded-lg border border-border/60 bg-card/60 p-3 space-y-2">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Copy className="w-4 h-4 text-yellow-500" />
          <span className="text-xs font-semibold text-foreground">
            Duplicate detected
          </span>
          <Badge variant="outline" className="text-xs py-0 h-4">
            {label}
          </Badge>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="h-6 px-2 text-xs text-muted-foreground"
          onClick={onIgnore}
          data-ocid="duplicate.ignore_button"
        >
          Ignore
        </Button>
      </div>

      <div className="space-y-1.5">
        {group.items.map((item, idx) => {
          const isFile = group.kind === "file";
          const name = isFile
            ? (item as FilePublic).name
            : (item as NotePublic).title;
          const meta = isFile
            ? formatSize((item as FilePublic).size)
            : `${(item as NotePublic).content.slice(0, 40)}…`;

          return (
            <div
              key={item.id}
              className="flex items-center gap-2 p-2 rounded bg-muted/40"
              data-ocid={`duplicate.item.${idx + 1}`}
            >
              {isFile ? (
                <FileText className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
              ) : (
                <NotebookText className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
              )}
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium truncate text-foreground">
                  {name}
                </p>
                <p className="text-xs text-muted-foreground">{meta}</p>
              </div>
              {idx > 0 && onDeleteItem && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 text-destructive hover:text-destructive hover:bg-destructive/10 flex-shrink-0"
                  onClick={() => onDeleteItem(item.id)}
                  title="Delete this copy"
                  data-ocid="duplicate.delete_button"
                >
                  <Trash2 className="w-3 h-3" />
                </Button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function DuplicateDetectorContent({
  files,
  notes,
  onClose,
  onDeleteFile,
  onDeleteNote,
}: Props) {
  const { scanForDuplicates, duplicates, isScanning, ignoreDuplicate } =
    useDuplicateDetector();

  const handleScan = () => {
    scanForDuplicates(files, notes);
  };

  const handleDeleteItem = (group: DuplicateGroup, id: string) => {
    if (group.kind === "file") {
      onDeleteFile?.(id);
    } else {
      onDeleteNote?.(id);
    }
    ignoreDuplicate(group.id);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      data-ocid="duplicate.dialog"
    >
      <div className="w-full max-w-lg bg-card border border-border rounded-xl shadow-2xl flex flex-col max-h-[80vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-2">
            <ScanSearch className="w-5 h-5 text-primary" />
            <h2 className="font-semibold text-foreground">
              Duplicate Detector
            </h2>
            {duplicates.length > 0 && (
              <Badge variant="secondary">{duplicates.length} groups</Badge>
            )}
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            data-ocid="duplicate.close_button"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Scan trigger */}
        <div className="px-4 py-3 border-b border-border/50">
          <Button
            size="sm"
            className="w-full"
            onClick={handleScan}
            disabled={isScanning}
            data-ocid="duplicate.scan_button"
          >
            {isScanning ? (
              <>
                <ScanSearch className="w-4 h-4 mr-2 animate-spin" />
                Scanning…
              </>
            ) : (
              <>
                <ScanSearch className="w-4 h-4 mr-2" />
                Scan for Duplicates
              </>
            )}
          </Button>
          <p className="text-xs text-muted-foreground mt-1.5 text-center">
            Scans {files.length} files and {notes.length} notes by name and size
          </p>
        </div>

        {/* Results */}
        <ScrollArea className="flex-1 px-4 py-3">
          {duplicates.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-10 gap-3 text-center"
              data-ocid="duplicate.empty_state"
            >
              <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                <Copy className="w-5 h-5 text-muted-foreground" />
              </div>
              <p className="text-sm font-medium text-foreground">
                No duplicates found
              </p>
              <p className="text-xs text-muted-foreground max-w-xs">
                Run a scan to check for files or notes with matching names or
                sizes.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {duplicates.map((group) => (
                <DuplicateGroupCard
                  key={group.id}
                  group={group}
                  onIgnore={() => ignoreDuplicate(group.id)}
                  onDeleteItem={(id) => handleDeleteItem(group, id)}
                />
              ))}
            </div>
          )}
        </ScrollArea>
      </div>
    </div>
  );
}

export function DuplicateDetectorPanel(props: Props) {
  return (
    <SectionErrorBoundary>
      <DuplicateDetectorContent {...props} />
    </SectionErrorBoundary>
  );
}
