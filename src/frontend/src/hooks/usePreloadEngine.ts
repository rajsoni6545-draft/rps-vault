import { useQueryClient } from "@tanstack/react-query";
/**
 * usePreloadEngine — Zero-lag preload engine.
 *
 * After authentication, silently preloads the top 3 most-accessed vault
 * sections in the background using requestIdleCallback (or a 500ms setTimeout
 * fallback). Never shows UI indicators. Crash-isolated.
 */
import { useEffect, useRef } from "react";
import { useVaultStore } from "../store";

const FREQ_KEY = "rps-section-freq";

interface SectionFreq {
  [section: string]: number;
}

function loadFreq(): SectionFreq {
  try {
    const raw = localStorage.getItem(FREQ_KEY);
    return raw ? (JSON.parse(raw) as SectionFreq) : {};
  } catch {
    return {};
  }
}

export function recordSectionOpen(section: string): void {
  try {
    const freq = loadFreq();
    freq[section] = (freq[section] ?? 0) + 1;
    localStorage.setItem(FREQ_KEY, JSON.stringify(freq));
  } catch {
    /* non-blocking */
  }
}

function getTopSections(n: number): string[] {
  try {
    const freq = loadFreq();
    return Object.entries(freq)
      .sort(([, a], [, b]) => b - a)
      .slice(0, n)
      .map(([s]) => s);
  } catch {
    return [];
  }
}

const QUERY_KEY_MAP: Record<string, string[]> = {
  files: ["files"],
  notes: ["notes"],
  activity: ["activity"],
  storage: ["storage"],
};

export function usePreloadEngine() {
  const { isAuthenticated } = useVaultStore();
  const qc = useQueryClient();
  const didPreloadRef = useRef(false);

  useEffect(() => {
    try {
      if (!isAuthenticated || didPreloadRef.current) return;
      didPreloadRef.current = true;

      const run = () => {
        try {
          const topSections = getTopSections(3);
          // Always include files and notes as baseline
          const toPreload = Array.from(
            new Set([...topSections, "files", "notes"]),
          ).slice(0, 4);

          for (const section of toPreload) {
            const queryKey = QUERY_KEY_MAP[section];
            if (!queryKey) continue;
            try {
              // Only prefetch if data is stale / not cached
              qc.prefetchQuery({
                queryKey,
                staleTime: 30_000,
              }).catch(() => {
                /* silent — preload failures never matter */
              });
            } catch {
              /* isolated */
            }
          }
        } catch {
          /* isolated */
        }
      };

      if (typeof requestIdleCallback !== "undefined") {
        requestIdleCallback(run, { timeout: 3000 });
      } else {
        const t = setTimeout(run, 500);
        return () => clearTimeout(t);
      }
    } catch {
      /* isolated */
    }
  }, [isAuthenticated, qc]);
}
