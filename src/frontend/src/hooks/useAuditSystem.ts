/**
 * useAuditSystem — logs critical vault actions to localStorage.
 * Storage key: 'rps-vault-audit-log' (max 1000 entries, 90-day auto-cleanup).
 */

import { useCallback, useState } from "react";

export type AuditActionType =
  | "file-delete"
  | "note-delete"
  | "ultimate-reset"
  | "wrong-password"
  | "admin-action"
  | "settings-change"
  | "trash-empty"
  | "file-upload"
  | "note-save"
  | "login"
  | "logout";

export interface AuditEntry {
  id: string;
  timestamp: number;
  actionType: AuditActionType;
  affectedItem: string;
  result: "success" | "failure";
  username: string;
  details?: string;
}

const STORAGE_KEY = "rps-vault-audit-log";
const MAX_ENTRIES = 1000;
const RETENTION_MS = 90 * 24 * 60 * 60 * 1000; // 90 days

function loadLog(): AuditEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as AuditEntry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function persistLog(entries: AuditEntry[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // storage full — silently ignore
  }
}

function getCurrentUser(): string {
  try {
    return localStorage.getItem("rps-vault-username") ?? "Unknown";
  } catch {
    return "Unknown";
  }
}

export function useAuditSystem() {
  const [auditLog, setAuditLog] = useState<AuditEntry[]>(loadLog);

  const clearOldLogs = useCallback(() => {
    try {
      const cutoff = Date.now() - RETENTION_MS;
      const cleaned = loadLog().filter((e) => e.timestamp > cutoff);
      persistLog(cleaned);
      setAuditLog(cleaned);
    } catch {
      // silently ignore
    }
  }, []);

  const logAction = useCallback(
    (
      actionType: AuditActionType,
      affectedItem: string,
      result: "success" | "failure",
      details?: string,
    ) => {
      try {
        const entry: AuditEntry = {
          id: `audit-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          timestamp: Date.now(),
          actionType,
          affectedItem,
          result,
          username: getCurrentUser(),
          details,
        };
        const existing = loadLog();
        const cutoff = Date.now() - RETENTION_MS;
        const cleaned = existing.filter((e) => e.timestamp > cutoff);
        const updated = [entry, ...cleaned].slice(0, MAX_ENTRIES);
        persistLog(updated);
        setAuditLog(updated);
      } catch {
        // silently ignore — never crash for logging
      }
    },
    [],
  );

  const exportLog = useCallback(() => {
    try {
      const log = loadLog();
      const blob = new Blob([JSON.stringify(log, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `rps-vault-audit-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      // silently ignore
    }
  }, []);

  return { logAction, auditLog, exportLog, clearOldLogs };
}
