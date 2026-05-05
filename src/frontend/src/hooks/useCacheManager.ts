// ─── Cache Manager Hook ──────────────────────────────────────────────────────
// Shows cache stats and provides manual clear / toggle control.
// Only clears rps-vault-* keys; never touches user profile or settings.

import { useCallback, useEffect, useState } from "react";

const CACHING_FLAG = "rps-vault-caching-enabled";
const LAST_CLEAR_KEY = "rps-vault-cache-last-clear";

// Keys that must NEVER be cleared (user identity, settings, etc.)
const PROTECTED_PREFIXES = [
  "rps-vault-user",
  "rps-vault-settings",
  "rps-vault-fingerprint",
  "rps-vault-priorities",
  "rps-vault-caching",
  "rps-vault-integrity",
  "rps-vault-compression",
  "rps-vault-cache-last-clear",
];

// Categories for age display
const CACHE_CATEGORIES: { label: string; keyFragment: string }[] = [
  { label: "Notes cache", keyFragment: "rps-vault-notes" },
  { label: "Files cache", keyFragment: "rps-vault-files" },
  { label: "AI chat history", keyFragment: "rps-vault-ai-chat" },
  { label: "Offline data", keyFragment: "rps-vault-offline" },
  { label: "Activity cache", keyFragment: "rps-vault-activity" },
];

function isProtected(key: string): boolean {
  return PROTECTED_PREFIXES.some((p) => key.startsWith(p));
}

function estimateLocalStorageBytes(): number {
  try {
    let total = 0;
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i) ?? "";
      if (k.startsWith("rps-vault-")) {
        total += (localStorage.getItem(k) ?? "").length * 2; // UTF-16
      }
    }
    return total;
  } catch {
    return 0;
  }
}

function countCacheItems(): number {
  try {
    let count = 0;
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i) ?? "";
      if (k.startsWith("rps-vault-") && !isProtected(k)) count++;
    }
    return count;
  } catch {
    return 0;
  }
}

function getCategoryAge(keyFragment: string): number | null {
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i) ?? "";
      if (k.includes(keyFragment)) {
        const raw = localStorage.getItem(k);
        if (!raw) continue;
        try {
          const parsed = JSON.parse(raw) as {
            savedAt?: number;
            updatedAt?: number;
            timestamp?: number;
          };
          const ts = parsed.savedAt ?? parsed.updatedAt ?? parsed.timestamp;
          if (ts && typeof ts === "number") return Date.now() - ts;
        } catch {
          // ignore parse errors
        }
      }
    }
    return null;
  } catch {
    return null;
  }
}

export interface CacheCategoryStats {
  label: string;
  ageMs: number | null;
}

export interface CacheStats {
  itemCount: number;
  estimatedBytes: number;
  lastClearTime: number | null;
  categories: CacheCategoryStats[];
}

function buildStats(): CacheStats {
  const lastClearRaw = localStorage.getItem(LAST_CLEAR_KEY);
  const lastClearTime = lastClearRaw ? Number(lastClearRaw) : null;
  return {
    itemCount: countCacheItems(),
    estimatedBytes: estimateLocalStorageBytes(),
    lastClearTime,
    categories: CACHE_CATEGORIES.map((c) => ({
      label: c.label,
      ageMs: getCategoryAge(c.keyFragment),
    })),
  };
}

export function useCacheManager() {
  const [cacheStats, setCacheStats] = useState<CacheStats>(() => {
    try {
      return buildStats();
    } catch {
      return {
        itemCount: 0,
        estimatedBytes: 0,
        lastClearTime: null,
        categories: [],
      };
    }
  });

  const [isCachingEnabled, setIsCachingEnabled] = useState(() => {
    try {
      return localStorage.getItem(CACHING_FLAG) !== "false";
    } catch {
      return true;
    }
  });

  const refresh = useCallback(() => {
    try {
      setCacheStats(buildStats());
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const clearCache = useCallback(() => {
    try {
      const keysToRemove: string[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i) ?? "";
        if (k.startsWith("rps-vault-") && !isProtected(k)) {
          keysToRemove.push(k);
        }
      }
      for (const k of keysToRemove) {
        localStorage.removeItem(k);
      }
      localStorage.setItem(LAST_CLEAR_KEY, String(Date.now()));
      refresh();
    } catch (err) {
      if (import.meta.env.DEV)
        console.warn("[useCacheManager] clearCache error:", err);
    }
  }, [refresh]);

  const toggleCaching = useCallback((enabled: boolean) => {
    try {
      localStorage.setItem(CACHING_FLAG, enabled ? "true" : "false");
      setIsCachingEnabled(enabled);
    } catch {
      /* ignore */
    }
  }, []);

  const lastClearTime = cacheStats.lastClearTime;

  return {
    cacheStats,
    clearCache,
    toggleCaching,
    isCachingEnabled,
    lastClearTime,
    refresh,
  };
}
