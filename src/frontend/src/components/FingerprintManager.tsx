// ─── FingerprintManager ───────────────────────────────────────────────────────
// Settings panel section for managing WebAuthn biometric credentials.
// Wrapped in SectionErrorBoundary — any crash here is isolated.

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Fingerprint, ShieldOff, Trash2 } from "lucide-react";
import { Component, type ErrorInfo, type ReactNode, useState } from "react";
import type { StoredFingerprint } from "../hooks/useFingerprint";
import { useFingerprint } from "../hooks/useFingerprint";
import { useUserIdentity } from "../hooks/useUserIdentity";

// ── Error boundary ────────────────────────────────────────────────────────────
class SectionErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }
  componentDidCatch(error: unknown, info: ErrorInfo) {
    if (import.meta.env.DEV)
      console.warn(
        "[FingerprintManager] error (vault unaffected):",
        error,
        info,
      );
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="p-4 rounded-lg bg-muted/30 text-sm text-muted-foreground">
          Fingerprint manager unavailable.{" "}
          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
            className="underline underline-offset-2 hover:text-foreground transition-smooth"
          >
            Retry
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// ── Fingerprint row ───────────────────────────────────────────────────────────
function FingerprintRow({
  fp,
  index,
  onRemove,
}: {
  fp: StoredFingerprint;
  index: number;
  onRemove: (id: string) => void;
}) {
  const [removing, setRemoving] = useState(false);

  async function handleRemove() {
    setRemoving(true);
    try {
      onRemove(fp.credentialId);
    } finally {
      setRemoving(false);
    }
  }

  const date = (() => {
    try {
      return new Date(fp.registeredAt).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch {
      return fp.registeredAt;
    }
  })();

  return (
    <div
      data-ocid={`fingerprint.item.${index + 1}`}
      className={cn(
        "flex items-center gap-3 px-3 py-2.5 rounded-lg border border-border/60",
        "bg-muted/20 hover:bg-muted/40 transition-smooth",
      )}
    >
      <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
        <Fingerprint className="w-4 h-4 text-primary" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">
          {fp.username}
        </p>
        <p className="text-xs text-muted-foreground">Registered {date}</p>
      </div>
      <button
        type="button"
        data-ocid={`fingerprint.delete_button.${index + 1}`}
        onClick={handleRemove}
        disabled={removing}
        aria-label={`Remove fingerprint for ${fp.username}`}
        className={cn(
          "w-8 h-8 rounded-lg flex items-center justify-center transition-smooth",
          "text-muted-foreground hover:text-destructive hover:bg-destructive/10",
          removing && "opacity-40 pointer-events-none",
        )}
      >
        <Trash2 className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
function FingerprintManagerInner() {
  const { getCurrentUser } = useUserIdentity();
  const {
    isSupported,
    getRegisteredFingerprints,
    registerFingerprint,
    removeFingerprint,
  } = useFingerprint();

  const [fingerprints, setFingerprints] = useState<StoredFingerprint[]>(() =>
    getRegisteredFingerprints(),
  );
  const [registering, setRegistering] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const supported = isSupported();
  const currentUser = getCurrentUser();
  const remaining = 20 - fingerprints.length;

  function refresh() {
    setFingerprints(getRegisteredFingerprints());
  }

  function handleRemove(credentialId: string) {
    removeFingerprint(credentialId);
    refresh();
    setStatusMsg({ type: "success", text: "Fingerprint removed." });
    setTimeout(() => setStatusMsg(null), 3000);
  }

  async function handleRegister() {
    if (!currentUser) {
      setStatusMsg({ type: "error", text: "Set up your user profile first." });
      return;
    }
    if (fingerprints.length >= 20) {
      setStatusMsg({ type: "error", text: "Maximum 20 fingerprints reached." });
      return;
    }

    setRegistering(true);
    setStatusMsg(null);

    try {
      const result = await registerFingerprint(currentUser);
      if (result.success) {
        refresh();
        setStatusMsg({
          type: "success",
          text: "Fingerprint registered successfully!",
        });
      } else {
        setStatusMsg({
          type: "error",
          text: result.error ?? "Registration failed.",
        });
      }
    } catch (err) {
      if (import.meta.env.DEV)
        console.warn("[FingerprintManager] register:", err);
      setStatusMsg({
        type: "error",
        text: "Unexpected error. Please try again.",
      });
    } finally {
      setRegistering(false);
      setTimeout(() => setStatusMsg(null), 5000);
    }
  }

  if (!supported) {
    return (
      <div
        className="flex items-start gap-3 px-4 py-3 rounded-xl"
        style={{
          background: "oklch(var(--muted) / 0.4)",
          border: "1px solid oklch(var(--border) / 0.5)",
        }}
      >
        <ShieldOff className="w-5 h-5 text-muted-foreground mt-0.5 shrink-0" />
        <div>
          <p className="text-sm font-medium text-foreground">
            Biometrics Not Supported
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            Your browser or device does not support WebAuthn biometric
            authentication. Try Chrome or Safari on a device with a fingerprint
            sensor or Face ID.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header row */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
            <Fingerprint className="w-4 h-4 text-primary" />
            Fingerprints
            <Badge variant="secondary" className="text-xs font-mono">
              {fingerprints.length} / 20
            </Badge>
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            {remaining > 0
              ? `${remaining} slot${remaining !== 1 ? "s" : ""} remaining`
              : "Slots full"}
          </p>
        </div>
        <Button
          size="sm"
          data-ocid="fingerprint.register_button"
          onClick={handleRegister}
          disabled={registering || fingerprints.length >= 20}
          className="shrink-0"
        >
          {registering ? (
            <>
              <span className="w-3.5 h-3.5 rounded-full border-2 border-primary-foreground/40 border-t-primary-foreground animate-spin mr-1.5" />
              Scanning…
            </>
          ) : (
            <>
              <Fingerprint className="w-3.5 h-3.5 mr-1.5" />
              Register New
            </>
          )}
        </Button>
      </div>

      {/* Status message */}
      {statusMsg && (
        <div
          data-ocid={
            statusMsg.type === "success"
              ? "fingerprint.success_state"
              : "fingerprint.error_state"
          }
          className={cn(
            "px-3 py-2 rounded-lg text-xs font-medium",
            statusMsg.type === "success"
              ? "bg-primary/10 text-primary border border-primary/20"
              : "bg-destructive/10 text-destructive border border-destructive/20",
          )}
        >
          {statusMsg.text}
        </div>
      )}

      {/* Fingerprint list */}
      {fingerprints.length === 0 ? (
        <div
          data-ocid="fingerprint.empty_state"
          className="text-center py-6 rounded-xl border border-dashed border-border/50"
        >
          <Fingerprint className="w-8 h-8 text-muted-foreground/30 mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">
            No fingerprints registered.
          </p>
          <p className="text-xs text-muted-foreground/60 mt-0.5">
            Register one to enable biometric login.
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {fingerprints.map((fp, i) => (
            <FingerprintRow
              key={fp.credentialId}
              fp={fp}
              index={i}
              onRemove={handleRemove}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ── Public export ─────────────────────────────────────────────────────────────
export function FingerprintManager() {
  return (
    <SectionErrorBoundary>
      <FingerprintManagerInner />
    </SectionErrorBoundary>
  );
}
