/**
 * useSessionSnapshot — Saves vault state every 5 minutes automatically.
 * State saved: current route, scroll position of main content, last opened item ID.
 * Persists to localStorage as 'rps-vault-session-snapshot'.
 * ISOLATED: failure never affects vault or other features.
 */

import { useCallback, useEffect, useRef, useState } from "react";

const SNAPSHOT_KEY = "rps-vault-session-snapshot";
const AUTO_INTERVAL_MS = 5 * 60 * 1000; // 5 minutes

export interface SessionSnapshot {
  route: string;
  scrollY: number;
  lastOpenedId: string | null;
  timestamp: number;
}

function readSnapshot(): SessionSnapshot | null {
  try {
    const raw = localStorage.getItem(SNAPSHOT_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as SessionSnapshot;
  } catch {
    return null;
  }
}

function writeSnapshot(snap: SessionSnapshot): void {
  try {
    localStorage.setItem(SNAPSHOT_KEY, JSON.stringify(snap));
  } catch {
    // non-blocking
  }
}

export function useSessionSnapshot() {
  const [lastSnapshotTime, setLastSnapshotTime] = useState<number | null>(
    () => readSnapshot()?.timestamp ?? null,
  );
  const [snapshotExists, setSnapshotExists] = useState<boolean>(
    () => readSnapshot() !== null,
  );
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const takeSnapshot = useCallback((lastOpenedId?: string | null) => {
    try {
      const snap: SessionSnapshot = {
        route: window.location.pathname,
        scrollY: window.scrollY,
        lastOpenedId: lastOpenedId ?? null,
        timestamp: Date.now(),
      };
      writeSnapshot(snap);
      setLastSnapshotTime(snap.timestamp);
      setSnapshotExists(true);
    } catch {
      // isolated
    }
  }, []);

  const restoreSession = useCallback((): SessionSnapshot | null => {
    try {
      return readSnapshot();
    } catch {
      return null;
    }
  }, []);

  const clearSnapshot = useCallback(() => {
    try {
      localStorage.removeItem(SNAPSHOT_KEY);
      setLastSnapshotTime(null);
      setSnapshotExists(false);
    } catch {
      // isolated
    }
  }, []);

  // Auto-snapshot every 5 minutes
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      try {
        takeSnapshot(null);
      } catch {
        // isolated
      }
    }, AUTO_INTERVAL_MS);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [takeSnapshot]);

  return {
    takeSnapshot,
    restoreSession,
    clearSnapshot,
    lastSnapshotTime,
    snapshotExists,
  };
}
