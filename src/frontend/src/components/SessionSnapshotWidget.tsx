/**
 * SessionSnapshotWidget — UI for Auto Session Snapshot feature.
 * Shows last saved time, manual Take Snapshot button, and restore toast.
 * Wrapped in SectionErrorBoundary — failure does not affect vault.
 */

import { Button } from "@/components/ui/button";
import { Camera, CheckCircle, Clock, X } from "lucide-react";
import { useState } from "react";
import { useSessionSnapshot } from "../hooks/useSessionSnapshot";
import { SectionErrorBoundary } from "./SectionErrorBoundary";

/** Read snapshot from localStorage once at module level to avoid useEffect deps issues */
function getInitialRestoreData(): { route: string; timestamp: number } | null {
  try {
    const raw = localStorage.getItem("rps-vault-session-snapshot");
    if (!raw) return null;
    const snap = JSON.parse(raw) as {
      route: string;
      timestamp: number;
    };
    // Only offer restore if snapshot is from a previous session (>30s ago)
    if (Date.now() - snap.timestamp > 30_000) return snap;
    return null;
  } catch {
    return null;
  }
}

function timeAgo(ts: number): string {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

interface RestoreToastProps {
  snapshot: { route: string; timestamp: number };
  onRestore: () => void;
  onDismiss: () => void;
}

function RestoreToast({ snapshot, onRestore, onDismiss }: RestoreToastProps) {
  return (
    <div
      className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-sm"
      data-ocid="snapshot.restore_toast"
    >
      <div className="bg-card border border-primary/30 rounded-xl shadow-2xl p-4 flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <Camera className="w-4 h-4 text-primary flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-foreground">
                Restore last session?
              </p>
              <p className="text-xs text-muted-foreground">
                Saved {timeAgo(snapshot.timestamp)} · {snapshot.route}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onDismiss}
            className="text-muted-foreground hover:text-foreground transition-colors flex-shrink-0"
            data-ocid="snapshot.dismiss_button"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="flex gap-2">
          <Button
            size="sm"
            className="flex-1"
            onClick={onRestore}
            data-ocid="snapshot.restore_confirm_button"
          >
            Yes, Restore
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="flex-1"
            onClick={onDismiss}
            data-ocid="snapshot.restore_cancel_button"
          >
            No Thanks
          </Button>
        </div>
      </div>
    </div>
  );
}

function SnapshotWidgetContent() {
  const { takeSnapshot, clearSnapshot, lastSnapshotTime } =
    useSessionSnapshot();

  // Read initial restore data once at component creation (not in useEffect)
  const [snapshotData] = useState<{ route: string; timestamp: number } | null>(
    () => getInitialRestoreData(),
  );
  const [showRestoreToast, setShowRestoreToast] = useState(
    () => snapshotData !== null,
  );
  const [justSaved, setJustSaved] = useState(false);

  const handleManualSnapshot = () => {
    try {
      takeSnapshot(null);
      setJustSaved(true);
      setTimeout(() => setJustSaved(false), 2000);
    } catch {
      // isolated
    }
  };

  const handleRestore = () => {
    try {
      if (
        snapshotData?.route &&
        snapshotData.route !== window.location.pathname
      ) {
        window.location.href = snapshotData.route;
      }
      setShowRestoreToast(false);
    } catch {
      setShowRestoreToast(false);
    }
  };

  const handleDismiss = () => {
    try {
      clearSnapshot();
      setShowRestoreToast(false);
    } catch {
      setShowRestoreToast(false);
    }
  };

  return (
    <>
      {/* Restore toast shown on vault load */}
      {showRestoreToast && snapshotData && (
        <RestoreToast
          snapshot={snapshotData}
          onRestore={handleRestore}
          onDismiss={handleDismiss}
        />
      )}

      {/* Compact inline widget */}
      <div className="flex items-center gap-2" data-ocid="snapshot.widget">
        {lastSnapshotTime && (
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {timeAgo(lastSnapshotTime)}
          </span>
        )}
        <Button
          variant="ghost"
          size="sm"
          className="h-7 px-2 text-xs gap-1"
          onClick={handleManualSnapshot}
          data-ocid="snapshot.take_button"
        >
          {justSaved ? (
            <>
              <CheckCircle className="w-3.5 h-3.5 text-green-500" />
              <span className="text-green-500">Saved!</span>
            </>
          ) : (
            <>
              <Camera className="w-3.5 h-3.5" />
              <span>Snapshot</span>
            </>
          )}
        </Button>
      </div>
    </>
  );
}

export function SessionSnapshotWidget() {
  return (
    <SectionErrorBoundary>
      <SnapshotWidgetContent />
    </SectionErrorBoundary>
  );
}
