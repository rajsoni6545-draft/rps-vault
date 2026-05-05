/**
 * SmartTrashPanel — UI for the Smart Trash Recovery feature.
 * Shows trashed items with restore/permanent-delete buttons.
 * Wrapped in SectionErrorBoundary — failure does not affect vault.
 */

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  AlertTriangle,
  Clock,
  FileText,
  NotebookText,
  RotateCcw,
  Trash2,
  X,
} from "lucide-react";
import { type TrashEntry, useSmartTrash } from "../hooks/useSmartTrash";
import { SectionErrorBoundary } from "./SectionErrorBoundary";

interface Props {
  onClose: () => void;
}

function daysLeft(trashedAt: number): number {
  const elapsed = Date.now() - trashedAt;
  const remaining = 7 * 24 * 60 * 60 * 1000 - elapsed;
  return Math.max(0, Math.ceil(remaining / (24 * 60 * 60 * 1000)));
}

function formatDate(ts: number): string {
  return new Date(ts).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function TrashItemRow({
  entry,
  onRestore,
  onDelete,
}: {
  entry: TrashEntry;
  onRestore: () => void;
  onDelete: () => void;
}) {
  const days = daysLeft(entry.trashedAt);
  const name =
    entry.type === "note"
      ? (entry.item as { title: string }).title
      : (entry.item as { name: string }).name;

  return (
    <div
      className="flex items-center gap-3 p-3 rounded-lg border border-border/50 bg-card/60 hover:bg-card/80 transition-colors"
      data-ocid="trash.item"
    >
      <div className="flex-shrink-0 w-8 h-8 rounded-md bg-muted flex items-center justify-center">
        {entry.type === "note" ? (
          <NotebookText className="w-4 h-4 text-primary" />
        ) : (
          <FileText className="w-4 h-4 text-primary" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate text-foreground">{name}</p>
        <div className="flex items-center gap-2 mt-0.5">
          <Clock className="w-3 h-3 text-muted-foreground flex-shrink-0" />
          <span className="text-xs text-muted-foreground">
            Trashed {formatDate(entry.trashedAt)}
          </span>
          <Badge
            variant={days <= 1 ? "destructive" : "secondary"}
            className="text-xs py-0 h-4"
          >
            {days}d left
          </Badge>
        </div>
      </div>
      <div className="flex gap-1.5 flex-shrink-0">
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 text-primary hover:text-primary hover:bg-primary/10"
          onClick={onRestore}
          title="Restore"
          data-ocid="trash.restore_button"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 text-destructive hover:text-destructive hover:bg-destructive/10"
          onClick={onDelete}
          title="Delete permanently"
          data-ocid="trash.delete_button"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </Button>
      </div>
    </div>
  );
}

function SmartTrashContent({ onClose }: Props) {
  const { trashItems, restoreFromTrash, permanentDelete, emptyTrash } =
    useSmartTrash();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      data-ocid="trash.dialog"
    >
      <div className="w-full max-w-lg bg-card border border-border rounded-xl shadow-2xl flex flex-col max-h-[80vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-2">
            <Trash2 className="w-5 h-5 text-primary" />
            <h2 className="font-semibold text-foreground">Smart Trash</h2>
            {trashItems.length > 0 && (
              <Badge variant="secondary">{trashItems.length}</Badge>
            )}
          </div>
          <div className="flex gap-2">
            {trashItems.length > 0 && (
              <Button
                variant="destructive"
                size="sm"
                onClick={emptyTrash}
                data-ocid="trash.empty_button"
              >
                Empty Trash
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              data-ocid="trash.close_button"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Info banner */}
        <div className="px-4 py-2 bg-muted/40 border-b border-border/50">
          <p className="text-xs text-muted-foreground flex items-center gap-1.5">
            <AlertTriangle className="w-3 h-3 text-yellow-500 flex-shrink-0" />
            Items are permanently deleted after 7 days
          </p>
        </div>

        {/* Items */}
        <ScrollArea className="flex-1 px-4 py-3">
          {trashItems.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-12 text-center gap-3"
              data-ocid="trash.empty_state"
            >
              <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center">
                <Trash2 className="w-6 h-6 text-muted-foreground" />
              </div>
              <p className="text-sm font-medium text-foreground">
                Trash is empty
              </p>
              <p className="text-xs text-muted-foreground max-w-xs">
                Deleted files and notes will appear here for 7 days before being
                permanently removed.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {trashItems.map((entry) => (
                <TrashItemRow
                  key={entry.id}
                  entry={entry}
                  onRestore={() => restoreFromTrash(entry.id)}
                  onDelete={() => permanentDelete(entry.id)}
                />
              ))}
            </div>
          )}
        </ScrollArea>
      </div>
    </div>
  );
}

export function SmartTrashPanel(props: Props) {
  return (
    <SectionErrorBoundary>
      <SmartTrashContent {...props} />
    </SectionErrorBoundary>
  );
}

/** Compact badge to show in sidebar/header */
export function TrashBadge({
  count,
  onClick,
}: { count: number; onClick: () => void }) {
  if (count === 0) return null;
  return (
    <button
      type="button"
      onClick={onClick}
      className="relative inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs bg-destructive/10 text-destructive hover:bg-destructive/20 transition-colors"
      title={`${count} item${count !== 1 ? "s" : ""} in trash`}
      data-ocid="trash.badge_button"
    >
      <Trash2 className="w-3 h-3" />
      <span>{count}</span>
    </button>
  );
}
