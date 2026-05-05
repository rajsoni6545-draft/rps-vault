/**
 * IdleAssistant — Floating assistant card that appears after 2 minutes of user inactivity.
 * Fully isolated: any internal error is caught and the component silently disappears.
 */

import { useRouter } from "@tanstack/react-router";
import { BarChart2, BookOpen, Clock, RotateCcw, Trophy, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

// ── Types ─────────────────────────────────────────────────────────────────────

interface QuickAction {
  label: string;
  route: string;
  icon: React.ReactNode;
}

// ── Helpers ───────────────────────────────────────────────────────────────────

const IDLE_MS = 2 * 60 * 1000; // 2 minutes
const DISMISS_COOLDOWN_MS = 5 * 60 * 1000; // 5 minutes

function getTimeOfDay(): "morning" | "afternoon" | "evening" | "night" {
  const h = new Date().getHours();
  if (h >= 6 && h < 12) return "morning";
  if (h >= 12 && h < 18) return "afternoon";
  if (h >= 18 && h < 24) return "evening";
  return "night";
}

const TIME_ACTIONS: Record<string, QuickAction[]> = {
  morning: [
    {
      label: "Start Revision",
      route: "/vault/study/revision",
      icon: <BookOpen size={14} />,
    },
    {
      label: "Study Planner",
      route: "/vault/study/planner",
      icon: <Clock size={14} />,
    },
    {
      label: "Check Daily Goals",
      route: "/vault/study/analytics",
      icon: <BarChart2 size={14} />,
    },
  ],
  afternoon: [
    {
      label: "Take a Quiz",
      route: "/vault/study/quiz",
      icon: <BookOpen size={14} />,
    },
    { label: "Review Notes", route: "/vault/notes", icon: <Clock size={14} /> },
    {
      label: "Upload Files",
      route: "/vault/files",
      icon: <BarChart2 size={14} />,
    },
  ],
  evening: [
    {
      label: "Quick Revision",
      route: "/vault/study/revision",
      icon: <RotateCcw size={14} />,
    },
    {
      label: "View Analytics",
      route: "/vault/study/analytics",
      icon: <BarChart2 size={14} />,
    },
    {
      label: "Check Leaderboard",
      route: "/vault/leaderboard",
      icon: <Trophy size={14} />,
    },
  ],
  night: [
    {
      label: "Review Bookmarks",
      route: "/vault/study/bookmarks",
      icon: <BookOpen size={14} />,
    },
    {
      label: "View Progress",
      route: "/vault/study/analytics",
      icon: <BarChart2 size={14} />,
    },
    { label: "Open Notes", route: "/vault/notes", icon: <Clock size={14} /> },
  ],
};

function getLastAction(): { label: string; route: string } | null {
  try {
    const raw = localStorage.getItem("rps-vault-last-action");
    if (!raw) return null;
    return JSON.parse(raw) as { label: string; route: string };
  } catch {
    return null;
  }
}

// ── Component ─────────────────────────────────────────────────────────────────

function IdleAssistantInner() {
  const [visible, setVisible] = useState(false);
  const [lastDismissed, setLastDismissed] = useState<number>(0);
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const router = useRouter();

  const timeOfDay = getTimeOfDay();
  const actions = TIME_ACTIONS[timeOfDay];
  const lastAction = getLastAction();

  const resetTimer = useCallback(() => {
    if (idleTimer.current) clearTimeout(idleTimer.current);
    // Don't set timer if within dismiss cooldown
    if (Date.now() - lastDismissed < DISMISS_COOLDOWN_MS) return;
    idleTimer.current = setTimeout(() => setVisible(true), IDLE_MS);
  }, [lastDismissed]);

  const dismiss = useCallback(() => {
    setVisible(false);
    setLastDismissed(Date.now());
  }, []);

  // Register idle listeners
  useEffect(() => {
    const events = ["mousemove", "touchstart", "keydown", "click"] as const;
    const onActivity = () => {
      setVisible(false);
      resetTimer();
    };
    for (const e of events)
      window.addEventListener(e, onActivity, { passive: true });
    resetTimer();
    return () => {
      for (const e of events) window.removeEventListener(e, onActivity);
      if (idleTimer.current) clearTimeout(idleTimer.current);
    };
  }, [resetTimer]);

  const navigate = useCallback(
    (route: string) => {
      try {
        router.history.push(route);
      } catch {
        // fallback
        window.location.hash = route;
      }
      dismiss();
    },
    [router, dismiss],
  );

  const contextEmoji: Record<string, string> = {
    morning: "🌅",
    afternoon: "☀️",
    evening: "🌆",
    night: "🌙",
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          data-ocid="idle_assistant.card"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed bottom-6 right-4 z-[9000] w-full max-w-[320px] rounded-2xl border border-amber-500/30 bg-zinc-800/95 backdrop-blur-xl shadow-2xl shadow-black/50"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 pt-4 pb-2">
            <span className="text-sm font-semibold text-zinc-100">
              {contextEmoji[timeOfDay]} Still there?
            </span>
            <button
              type="button"
              aria-label="Dismiss idle assistant"
              onClick={dismiss}
              data-ocid="idle_assistant.close_button"
              className="rounded-full p-1 text-zinc-400 hover:text-zinc-100 transition-colors"
            >
              <X size={14} />
            </button>
          </div>

          {/* Last action */}
          {lastAction && (
            <div className="mx-4 mb-2 rounded-lg bg-zinc-700/50 px-3 py-2 text-xs text-zinc-300">
              <span className="text-zinc-400">Last action: </span>
              <span className="font-medium text-zinc-200">
                {lastAction.label}
              </span>
              <button
                type="button"
                onClick={() => navigate(lastAction.route)}
                data-ocid="idle_assistant.resume_button"
                className="ml-2 text-green-400 hover:text-green-300 underline transition-colors"
              >
                resume?
              </button>
            </div>
          )}

          {/* Quick actions */}
          <div className="px-4 pb-3 space-y-1.5">
            <p className="text-[11px] text-zinc-500 mb-2 uppercase tracking-wider">
              Suggested for you
            </p>
            {actions.map((action) => (
              <button
                type="button"
                key={action.route}
                onClick={() => navigate(action.route)}
                data-ocid="idle_assistant.action_button"
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-zinc-200 bg-zinc-700/40 hover:bg-zinc-700/80 transition-colors text-left"
              >
                <span className="text-green-400">{action.icon}</span>
                {action.label}
              </button>
            ))}
          </div>

          {/* Footer */}
          <div className="border-t border-zinc-700/50 px-4 py-2 text-center text-[10px] text-zinc-500">
            tap anywhere to dismiss
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function IdleAssistant() {
  try {
    return <IdleAssistantInner />;
  } catch {
    return null;
  }
}
