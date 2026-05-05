// ─── Action History Hook ────────────────────────────────────────────────────
// In-memory store for the last 20 user actions with undo support.

import { useCallback, useState } from "react";

export interface ActionRecord {
  id: string;
  type: "navigate" | "gesture" | "command" | "undo" | "file" | "setting";
  label: string;
  detail?: string;
  timestamp: number;
  undone?: boolean;
  undoFn?: () => void;
}

const MAX_HISTORY = 20;

function genId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function useActionHistory() {
  const [actions, setActions] = useState<ActionRecord[]>([]);

  const addAction = useCallback((record: Omit<ActionRecord, "id">) => {
    const newRecord: ActionRecord = { ...record, id: genId() };
    setActions((prev) => {
      const updated = [newRecord, ...prev];
      return updated.length > MAX_HISTORY
        ? updated.slice(0, MAX_HISTORY)
        : updated;
    });
  }, []);

  const undoAction = useCallback((id: string) => {
    setActions((prev) =>
      prev.map((a) => {
        if (a.id !== id || a.undone) return a;
        try {
          a.undoFn?.();
        } catch (err) {
          if (import.meta.env.DEV)
            console.warn("[useActionHistory] undoFn error:", err);
        }
        return { ...a, undone: true };
      }),
    );
  }, []);

  const clearHistory = useCallback(() => {
    setActions([]);
  }, []);

  const canUndo = actions.some((a) => !!a.undoFn && !a.undone);

  const lastUndoable = actions.find((a) => !!a.undoFn && !a.undone) ?? null;

  return {
    actions,
    addAction,
    undoAction,
    clearHistory,
    canUndo,
    lastUndoable,
  };
}
