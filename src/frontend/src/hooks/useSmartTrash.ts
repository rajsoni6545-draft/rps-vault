/**
 * useSmartTrash — Soft-delete system for files and notes.
 * Items are moved to trash with a 7-day recovery window.
 * Persists to localStorage under 'rps-vault-trash'.
 * ISOLATED: failure in this hook never affects upload/download/file operations.
 */

import { useCallback, useEffect, useState } from "react";
import type { FilePublic, NotePublic } from "../types";

const TRASH_KEY = "rps-vault-trash";
const EXPIRY_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

export interface TrashEntry {
  id: string;
  item: FilePublic | NotePublic;
  trashedAt: number;
  type: "file" | "note";
}

function readTrash(): TrashEntry[] {
  try {
    const raw = localStorage.getItem(TRASH_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as TrashEntry[];
  } catch {
    return [];
  }
}

function writeTrash(entries: TrashEntry[]): void {
  try {
    localStorage.setItem(TRASH_KEY, JSON.stringify(entries));
  } catch {
    // non-blocking
  }
}

function purgeExpired(entries: TrashEntry[]): TrashEntry[] {
  const now = Date.now();
  return entries.filter((e) => now - e.trashedAt < EXPIRY_MS);
}

export function useSmartTrash() {
  const [trashItems, setTrashItems] = useState<TrashEntry[]>(() =>
    purgeExpired(readTrash()),
  );

  // Auto-purge expired items on mount
  useEffect(() => {
    try {
      const purged = purgeExpired(readTrash());
      setTrashItems(purged);
      writeTrash(purged);
    } catch {
      // isolated
    }
  }, []);

  const moveToTrash = useCallback(
    (item: FilePublic | NotePublic, type: "file" | "note") => {
      try {
        const entry: TrashEntry = {
          id: item.id,
          item,
          trashedAt: Date.now(),
          type,
        };
        const current = purgeExpired(readTrash());
        // Prevent duplicates
        const filtered = current.filter((e) => e.id !== item.id);
        const updated = [entry, ...filtered];
        writeTrash(updated);
        setTrashItems(updated);
      } catch {
        // isolated
      }
    },
    [],
  );

  const restoreFromTrash = useCallback((id: string) => {
    try {
      const current = readTrash();
      const updated = current.filter((e) => e.id !== id);
      writeTrash(updated);
      setTrashItems(purgeExpired(updated));
    } catch {
      // isolated
    }
  }, []);

  const permanentDelete = useCallback((id: string) => {
    try {
      const current = readTrash();
      const updated = current.filter((e) => e.id !== id);
      writeTrash(updated);
      setTrashItems(purgeExpired(updated));
    } catch {
      // isolated
    }
  }, []);

  const emptyTrash = useCallback(() => {
    try {
      writeTrash([]);
      setTrashItems([]);
    } catch {
      // isolated
    }
  }, []);

  return {
    trashItems,
    moveToTrash,
    restoreFromTrash,
    permanentDelete,
    emptyTrash,
    trashCount: trashItems.length,
  };
}
