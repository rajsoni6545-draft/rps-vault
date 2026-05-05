/**
 * useMemoryTrace — Vault memory engine.
 *
 * Tracks the last 10 opened files/notes with timestamps. On vault open, if a
 * trace was recorded within the last 24 hours, a "Continue where you left?"
 * toast is shown. Entirely crash-isolated.
 */
import { useCallback, useEffect } from "react";
import { toast } from "sonner";

const TRACE_KEY = "rps-memory-trace";
const MAX_ENTRIES = 10;
const TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

export interface MemoryTraceEntry {
  id: string;
  name: string;
  type: "file" | "note";
  section?: string;
  timestamp: number;
}

function loadTrace(): MemoryTraceEntry[] {
  try {
    const raw = localStorage.getItem(TRACE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as MemoryTraceEntry[];
  } catch {
    return [];
  }
}

function saveTrace(entries: MemoryTraceEntry[]): void {
  try {
    localStorage.setItem(
      TRACE_KEY,
      JSON.stringify(entries.slice(0, MAX_ENTRIES)),
    );
  } catch {
    /* non-blocking */
  }
}

export function useMemoryTrace() {
  // On mount: check if there is a recent trace and show toast
  useEffect(() => {
    try {
      const trace = loadTrace();
      if (trace.length === 0) return;
      const last = trace[0];
      const age = Date.now() - last.timestamp;
      if (age > TTL_MS) return;

      // Delay slightly so vault renders first
      const t = setTimeout(() => {
        try {
          toast(`Continue where you left? → ${last.name}`, {
            duration: 8000,
            action: {
              label: "Open",
              onClick: () => {
                try {
                  document.dispatchEvent(
                    new CustomEvent("vault:memory-trace-open", {
                      detail: { id: last.id, type: last.type },
                    }),
                  );
                } catch {
                  /* isolated */
                }
              },
            },
          });
        } catch {
          /* isolated */
        }
      }, 2500);

      return () => clearTimeout(t);
    } catch {
      /* isolated */
    }
  }, []);

  const recordTrace = useCallback(
    (entry: Omit<MemoryTraceEntry, "timestamp">) => {
      try {
        const existing = loadTrace().filter((e) => e.id !== entry.id);
        const updated: MemoryTraceEntry[] = [
          { ...entry, timestamp: Date.now() },
          ...existing,
        ].slice(0, MAX_ENTRIES);
        saveTrace(updated);
      } catch {
        /* non-blocking */
      }
    },
    [],
  );

  const getTrace = useCallback((): MemoryTraceEntry[] => {
    try {
      return loadTrace();
    } catch {
      return [];
    }
  }, []);

  return { recordTrace, getTrace };
}
