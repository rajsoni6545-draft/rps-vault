/**
 * useSafeMode — detects startup errors and offers a Safe Mode session.
 * Safe Mode persists only for the current session (sessionStorage flag).
 * Safe Mode disables: gesture system, challenge arena, idle assistant,
 * context-aware UI, and advanced animations.
 */

import { useCallback, useState } from "react";

const SESSION_KEY = "rps-vault-safe-mode";
const CRASH_SIGNAL_KEY = "rps-vault-crash-signals";
// Keys that must contain valid JSON — if they fail to parse, mark as corrupt
const CRITICAL_KEYS = [
  "rps-vault-store",
  "rps-vault-audit-log",
  "rps-vault-conflict-history",
];

export interface SafeModeError {
  key: string;
  reason: string;
}

/**
 * Runs synchronously at module load time — safe to call from App.tsx or main.tsx.
 * Returns list of detected errors. Does NOT auto-enable safe mode; the dialog
 * asks the user first.
 */
export function detectStartupErrors(): SafeModeError[] {
  const errors: SafeModeError[] = [];
  try {
    // 1. Check critical localStorage keys for JSON parse failures
    for (const key of CRITICAL_KEYS) {
      try {
        const raw = localStorage.getItem(key);
        if (raw) {
          JSON.parse(raw);
        }
      } catch {
        errors.push({ key, reason: "localStorage JSON parse failed" });
      }
    }
    // 2. Check for consecutive crash signals
    try {
      const raw = sessionStorage.getItem(CRASH_SIGNAL_KEY);
      const signals: number[] = raw ? (JSON.parse(raw) as number[]) : [];
      // Register current startup as a signal
      const now = Date.now();
      const recent = [...signals, now].filter((t) => now - t < 30000); // last 30s
      sessionStorage.setItem(
        CRASH_SIGNAL_KEY,
        JSON.stringify(recent.slice(-5)),
      );
      if (recent.length >= 3) {
        errors.push({
          key: CRASH_SIGNAL_KEY,
          reason: `${recent.length} rapid restarts detected`,
        });
      }
    } catch {
      // ignore
    }
  } catch {
    // Startup detection must never crash
  }
  return errors;
}

export function useSafeMode() {
  const [isSafeMode, setIsSafeMode] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY) === "true";
    } catch {
      return false;
    }
  });

  const enterSafeMode = useCallback(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, "true");
      // Clear crash signals so next boot starts fresh
      sessionStorage.removeItem(CRASH_SIGNAL_KEY);
      setIsSafeMode(true);
    } catch {
      // silently ignore
    }
  }, []);

  const exitSafeMode = useCallback(() => {
    try {
      sessionStorage.removeItem(SESSION_KEY);
      setIsSafeMode(false);
    } catch {
      // silently ignore
    }
  }, []);

  return { isSafeMode, enterSafeMode, exitSafeMode };
}
