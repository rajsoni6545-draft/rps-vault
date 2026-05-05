/**
 * useConflictResolver — detects concurrent save attempts on the same note.
 * Isolated: never slows down normal saves; uses a debounce map to track
 * recent saves per note ID. Conflict history is stored in localStorage (max 10).
 */

import { useCallback, useRef, useState } from "react";

export interface ConflictEntry {
  id: string;
  noteId: string;
  oldContent: string;
  newContent: string;
  detectedAt: number;
  resolved: boolean;
  resolution?: "keep-new" | "keep-old" | "merged";
  mergedContent?: string;
}

const STORAGE_KEY = "rps-vault-conflict-history";
const CONFLICT_WINDOW_MS = 2000;
const MAX_HISTORY = 10;

function loadHistory(): ConflictEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as ConflictEntry[];
  } catch {
    return [];
  }
}

function saveHistory(history: ConflictEntry[]): void {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(history.slice(0, MAX_HISTORY)),
    );
  } catch {
    // storage full or unavailable — silently ignore
  }
}

export interface ActiveConflict {
  id: string;
  noteId: string;
  oldContent: string;
  newContent: string;
}

export function useConflictResolver() {
  const [conflicts, setConflicts] = useState<ActiveConflict[]>([]);
  const [conflictHistory, setConflictHistory] =
    useState<ConflictEntry[]>(loadHistory);
  // Map of noteId -> { content, timestamp } for the last save
  const lastSaveRef = useRef<Map<string, { content: string; ts: number }>>(
    new Map(),
  );

  /**
   * Call this before/during any save operation.
   * Returns true if a conflict was detected (caller can optionally pause).
   * The conflict dialog will appear automatically via the conflicts state.
   */
  const checkConflict = useCallback(
    (noteId: string, newContent: string): boolean => {
      try {
        const last = lastSaveRef.current.get(noteId);
        const now = Date.now();
        // Update the last save tracker regardless
        const prev = last ? { ...last } : null;
        lastSaveRef.current.set(noteId, { content: newContent, ts: now });

        if (!prev) return false; // no previous save — no conflict
        const elapsed = now - prev.ts;
        if (elapsed > CONFLICT_WINDOW_MS) return false; // outside conflict window
        if (prev.content === newContent) return false; // same content — no conflict

        // Conflict detected
        const conflictId = `conflict-${noteId}-${now}`;
        const active: ActiveConflict = {
          id: conflictId,
          noteId,
          oldContent: prev.content,
          newContent,
        };
        setConflicts((prev) => [...prev, active]);
        return true;
      } catch {
        return false;
      }
    },
    [],
  );

  const resolveConflict = useCallback(
    (
      conflictId: string,
      resolution: "keep-new" | "keep-old" | "merged",
      mergedContent?: string,
    ) => {
      try {
        setConflicts((prev) => {
          const target = prev.find((c) => c.id === conflictId);
          if (!target) return prev;

          const entry: ConflictEntry = {
            id: conflictId,
            noteId: target.noteId,
            oldContent: target.oldContent,
            newContent: target.newContent,
            detectedAt: Date.now(),
            resolved: true,
            resolution,
            mergedContent,
          };
          const updated = [entry, ...loadHistory()].slice(0, MAX_HISTORY);
          saveHistory(updated);
          setConflictHistory(updated);

          return prev.filter((c) => c.id !== conflictId);
        });
      } catch {
        // silently ignore
      }
    },
    [],
  );

  return { checkConflict, conflicts, resolveConflict, conflictHistory };
}
