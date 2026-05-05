/**
 * ConflictResolverDialog — shows a side-by-side diff when two saves to the
 * same note are detected within 2 seconds. The user picks: keep new, keep old,
 * or type a manual merge. Isolated in SectionErrorBoundary.
 */

import { SectionErrorBoundary } from "@/components/SectionErrorBoundary";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import type { ActiveConflict } from "@/hooks/useConflictResolver";
import { GitMerge, X } from "lucide-react";
import { useState } from "react";

interface ConflictResolverDialogProps {
  conflict: ActiveConflict | null;
  onResolve: (
    id: string,
    resolution: "keep-new" | "keep-old" | "merged",
    mergedContent?: string,
  ) => void;
  onDismiss: () => void;
}

function Inner({
  conflict,
  onResolve,
  onDismiss,
}: ConflictResolverDialogProps) {
  const [mergeText, setMergeText] = useState<string>(() =>
    conflict ? conflict.newContent : "",
  );
  const [mode, setMode] = useState<"compare" | "merge">("compare");

  if (!conflict) return null;

  const handleKeepNew = () => onResolve(conflict.id, "keep-new");
  const handleKeepOld = () => onResolve(conflict.id, "keep-old");
  const handleMerge = () => onResolve(conflict.id, "merged", mergeText);

  return (
    <Dialog open={!!conflict} onOpenChange={(open) => !open && onDismiss()}>
      <DialogContent
        className="max-w-3xl w-full bg-card border-border"
        data-ocid="conflict.dialog"
      >
        <DialogHeader>
          <div className="flex items-center gap-2">
            <GitMerge className="w-5 h-5 text-primary" />
            <DialogTitle className="text-foreground font-display">
              Conflict Detected
            </DialogTitle>
            <Badge variant="destructive" className="ml-auto text-xs">
              Same note saved twice in 2s
            </Badge>
          </div>
        </DialogHeader>

        {/* Mode toggle */}
        <div className="flex gap-2 mb-3">
          <Button
            size="sm"
            variant={mode === "compare" ? "default" : "outline"}
            onClick={() => setMode("compare")}
            data-ocid="conflict.compare_tab"
          >
            Compare
          </Button>
          <Button
            size="sm"
            variant={mode === "merge" ? "default" : "outline"}
            onClick={() => {
              setMergeText(conflict.newContent);
              setMode("merge");
            }}
            data-ocid="conflict.merge_tab"
          >
            Manual Merge
          </Button>
        </div>

        {mode === "compare" ? (
          <div className="grid grid-cols-2 gap-3">
            {/* Old content */}
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Previous version
              </span>
              <div className="rounded-md border border-border bg-muted/30 p-3 text-xs text-foreground font-mono whitespace-pre-wrap max-h-52 overflow-y-auto">
                {conflict.oldContent || (
                  <span className="text-muted-foreground italic">(empty)</span>
                )}
              </div>
            </div>
            {/* New content */}
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-primary uppercase tracking-wide">
                New version
              </span>
              <div className="rounded-md border border-primary/40 bg-primary/5 p-3 text-xs text-foreground font-mono whitespace-pre-wrap max-h-52 overflow-y-auto">
                {conflict.newContent || (
                  <span className="text-muted-foreground italic">(empty)</span>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground">
              Edit below to create your merged version:
            </span>
            <Textarea
              value={mergeText}
              onChange={(e) => setMergeText(e.target.value)}
              className="font-mono text-xs min-h-[140px] bg-muted/20"
              data-ocid="conflict.merge_editor"
            />
          </div>
        )}

        {/* Action buttons */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-border">
          <Button
            onClick={handleKeepNew}
            className="gap-1"
            data-ocid="conflict.keep_new_button"
          >
            Keep New
          </Button>
          <Button
            variant="outline"
            onClick={handleKeepOld}
            data-ocid="conflict.keep_old_button"
          >
            Keep Old
          </Button>
          {mode === "merge" && (
            <Button
              variant="outline"
              onClick={handleMerge}
              className="gap-1 border-primary/40 text-primary hover:bg-primary/10"
              data-ocid="conflict.save_merge_button"
            >
              <GitMerge className="w-3.5 h-3.5" />
              Save Merge
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={onDismiss}
            className="ml-auto"
            aria-label="Dismiss conflict"
            data-ocid="conflict.close_button"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function ConflictResolverDialog(props: ConflictResolverDialogProps) {
  return (
    <SectionErrorBoundary>
      <Inner {...props} />
    </SectionErrorBoundary>
  );
}
