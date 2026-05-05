import { j as jsxRuntimeExports, r as reactExports, a as useNavigate, A as AnimatePresence, m as motion, d as cn, aO as LayoutDashboard, av as BookOpen, F as FileText, aM as Trophy, Z as Zap, aP as ChartNoAxesColumn, aQ as BrainCircuit, G as Search, aq as Bookmark, U as Upload } from "./index-DejwtqRQ.js";
class PredictiveBoundary extends reactExports.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(err, info) {
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}
const MUSCLE_KEY = "rps-vault-muscle-memory";
const MAX_MUSCLE = 100;
const ROUTE_SUGGESTIONS = {
  "/vault": [
    {
      id: "revision",
      label: "Start Revision",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-3.5 h-3.5" }),
      action: "navigate",
      target: "/vault/study/revision"
    },
    {
      id: "files",
      label: "Open Files",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-3.5 h-3.5" }),
      action: "navigate",
      target: "/vault/files"
    },
    {
      id: "analytics",
      label: "View Analytics",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartNoAxesColumn, { className: "w-3.5 h-3.5" }),
      action: "navigate",
      target: "/vault/study/analytics"
    }
  ],
  "/vault/files": [
    {
      id: "upload",
      label: "Upload File",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-3.5 h-3.5" }),
      action: "event",
      target: "vault:trigger-upload"
    },
    {
      id: "search",
      label: "Open Search",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-3.5 h-3.5" }),
      action: "navigate",
      target: "/vault/search"
    },
    {
      id: "dashboard",
      label: "Dashboard",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutDashboard, { className: "w-3.5 h-3.5" }),
      action: "navigate",
      target: "/vault"
    }
  ],
  "/vault/notes": [
    {
      id: "search",
      label: "Search Notes",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-3.5 h-3.5" }),
      action: "navigate",
      target: "/vault/search"
    },
    {
      id: "bookmarks",
      label: "Bookmarks",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Bookmark, { className: "w-3.5 h-3.5" }),
      action: "navigate",
      target: "/vault/study/bookmarks"
    },
    {
      id: "revision",
      label: "Start Revision",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-3.5 h-3.5" }),
      action: "navigate",
      target: "/vault/study/revision"
    }
  ],
  "/vault/study/revision": [
    {
      id: "analytics",
      label: "View Analytics",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartNoAxesColumn, { className: "w-3.5 h-3.5" }),
      action: "navigate",
      target: "/vault/study/analytics"
    },
    {
      id: "quiz",
      label: "Start Quiz",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BrainCircuit, { className: "w-3.5 h-3.5" }),
      action: "navigate",
      target: "/vault/study/quiz"
    },
    {
      id: "leaderboard",
      label: "Leaderboard",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-3.5 h-3.5" }),
      action: "navigate",
      target: "/vault/leaderboard"
    }
  ],
  "/vault/study/quiz": [
    {
      id: "analytics",
      label: "View Analytics",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartNoAxesColumn, { className: "w-3.5 h-3.5" }),
      action: "navigate",
      target: "/vault/study/analytics"
    },
    {
      id: "leaderboard",
      label: "Leaderboard",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-3.5 h-3.5" }),
      action: "navigate",
      target: "/vault/leaderboard"
    },
    {
      id: "revision",
      label: "Start Revision",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-3.5 h-3.5" }),
      action: "navigate",
      target: "/vault/study/revision"
    }
  ],
  "/vault/study/analytics": [
    {
      id: "leaderboard",
      label: "Leaderboard",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-3.5 h-3.5" }),
      action: "navigate",
      target: "/vault/leaderboard"
    },
    {
      id: "revision",
      label: "Start Revision",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-3.5 h-3.5" }),
      action: "navigate",
      target: "/vault/study/revision"
    },
    {
      id: "challenges",
      label: "View Challenges",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-3.5 h-3.5" }),
      action: "event",
      target: "vault:toggle-challenges"
    }
  ]
};
const DEFAULT_SUGGESTIONS = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutDashboard, { className: "w-3.5 h-3.5" }),
    action: "navigate",
    target: "/vault"
  },
  {
    id: "revision",
    label: "Start Revision",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-3.5 h-3.5" }),
    action: "navigate",
    target: "/vault/study/revision"
  },
  {
    id: "files",
    label: "Open Files",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-3.5 h-3.5" }),
    action: "navigate",
    target: "/vault/files"
  }
];
function loadMuscle() {
  try {
    const raw = localStorage.getItem(MUSCLE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}
function recordMuscle(fromRoute, action) {
  try {
    const prev = loadMuscle();
    const next = [{ fromRoute, action, timestamp: Date.now() }, ...prev].slice(
      0,
      MAX_MUSCLE
    );
    localStorage.setItem(MUSCLE_KEY, JSON.stringify(next));
  } catch {
  }
}
function rankSuggestions(route, base) {
  try {
    const muscle = loadMuscle();
    const relevant = muscle.filter((m) => m.fromRoute === route);
    const freq = {};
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
function getMuscleCount(route, target) {
  try {
    const muscle = loadMuscle();
    return muscle.filter((m) => m.fromRoute === route && m.action === target).length;
  } catch {
    return 0;
  }
}
function PredictiveActionBarInner() {
  const [visible, setVisible] = reactExports.useState(false);
  const [currentRoute, setCurrentRoute] = reactExports.useState("/vault");
  const [suggestions, setSuggestions] = reactExports.useState(DEFAULT_SUGGESTIONS);
  const navigate = useNavigate();
  const hideTimerRef = reactExports.useRef(null);
  const scheduleHide = reactExports.useCallback(() => {
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => setVisible(false), 6e3);
  }, []);
  reactExports.useEffect(() => {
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
      }
    };
    updateRoute();
    window.addEventListener("popstate", updateRoute);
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
  const handleSuggestion = reactExports.useCallback(
    (s) => {
      try {
        recordMuscle(currentRoute, s.target);
        setVisible(false);
        if (s.action === "navigate") {
          navigate({ to: s.target });
        } else {
          window.dispatchEvent(new CustomEvent(s.target));
        }
      } catch {
      }
    },
    [currentRoute, navigate]
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: visible && /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: 10 },
      transition: { type: "spring", stiffness: 380, damping: 30 },
      className: "fixed bottom-[5.5rem] left-1/2 -translate-x-1/2 z-[44] flex items-center gap-1.5 px-2 py-1.5 rounded-full bg-zinc-800/90 backdrop-blur-md border border-zinc-600/50 shadow-xl",
      "data-ocid": "predictive-bar.container",
      onMouseEnter: () => {
        if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
      },
      onMouseLeave: scheduleHide,
      children: [
        suggestions.slice(0, 3).map((s) => {
          const count = getMuscleCount(currentRoute, s.target);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => handleSuggestion(s),
              "data-ocid": `predictive-bar.suggestion.${s.id}`,
              "aria-label": s.label,
              title: count > 5 ? `${s.label} (used ${count}×)` : s.label,
              className: cn(
                "flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-medium transition-colors",
                "text-zinc-300 hover:bg-zinc-700/60 hover:text-zinc-100",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500/50"
              ),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-zinc-500", children: s.icon }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: s.label }),
                count > 5 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[9px] text-green-400 font-bold", children: [
                  count,
                  "×"
                ] })
              ]
            },
            s.id
          );
        }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setVisible(false),
            className: "ml-0.5 w-5 h-5 rounded-full flex items-center justify-center text-zinc-600 hover:text-zinc-400 transition-colors shrink-0",
            "aria-label": "Dismiss suggestions",
            children: "×"
          }
        )
      ]
    }
  ) });
}
function PredictiveActionBar() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(PredictiveBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(PredictiveActionBarInner, {}) });
}
export {
  PredictiveActionBar
};
