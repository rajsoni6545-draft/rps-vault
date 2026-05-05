import { j as jsxRuntimeExports, r as reactExports, aR as useRouter, X, A as AnimatePresence, m as motion, av as BookOpen, aq as Bookmark, G as Search, aM as Trophy, aP as ChartNoAxesColumn } from "./index-DejwtqRQ.js";
import { C as Clock } from "./clock-BLJTdzBc.js";
function getTimeContext() {
  const h = (/* @__PURE__ */ new Date()).getHours();
  if (h >= 6 && h < 12) return "morning";
  if (h >= 12 && h < 18) return "afternoon";
  if (h >= 18 && h < 22) return "evening";
  return "night";
}
const CONTEXT_META = {
  morning: {
    label: "Morning Study Mode",
    emoji: "🌅",
    accentColor: "text-amber-400"
  },
  afternoon: {
    label: "Afternoon Review",
    emoji: "☀️",
    accentColor: "text-yellow-400"
  },
  evening: {
    label: "Evening Wind-Down",
    emoji: "🌆",
    accentColor: "text-orange-400"
  },
  night: {
    label: "Night Owl Mode",
    emoji: "🌙",
    accentColor: "text-indigo-400"
  }
};
const CONTEXT_ACTIONS = {
  morning: [
    { label: "Start Revision", route: "/vault/study/revision", icon: "📖" },
    { label: "Study Planner", route: "/vault/study/planner", icon: "📅" },
    { label: "Check Analytics", route: "/vault/study/analytics", icon: "📊" }
  ],
  afternoon: [
    { label: "Take a Quiz", route: "/vault/study/quiz", icon: "🧠" },
    { label: "Review Notes", route: "/vault/notes", icon: "📝" },
    { label: "View Files", route: "/vault/files", icon: "📂" }
  ],
  evening: [
    { label: "Review Bookmarks", route: "/vault/study/bookmarks", icon: "🔖" },
    { label: "Quick Revision", route: "/vault/study/revision", icon: "⚡" },
    { label: "Check Leaderboard", route: "/vault/leaderboard", icon: "🏆" }
  ],
  night: [
    { label: "View Bookmarks", route: "/vault/study/bookmarks", icon: "🔖" },
    { label: "View Progress", route: "/vault/study/analytics", icon: "📊" },
    { label: "Open Notes", route: "/vault/notes", icon: "📝" }
  ]
};
function getFrequentFeatures() {
  try {
    const raw = localStorage.getItem("rps-vault-muscle-memory");
    if (!raw) return [];
    const data = JSON.parse(raw);
    const week = Date.now() - 7 * 24 * 60 * 60 * 1e3;
    return data.filter((d) => d.lastUsed > week).sort((a, b) => b.count - a.count).slice(0, 3).map((d) => ({ feature: d.action, count: d.count }));
  } catch {
    return [];
  }
}
function useContextAwareUI() {
  const [timeContext] = reactExports.useState(getTimeContext);
  const [frequentFeatures] = reactExports.useState(getFrequentFeatures);
  const meta = CONTEXT_META[timeContext];
  const baseSuggestions = CONTEXT_ACTIONS[timeContext];
  const boostedRoutes = new Set(baseSuggestions.map((a) => a.route));
  const boostedActions = [...baseSuggestions];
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
    contextAccentColor: meta.accentColor
  };
}
const LucideIcons = {
  revision: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { size: 14 }),
  analytics: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartNoAxesColumn, { size: 14 }),
  leaderboard: /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { size: 14 }),
  planner: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 14 }),
  search: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { size: 14 }),
  bookmarks: /* @__PURE__ */ jsxRuntimeExports.jsx(Bookmark, { size: 14 })
};
function routeIcon(route) {
  const key = Object.keys(LucideIcons).find((k) => route.includes(k));
  return key ? LucideIcons[key] : /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { size: 14 });
}
function ContextAwareUIInner() {
  const { contextLabel, suggestedActions, contextAccentColor } = useContextAwareUI();
  const [dismissed, setDismissed] = reactExports.useState(() => {
    try {
      return localStorage.getItem("rps-context-badge-dismissed") === "1";
    } catch {
      return false;
    }
  });
  const [open, setOpen] = reactExports.useState(false);
  const popoverRef = reactExports.useRef(null);
  const router = useRouter();
  const dismiss = reactExports.useCallback(() => {
    setDismissed(true);
    try {
      localStorage.setItem("rps-context-badge-dismissed", "1");
    } catch {
    }
  }, []);
  const navigate = reactExports.useCallback(
    (route) => {
      try {
        router.history.push(route);
      } catch {
        window.location.hash = route;
      }
      setOpen(false);
    },
    [router]
  );
  reactExports.useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);
  if (dismissed) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      ref: popoverRef,
      className: "fixed top-16 left-3 z-[8000]",
      "data-ocid": "context_aware_ui.badge",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setOpen((o) => !o),
              "data-ocid": "context_aware_ui.toggle_button",
              className: `flex items-center gap-1.5 rounded-full border border-zinc-700/50 bg-zinc-800/80 backdrop-blur px-2.5 py-1 text-xs font-medium ${contextAccentColor} hover:bg-zinc-700/80 transition-colors shadow-lg`,
              children: contextLabel
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "aria-label": "Dismiss context badge",
              onClick: dismiss,
              "data-ocid": "context_aware_ui.close_button",
              className: "rounded-full p-0.5 text-zinc-500 hover:text-zinc-200 transition-colors",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 12 })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: open && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: -6, scale: 0.95 },
            animate: { opacity: 1, y: 0, scale: 1 },
            exit: { opacity: 0, y: -6, scale: 0.95 },
            transition: { duration: 0.15 },
            "data-ocid": "context_aware_ui.popover",
            className: "mt-2 w-52 rounded-xl border border-zinc-700/60 bg-zinc-800/95 backdrop-blur-xl shadow-xl py-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "px-3 pb-1 text-[10px] uppercase tracking-wider text-zinc-500", children: "Suggested actions" }),
              suggestedActions.map((action) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => navigate(action.route),
                  "data-ocid": "context_aware_ui.action_button",
                  className: "flex w-full items-center gap-2 px-3 py-2 text-sm text-zinc-200 hover:bg-zinc-700/50 transition-colors",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `${contextAccentColor}`, children: routeIcon(action.route) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: action.label }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto text-base", children: action.icon })
                  ]
                },
                action.route
              ))
            ]
          }
        ) })
      ]
    }
  );
}
function ContextAwareUI() {
  try {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(ContextAwareUIInner, {});
  } catch {
    return null;
  }
}
export {
  ContextAwareUI,
  useContextAwareUI
};
