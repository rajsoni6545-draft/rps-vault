import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Eye, EyeOff, Lock, ShieldAlert, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { FakeDefenseMode } from "./FakeDefenseMode";
import { SectionErrorBoundary } from "./SectionErrorBoundary";

const VAULT_PASSWORD = "rpstogoathai";
const ULTIMATE_RESET_PASSWORD = "filedelete100%rpsvault";

interface DeletePasswordModalProps {
  open: boolean;
  itemName: string;
  itemType?: "note" | "file";
  onConfirm: () => void;
  onCancel: () => void;
  /** Set true for the Settings → Security "Ultimate Reset" flow */
  ultimateReset?: boolean;
}

function DeletePasswordModalInner({
  open,
  itemName,
  itemType = "file",
  onConfirm,
  onCancel,
  ultimateReset = false,
}: DeletePasswordModalProps) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(false);
  const [wrongCount, setWrongCount] = useState(0);
  const [defenseActive, setDefenseActive] = useState(false);
  // Ultimate Reset confirmation step
  const [confirmStep, setConfirmStep] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Reset state when modal opens
  useEffect(() => {
    if (open) {
      setPassword("");
      setError(false);
      setShake(false);
      setShowPassword(false);
      setConfirmStep(false);
      setWrongCount(0);
      setDefenseActive(false);
      const t = setTimeout(() => inputRef.current?.focus(), 80);
      return () => clearTimeout(t);
    }
  }, [open]);

  // Close on Escape (unless defense is active)
  useEffect(() => {
    if (!open || defenseActive) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, onCancel, defenseActive]);

  const triggerWrongAttempt = () => {
    const next = wrongCount + 1;
    setWrongCount(next);
    setError(true);
    setShake(true);
    setTimeout(() => setShake(false), 500);
    setPassword("");
    if (next >= 3) {
      setDefenseActive(true);
    } else {
      inputRef.current?.focus();
    }
  };

  const handleSubmit = () => {
    if (defenseActive) return;

    const expectedPassword = ultimateReset
      ? ULTIMATE_RESET_PASSWORD
      : VAULT_PASSWORD;

    if (ultimateReset) {
      // First step: verify the special ultimate-reset password
      if (!confirmStep) {
        if (password === expectedPassword) {
          setError(false);
          setConfirmStep(true);
          setPassword("");
        } else {
          triggerWrongAttempt();
        }
        return;
      }
      // Second step (already in confirmStep) — YES confirmation triggers onConfirm
      // Buttons handle yes/no directly in the confirm step
      return;
    }

    // Normal delete flow
    if (password === expectedPassword) {
      setError(false);
      onConfirm();
    } else {
      triggerWrongAttempt();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSubmit();
  };

  const handleDefenseDismiss = () => {
    setDefenseActive(false);
    setWrongCount(0);
    setError(false);
    onCancel();
  };

  return (
    <>
      {/* Fake Defense Mode — visual only, no real tracking */}
      <FakeDefenseMode
        active={defenseActive}
        onDismiss={handleDefenseDismiss}
      />

      <AnimatePresence>
        {open && !defenseActive && (
          <motion.div
            key="delete-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{
              background: "oklch(0.08 0.015 250 / 0.85)",
              backdropFilter: "blur(8px)",
            }}
            onClick={onCancel}
            data-ocid="delete-password-modal"
          >
            {/* Card */}
            <motion.div
              key="delete-modal-card"
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
                x: shake ? [0, -10, 10, -8, 8, -4, 4, 0] : 0,
              }}
              exit={{ opacity: 0, scale: 0.92, y: 8 }}
              transition={
                shake
                  ? {
                      x: { duration: 0.5, ease: "easeInOut" },
                      scale: { duration: 0.2 },
                    }
                  : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
              }
              className="relative w-full max-w-sm rounded-2xl border border-border bg-card shadow-2xl"
              style={{
                boxShadow:
                  "0 0 0 1px oklch(0.26 0.02 250), 0 24px 64px oklch(0.08 0.015 250 / 0.6), 0 0 40px oklch(0.55 0.22 25 / 0.08)",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top accent line */}
              <div
                className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
                style={{
                  background:
                    "linear-gradient(90deg, oklch(0.55 0.22 25 / 0.7) 0%, oklch(0.55 0.22 25) 50%, oklch(0.55 0.22 25 / 0.7) 100%)",
                }}
              />

              <div className="p-6">
                {/* Wrong attempt warning badge */}
                {wrongCount > 0 && wrongCount < 3 && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-4 flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-mono"
                    style={{
                      background: "oklch(0.55 0.22 25 / 0.10)",
                      borderColor: "oklch(0.55 0.22 25 / 0.35)",
                      color: "oklch(0.70 0.22 25)",
                    }}
                    data-ocid="delete-password.attempt-warning"
                  >
                    <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                    {3 - wrongCount} attempt{3 - wrongCount !== 1 ? "s" : ""}{" "}
                    remaining before security lockout
                  </motion.div>
                )}

                {/* Header icon */}
                <div className="flex flex-col items-center gap-3 mb-5">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center border"
                    style={{
                      background: ultimateReset
                        ? "oklch(0.55 0.22 25 / 0.15)"
                        : "oklch(0.55 0.22 25 / 0.12)",
                      borderColor: "oklch(0.55 0.22 25 / 0.3)",
                      boxShadow: "0 0 20px oklch(0.55 0.22 25 / 0.15)",
                    }}
                  >
                    <ShieldAlert
                      className="w-6 h-6"
                      style={{ color: "oklch(0.65 0.22 25)" }}
                    />
                  </div>
                  <div className="text-center">
                    <h2 className="font-display text-lg font-bold text-foreground">
                      {ultimateReset ? "Ultimate Reset" : "Confirm Delete"}
                    </h2>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {ultimateReset
                        ? confirmStep
                          ? "This will permanently erase all vault data"
                          : "Enter the secure delete password to continue"
                        : `Enter vault password to delete this ${itemType}`}
                    </p>
                  </div>
                </div>

                {/* Item being deleted / reset target */}
                {!confirmStep && (
                  <div
                    className="flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 mb-5"
                    style={{
                      background: "oklch(0.55 0.22 25 / 0.06)",
                      borderColor: "oklch(0.55 0.22 25 / 0.2)",
                    }}
                  >
                    <Trash2
                      className="w-3.5 h-3.5 shrink-0"
                      style={{ color: "oklch(0.65 0.22 25)" }}
                    />
                    <span
                      className="text-sm font-medium truncate"
                      style={{ color: "oklch(0.78 0.12 25)" }}
                    >
                      {ultimateReset ? "All vault data & settings" : itemName}
                    </span>
                  </div>
                )}

                {/* Confirmation step for Ultimate Reset */}
                {ultimateReset && confirmStep ? (
                  <div className="space-y-4">
                    <div
                      className="rounded-xl border px-4 py-3 text-sm text-center space-y-1"
                      style={{
                        background: "oklch(0.55 0.22 25 / 0.08)",
                        borderColor: "oklch(0.55 0.22 25 / 0.3)",
                        color: "oklch(0.72 0.18 25)",
                      }}
                    >
                      <p className="font-semibold">⚠ This cannot be undone</p>
                      <p className="text-xs text-muted-foreground">
                        All files, notes, settings, and vault data will be
                        permanently deleted. Are you sure?
                      </p>
                    </div>
                    <div className="flex gap-2.5">
                      <Button
                        variant="outline"
                        className="flex-1"
                        onClick={onCancel}
                        data-ocid="ultimate-reset.no-button"
                      >
                        No, Cancel
                      </Button>
                      <Button
                        className="flex-1 font-semibold"
                        style={{
                          background: "oklch(0.45 0.2 25)",
                          color: "oklch(0.97 0.01 25)",
                          borderColor: "oklch(0.55 0.22 25 / 0.4)",
                        }}
                        onClick={onConfirm}
                        data-ocid="ultimate-reset.yes-button"
                      >
                        <Trash2 className="w-3.5 h-3.5 mr-1.5" />
                        Yes, Delete Everything
                      </Button>
                    </div>
                  </div>
                ) : (
                  <>
                    {/* Password input */}
                    <div className="space-y-1.5 mb-4">
                      <label
                        htmlFor="delete-password-input"
                        className="text-xs font-medium text-muted-foreground flex items-center gap-1.5"
                      >
                        <Lock className="w-3 h-3" />
                        {ultimateReset
                          ? "Secure Delete Password"
                          : "Vault Password"}
                      </label>
                      <div className="relative">
                        <Input
                          id="delete-password-input"
                          ref={inputRef}
                          type={showPassword ? "text" : "password"}
                          value={password}
                          onChange={(e) => {
                            setPassword(e.target.value);
                            if (error) setError(false);
                          }}
                          onKeyDown={handleKeyDown}
                          placeholder={
                            ultimateReset
                              ? "Enter secure delete password…"
                              : "Enter vault password…"
                          }
                          className="pr-10 bg-background"
                          style={
                            error
                              ? {
                                  borderColor: "oklch(0.55 0.22 25 / 0.7)",
                                  boxShadow:
                                    "0 0 0 2px oklch(0.55 0.22 25 / 0.18)",
                                }
                              : undefined
                          }
                          data-ocid="delete-password-input"
                          autoComplete="current-password"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((v) => !v)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                          aria-label={
                            showPassword ? "Hide password" : "Show password"
                          }
                          data-ocid="delete-password-toggle"
                        >
                          {showPassword ? (
                            <EyeOff className="w-3.5 h-3.5" />
                          ) : (
                            <Eye className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>

                      {/* Error message */}
                      <AnimatePresence>
                        {error && (
                          <motion.p
                            key="error-msg"
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.15 }}
                            className="text-xs font-medium flex items-center gap-1"
                            style={{ color: "oklch(0.65 0.22 25)" }}
                            data-ocid="delete-password-error"
                          >
                            <ShieldAlert className="w-3 h-3 shrink-0" />
                            Incorrect password.{" "}
                            {wrongCount < 3
                              ? `${3 - wrongCount} attempt${3 - wrongCount !== 1 ? "s" : ""} remaining.`
                              : ""}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2.5">
                      <Button
                        variant="outline"
                        className="flex-1"
                        onClick={onCancel}
                        data-ocid="delete-password-cancel-btn"
                      >
                        Cancel
                      </Button>
                      <Button
                        className="flex-1 font-semibold"
                        style={{
                          background: "oklch(0.45 0.2 25)",
                          color: "oklch(0.97 0.01 25)",
                          borderColor: "oklch(0.55 0.22 25 / 0.4)",
                        }}
                        onClick={handleSubmit}
                        disabled={!password}
                        data-ocid="delete-password-confirm-btn"
                      >
                        <Trash2 className="w-3.5 h-3.5 mr-1.5" />
                        {ultimateReset ? "Continue" : "Delete"}
                      </Button>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function DeletePasswordModal(props: DeletePasswordModalProps) {
  return (
    <SectionErrorBoundary>
      <DeletePasswordModalInner {...props} />
    </SectionErrorBoundary>
  );
}
