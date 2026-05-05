// ─── Command Panel ───────────────────────────────────────────────────────────
// Modal shown when a gesture/shortcut is detected. Confirm, Cancel, or Back.

import {
  AlertCircle,
  BarChart2,
  BookOpen,
  ChevronLeft,
  Home,
  LayoutDashboard,
  Maximize,
  RotateCcw,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect } from "react";

// ─── Action map ──────────────────────────────────────────────────────────────

export interface GestureActionInfo {
  label: string;
  description: string;
  icon: React.ReactNode;
  handler: (navigate: (to: string) => void) => void;
}

export const GESTURE_ACTION_MAP: Record<string, GestureActionInfo> = {
  R: {
    label: "Open Revision",
    description:
      "Opens the Quick Revision timer. Start a study session to earn XP.",
    icon: <BookOpen size={20} />,
    handler: (nav) => nav("/vault/study/revision"),
  },
  Q: {
    label: "Start Quiz",
    description: "Launches the Memory Booster quiz to test your knowledge.",
    icon: <Zap size={20} />,
    handler: (nav) => nav("/vault/study/quiz"),
  },
  A: {
    label: "Open Analytics",
    description: "Opens your personal study analytics and performance charts.",
    icon: <BarChart2 size={20} />,
    handler: (nav) => nav("/vault/study/analytics"),
  },
  Circle: {
    label: "Open Dashboard",
    description: "Returns you to the main RPS Vault dashboard overview.",
    icon: <LayoutDashboard size={20} />,
    handler: (nav) => nav("/vault"),
  },
  SwipeRight: {
    label: "Focus Mode",
    description: "Toggles distraction-free Focus Mode for deep study.",
    icon: <Maximize size={20} />,
    handler: () => {
      try {
        window.dispatchEvent(new CustomEvent("rps-focus-mode-toggle"));
      } catch {
        // silently ignore
      }
    },
  },
  SwipeLeft: {
    label: "Go Back",
    description: "Navigates to the previous page in your history.",
    icon: <ChevronLeft size={20} />,
    handler: () => {
      try {
        window.history.back();
      } catch {
        // silently ignore
      }
    },
  },
  Undo: {
    label: "Undo",
    description: "Undoes the last tracked action in the vault.",
    icon: <RotateCcw size={20} />,
    handler: () => {
      try {
        window.dispatchEvent(new CustomEvent("rps-undo-last-action"));
      } catch {
        // silently ignore
      }
    },
  },
};

function getDefaultAction(gestureName: string): GestureActionInfo {
  return {
    label: gestureName,
    description: `Execute custom gesture action: "${gestureName}".`,
    icon: <Sparkles size={20} />,
    handler: () => {
      try {
        window.dispatchEvent(
          new CustomEvent("rps-custom-gesture", {
            detail: { name: gestureName },
          }),
        );
      } catch {
        // silently ignore
      }
    },
  };
}

// ─── Confidence helpers ───────────────────────────────────────────────────────

function confidenceColor(confidence: number): string {
  if (confidence >= 0.7) return "text-green-400";
  if (confidence >= 0.5) return "text-yellow-400";
  return "text-red-400";
}

function confidenceBg(confidence: number): string {
  if (confidence >= 0.7) return "bg-green-500";
  if (confidence >= 0.5) return "bg-yellow-500";
  return "bg-red-500";
}

// ─── Props ────────────────────────────────────────────────────────────────────

