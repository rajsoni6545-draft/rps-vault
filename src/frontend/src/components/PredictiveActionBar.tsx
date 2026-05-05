/**
 * PredictiveActionBar — Floating bottom-center suggestions bar.
 * Shows 2-3 predicted next actions based on current route + muscle memory.
 * Auto-hides after 6s. Isolated — never affects vault on error.
 */

import { cn } from "@/lib/utils";
import { useNavigate } from "@tanstack/react-router";
import {
  BarChart2,
  BookOpen,
  Bookmark,
  BrainCircuit,
  FileText,
  LayoutDashboard,
  Search,
  Trophy,
  Upload,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  Component,
  type ErrorInfo,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

// ── Error boundary ──────────────────────────────────────────────────────────

class PredictiveBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }
  componentDidCatch(err: unknown, info: ErrorInfo) {
    if (import.meta.env.DEV)
      console.warn(
        "[PredictiveActionBar] error (vault unaffected):",
        err,
        info,
      );
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

// ── Types ───────────────────────────────────────────────────────────────────

interface Suggestion {
  id: string;
  label: string;
  icon: ReactNode;
  action: "navigate" | "event";
  target: string;
}

interface MusclePair {
  fromRoute: string;
  action: string;
  timestamp: number;
}

// ── Constants ───────────────────────────────────────────────────────────────

const MUSCLE_KEY = "rps-vault-muscle-memory";
const MAX_MUSCLE = 100;

const ROUTE_SUGGESTIONS: Record<string, Suggestion[]> = {
  "/vault": [
    {
      id: "revision",
      label: "Start Revision",
      icon: <BookOpen className="w-3.5 h-3.5" />,
      action: "navigate",
      target: "/vault/study/revision",
    },
    {
      id: "files",
      label: "Open Files",
      icon: <FileText className="w-3.5 h-3.5" />,
      action: "navigate",
      target: "/vault/files",
    },
    {
      id: "analytics",
      label: "View Analytics",
      icon: <BarChart2 className="w-3.5 h-3.5" />,
      action: "navigate",
      target: "/vault/study/analytics",
    },
  ],
  "/vault/files": [
    {
      id: "upload",
      label: "Upload File",
      icon: <Upload className="w-3.5 h-3.5" />,
      action: "event",
      target: "vault:trigger-upload",
    },
    {
      id: "search",
      label: "Open Search",
      icon: <Search className="w-3.5 h-3.5" />,
      action: "navigate",
      target: "/vault/search",
    },
    {
      id: "dashboard",
      label: "Dashboard",
      icon: <LayoutDashboard className="w-3.5 h-3.5" />,
      action: "navigate",
      target: "/vault",
    },
  ],
  "/vault/notes": [
    {
      id: "search",
      label: "Search Notes",
      icon: <Search className="w-3.5 h-3.5" />,
      action: "navigate",
      target: "/vault/search",
    },
    {
      id: "bookmarks",
      label: "Bookmarks",
      icon: <Bookmark className="w-3.5 h-3.5" />,
      action: "navigate",
      target: "/vault/study/bookmarks",
    },
    {
      id: "revision",
      label: "Start Revision",
      icon: <BookOpen className="w-3.5 h-3.5" />,
      action: "navigate",
      target: "/vault/study/revision",
    },
  ],
  "/vault/study/revision": [
    {
      id: "analytics",
      label: "View Analytics",
      icon: <BarChart2 className="w-3.5 h-3.5" />,
      action: "navigate",
      target: "/vault/study/analytics",
    },
    {
      id: "quiz",
      label: "Start Quiz",
      icon: <BrainCircuit className="w-3.5 h-3.5" />,
      action: "navigate",
      target: "/vault/study/quiz",
    },
    {
      id: "leaderboard",
      label: "Leaderboard",
      icon: <Trophy className="w-3.5 h-3.5" />,
      action: "navigate",
      target: "/vault/leaderboard",
    },
  ],
  "/vault/study/quiz": [
    {
      id: "analytics",
      label: "View Analytics",
      icon: <BarChart2 className="w-3.5 h-3.5" />,
      action: "navigate",
      target: "/vault/study/analytics",
    },
    {
      id: "leaderboard",
      label: "Leaderboard",
      icon: <Trophy className="w-3.5 h-3.5" />,
      action: "navigate",
      target: "/vault/leaderboard",
    },
    {
      id: "revision",
      label: "Start Revision",
      icon: <BookOpen className="w-3.5 h-3.5" />,
      action: "navigate",
      target: "/vault/study/revision",
    },
  ],
  "/vault/study/analytics": [
    {
      id: "leaderboard",
      label: "Leaderboard",
      icon: <Trophy className="w-3.5 h-3.5" />,
      action: "navigate",
      target: "/vault/leaderboard",
    },
    {
      id: "revision",
      label: "Start Revision",
      icon: <BookOpen className="w-3.5 h-3.5" />,
      action: "navigate",
      target: "/vault/study/revision",
    },
    {
      id: "challenges",
      label: "View Challenges",
      icon: <Zap className="w-3.5 h-3.5" />,
      action: "event",
      target: "vault:toggle-challenges",
    },
  ],
};

const DEFAULT_SUGGESTIONS: Suggestion[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: <LayoutDashboard className="w-3.5 h-3.5" />,
    action: "navigate",
    target: "/vault",
  },
  {
    id: "revision",
    label: "Start Revision",
    icon: <BookOpen className="w-3.5 h-3.5" />,
    action: "navigate",
    target: "/vault/study/revision",
  },
  {
    id: "files",
    label: "Open Files",
    icon: <FileText className="w-3.5 h-3.5" />,
    action: "navigate",
    target: "/vault/files",
  },
];

