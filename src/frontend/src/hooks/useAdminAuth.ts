/**
 * useAdminAuth — Isolated admin authentication hook.
 * Completely separate from the main vault store (store.ts / useAuth.ts).
 * Admin credentials are NEVER logged, NEVER returned in errors.
 * Role is persisted to sessionStorage key 'rps_role'.
 *
 * STABILITY RULES:
 * - All functions wrapped in try-catch — admin failure NEVER crashes vault.
 * - sessionStorage read/write failures are silently ignored.
 * - The hook is entirely optional: if it fails, vault runs in user mode.
 */

import { useCallback, useEffect, useState } from "react";

// ── Types ─────────────────────────────────────────────────────────────────────

export type AdminRole = "superadmin" | "moderator";

export type AdminPermission =
  | "deleteFiles"
  | "resetSystem"
  | "manageAISettings"
  | "viewAdminDashboard"
  | "testAI"
  | "viewStorage"
  | "manageBulkDelete"
  | "manageSettings"
  | "useWallpaper"
  | "moderateChat"
  | "viewSystemInfo"
  | "upload"
  | "delete"
  | "rename"
  | "encrypt"
  | "settings"
  | "systemReset";

// ── Constants — credentials map (NEVER log these) ─────────────────────────────

const SESSION_KEY = "rps_role";

// All permissions assigned per role
const ROLE_PERMISSIONS: Record<AdminRole, AdminPermission[]> = {
  superadmin: [
    "deleteFiles",
    "resetSystem",
    "manageAISettings",
    "viewAdminDashboard",
    "testAI",
    "viewStorage",
    "manageBulkDelete",
    "manageSettings",
    "useWallpaper",
    "moderateChat",
    "viewSystemInfo",
    "upload",
    "delete",
    "rename",
    "encrypt",
    "settings",
    "systemReset",
  ],
  moderator: [
    "viewAdminDashboard",
    "testAI",
    "viewStorage",
    "moderateChat",
    "viewSystemInfo",
    "upload",
    "delete",
  ],
};

/** Returns a plain object of permission flags for the given role. Useful for
 *  UI rendering — avoids calling hasPermission() for every feature flag. */
export function getPermissions(
  role: AdminRole | null,
): Record<AdminPermission, boolean> {
  const granted = role ? ROLE_PERMISSIONS[role] : [];
  const all: AdminPermission[] = [
    "deleteFiles",
    "resetSystem",
    "manageAISettings",
    "viewAdminDashboard",
    "testAI",
    "viewStorage",
    "manageBulkDelete",
    "manageSettings",
    "useWallpaper",
    "moderateChat",
    "viewSystemInfo",
    "upload",
    "delete",
    "rename",
    "encrypt",
    "settings",
    "systemReset",
  ];
  return Object.fromEntries(all.map((p) => [p, granted.includes(p)])) as Record<
    AdminPermission,
    boolean
  >;
}

const VALID_ROLES: AdminRole[] = ["superadmin", "moderator"];

// Credentials check — returns role or null. Never exposes keys. Never throws.
function resolveRole(key: string): AdminRole | null {
  try {
    // Inline map — never exported, never logged
    const map: Record<string, AdminRole> = {
      // Primary credentials (new)
      vault_admin_rps_001: "superadmin",
      vault_mod_rps_002: "moderator",
      // Secondary credentials
      "admin@123": "superadmin",
      "mod@123": "moderator",
      // Legacy credentials (kept for backward compatibility)
      "admin@12345": "superadmin",
      rpsmaster2026: "superadmin",
      "rpsmod@2026": "moderator",
      "admin@rps1": "moderator",
    };
    return map[key] ?? null;
  } catch {
    return null;
  }
}

function readStoredRole(): AdminRole | null {
  try {
    const stored = sessionStorage.getItem(SESSION_KEY);
    if (stored && VALID_ROLES.includes(stored as AdminRole)) {
      return stored as AdminRole;
    }
  } catch {
    // sessionStorage unavailable — silently fallback to null (user mode)
  }
  return null;
}

function writeRole(role: AdminRole): void {
  try {
    sessionStorage.setItem(SESSION_KEY, role);
  } catch {
    // ignore write failures — role won't persist but session still works
  }
}

function clearRole(): void {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // ignore
  }
}

// ── Hook ─────────────────────────────────────────────────────────────────────

export interface AdminLoginResult {
  success: boolean;
  role?: AdminRole;
  message: string;
}

export function useAdminAuth() {
  // Initialise safely — if readStoredRole fails, returns null (user mode)
  const [adminRole, setAdminRole] = useState<AdminRole | null>(() => {
    try {
      return readStoredRole();
    } catch {
      return null;
    }
  });

  // Sync from sessionStorage if it was cleared externally (e.g. tab focus)
  useEffect(() => {
    const syncRole = () => {
      try {
        const current = readStoredRole();
        setAdminRole((prev) => {
          if (prev !== current) return current;
          return prev;
        });
      } catch {
        // silently ignore — leave current state unchanged
      }
    };
    try {
      window.addEventListener("focus", syncRole);
      return () => window.removeEventListener("focus", syncRole);
    } catch {
      return undefined;
    }
  }, []);

  const loginAdmin = useCallback((key: string): AdminLoginResult => {
    try {
      if (!key || !key.trim()) {
        return { success: false, message: "Key required" };
      }

      const role = resolveRole(key.trim());

      if (!role) {
        return { success: false, message: "ACCESS DENIED" };
      }

      writeRole(role);
      setAdminRole(role);
      return {
        success: true,
        role,
        message: `${role.toUpperCase()} ACCESS GRANTED`,
      };
    } catch {
      // Never expose the error or the key
      return { success: false, message: "System error. Try again." };
    }
  }, []);

  const logoutAdmin = useCallback(() => {
    try {
      clearRole();
      setAdminRole(null);
    } catch {
      // silently fail — user will be treated as logged out on next check
    }
  }, []);

  const getAdminRole = useCallback((): AdminRole | null => {
    try {
      return readStoredRole();
    } catch {
      return null;
    }
  }, []);

  const isAdminAuthed = useCallback((): boolean => {
    try {
      return readStoredRole() !== null;
    } catch {
      return false;
    }
  }, []);

  const hasPermission = useCallback((permission: AdminPermission): boolean => {
    try {
      const role = readStoredRole();
      if (!role) return false;
      return ROLE_PERMISSIONS[role].includes(permission);
    } catch {
      return false;
    }
  }, []);

  return {
    adminRole,
    loginAdmin,
    logoutAdmin,
    getAdminRole,
    isAdminAuthed,
    hasPermission,
  };
}