interface CommandPanelProps {
  isOpen: boolean;
  onClose: () => void;
  detectedGesture: string | null;
  confidence: number;
  onConfirm: (action: string) => void;
  onCancel: () => void;
  navigate?: (to: string) => void;
  undoInfo?: string | null;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function CommandPanel({
  isOpen,
  onClose,
  detectedGesture,
  confidence,
  onConfirm,
  onCancel,
  navigate,
  undoInfo,
}: CommandPanelProps) {
  const actionInfo = detectedGesture
    ? (GESTURE_ACTION_MAP[detectedGesture] ?? getDefaultAction(detectedGesture))
    : null;

  const handleConfirm = useCallback(() => {
    if (!actionInfo || !detectedGesture) return;
    try {
      const nav =
        navigate ??
        ((to: string) => {
          window.location.assign(to);
        });
      actionInfo.handler(nav);
      onConfirm(detectedGesture);
    } catch (err) {
      if (import.meta.env.DEV)
        console.warn("[CommandPanel] confirm error:", err);
    }
    onClose();
  }, [actionInfo, detectedGesture, navigate, onConfirm, onClose]);

  const handleCancel = useCallback(() => {
    onCancel();
    onClose();
  }, [onCancel, onClose]);

  // Keyboard: Enter = confirm, Escape = cancel
  useEffect(() => {
    if (!isOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Enter") {
        e.preventDefault();
        handleConfirm();
      } else if (e.key === "Escape") {
        e.preventDefault();
        handleCancel();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, handleConfirm, handleCancel]);

  return (
    <AnimatePresence>
      {isOpen && actionInfo && (
        <>
          {/* Backdrop */}
          <motion.div
            key="cmd-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-[9994] bg-black/60 backdrop-blur-sm"
            onClick={handleCancel}
          />

          {/* Panel */}
          <motion.div
            key="cmd-panel"
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ type: "spring", damping: 26, stiffness: 300 }}
            className="fixed inset-x-0 bottom-0 sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 z-[9995] w-full sm:max-w-md mx-auto"
            data-ocid="command_panel.dialog"
          >
            <div className="bg-zinc-900/98 backdrop-blur-xl border border-green-500/40 rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-700/50">
                <div className="flex items-center gap-2">
                  <motion.div
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{
                      duration: 1.2,
                      repeat: Number.POSITIVE_INFINITY,
                    }}
                    className="text-green-400"
                  >
                    <Zap size={18} />
                  </motion.div>
                  <span className="text-sm font-semibold text-zinc-300">
                    ⚡ Command Detected
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="text-zinc-500 hover:text-zinc-200 transition-colors p-1 rounded"
                  aria-label="Close command panel"
                  data-ocid="command_panel.close_button"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Action name */}
              <div className="px-5 pt-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-green-500/15 border border-green-500/30 flex items-center justify-center text-green-400">
                    {actionInfo.icon}
                  </div>
                  <div>
                    <p className="text-xl font-bold text-green-400 leading-tight">
                      {actionInfo.label}
                    </p>
                    {detectedGesture && (
                      <p className="text-xs text-zinc-500">
                        Gesture:{" "}
                        <span className="text-zinc-400 font-mono">
                          {detectedGesture}
                        </span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Preview card */}
                <div className="bg-zinc-800/60 border border-zinc-700/40 rounded-xl p-3 mb-4">
                  <div className="flex items-start gap-2">
                    <Home size={13} className="text-zinc-500 mt-0.5 shrink-0" />
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {actionInfo.description}
                    </p>
                  </div>
                </div>

                {/* Confidence */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs text-zinc-500">Confidence</span>
                    <span
                      className={`text-xs font-bold ${confidenceColor(confidence)}`}
                    >
                      {Math.round(confidence * 100)}%
                    </span>
                  </div>
                  <div className="h-1.5 bg-zinc-700/60 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${confidence * 100}%` }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                      className={`h-full rounded-full ${confidenceBg(confidence)}`}
                    />
                  </div>
                </div>

                {/* Low confidence warning */}
                {confidence < 0.5 && (
                  <div className="flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/30 rounded-lg px-3 py-2 mb-4">
                    <AlertCircle
                      size={13}
                      className="text-yellow-400 shrink-0"
                    />
                    <p className="text-xs text-yellow-400">
                      Low confidence — confirm only if this is the intended
                      action.
                    </p>
                  </div>
                )}

                {/* Undo note */}
                {undoInfo && (
                  <div className="text-xs text-zinc-500 mb-4 flex items-center gap-1">
                    <RotateCcw size={11} />
                    <span>
                      This will undo:{" "}
                      <span className="text-zinc-400">{undoInfo}</span>
                    </span>
                  </div>
                )}
              </div>

              {/* Buttons */}
              <div className="flex gap-2 px-5 pb-5">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="flex-1 py-2.5 text-sm rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border border-zinc-700/50 transition-colors font-medium"
                  data-ocid="command_panel.cancel_button"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => window.history.back()}
                  className="px-4 py-2.5 text-sm rounded-xl bg-zinc-800/60 hover:bg-zinc-700/60 text-zinc-400 border border-zinc-700/40 transition-colors"
                  data-ocid="command_panel.back_button"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={handleConfirm}
                  className="flex-1 py-2.5 text-sm rounded-xl bg-green-600 hover:bg-green-500 text-white font-bold transition-colors shadow-lg shadow-green-900/30"
                  data-ocid="command_panel.confirm_button"
                >
                  Confirm
                </button>
              </div>

              {/* Keyboard hint */}
              <p className="text-center text-[10px] text-zinc-600 pb-3">
                Press <kbd className="font-mono">Enter</kbd> to confirm or{" "}
                <kbd className="font-mono">Esc</kbd> to cancel
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default CommandPanel;
