/**
 * FileLockModal — Per-item password protection (UI + localStorage only).
 * Uses btoa/atob for simple obfuscation (not crypto), as per requirements.
 * Fully isolated — any crash here never affects the vault or upload system.
 */

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Lock, LockOpen, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

// ── Storage helpers ────────────────────────────────────────────────────────────

function getPasswordsKey(username: string) {
  return `rps-vault-user-${username}.fileLevelPasswords`;
}

function loadPasswords(username: string): Record<string, string> {
  try {
    const raw = localStorage.getItem(getPasswordsKey(username));
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function savePasswords(username: string, data: Record<string, string>) {
  try {
    localStorage.setItem(getPasswordsKey(username), JSON.stringify(data));
  } catch {
    // silently ignore — storage failure must not crash vault
  }
}

function encode(pw: string): string {
  try {
    return btoa(encodeURIComponent(pw));
  } catch {
    return btoa(pw);
  }
}

function decode(encoded: string): string {
  try {
    return decodeURIComponent(atob(encoded));
  } catch {
    try {
      return atob(encoded);
    } catch {
      return encoded;
    }
  }
}

function getSessionUnlockKey(itemId: string) {
  return `rps-unlock-${itemId}`;
}

// ── Public API ─────────────────────────────────────────────────────────────────

export function getCurrentUsername(): string {
  try {
    const raw = localStorage.getItem("rps-vault-user-setup");
    if (raw) {
      const parsed = JSON.parse(raw);
      return parsed.username ?? parsed.name ?? "";
    }
    return "";
  } catch {
    return "";
  }
}

export function isItemLocked(itemId: string): boolean {
  try {
    const username = getCurrentUsername();
    if (!username) return false;
    const passwords = loadPasswords(username);
    return !!passwords[itemId];
  } catch {
    return false;
  }
}

export function isItemUnlockedForSession(itemId: string): boolean {
  try {
    return sessionStorage.getItem(getSessionUnlockKey(itemId)) === "1";
  } catch {
    return false;
  }
}

export function requiresUnlock(itemId: string): boolean {
  return isItemLocked(itemId) && !isItemUnlockedForSession(itemId);
}

// ── Modal modes ────────────────────────────────────────────────────────────────

export type FileLockMode = "set" | "unlock" | "remove";

interface FileLockModalProps {
  open: boolean;
  mode: FileLockMode;
  itemId: string;
  itemName: string;
  onClose: () => void;
  onUnlocked?: () => void;
}

export function FileLockModal({
  open,
  mode,
  itemId,
  itemName,
  onClose,
  onUnlocked,
}: FileLockModalProps) {
  const [pw, setPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const reset = () => {
    setPw("");
    setConfirmPw("");
    setError("");
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleSet = () => {
    setBusy(true);
    try {
      if (!pw.trim()) {
        setError("Password cannot be empty.");
        return;
      }
      if (pw !== confirmPw) {
        setError("Passwords do not match.");
        return;
      }
      if (pw.length < 4) {
        setError("Password must be at least 4 characters.");
        return;
      }
      const username = getCurrentUsername();
      const passwords = loadPasswords(username);
      passwords[itemId] = encode(pw);
      savePasswords(username, passwords);
      toast.success(`Lock set for "${itemName}"`);
      reset();
      onClose();
    } catch {
      setError("Failed to set lock. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const handleUnlock = () => {
    setBusy(true);
    try {
      const username = getCurrentUsername();
      const passwords = loadPasswords(username);
      const stored = passwords[itemId];
      if (!stored) {
        // No lock set — just allow
        sessionStorage.setItem(getSessionUnlockKey(itemId), "1");
        onUnlocked?.();
        reset();
        onClose();
        return;
      }
      const decoded = decode(stored);
      if (pw !== decoded) {
        setError("Incorrect password. Please try again.");
        return;
      }
      sessionStorage.setItem(getSessionUnlockKey(itemId), "1");
      toast.success("Item unlocked for this session.");
      onUnlocked?.();
      reset();
      onClose();
    } catch {
      setError("Failed to unlock. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const handleRemove = () => {
    setBusy(true);
    try {
      const username = getCurrentUsername();
      const passwords = loadPasswords(username);
      const stored = passwords[itemId];
      if (!stored) {
        toast.info("No lock is set for this item.");
        reset();
        onClose();
        return;
      }
      const decoded = decode(stored);
      if (pw !== decoded) {
        setError("Incorrect current password.");
        return;
      }
      delete passwords[itemId];
      savePasswords(username, passwords);
      try {
        sessionStorage.removeItem(getSessionUnlockKey(itemId));
      } catch {
        // ignore
      }
      toast.success(`Lock removed from "${itemName}"`);
      reset();
      onClose();
    } catch {
      setError("Failed to remove lock. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const modeConfig = {
    set: {
      title: "Set Lock",
      icon: <Lock className="w-4 h-4 text-primary" />,
      description: `Set a password to protect "${itemName}"`,
      action: handleSet,
      actionLabel: "Set Lock",
    },
    unlock: {
      title: "Unlock Item",
      icon: <LockOpen className="w-4 h-4 text-primary" />,
      description: `Enter the password to access "${itemName}"`,
      action: handleUnlock,
      actionLabel: "Unlock",
    },
    remove: {
      title: "Remove Lock",
      icon: <ShieldCheck className="w-4 h-4 text-destructive" />,
      description: `Enter the current password to remove the lock from "${itemName}"`,
      action: handleRemove,
      actionLabel: "Remove Lock",
    },
  }[mode];

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        if (!v) handleClose();
      }}
    >
      <DialogContent className="bg-card border-border max-w-sm w-full">
        <DialogHeader>
          <DialogTitle className="font-display flex items-center gap-2">
            {modeConfig.icon}
            {modeConfig.title}
          </DialogTitle>
        </DialogHeader>

        <div className="py-2 space-y-4">
          <p className="text-sm text-muted-foreground">
            {modeConfig.description}
          </p>

          <div className="space-y-3">
            <div>
              <label
                htmlFor="file-lock-pw"
                className="text-sm font-medium text-foreground mb-1.5 block"
              >
                {mode === "remove" ? "Current Password" : "Password"}
              </label>
              <Input
                id="file-lock-pw"
                type="password"
                value={pw}
                onChange={(e) => {
                  setPw(e.target.value);
                  setError("");
                }}
                placeholder={
                  mode === "unlock" ? "Enter password…" : "Choose a password…"
                }
                className="bg-background"
                autoComplete="new-password"
                data-ocid="filelock.password_input"
                onKeyDown={(e) => {
                  if (e.key === "Enter") modeConfig.action();
                }}
              />
            </div>

            {mode === "set" && (
              <div>
                <label
                  htmlFor="file-lock-confirm"
                  className="text-sm font-medium text-foreground mb-1.5 block"
                >
                  Confirm Password
                </label>
                <Input
                  id="file-lock-confirm"
                  type="password"
                  value={confirmPw}
                  onChange={(e) => {
                    setConfirmPw(e.target.value);
                    setError("");
                  }}
                  placeholder="Confirm password…"
                  className="bg-background"
                  autoComplete="new-password"
                  data-ocid="filelock.confirm_input"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSet();
                  }}
                />
              </div>
            )}

            {error && (
              <p
                className="text-xs text-destructive flex items-center gap-1.5"
                data-ocid="filelock.field_error"
              >
                <Lock className="w-3 h-3 shrink-0" />
                {error}
              </p>
            )}
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button
            variant="outline"
            onClick={handleClose}
            disabled={busy}
            data-ocid="filelock.cancel_button"
          >
            Cancel
          </Button>
          <Button
            onClick={modeConfig.action}
            disabled={busy || !pw.trim()}
            variant={mode === "remove" ? "destructive" : "default"}
            data-ocid="filelock.confirm_button"
          >
            {busy ? "Processing…" : modeConfig.actionLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ── Lock indicator chip ────────────────────────────────────────────────────────

export function LockBadge({ itemId }: { itemId: string }) {
  const locked = isItemLocked(itemId);
  const unlocked = isItemUnlockedForSession(itemId);
  if (!locked) return null;
  return (
    <span
      className="inline-flex items-center gap-0.5 text-[10px] px-1.5 py-0.5 rounded-full font-medium border"
      style={{
        background: unlocked
          ? "oklch(var(--primary)/0.1)"
          : "oklch(var(--destructive)/0.1)",
        borderColor: unlocked
          ? "oklch(var(--primary)/0.25)"
          : "oklch(var(--destructive)/0.25)",
        color: unlocked ? "oklch(var(--primary))" : "oklch(var(--destructive))",
      }}
      title={unlocked ? "Unlocked for this session" : "Password protected"}
    >
      {unlocked ? (
        <LockOpen className="w-2.5 h-2.5" />
      ) : (
        <Lock className="w-2.5 h-2.5" />
      )}
      {unlocked ? "Unlocked" : "Locked"}
    </span>
  );
}
