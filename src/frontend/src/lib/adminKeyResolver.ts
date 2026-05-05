/**
 * adminKeyResolver — isolated credential check module.
 * Lazy-loaded by AdminAccessModal so keys are never in the initial bundle.
 * NEVER exported from index or re-exported elsewhere.
 */

import type { AdminRole } from "../hooks/useAdminAuth";

interface ResolveResult {
  role: AdminRole | null;
}

/** Checks a submitted key and returns the matching role, or null. */
export function resolveAdminKey(key: string): ResolveResult {
  try {
    // Credentials defined inline — never logged, never thrown
    const creds: Record<string, AdminRole> = {
      // New primary credentials
      "admin@123": "superadmin",
      "mod@123": "moderator",
      // Legacy credentials (kept for backward compatibility)
      "admin@12345": "superadmin",
      rpsmaster2026: "superadmin",
      "rpsmod@2026": "moderator",
      "admin@rps1": "moderator",
    };
    return { role: creds[key] ?? null };
  } catch {
    return { role: null };
  }
}
