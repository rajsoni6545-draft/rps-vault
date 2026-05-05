// ─── Priority Mode Hook ──────────────────────────────────────────────────────
// Flag files and notes with priority levels (High / Medium / Low / None).
// Stored in localStorage as 'rps-vault-priorities'.

import { useCallback, useEffect, useState } from "react";

export type PriorityLevel = "high" | "medium" | "low" | "none";

const STORAGE_KEY = "rps-vault-priorities";

function loadPriorities(): Record<string, PriorityLevel> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, PriorityLevel>;
  } catch {
    return {};
  }
}

function savePriorities(map: Record<string, PriorityLevel>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    /* quota exceeded — silently ignore */
  }
}

export function usePriorityMode() {
  const [priorities, setPriorities] =
    useState<Record<string, PriorityLevel>>(loadPriorities);

  // Keep in sync if another tab updates localStorage
  useEffect(() => {
    const handler = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        try {
          setPriorities(e.newValue ? JSON.parse(e.newValue) : {});
        } catch {
          /* ignore */
        }
      }
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);

  const getPriority = useCallback(
    (id: string): PriorityLevel => {
      return priorities[id] ?? "none";
    },
    [priorities],
  );

  const setPriority = useCallback((id: string, level: PriorityLevel) => {
    setPriorities((prev) => {
      const updated = { ...prev };
      if (level === "none") {
        delete updated[id];
      } else {
        updated[id] = level;
      }
      savePriorities(updated);
      return updated;
    });
  }, []);

  const filterByPriority = useCallback(
    <T extends { id: string }>(
      items: T[],
      level: PriorityLevel | "all",
    ): T[] => {
      if (level === "all") return items;
      if (level === "none")
        return items.filter(
          (i) => !priorities[i.id] || priorities[i.id] === "none",
        );
      return items.filter((i) => priorities[i.id] === level);
    },
    [priorities],
  );

  const clearAllPriorities = useCallback(() => {
    setPriorities({});
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }, []);

  return {
    getPriority,
    setPriority,
    filterByPriority,
    clearAllPriorities,
    priorities,
  };
}
