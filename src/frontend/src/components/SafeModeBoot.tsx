/**
 * SafeModeBoot — Startup error detection dialog + Safe Mode badge.
 *
 * Usage in App.tsx or a top-level component:
 *   <SafeModeBoot />
 *
 * The dialog appears only once per session if 2+ startup errors are detected.
 * The badge shows in a fixed position when Safe Mode is active.
 * Isolated in SectionErrorBoundary so it can never crash the vault.
 */

import { SectionErrorBoundary } from "@/components/SectionErrorBoundary";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { detectStartupErrors, useSafeMode } from "@/hooks/useSafeMode";
import { AlertTriangle, Shield, ShieldOff } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

const OFFER_KEY = "rps-vault-safe-mode-offered";

function Inner() {
  const { isSafeMode, enterSafeMode, exitSafeMode } = useSafeMode();
  const [dialogOpen, setDialogOpen] = useState(false);
  const offerShownRef = useRef(false);

  const detectedErrors = useMemo(() => detectStartupErrors(), []);

  useEffect(() => {
    try {
      // Show dialog only once per session if 2+ errors found
      const alreadyOffered = sessionStorage.getItem(OFFER_KEY) === "true";
      if (
        !alreadyOffered &&
        detectedErrors.length >= 2 &&
        !offerShownRef.current
      ) {
        offerShownRef.current = true;
        sessionStorage.setItem(OFFER_KEY, "true");
        setDialogOpen(true);
      }
    } catch {
      // sessionStorage unavailable — silently skip
    }
  }, [detectedErrors]);

  const handleEnterSafeMode = () => {
    try {
      enterSafeMode();
      setDialogOpen(false);
    } catch {
      setDialogOpen(false);
    }
  };

  const handleContinueNormal = () => {
    setDialogOpen(false);
  };

  return (
    <>
      {/* Safe Mode Offer Dialog */}
      <Dialog
        open={dialogOpen}
        onOpenChange={(open) => !open && setDialogOpen(false)}
      >
        <DialogContent
          className="max-w-sm bg-card border-destructive/40"
          data-ocid="safe-mode.dialog"
        >
          <DialogHeader>
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-destructive" />
              <DialogTitle className="text-foreground font-display">
                Vault Issues Detected
              </DialogTitle>
            </div>
          </DialogHeader>

          <div className="flex flex-col gap-3">
            <p className="text-sm text-muted-foreground">
              The vault detected {detectedErrors.length} issue
              {detectedErrors.length !== 1 ? "s" : ""} on startup:
            </p>

            <ul className="flex flex-col gap-1.5">
              {detectedErrors.slice(0, 5).map((err) => (
                <li
                  key={`${err.key}-${err.reason}`}
                  className="flex items-start gap-2 text-xs bg-destructive/10 border border-destructive/20 rounded-md px-2.5 py-1.5"
                  data-ocid={`safe-mode.error.${err.key}`}
                >
                  <AlertTriangle className="w-3 h-3 text-destructive mt-0.5 shrink-0" />
                  <span className="text-foreground">
                    <span className="font-mono text-muted-foreground">
                      {err.key}
                    </span>
                    {" — "}
                    {err.reason}
                  </span>
                </li>
              ))}
            </ul>

            <div className="rounded-md bg-muted/30 border border-border p-3 text-xs text-muted-foreground">
              <strong className="text-foreground">Safe Mode</strong> disables
              advanced features (gesture system, challenge arena, idle
              assistant, animations) for this session only — helping stabilize
              the vault.
            </div>

            <div className="flex gap-2 pt-1">
              <Button
                onClick={handleEnterSafeMode}
                className="flex-1 gap-1.5"
                data-ocid="safe-mode.enter_button"
              >
                <Shield className="w-4 h-4" />
                Start in Safe Mode
              </Button>
              <Button
                variant="outline"
                onClick={handleContinueNormal}
                className="flex-1"
                data-ocid="safe-mode.continue_button"
              >
                Continue Normally
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Safe Mode Active Badge — fixed in header area */}
      {isSafeMode && (
        <div
          className="fixed top-3 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1.5 bg-destructive/90 text-destructive-foreground text-xs font-semibold px-3 py-1 rounded-full shadow-lg pointer-events-auto"
          data-ocid="safe-mode.badge"
        >
          <Shield className="w-3 h-3" />
          SAFE MODE
          <button
            type="button"
            onClick={exitSafeMode}
            className="ml-1 opacity-70 hover:opacity-100 transition-opacity"
            aria-label="Exit Safe Mode"
            data-ocid="safe-mode.exit_button"
          >
            <ShieldOff className="w-3 h-3" />
          </button>
        </div>
      )}
    </>
  );
}

export function SafeModeBoot() {
  return (
    <SectionErrorBoundary>
      <Inner />
    </SectionErrorBoundary>
  );
}
