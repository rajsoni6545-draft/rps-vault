// ─── Undo Stack Indicator ─────────────────────────────────────────────────────
// Shows how many undo steps are available and triggers undo on Ctrl+Z / Cmd+Z.
// Reads from useActionHistory (existing hook — NOT modified).
// Crash-isolated in SectionErrorBoundary.

import { Button } from "@/components/ui/button";
import { Undo2 } from "lucide-react";
import { useEffect } from "react";
import { useActionHistory } from "../hooks/useActionHistory";
import { SectionErrorBoundary } from "./SectionErrorBoundary";

// ── Compact badge shown in header ──────────────────────────────────────────

function UndoStackBadgeInner() {
  const { actions, undoAction, canUndo, lastUndoable } = useActionHistory();

  // Keyboard shortcut: Ctrl+Z / Cmd+Z
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const isMac = navigator.platform.toUpperCase().includes("MAC");
      const trigger = isMac ? e.metaKey : e.ctrlKey;
      if (trigger && e.key === "z" && !e.shiftKey) {
        e.preventDefault();
        if (lastUndoable) {
          undoAction(lastUndoable.id);
        }
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [undoAction, lastUndoable]);

  const undoableCount = actions.filter((a) => !!a.undoFn && !a.undone).length;

  if (!canUndo) return null;

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => lastUndoable && undoAction(lastUndoable.id)}
      className="relative h-8 px-2 text-xs text-muted-foreground hover:text-foreground"
      title={`Undo: ${lastUndoable?.label ?? "last action"} (Ctrl+Z)`}
      data-ocid="undo_stack.undo_button"
    >
      <Undo2 className="w-4 h-4" />
      {undoableCount > 0 && (
        <span
          className="absolute -top-1 -right-1 min-w-[16px] h-4 px-0.5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center leading-none"
          data-ocid="undo_stack.badge"
        >
          {undoableCount > 9 ? "9+" : undoableCount}
        </span>
      )}
    </Button>
  );
}

export function UndoStackBadge() {
  return (
    <SectionErrorBoundary showReset={false}>
      <UndoStackBadgeInner />
    </SectionErrorBoundary>
  );
}

// ── Expanded undo list (mini-toolbar / drawer) ──────────────────────────────

function UndoStackListInner() {
  const { actions, undoAction } = useActionHistory();

  const undoable = actions.filter((a) => !!a.undoFn && !a.undone).slice(0, 10);

  if (undoable.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center py-6 text-center gap-2"
        data-ocid="undo_stack.empty_state"
      >
        <Undo2 className="w-6 h-6 text-muted-foreground/40" />
        <p className="text-xs text-muted-foreground">No undoable actions</p>
      </div>
    );
  }

  return (
    <div className="space-y-1" data-ocid="undo_stack.list">
      {undoable.map((action, idx) => (
        <div
          key={action.id}
          className="flex items-center justify-between gap-2 px-2 py-2 rounded-lg hover:bg-muted/50 transition-colors group"
          data-ocid={`undo_stack.item.${idx + 1}`}
        >
          <div className="flex-1 min-w-0">
            <p className="text-sm truncate text-foreground">{action.label}</p>
            {action.detail && (
              <p className="text-xs text-muted-foreground truncate">
                {action.detail}
              </p>
            )}
            <p className="text-[10px] text-muted-foreground/60">
              {new Date(action.timestamp).toLocaleTimeString()}
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="h-7 px-2 text-xs opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={() => undoAction(action.id)}
            data-ocid={`undo_stack.undo_item_button.${idx + 1}`}
          >
            <Undo2 className="w-3 h-3 mr-1" />
            Undo
          </Button>
        </div>
      ))}
    </div>
  );
}

export function UndoStackList() {
  return (
    <SectionErrorBoundary>
      <UndoStackListInner />
    </SectionErrorBoundary>
  );
}
