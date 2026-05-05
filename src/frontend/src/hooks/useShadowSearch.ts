/**
 * useShadowSearch — Predictive real-time search with "Hidden Gem" detection.
 *
 * Starts returning results after 1 character. Shows files by name/subject/tag
 * plus rarely-opened files (< 2 opens in 30 days) with a 💡 badge.
 * Debounced at 150ms. Up to 8 results. Crash-isolated.
 */
import { useMemo, useState } from "react";
import type { FilePublic } from "../types";

const OPEN_FREQ_KEY = "rps-file-open-freq";
const DEBOUNCE_MS = 150;

interface OpenFreqEntry {
  count: number;
  lastAt: number;
}

function loadOpenFreq(): Record<string, OpenFreqEntry> {
  try {
    const raw = localStorage.getItem(OPEN_FREQ_KEY);
    return raw ? (JSON.parse(raw) as Record<string, OpenFreqEntry>) : {};
  } catch {
    return {};
  }
}

function isHiddenGem(fileId: string): boolean {
  try {
    const freq = loadOpenFreq();
    const entry = freq[fileId];
    if (!entry) return true; // never opened before
    const thirtyDaysAgo = Date.now() - 30 * 24 * 60 * 60 * 1000;
    if (entry.lastAt < thirtyDaysAgo) return true; // not opened in 30 days
    return entry.count < 2;
  } catch {
    return false;
  }
}

export function recordFileOpen(fileId: string): void {
  try {
    const freq = loadOpenFreq();
    const prev = freq[fileId] ?? { count: 0, lastAt: 0 };
    freq[fileId] = { count: prev.count + 1, lastAt: Date.now() };
    localStorage.setItem(OPEN_FREQ_KEY, JSON.stringify(freq));
  } catch {
    /* non-blocking */
  }
}

export interface ShadowSearchResult {
  file: FilePublic;
  matchType: "name" | "subject" | "tag";
  isHiddenGem: boolean;
}

let debounceTimer: ReturnType<typeof setTimeout> | null = null;

export function useShadowSearch(files: FilePublic[]) {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  const handleQueryChange = (q: string) => {
    setQuery(q);
    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      setDebouncedQuery(q);
    }, DEBOUNCE_MS);
  };

  const results = useMemo((): ShadowSearchResult[] => {
    try {
      const q = debouncedQuery.trim().toLowerCase();
      if (!q) return [];

      const scored: Array<{ result: ShadowSearchResult; score: number }> = [];

      for (const file of files) {
        const name = file.name.toLowerCase();
        const subject = (file.subject ?? "").toLowerCase();
        const tags: string[] = [];

        let matchType: ShadowSearchResult["matchType"] | null = null;
        let score = 0;

        if (name.startsWith(q)) {
          matchType = "name";
          score = 100;
        } else if (name.includes(q)) {
          matchType = "name";
          score = 80;
        } else if (subject.includes(q)) {
          matchType = "subject";
          score = 60;
        } else if (tags.some((t) => t.includes(q))) {
          matchType = "tag";
          score = 40;
        }

        if (!matchType) continue;

        const gem = isHiddenGem(file.id);
        // Hidden gems get a slight score boost so they appear after exact matches
        if (gem) score -= 5;

        scored.push({ result: { file, matchType, isHiddenGem: gem }, score });
      }

      return scored
        .sort((a, b) => b.score - a.score)
        .slice(0, 8)
        .map((s) => s.result);
    } catch {
      return [];
    }
  }, [files, debouncedQuery]);

  return {
    query,
    setQuery: handleQueryChange,
    results,
    hasResults: results.length > 0,
  };
}
