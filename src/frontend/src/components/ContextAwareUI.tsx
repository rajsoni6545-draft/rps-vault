/**
 * ContextAwareUI — adapts suggestions based on time of day and learned usage patterns.
 *
 * Exports:
 * - useContextAwareUI() hook → time context, suggestions, frequent features
 * - ContextAwareUI component → small floating badge with action popover
 *
 * Fully isolated: errors fall back to null / empty state.
 */

import { useRouter } from "@tanstack/react-router";
import {
  BarChart2,
  BookOpen,
  Bookmark,
  Clock,
  Search,
  Trophy,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

// ── Types ─────────────────────────────────────────────────────────────────────

export type TimeContext = "morning" | "afternoon" | "evening" | "night";

export interface SuggestedAction {
  label: string;
  route: string;
  icon: string;
}

export interface FrequentFeature {
  feature: string;
  count: number;
}

export interface ContextAwareUIData {
  timeContext: TimeContext;
  contextLabel: string;
  suggestedActions: SuggestedAction[];
  frequentFeatures: FrequentFeature[];
  contextAccentColor: string;
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function getTimeContext(): TimeContext {
  const h = new Date().getHours();
  if (h >= 6 && h < 12) return "morning";
  if (h >= 12 && h < 18) return "afternoon";
  if (h >= 18 && h < 22) return "evening";
  return "night";
}

const CONTEXT_META: Record<
  TimeContext,
  { label: string; emoji: string; accentColor: string }
> = {
  morning: {
    label: "Morning Study Mode",
    emoji: "🌅",
    accentColor: "text-amber-400",
  },
  afternoon: {
    label: "Afternoon Review",
    emoji: "☀️",
    accentColor: "text-yellow-400",
  },
  evening: {
    label: "Evening Wind-Down",
    emoji: "🌆",
    accentColor: "text-orange-400",
  },
  night: {
    label: "Night Owl Mode",
    emoji: "🌙",
    accentColor: "text-indigo-400",
  },
};

const CONTEXT_ACTIONS: Record<TimeContext, SuggestedAction[]> = {
  morning: [
    { label: "Start Revision", route: "/vault/study/revision", icon: "📖" },
    { label: "Study Planner", route: "/vault/study/planner", icon: "📅" },
    { label: "Check Analytics", route: "/vault/study/analytics", icon: "📊" },
  ],
  afternoon: [
    { label: "Take a Quiz", route: "/vault/study/quiz", icon: "🧠" },
    { label: "Review Notes", route: "/vault/notes", icon: "📝" },
    { label: "View Files", route: "/vault/files", icon: "📂" },
  ],
  evening: [
    { label: "Review Bookmarks", route: "/vault/study/bookmarks", icon: "🔖" },
    { label: "Quick Revision", route: "/vault/study/revision", icon: "⚡" },
    { label: "Check Leaderboard", route: "/vault/leaderboard", icon: "🏆" },
  ],
  night: [
    { label: "View Bookmarks", route: "/vault/study/bookmarks", icon: "🔖" },
    { label: "View Progress", route: "/vault/study/analytics", icon: "📊" },
    { label: "Open Notes", route: "/vault/notes", icon: "📝" },
  ],
};

interface MuscleMemoEntry {
  action: string;
  route: string;
  count: number;
  lastUsed: number;
}

function getFrequentFeatures(): FrequentFeature[] {
  try {
    const raw = localStorage.getItem("rps-vault-muscle-memory");
    if (!raw) return [];
    const data = JSON.parse(raw) as MuscleMemoEntry[];
    const week = Date.now() - 7 * 24 * 60 * 60 * 1000;
    return data
      .filter((d) => d.lastUsed > week)
      .sort((a, b) => b.count - a.count)
      .slice(0, 3)
      .map((d) => ({ feature: d.action, count: d.count }));
  } catch {
    return [];
  }
}

// ── Hook ──────────────────────────────────────────────────────────────────────

export function useContextAwareUI(): ContextAwareUIData {
  const [timeContext] = useState<TimeContext>(getTimeContext);
  const [frequentFeatures] = useState<FrequentFeature[]>(getFrequentFeatures);

  const meta = CONTEXT_META[timeContext];
  const baseSuggestions = CONTEXT_ACTIONS[timeContext];

  // Boost frequent features into suggestions (deduplicated)
  const boostedRoutes = new Set(baseSuggestions.map((a) => a.route));
  const boostedActions: SuggestedAction[] = [...baseSuggestions];
  for (const feat of frequentFeatures) {
    const route = feat.feature;
    if (!boostedRoutes.has(route)) {
      boostedActions.unshift({ label: feat.feature, route, icon: "⭐" });
      boostedRoutes.add(route);
    }
    if (boostedActions.length >= 5) break;
  }

  return {
    timeContext,
    contextLabel: `${meta.emoji} ${meta.label}`,
    suggestedActions: boostedActions.slice(0, 5),
    frequentFeatures,
    contextAccentColor: meta.accentColor,
  };
}

// ── Icons map (for rendering) ─────────────────────────────────────────────────

const LucideIcons: Record<string, React.ReactNode> = {
  revision: <BookOpen size={14} />,
  analytics: <BarChart2 size={14} />,
  leaderboard: <Trophy size={14} />,
  planner: <Clock size={14} />,
  search: <Search size={14} />,
  bookmarks: <Bookmark size={14} />,
};

function routeIcon(route: string): React.ReactNode {
  const key = Object.keys(LucideIcons).find((k) => route.includes(k));
  return key ? LucideIcons[key] : <BookOpen size={14} />;
}

// ── Component ─────────────────────────────────────────────────────────────────

function ContextAwareUIInner() {
  const { contextLabel, suggestedActions, contextAccentColor } =
    useContextAwareUI();
  const [dismissed, setDismissed] = useState(() => {
    try {
      return localStorage.getItem("rps-context-badge-dismissed") === "1";
    } catch {
      return false;
    }
  });
  const [open, setOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const dismiss = useCallback(() => {
    setDismissed(true);
    try {
      localStorage.setItem("rps-context-badge-dismissed", "1");
    } catch {
      // ignore
    }
  }, []);

  const navigate = useCallback(
    (route: string) => {
      try {
        router.history.push(route);
      } catch {
        window.location.hash = route;
      }
      setOpen(false);
    },
    [router],
  );

  // Close popover on outside click
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  if (dismissed) return null;

  return (
    <div
      ref={popoverRef}
      className="fixed top-16 left-3 z-[8000]"
      data-ocid="context_aware_ui.badge"
    >
      {/* Badge chip */}
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          data-ocid="context_aware_ui.toggle_button"
          className={`flex items-center gap-1.5 rounded-full border border-zinc-700/50 bg-zinc-800/80 backdrop-blur px-2.5 py-1 text-xs font-medium ${contextAccentColor} hover:bg-zinc-700/80 transition-colors shadow-lg`}
        >
          {contextLabel}
        </button>
        <button
          type="button"
          aria-label="Dismiss context badge"
          onClick={dismiss}
          data-ocid="context_aware_ui.close_button"
          className="rounded-full p-0.5 text-zinc-500 hover:text-zinc-200 transition-colors"
        >
          <X size={12} />
        </button>
      </div>

      {/* Suggestions popover */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            data-ocid="context_aware_ui.popover"
            className="mt-2 w-52 rounded-xl border border-zinc-700/60 bg-zinc-800/95 backdrop-blur-xl shadow-xl py-2"
          >
            <p className="px-3 pb-1 text-[10px] uppercase tracking-wider text-zinc-500">
              Suggested actions
            </p>
            {suggestedActions.map((action) => (
              <button
                type="button"
                key={action.route}
                onClick={() => navigate(action.route)}
                data-ocid="context_aware_ui.action_button"
                className="flex w-full items-center gap-2 px-3 py-2 text-sm text-zinc-200 hover:bg-zinc-700/50 transition-colors"
              >
                <span className={`${contextAccentColor}`}>
                  {routeIcon(action.route)}
                </span>
                <span>{action.label}</span>
                <span className="ml-auto text-base">{action.icon}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ContextAwareUI() {
  try {
    return <ContextAwareUIInner />;
  } catch {
    return null;
  }
}
