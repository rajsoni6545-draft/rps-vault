var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { h as createLucideIcon, r as reactExports, g as useUserIdentity, j as jsxRuntimeExports, n as useNotes, t as Skeleton, B as Button, av as BookOpen, aw as ChevronLeft, d as cn, ax as ChevronRight, a as useNavigate, A as AnimatePresence, Z as Zap, m as motion, i as Badge, aq as Bookmark } from "./index-DejwtqRQ.js";
import { j as useBookmarks, C as Card, c as CardHeader, d as CardContent } from "./useStudy-C4MVOM3d.js";
import { T as Timer } from "./timer-BQwkFcEU.js";
import { F as Flame } from "./flame-BwgtEzIN.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
];
const ExternalLink = createLucideIcon("external-link", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]];
const Play = createLucideIcon("play", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]
];
const Square = createLucideIcon("square", __iconNode);
function todayStr() {
  return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
}
function yesterdayStr() {
  const d = /* @__PURE__ */ new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}
function useRevisionTimer() {
  const { getCurrentUser, getUserData, updateUserData } = useUserIdentity();
  const [isRunning, setIsRunning] = reactExports.useState(false);
  const [isPaused, setIsPaused] = reactExports.useState(false);
  const [elapsedSeconds, setElapsedSeconds] = reactExports.useState(0);
  const [sessionXP, setSessionXP] = reactExports.useState(0);
  const intervalRef = reactExports.useRef(null);
  const pausedElapsedRef = reactExports.useRef(0);
  const startTimeRef = reactExports.useRef(0);
  const clearTick = reactExports.useCallback(() => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);
  reactExports.useEffect(() => {
    return () => clearTick();
  }, [clearTick]);
  reactExports.useEffect(() => {
    const minutes = Math.floor(elapsedSeconds / 60);
    const xp = minutes + (minutes > 30 ? 10 : 0);
    setSessionXP(xp);
  }, [elapsedSeconds]);
  function start() {
    if (isRunning) return;
    pausedElapsedRef.current = 0;
    startTimeRef.current = Date.now();
    setElapsedSeconds(0);
    setIsRunning(true);
    setIsPaused(false);
    intervalRef.current = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1e3);
      setElapsedSeconds(elapsed);
    }, 1e3);
  }
  function pause() {
    if (!isRunning || isPaused) return;
    clearTick();
    pausedElapsedRef.current = Math.floor(
      (Date.now() - startTimeRef.current) / 1e3
    );
    setElapsedSeconds(pausedElapsedRef.current);
    setIsPaused(true);
  }
  function resume() {
    if (!isRunning || !isPaused) return;
    startTimeRef.current = Date.now() - pausedElapsedRef.current * 1e3;
    setIsPaused(false);
    intervalRef.current = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1e3);
      setElapsedSeconds(elapsed);
    }, 1e3);
  }
  function end() {
    clearTick();
    setIsRunning(false);
    setIsPaused(false);
    const totalSeconds = isPaused ? pausedElapsedRef.current : Math.floor((Date.now() - startTimeRef.current) / 1e3);
    const minutes = Math.floor(totalSeconds / 60);
    const xpEarned = minutes + (minutes > 30 ? 10 : 0);
    const today = todayStr();
    const username = getCurrentUser();
    let newStreak = 1;
    if (username) {
      try {
        const data = getUserData(username);
        const last = data.lastStudyDate;
        if (last === today) {
          newStreak = data.streak || 1;
        } else if (last === yesterdayStr()) {
          newStreak = (data.streak || 0) + 1;
        } else {
          newStreak = 1;
        }
        const daily = { ...data.dailyStudyMinutes };
        daily[today] = (daily[today] || 0) + minutes;
        const sessions = [
          ...data.revisionSessions,
          { date: today, durationMinutes: minutes, xpEarned }
        ];
        updateUserData(username, {
          xp: (data.xp || 0) + xpEarned,
          streak: newStreak,
          lastStudyDate: today,
          totalStudyMinutes: (data.totalStudyMinutes || 0) + minutes,
          dailyStudyMinutes: daily,
          revisionSessions: sessions
        });
      } catch (err) {
      }
    }
    setElapsedSeconds(0);
    setSessionXP(0);
    return { minutes, xpEarned, newStreak };
  }
  function getFormattedTime(overrideSeconds) {
    const total = overrideSeconds !== void 0 ? overrideSeconds : elapsedSeconds;
    const h = Math.floor(total / 3600);
    const m = Math.floor(total % 3600 / 60);
    const s = total % 60;
    const pad = (n) => String(n).padStart(2, "0");
    return `${pad(h)}:${pad(m)}:${pad(s)}`;
  }
  return {
    isRunning,
    isPaused,
    elapsedSeconds,
    sessionXP,
    start,
    pause,
    resume,
    end,
    getFormattedTime
  };
}
class ErrorBoundary extends reactExports.Component {
  constructor() {
    super(...arguments);
    __publicField(this, "state", { hasError: false });
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError)
      return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6 text-muted-foreground text-sm", children: "Feature unavailable. Try again." });
    return this.props.children;
  }
}
function SessionSummaryCard({
  summary,
  onDismiss
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.94, y: 12 },
      animate: { opacity: 1, scale: 1, y: 0 },
      exit: { opacity: 0, scale: 0.94, y: 12 },
      transition: { type: "spring", stiffness: 280, damping: 24 },
      className: "max-w-md mx-auto mb-6",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-2xl p-5 text-center",
          style: {
            background: "oklch(var(--card) / 0.9)",
            border: "1px solid oklch(var(--primary) / 0.3)",
            boxShadow: "0 0 32px oklch(var(--primary) / 0.12)"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-14 h-14 rounded-xl mx-auto mb-4 flex items-center justify-center",
                style: {
                  background: "oklch(var(--primary) / 0.12)",
                  border: "1px solid oklch(var(--primary) / 0.25)"
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-7 h-7 text-primary" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-lg text-foreground mb-1", children: "Session Complete!" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-4", children: "Great work — keep the streak going!" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3 mb-5", children: [
              { label: "Time", value: `${summary.minutes}m`, icon: "⏱️" },
              { label: "XP Earned", value: `+${summary.xpEarned}`, icon: "⚡" },
              { label: "Streak", value: `${summary.newStreak}d`, icon: "🔥" }
            ].map(({ label, value, icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "rounded-xl py-3 px-2",
                style: {
                  background: "oklch(var(--muted) / 0.4)",
                  border: "1px solid oklch(var(--border) / 0.5)"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-lg mb-0.5", children: icon }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground text-base", children: value }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: label })
                ]
              },
              label
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                onClick: onDismiss,
                "data-ocid": "quick-revision.summary_dismiss",
                size: "sm",
                variant: "outline",
                className: "w-full",
                children: "Continue Revision"
              }
            )
          ]
        }
      )
    }
  );
}
function RevisionTimerPanel() {
  const navigate = useNavigate();
  const { getCurrentUser, getUserData } = useUserIdentity();
  const {
    isRunning,
    isPaused,
    elapsedSeconds,
    sessionXP,
    start,
    pause,
    resume,
    end,
    getFormattedTime
  } = useRevisionTimer();
  const [summary, setSummary] = reactExports.useState(null);
  const currentUser = getCurrentUser();
  const userData = currentUser ? getUserData(currentUser) : null;
  function handleStart() {
    setSummary(null);
    start();
  }
  function handlePause() {
    pause();
  }
  function handleResume() {
    resume();
  }
  function handleEnd() {
    const result = end();
    setSummary(result);
  }
  function handleDismissSummary() {
    setSummary(null);
  }
  if (!currentUser) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "quick-revision.no_user_state",
        className: "flex items-center justify-between px-4 py-3 rounded-xl mb-6",
        style: {
          background: "oklch(var(--muted) / 0.3)",
          border: "1px solid oklch(var(--border) / 0.5)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Timer, { className: "w-4 h-4 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: "Set up your user profile to track XP and streaks." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: () => navigate({ to: "/vault" }),
              "data-ocid": "quick-revision.setup_profile_link",
              children: "Set Up"
            }
          )
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: summary && /* @__PURE__ */ jsxRuntimeExports.jsx(
      SessionSummaryCard,
      {
        summary,
        onDismiss: handleDismissSummary
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "quick-revision.timer_panel",
        className: "rounded-xl overflow-hidden",
        style: {
          background: "oklch(var(--card) / 0.7)",
          border: `1px solid ${isRunning && !isPaused ? "oklch(var(--primary) / 0.35)" : "oklch(var(--border) / 0.6)"}`,
          boxShadow: isRunning && !isPaused ? "0 0 20px oklch(var(--primary) / 0.1)" : void 0,
          transition: "border-color 0.3s, box-shadow 0.3s"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-4 pb-3 flex flex-wrap items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-sm font-bold text-primary",
                  style: {
                    background: "oklch(var(--primary) / 0.12)",
                    border: "1px solid oklch(var(--primary) / 0.2)"
                  },
                  children: currentUser.slice(0, 1).toUpperCase()
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground truncate", children: currentUser }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: userData ? `${userData.xp} XP total` : "0 XP total" })
              ] })
            ] }),
            userData && userData.streak > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 px-2.5 py-1 rounded-lg bg-orange-500/10 border border-orange-500/20", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "w-3.5 h-3.5 text-orange-500" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-bold text-orange-500", children: [
                userData.streak,
                "d"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1" }),
            isRunning && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 px-2.5 py-1 rounded-lg bg-primary/10 border border-primary/20", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-3.5 h-3.5 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-bold text-primary", children: [
                "+",
                sessionXP,
                " XP"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: cn(
                  "font-mono text-3xl font-bold tabular-nums tracking-wider transition-colors",
                  isRunning && !isPaused ? "text-primary" : "text-muted-foreground"
                ),
                "data-ocid": "quick-revision.timer_display",
                style: isRunning && !isPaused ? { textShadow: "0 0 20px oklch(var(--primary) / 0.4)" } : void 0,
                children: getFormattedTime(elapsedSeconds)
              }
            ),
            isRunning && !isPaused && /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                className: "w-2.5 h-2.5 rounded-full bg-primary",
                animate: { opacity: [1, 0.3, 1] },
                transition: { duration: 1.2, repeat: Number.POSITIVE_INFINITY },
                style: { boxShadow: "0 0 8px oklch(var(--primary) / 0.7)" }
              }
            ),
            isPaused && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: "text-xs text-muted-foreground",
                children: "Paused"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 ml-auto", children: !isRunning ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                "data-ocid": "quick-revision.start_timer",
                onClick: handleStart,
                className: "gap-1.5",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-3.5 h-3.5" }),
                  "Start"
                ]
              }
            ) : isPaused ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "sm",
                  variant: "outline",
                  "data-ocid": "quick-revision.resume_timer",
                  onClick: handleResume,
                  className: "gap-1.5",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-3.5 h-3.5" }),
                    "Resume"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "sm",
                  variant: "destructive",
                  "data-ocid": "quick-revision.end_timer",
                  onClick: handleEnd,
                  className: "gap-1.5",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Square, { className: "w-3.5 h-3.5" }),
                    "End"
                  ]
                }
              )
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "sm",
                  variant: "outline",
                  "data-ocid": "quick-revision.pause_timer",
                  onClick: handlePause,
                  className: "gap-1.5 text-muted-foreground",
                  children: "⏸ Pause"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "sm",
                  variant: "outline",
                  "data-ocid": "quick-revision.end_timer",
                  onClick: handleEnd,
                  className: "gap-1.5 text-muted-foreground",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Square, { className: "w-3.5 h-3.5" }),
                    "End"
                  ]
                }
              )
            ] }) })
          ] }) })
        ]
      }
    )
  ] });
}
function RevisionCard({
  note,
  current,
  total
}) {
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "max-w-2xl mx-auto shadow-md border-primary/20", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl leading-snug text-foreground flex-1", children: note.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", className: "shrink-0 text-xs font-mono", children: [
          current,
          " / ",
          total
        ] })
      ] }),
      note.tags.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1 pt-1", children: note.tags.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: t }, t)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-32 max-h-72 overflow-y-auto rounded-lg bg-muted/30 p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground/80 leading-relaxed whitespace-pre-wrap", children: note.content || /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground italic", children: "No content." }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          size: "sm",
          onClick: () => navigate({
            to: "/vault/notes",
            search: { noteId: note.id, filter: "" }
          }),
          "data-ocid": "quick-revision.link",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-3.5 h-3.5 mr-1.5" }),
            "Open Note"
          ]
        }
      ) })
    ] })
  ] });
}
function InactiveView({
  onStart,
  hasBookmarks,
  hasFallback
}) {
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center py-20 text-center max-w-md mx-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-8 h-8 text-primary" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-display font-bold text-foreground mb-2", children: "Quick Revision Mode" }),
    hasBookmarks ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-6", children: "Flip through your bookmarked notes one by one — focused, distraction-free review." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: onStart,
          size: "lg",
          "data-ocid": "quick-revision.primary_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4 mr-2" }),
            "Start Revision Mode"
          ]
        }
      )
    ] }) : hasFallback ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-2", children: "No bookmarks yet — starting with your recent notes instead." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground/60 mb-6", children: [
        "Bookmark notes in",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "font-medium text-primary underline-offset-2 underline",
            onClick: () => navigate({ to: "/vault/study/organizer" }),
            children: "Notes Organizer"
          }
        ),
        " ",
        "to use them here."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: onStart,
          size: "lg",
          "data-ocid": "quick-revision.primary_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4 mr-2" }),
            "Start with Recent Notes"
          ]
        }
      )
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-3", children: "Create notes and bookmark them to use Quick Revision Mode." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            size: "sm",
            onClick: () => navigate({
              to: "/vault/notes",
              search: { filter: "", noteId: "" }
            }),
            children: "Create Notes"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            onClick: () => navigate({ to: "/vault/study/organizer" }),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Bookmark, { className: "w-3.5 h-3.5 mr-1.5" }),
              "Bookmark Notes"
            ]
          }
        )
      ] })
    ] })
  ] });
}
function QuickRevisionContent() {
  const { data: notes = [], isLoading: notesLoading } = useNotes();
  const { data: bookmarks = [], isLoading: bmLoading } = useBookmarks();
  const [active, setActive] = reactExports.useState(false);
  const [idx, setIdx] = reactExports.useState(0);
  const bookmarkedNotes = reactExports.useMemo(() => {
    const noteBookmarks = new Set(
      bookmarks.filter((b) => b.targetType === "note").map((b) => b.targetId.toString())
    );
    return notes.filter((n) => noteBookmarks.has(n.id));
  }, [notes, bookmarks]);
  const fallbackNotes = reactExports.useMemo(() => {
    if (bookmarkedNotes.length > 0) return [];
    return [...notes].sort((a, b) => Number(b.createdAt - a.createdAt)).slice(0, 10);
  }, [notes, bookmarkedNotes]);
  const revisionNotes = bookmarkedNotes.length > 0 ? bookmarkedNotes : fallbackNotes;
  const isLoading = notesLoading || bmLoading;
  const total = revisionNotes.length;
  const current = revisionNotes[idx] ?? null;
  const hasBookmarks = bookmarkedNotes.length > 0;
  const hasFallback = fallbackNotes.length > 0;
  function handleStart() {
    setIdx(0);
    setActive(true);
  }
  function handleExit() {
    setActive(false);
    setIdx(0);
  }
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-64 w-full max-w-2xl mx-auto rounded-xl" });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(RevisionTimerPanel, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Quick Revision" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: active ? `Reviewing ${total} ${hasBookmarks ? "bookmarked" : "recent"} note${total !== 1 ? "s" : ""}` : "Flash-card style note review" })
      ] }),
      active && /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "outline",
          onClick: handleExit,
          "data-ocid": "quick-revision.toggle",
          children: "Exit Revision"
        }
      )
    ] }),
    !active ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      InactiveView,
      {
        onStart: handleStart,
        hasBookmarks,
        hasFallback
      }
    ) : total === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "quick-revision.empty_state",
        className: "text-center py-16 text-muted-foreground",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-10 h-10 mx-auto mb-4 opacity-20" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "No notes available for revision." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs mt-2 text-muted-foreground/60", children: "Create notes first, then come back here." })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
      current && /* @__PURE__ */ jsxRuntimeExports.jsx(RevisionCard, { note: current, current: idx + 1, total }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            onClick: () => setIdx((i) => Math.max(0, i - 1)),
            disabled: idx === 0,
            "data-ocid": "quick-revision.pagination_prev",
            className: "w-28",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4 mr-1" }),
              "Previous"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1.5", children: revisionNotes.map((note, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setIdx(i),
            "aria-label": `Go to note ${i + 1}`,
            className: cn(
              "w-2 h-2 rounded-full transition-smooth",
              i === idx ? "bg-primary scale-125" : "bg-muted-foreground/30 hover:bg-muted-foreground/60"
            )
          },
          note.id
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            onClick: () => setIdx((i) => Math.min(total - 1, i + 1)),
            disabled: idx === total - 1,
            "data-ocid": "quick-revision.pagination_next",
            className: "w-28",
            children: [
              "Next",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 ml-1" })
            ]
          }
        )
      ] })
    ] })
  ] });
}
function QuickRevisionPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ErrorBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6 max-w-3xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(QuickRevisionContent, {}) }) });
}
export {
  QuickRevisionPage as default
};
