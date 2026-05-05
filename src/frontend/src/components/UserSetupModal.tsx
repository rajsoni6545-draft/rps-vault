// ─── UserSetupModal ───────────────────────────────────────────────────────────
// Shown on first vault open if no rps-vault-current-user is set.
// Cannot be dismissed without entering a name.
// Wrapped in its own ErrorBoundary so any crash never blocks vault access.

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { Component, type ErrorInfo, type ReactNode, useState } from "react";
import { useUserIdentity } from "../hooks/useUserIdentity";

// ── Error boundary so a crash here never blocks the vault ────────────────────
class UserSetupErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }
  componentDidCatch(error: unknown, info: ErrorInfo) {
    if (import.meta.env.DEV)
      console.warn("[UserSetupModal] error (vault unaffected):", error, info);
  }
  render() {
    if (this.state.hasError) return null; // Silently fail — vault must load
    return this.props.children;
  }
}

// ── Inner modal content ───────────────────────────────────────────────────────
function UserSetupInner({ onDone }: { onDone: () => void }) {
  const { getAllUsers, registerUser } = useUserIdentity();
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const existingUsers = getAllUsers();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = name.trim();
    if (trimmed.length < 2) {
      setError("Name must be at least 2 characters.");
      return;
    }
    if (trimmed.length > 30) {
      setError("Name must be 30 characters or fewer.");
      return;
    }
    setError("");
    setSubmitting(true);

    try {
      registerUser(trimmed);
      onDone();
    } catch (err) {
      if (import.meta.env.DEV)
        console.warn("[UserSetupModal] submit error:", err);
      setError("Something went wrong. Please try again.");
      setSubmitting(false);
    }
  }

  function handlePickExisting(username: string) {
    try {
      registerUser(username); // no-op duplicate, just sets current
      onDone();
    } catch {
      // silently ignore
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="w-full max-w-sm mx-4"
    >
      {/* Glow backdrop */}
      <div
        className="rounded-2xl overflow-hidden"
        style={{
          background: "oklch(var(--card) / 0.95)",
          border: "1px solid oklch(var(--primary) / 0.25)",
          boxShadow:
            "0 0 60px oklch(var(--primary) / 0.15), 0 20px 60px oklch(0 0 0 / 0.5), inset 0 1px 0 oklch(var(--foreground) / 0.05)",
          backdropFilter: "blur(20px)",
        }}
      >
        {/* Title bar */}
        <div
          className="flex items-center gap-2 px-4 py-2.5 border-b"
          style={{
            background: "oklch(var(--muted) / 0.5)",
            borderColor: "oklch(var(--border) / 0.6)",
          }}
        >
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-destructive/50" />
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ background: "oklch(0.7 0.15 80 / 0.5)" }}
            />
            <span
              className="w-2.5 h-2.5 rounded-full bg-primary/60"
              style={{ boxShadow: "0 0 4px oklch(var(--primary) / 0.5)" }}
            />
          </div>
          <span className="text-[10px] font-mono text-muted-foreground/50 tracking-widest uppercase ml-auto">
            user.setup
          </span>
        </div>

        <div className="p-6">
          {/* Icon */}
          <div className="flex flex-col items-center mb-6">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
              style={{
                background: "oklch(var(--primary) / 0.12)",
                border: "1px solid oklch(var(--primary) / 0.3)",
                boxShadow: "0 0 24px oklch(var(--primary) / 0.2)",
              }}
            >
              <span className="text-2xl">🔐</span>
            </div>
            <h2 className="font-display text-xl font-bold text-foreground text-center">
              Welcome to RPS Vault!
            </h2>
            <p className="text-sm text-muted-foreground text-center mt-1.5 max-w-[240px]">
              Enter your name to start tracking your XP, streaks, and quiz
              progress.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label
                htmlFor="user-setup-name"
                className="text-xs font-semibold tracking-wider uppercase text-muted-foreground"
              >
                Your Name
              </Label>
              <Input
                id="user-setup-name"
                data-ocid="user-setup.input"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError("");
                }}
                placeholder="e.g. Rahul, Priya…"
                maxLength={30}
                autoFocus
                autoComplete="name"
                className={cn(
                  "font-mono text-sm bg-muted/30 border-input focus-visible:border-primary/60",
                  error &&
                    "border-destructive focus-visible:border-destructive",
                )}
              />
              {error && (
                <p
                  data-ocid="user-setup.field_error"
                  className="text-xs text-destructive mt-1"
                >
                  {error}
                </p>
              )}
            </div>

            <Button
              type="submit"
              data-ocid="user-setup.submit_button"
              disabled={!name.trim() || submitting}
              className="w-full font-semibold tracking-wide btn-glow"
            >
              {submitting ? "Setting up…" : "Enter Vault →"}
            </Button>
          </form>

          {/* Existing users picker */}
          {existingUsers.length > 0 && (
            <div className="mt-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex-1 h-px bg-border" />
                <span className="text-[11px] text-muted-foreground/60 font-mono uppercase tracking-wider">
                  or pick existing
                </span>
                <div className="flex-1 h-px bg-border" />
              </div>
              <div className="flex flex-wrap gap-2">
                {existingUsers.map((u) => (
                  <button
                    key={u.username}
                    type="button"
                    data-ocid="user-setup.existing_user"
                    onClick={() => handlePickExisting(u.username)}
                    className={cn(
                      "px-3 py-1.5 rounded-lg text-sm font-medium transition-smooth",
                      "bg-muted/50 border border-border text-foreground/80",
                      "hover:bg-primary/10 hover:border-primary/40 hover:text-primary",
                    )}
                  >
                    {u.username}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// ── Public component ──────────────────────────────────────────────────────────

interface UserSetupModalProps {
  onDone: () => void;
}

export function UserSetupModal({ onDone }: UserSetupModalProps) {
  return (
    <UserSetupErrorBoundary>
      <AnimatePresence>
        <motion.div
          key="user-setup-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[300] flex items-center justify-center"
          style={{
            background: "oklch(var(--background) / 0.88)",
            backdropFilter: "blur(12px)",
          }}
          // No onClick on the backdrop — modal cannot be dismissed
          aria-modal="true"
          aria-label="User setup"
        >
          {/* Radial glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 60% 50% at 50% 50%, oklch(var(--primary) / 0.07), transparent)",
            }}
          />
          <UserSetupInner onDone={onDone} />
        </motion.div>
      </AnimatePresence>
    </UserSetupErrorBoundary>
  );
}

// ── Hook for vault to determine if modal should show ─────────────────────────
// Reads localStorage synchronously in the initial state so there is NO flash
// to "Unknown User" — the correct value is available before the first render.

export function useNeedsUserSetup(): boolean {
  const [needed] = useState<boolean>(() => {
    try {
      const current = localStorage.getItem("rps-vault-current-user");
      return !current || current.trim() === "";
    } catch {
      return false; // Safe fallback — don't block vault
    }
  });

  return needed;
}