// ── Muscle memory helpers ───────────────────────────────────────────────────

function loadMuscle(): MusclePair[] {
  try {
    const raw = localStorage.getItem(MUSCLE_KEY);
    return raw ? (JSON.parse(raw) as MusclePair[]) : [];
  } catch {
    return [];
  }
}

function recordMuscle(fromRoute: string, action: string) {
  try {
    const prev = loadMuscle();
    const next = [{ fromRoute, action, timestamp: Date.now() }, ...prev].slice(
      0,
      MAX_MUSCLE,
    );
    localStorage.setItem(MUSCLE_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
}

function rankSuggestions(route: string, base: Suggestion[]): Suggestion[] {
  try {
    const muscle = loadMuscle();
    const relevant = muscle.filter((m) => m.fromRoute === route);
    const freq: Record<string, number> = {};
    for (const m of relevant) {
      freq[m.action] = (freq[m.action] ?? 0) + 1;
    }
    return [...base].sort((a, b) => {
      const fa = freq[a.target] ?? 0;
      const fb = freq[b.target] ?? 0;
      return fb - fa;
    });
  } catch {
    return base;
  }
}

function getMuscleCount(route: string, target: string): number {
  try {
    const muscle = loadMuscle();
    return muscle.filter((m) => m.fromRoute === route && m.action === target)
      .length;
  } catch {
    return 0;
  }
}

// ── Inner component ─────────────────────────────────────────────────────────

function PredictiveActionBarInner() {
  const [visible, setVisible] = useState(false);
  const [currentRoute, setCurrentRoute] = useState("/vault");
  const [suggestions, setSuggestions] =
    useState<Suggestion[]>(DEFAULT_SUGGESTIONS);
  const navigate = useNavigate();
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scheduleHide = useCallback(() => {
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => setVisible(false), 6000);
  }, []);

  // Detect route changes via history
  useEffect(() => {
    const updateRoute = () => {
      try {
        const path = window.location.pathname;
        setCurrentRoute(path);
        const base = ROUTE_SUGGESTIONS[path] ?? DEFAULT_SUGGESTIONS;
        const ranked = rankSuggestions(path, base);
        setSuggestions(ranked);
        setVisible(true);
        scheduleHide();
      } catch {
        // ignore
      }
    };

    // Initial
    updateRoute();

    // Listen for navigation
    window.addEventListener("popstate", updateRoute);
    // Also intercept pushState/replaceState
    const origPush = history.pushState.bind(history);
    const origReplace = history.replaceState.bind(history);
    history.pushState = (...args) => {
      origPush(...args);
      setTimeout(updateRoute, 50);
    };
    history.replaceState = (...args) => {
      origReplace(...args);
      setTimeout(updateRoute, 50);
    };

    return () => {
      window.removeEventListener("popstate", updateRoute);
      history.pushState = origPush;
      history.replaceState = origReplace;
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, [scheduleHide]);

  const handleSuggestion = useCallback(
    (s: Suggestion) => {
      try {
        recordMuscle(currentRoute, s.target);
        setVisible(false);
        if (s.action === "navigate") {
          navigate({ to: s.target as Parameters<typeof navigate>[0]["to"] });
        } else {
          window.dispatchEvent(new CustomEvent(s.target));
        }
      } catch {
        // ignore
      }
    },
    [currentRoute, navigate],
  );

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
          className="fixed bottom-[5.5rem] left-1/2 -translate-x-1/2 z-[44] flex items-center gap-1.5 px-2 py-1.5 rounded-full bg-zinc-800/90 backdrop-blur-md border border-zinc-600/50 shadow-xl"
          data-ocid="predictive-bar.container"
          onMouseEnter={() => {
            if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
          }}
          onMouseLeave={scheduleHide}
        >
          {suggestions.slice(0, 3).map((s) => {
            const count = getMuscleCount(currentRoute, s.target);
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => handleSuggestion(s)}
                data-ocid={`predictive-bar.suggestion.${s.id}`}
                aria-label={s.label}
                title={count > 5 ? `${s.label} (used ${count}×)` : s.label}
                className={cn(
                  "flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-medium transition-colors",
                  "text-zinc-300 hover:bg-zinc-700/60 hover:text-zinc-100",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500/50",
                )}
              >
                <span className="text-zinc-500">{s.icon}</span>
                <span>{s.label}</span>
                {count > 5 && (
                  <span className="text-[9px] text-green-400 font-bold">
                    {count}×
                  </span>
                )}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setVisible(false)}
            className="ml-0.5 w-5 h-5 rounded-full flex items-center justify-center text-zinc-600 hover:text-zinc-400 transition-colors shrink-0"
            aria-label="Dismiss suggestions"
          >
            ×
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ── Public export ───────────────────────────────────────────────────────────

export function PredictiveActionBar() {
  return (
    <PredictiveBoundary>
      <PredictiveActionBarInner />
    </PredictiveBoundary>
  );
}
