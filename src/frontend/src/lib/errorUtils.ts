/**
 * errorUtils.ts — Global error handling utilities for RPS Digital Vault.
 *
 * STABILITY RULES:
 *  - NEVER expose raw error messages, JSON strings, or stack traces to users.
 *  - In dev mode, log real errors to the console for debugging (console.warn
 *    for recoverable, console.error only for truly unexpected errors).
 *  - Always return a friendly, human-readable message.
 *  - handleError NEVER throws — it is safe to call from any context.
 *  - NEVER call window.location.reload() or cause navigation side-effects.
 */

import { toast } from "sonner";

/** Network / server error keywords used to pick the right friendly message. */
const SERVER_PATTERNS = [
  /network/i,
  /fetch/i,
  /timeout/i,
  /5\d{2}/,
  /server/i,
  /connection/i,
  /backend not ready/i,
];

/**
 * Converts any unknown error into a safe, user-friendly string.
 * Never returns raw error messages, JSON, or stack traces.
 */
export function toFriendlyError(error: unknown): string {
  try {
    if (error instanceof DOMException && error.name === "AbortError") {
      return "Upload cancelled.";
    }

    const rawMessage =
      error instanceof Error ? error.message : String(error ?? "");

    // Check if it looks like a server/network error
    const isServerError = SERVER_PATTERNS.some((pattern) =>
      pattern.test(rawMessage),
    );

    if (isServerError) {
      return "Operation failed. Try again later.";
    }

    return "Something went wrong. Please retry.";
  } catch {
    // Even the error classifier can't crash the vault
    return "Something went wrong. Please retry.";
  }
}

/**
 * Handles an error by showing a friendly toast notification.
 * Logs the real error to the console in dev mode only.
 * This function NEVER throws and NEVER reloads the page.
 *
 * @param error   - The caught error value.
 * @param context - Optional label for the console log (e.g. "delete note").
 */
export function handleError(error: unknown, context?: string): void {
  try {
    if (import.meta.env.DEV) {
      const label = context ? `[RPS Vault / ${context}]` : "[RPS Vault]";
      console.warn(label, error);
    }

    // Don't toast for cancelled uploads — it's intentional user action
    if (error instanceof DOMException && error.name === "AbortError") {
      return;
    }

    const message = toFriendlyError(error);
    toast.error(message);
  } catch {
    // Absolute last resort — even the error handler crashed.
    // Never let this propagate upward.
    if (import.meta.env.DEV) {
      console.warn(
        "[RPS Vault] handleError itself threw an exception — ignored.",
      );
    }
  }
}
