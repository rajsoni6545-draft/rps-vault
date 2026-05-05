// ─── Action History Drawer ───────────────────────────────────────────────────
// Slide-in right drawer showing last 20 vault actions with undo support.

import {
  BookOpen,
  Command,
  FileText,
  History,
  Navigation,
  RotateCcw,
  Settings,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback } from "react";
import type { ActionRecord } from "../hooks/useActionHistory";

interface ActionHistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  actions: ActionRecord[];
  onUndo: (id: string) => void;
  onClear: () => void;
}

function relativeTime(ts: number): string {
  const diffMs = Date.now() - ts;
  const diffSec = Math.floor(diffMs / 1000);
  if (diffSec < 10) return "just now";
  if (diffSec < 60) return `${diffSec}s ago`;
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} min ago`;
  const diffHr = Math.floor(diffMin / 60);
  return `${diffHr}h ago`;
}

const TYPE_ICONS: Record<ActionRecord["type"], React.ReactNode> = {
  navigate: <Navigation size={14} />,
  gesture: <BookOpen size={14} />,
  command: <Command size={14} />,
  undo: <RotateCcw size={14} />,
  file: <FileText size={14} />,
  setting: <Settings size={14} />,
};

const TYPE_COLORS: Record<ActionRecord["type"], string> = {
  navigate: "text-blue-400",
  gesture: "text-green-400",
  command: "text-purple-400",
  undo: "text-yellow-400",
  file: "text-cyan-400",
  setting: "text-zinc-400",
};

export function ActionHistoryDrawer({
  isOpen,
  onClose,
  actions,
  onUndo,
  onClear,
}: ActionHistoryDrawerProps) {
  const handleUndo = useCallback(
    (id: string) => {
      onUndo(id);
    },
    [onUndo],
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="history-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[9990] bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.aside
            key="history-drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="fixed right-0 top-0 h-full w-80 z-[9991] bg-zinc-900 border-l border-zinc-700/50 flex flex-col shadow-2xl"
            data-ocid="action_history.sheet"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-700/50 bg-zinc-900/95">
              <div className="flex items-center gap-2 text-zinc-100">
                <History size={18} className="text-green-400" />
                <span className="font-semibold text-sm">Action History</span>
              </div>
              <div className="flex items-center gap-2">
                {actions.length > 0 && (
                  <button
                    type="button"
                    onClick={onClear}
                    className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors px-2 py-1 rounded border border-zinc-700/50 hover:border-zinc-600"
                    data-ocid="action_history.clear_button"
                  >
                    Clear All
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="text-zinc-500 hover:text-zinc-200 transition-colors p-1 rounded"
                  aria-label="Close action history"
                  data-ocid="action_history.close_button"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Action list */}
            <div
              className="flex-1 overflow-y-auto py-2 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-zinc-700"
              data-ocid="action_history.list"
            >
              {actions.length === 0 ? (
                <div
                  className="flex flex-col items-center justify-center h-full text-center px-6"
                  data-ocid="action_history.empty_state"
                >
                  <History size={36} className="text-zinc-600 mb-3" />
                  <p className="text-zinc-500 text-sm">
                    No actions yet. Start using the vault!
                  </p>
                </div>
              ) : (
                <ul className="space-y-0.5 px-2">
                  {actions.map((action, i) => (
                    <motion.li
                      key={action.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.03 }}
                      className={`group flex items-start gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                        action.undone ? "opacity-40" : "hover:bg-zinc-800/60"
                      }`}
                      data-ocid={`action_history.item.${i + 1}`}
                    >
                      {/* Icon */}
                      <span
                        className={`mt-0.5 shrink-0 ${TYPE_COLORS[action.type]}`}
                      >
                        {TYPE_ICONS[action.type]}
                      </span>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <p
                          className={`text-xs font-medium truncate ${
                            action.undone
                              ? "line-through text-zinc-500"
                              : "text-zinc-200"
                          }`}
                        >
                          {action.label}
                        </p>
                        {action.detail && (
                          <p className="text-[10px] text-zinc-500 truncate mt-0.5">
                            {action.detail}
                          </p>
                        )}
                        <p className="text-[10px] text-zinc-600 mt-0.5">
                          {relativeTime(action.timestamp)}
                        </p>
                      </div>

                      {/* Undo button */}
                      {action.undoFn && !action.undone && (
                        <button
                          type="button"
                          onClick={() => handleUndo(action.id)}
                          className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity text-yellow-400 hover:text-yellow-300 p-1 rounded"
                          title="Undo this action"
                          aria-label={`Undo: ${action.label}`}
                          data-ocid={`action_history.undo_button.${i + 1}`}
                        >
                          <RotateCcw size={12} />
                        </button>
                      )}
                      {action.undone && (
                        <span className="shrink-0 text-[10px] text-yellow-500/60 italic">
                          undone
                        </span>
                      )}
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {actions.length > 0 && (
              <div className="px-4 py-2 border-t border-zinc-700/50 bg-zinc-900/95">
                <p className="text-[10px] text-zinc-600 text-center">
                  Showing last {Math.min(actions.length, 20)} actions
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

export default ActionHistoryDrawer;
