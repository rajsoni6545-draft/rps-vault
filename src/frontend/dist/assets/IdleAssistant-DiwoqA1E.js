import { j as jsxRuntimeExports, r as reactExports, aR as useRouter, A as AnimatePresence, m as motion, X, av as BookOpen, aP as ChartNoAxesColumn, V as RotateCcw, aM as Trophy } from "./index-DejwtqRQ.js";
import { C as Clock } from "./clock-BLJTdzBc.js";
const IDLE_MS = 2 * 60 * 1e3;
const DISMISS_COOLDOWN_MS = 5 * 60 * 1e3;
function getTimeOfDay() {
  const h = (/* @__PURE__ */ new Date()).getHours();
  if (h >= 6 && h < 12) return "morning";
  if (h >= 12 && h < 18) return "afternoon";
  if (h >= 18 && h < 24) return "evening";
  return "night";
}
const TIME_ACTIONS = {
  morning: [
    {
      label: "Start Revision",
      route: "/vault/study/revision",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { size: 14 })
    },
    {
      label: "Study Planner",
      route: "/vault/study/planner",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 14 })
    },
    {
      label: "Check Daily Goals",
      route: "/vault/study/analytics",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartNoAxesColumn, { size: 14 })
    }
  ],
  afternoon: [
    {
      label: "Take a Quiz",
      route: "/vault/study/quiz",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { size: 14 })
    },
    { label: "Review Notes", route: "/vault/notes", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 14 }) },
    {
      label: "Upload Files",
      route: "/vault/files",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartNoAxesColumn, { size: 14 })
    }
  ],
  evening: [
    {
      label: "Quick Revision",
      route: "/vault/study/revision",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { size: 14 })
    },
    {
      label: "View Analytics",
      route: "/vault/study/analytics",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartNoAxesColumn, { size: 14 })
    },
    {
      label: "Check Leaderboard",
      route: "/vault/leaderboard",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { size: 14 })
    }
  ],
  night: [
    {
      label: "Review Bookmarks",
      route: "/vault/study/bookmarks",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { size: 14 })
    },
    {
      label: "View Progress",
      route: "/vault/study/analytics",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartNoAxesColumn, { size: 14 })
    },
    { label: "Open Notes", route: "/vault/notes", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 14 }) }
  ]
};
function getLastAction() {
  try {
    const raw = localStorage.getItem("rps-vault-last-action");
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
function IdleAssistantInner() {
  const [visible, setVisible] = reactExports.useState(false);
  const [lastDismissed, setLastDismissed] = reactExports.useState(0);
  const idleTimer = reactExports.useRef(null);
  const router = useRouter();
  const timeOfDay = getTimeOfDay();
  const actions = TIME_ACTIONS[timeOfDay];
  const lastAction = getLastAction();
  const resetTimer = reactExports.useCallback(() => {
    if (idleTimer.current) clearTimeout(idleTimer.current);
    if (Date.now() - lastDismissed < DISMISS_COOLDOWN_MS) return;
    idleTimer.current = setTimeout(() => setVisible(true), IDLE_MS);
  }, [lastDismissed]);
  const dismiss = reactExports.useCallback(() => {
    setVisible(false);
    setLastDismissed(Date.now());
  }, []);
  reactExports.useEffect(() => {
    const events = ["mousemove", "touchstart", "keydown", "click"];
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
  const navigate = reactExports.useCallback(
    (route) => {
      try {
        router.history.push(route);
      } catch {
        window.location.hash = route;
      }
      dismiss();
    },
    [router, dismiss]
  );
  const contextEmoji = {
    morning: "🌅",
    afternoon: "☀️",
    evening: "🌆",
    night: "🌙"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: visible && /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      "data-ocid": "idle_assistant.card",
      initial: { y: 80, opacity: 0 },
      animate: { y: 0, opacity: 1 },
      exit: { y: 80, opacity: 0 },
      transition: { type: "spring", stiffness: 300, damping: 30 },
      className: "fixed bottom-6 right-4 z-[9000] w-full max-w-[320px] rounded-2xl border border-amber-500/30 bg-zinc-800/95 backdrop-blur-xl shadow-2xl shadow-black/50",
      onClick: (e) => e.stopPropagation(),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 pt-4 pb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-semibold text-zinc-100", children: [
            contextEmoji[timeOfDay],
            " Still there?"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "aria-label": "Dismiss idle assistant",
              onClick: dismiss,
              "data-ocid": "idle_assistant.close_button",
              className: "rounded-full p-1 text-zinc-400 hover:text-zinc-100 transition-colors",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 14 })
            }
          )
        ] }),
        lastAction && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-4 mb-2 rounded-lg bg-zinc-700/50 px-3 py-2 text-xs text-zinc-300", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-zinc-400", children: "Last action: " }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-zinc-200", children: lastAction.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => navigate(lastAction.route),
              "data-ocid": "idle_assistant.resume_button",
              className: "ml-2 text-green-400 hover:text-green-300 underline transition-colors",
              children: "resume?"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pb-3 space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-zinc-500 mb-2 uppercase tracking-wider", children: "Suggested for you" }),
          actions.map((action) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => navigate(action.route),
              "data-ocid": "idle_assistant.action_button",
              className: "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-zinc-200 bg-zinc-700/40 hover:bg-zinc-700/80 transition-colors text-left",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-400", children: action.icon }),
                action.label
              ]
            },
            action.route
          ))
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-zinc-700/50 px-4 py-2 text-center text-[10px] text-zinc-500", children: "tap anywhere to dismiss" })
      ]
    }
  ) });
}
function IdleAssistant() {
  try {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(IdleAssistantInner, {});
  } catch {
    return null;
  }
}
export {
  IdleAssistant
};
