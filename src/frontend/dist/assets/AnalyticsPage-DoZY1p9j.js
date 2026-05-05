import { r as reactExports, j as jsxRuntimeExports, s as SectionErrorBoundary, m as motion, aD as TriangleAlert, l as Link, B as Button, aE as User, Z as Zap, av as BookOpen, d as cn, v as Star, i as Badge, I as Input } from "./index-DejwtqRQ.js";
import { T as TrendingUp } from "./trending-up-jCIlnun7.js";
import { F as Flame } from "./flame-BwgtEzIN.js";
import { B as Brain } from "./brain-ig2qfGCQ.js";
import { C as CircleCheck } from "./circle-check-Dn4-vAJG.js";
import { T as Target } from "./target-CKuTued7.js";
function loadUserData(username) {
  try {
    const raw = localStorage.getItem(`rps-vault-user-${username}`);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
}
function saveUserData(username, data) {
  try {
    const raw = localStorage.getItem(`rps-vault-user-${username}`);
    const existing = raw ? JSON.parse(raw) : {};
    localStorage.setItem(
      `rps-vault-user-${username}`,
      JSON.stringify({ ...existing, ...data })
    );
  } catch {
  }
}
function getCurrentUsername() {
  try {
    return localStorage.getItem("rps-vault-current-user") ?? "";
  } catch {
    return "";
  }
}
function formatMinutes(total) {
  if (total < 60) return `${Math.round(total)}m`;
  const h = Math.floor(total / 60);
  const m = Math.round(total % 60);
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}
function todayKey() {
  return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
}
function getLastNDays(n) {
  const days = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = /* @__PURE__ */ new Date();
    d.setDate(d.getDate() - i);
    days.push(d.toISOString().slice(0, 10));
  }
  return days;
}
function dayLabel(dateStr) {
  const d = /* @__PURE__ */ new Date(`${dateStr}T00:00:00`);
  return d.toLocaleDateString(void 0, { weekday: "short" }).slice(0, 2);
}
function NoUserBanner() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 12 },
      animate: { opacity: 1, y: 0 },
      className: "flex flex-col items-center justify-center py-16 text-center",
      "data-ocid": "analytics.no-user-state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-destructive/10 border border-destructive/20 flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-8 h-8 text-destructive" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-bold text-foreground mb-2", children: "Profile Not Set Up" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-6 max-w-xs", children: "Set your username from the vault home page to see your personal analytics." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/vault", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { "data-ocid": "analytics.setup-btn", className: "gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-4 h-4" }),
          " Go to Vault"
        ] }) })
      ]
    }
  );
}
function StudyTimeCard({ sessions }) {
  const days = getLastNDays(7);
  const minutesByDay = reactExports.useMemo(() => {
    const map = {};
    for (const d of days) map[d] = 0;
    for (const s of sessions) {
      const day = s.date.slice(0, 10);
      if (map[day] !== void 0) map[day] += s.durationMinutes;
    }
    return map;
  }, [sessions, days]);
  const todayMinutes = minutesByDay[todayKey()] ?? 0;
  const weekMinutes = Object.values(minutesByDay).reduce((a, b) => a + b, 0);
  const totalMinutes = sessions.reduce((a, s) => a + s.durationMinutes, 0);
  const maxBarMins = Math.max(...Object.values(minutesByDay), 1);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: 0.1 },
      className: "card-glass rounded-2xl p-5 space-y-4",
      "data-ocid": "analytics.study-time-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-3.5 h-3.5 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-sm", children: "Study Time" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2", children: [
          { label: "All-time", value: formatMinutes(totalMinutes) },
          { label: "This week", value: formatMinutes(weekMinutes) },
          { label: "Today", value: formatMinutes(todayMinutes) }
        ].map(({ label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-muted/40 p-3 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-bold font-display text-foreground", children: value }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground mt-0.5", children: label })
        ] }, label)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground uppercase tracking-wide mb-2", children: "Last 7 days" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex items-end gap-1.5 h-20",
              "data-ocid": "analytics.study-chart",
              children: days.map((day) => {
                const mins = minutesByDay[day] ?? 0;
                const heightPct = Math.max(
                  mins / maxBarMins * 100,
                  mins > 0 ? 6 : 2
                );
                const isToday = day === todayKey();
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex-1 flex flex-col items-center gap-1",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "w-full relative flex items-end",
                          style: { height: "68px" },
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              className: cn(
                                "w-full rounded-t-md transition-smooth",
                                isToday ? "bg-primary" : "bg-primary/30"
                              ),
                              style: {
                                height: `${heightPct}%`,
                                minHeight: "2px",
                                boxShadow: isToday ? "0 0 8px oklch(var(--primary)/0.4)" : "none"
                              },
                              title: `${dayLabel(day)}: ${formatMinutes(mins)}`
                            }
                          )
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: cn(
                            "text-[9px]",
                            isToday ? "text-primary font-bold" : "text-muted-foreground/60"
                          ),
                          children: dayLabel(day)
                        }
                      )
                    ]
                  },
                  day
                );
              })
            }
          )
        ] })
      ]
    }
  );
}
function SubjectUsageCard({ usage }) {
  var _a, _b;
  const sorted = reactExports.useMemo(() => {
    return Object.entries(usage).sort(([, a], [, b]) => b - a).slice(0, 5);
  }, [usage]);
  const maxMins = ((_a = sorted[0]) == null ? void 0 : _a[1]) ?? 1;
  const topSubject = ((_b = sorted[0]) == null ? void 0 : _b[0]) ?? null;
  const SUBJECT_COLORS = {
    Physics: "oklch(0.65 0.16 190)",
    Chemistry: "oklch(0.65 0.2 25)",
    Biology: "oklch(0.72 0.18 142)",
    Maths: "oklch(0.7 0.12 85)",
    History: "oklch(0.65 0.15 340)",
    Geography: "oklch(0.72 0.18 142)",
    English: "oklch(0.65 0.16 190)",
    Economics: "oklch(0.7 0.12 85)",
    General: "oklch(0.52 0.012 250)"
  };
  function getColor(subject) {
    return SUBJECT_COLORS[subject] ?? "oklch(var(--primary))";
  }
  if (sorted.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.15 },
        className: "card-glass rounded-2xl p-5",
        "data-ocid": "analytics.subject-card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3.5 h-3.5 text-accent" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-sm", children: "Subject Usage" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground text-center py-6", children: "No subject data yet." })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: 0.15 },
      className: "card-glass rounded-2xl p-5 space-y-4",
      "data-ocid": "analytics.subject-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3.5 h-3.5 text-accent" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-sm", children: "Subject Usage" })
          ] }),
          topSubject && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Badge,
            {
              variant: "outline",
              className: "text-[10px] border-primary/30 text-primary",
              children: [
                "Most: ",
                topSubject
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: sorted.map(([subject, mins]) => {
          const pct = Math.max(mins / maxMins * 100, 4);
          const color = getColor(subject);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-foreground", children: subject }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-mono text-muted-foreground", children: formatMinutes(mins) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "h-full rounded-full transition-smooth",
                style: {
                  width: `${pct}%`,
                  background: color,
                  boxShadow: `0 0 6px ${color}60`
                }
              }
            ) })
          ] }, subject);
        }) })
      ]
    }
  );
}
function QuizAccuracyCard({ quizStats }) {
  const overallAccuracy = quizStats.totalAttempted > 0 ? quizStats.correct / quizStats.totalAttempted * 100 : 0;
  const sparkline = quizStats.history.slice(-5).map((s) => s.accuracy);
  const accuracyColor = overallAccuracy >= 80 ? "text-emerald-400" : overallAccuracy >= 50 ? "text-yellow-400" : "text-destructive";
  const maxSpark = Math.max(...sparkline, 1);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: 0.2 },
      className: "card-glass rounded-2xl p-5 space-y-4",
      "data-ocid": "analytics.quiz-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Brain, { className: "w-3.5 h-3.5 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-sm", children: "Quiz Accuracy" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "p",
            {
              className: cn(
                "text-5xl font-display font-bold leading-none",
                accuracyColor
              ),
              children: [
                overallAccuracy.toFixed(0),
                "%"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pb-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              quizStats.totalAttempted,
              " total"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 mt-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3 h-3 text-emerald-400" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-muted-foreground", children: [
                Math.floor(quizStats.correct),
                " correct"
              ] })
            ] })
          ] })
        ] }),
        sparkline.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "analytics.quiz-sparkline", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground uppercase tracking-wide mb-2", children: "Last 5 sessions" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end gap-1.5 h-10", children: sparkline.map((val, i) => {
            const h = Math.max(val / maxSpark * 100, 5);
            const sparkColor = val >= 80 ? "bg-emerald-400" : val >= 50 ? "bg-yellow-400" : "bg-destructive/70";
            const sparkKey = `spark-val${Math.round(val)}-pos${i}`;
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "flex-1 flex items-end",
                style: { height: "40px" },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: cn(
                      "w-full rounded-t-sm transition-smooth",
                      sparkColor
                    ),
                    style: { height: `${h}%`, minHeight: "2px" },
                    title: `${val.toFixed(0)}%`
                  }
                )
              },
              sparkKey
            );
          }) })
        ] }),
        quizStats.weakAreas.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground uppercase tracking-wide mb-1.5", children: "Needs work" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: quizStats.weakAreas.map((area) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: "text-[10px] border-yellow-500/30 text-yellow-400",
              children: area
            },
            area
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/vault/study/quiz", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            className: "w-full text-xs gap-1.5 hover:border-primary/40 hover:text-primary transition-smooth",
            "data-ocid": "analytics.take-quiz-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Brain, { className: "w-3.5 h-3.5" }),
              " Take a Quiz"
            ]
          }
        ) })
      ]
    }
  );
}
function GoalsCard({
  username,
  userData,
  todayMinutes
}) {
  const [goal, setGoal] = reactExports.useState(userData.dailyGoalMinutes ?? 60);
  const [editing, setEditing] = reactExports.useState(false);
  const [editVal, setEditVal] = reactExports.useState(String(goal));
  const progressPct = Math.min(todayMinutes / goal * 100, 100);
  const achieved = todayMinutes >= goal;
  const saveGoal = reactExports.useCallback(() => {
    const n = Number.parseInt(editVal, 10);
    if (!Number.isNaN(n) && n > 0) {
      setGoal(n);
      saveUserData(username, { dailyGoalMinutes: n });
    }
    setEditing(false);
  }, [editVal, username]);
  const progressColor = achieved ? "bg-emerald-400" : progressPct >= 60 ? "bg-primary" : "bg-primary/50";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: 0.25 },
      className: "card-glass rounded-2xl p-5 space-y-4",
      "data-ocid": "analytics.goals-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-lg bg-chart-3/10 border border-chart-3/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Target, { className: "w-3.5 h-3.5 text-chart-3" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-sm", children: "Daily Goal" })
          ] }),
          achieved && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "text-[10px] bg-emerald-500/15 text-emerald-400 border-emerald-500/30", children: "Achieved! 🎉" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", children: editing ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              type: "number",
              value: editVal,
              onChange: (e) => setEditVal(e.target.value),
              onBlur: saveGoal,
              onKeyDown: (e) => e.key === "Enter" && saveGoal(),
              autoFocus: true,
              className: "w-20 h-8 text-sm text-center",
              min: 1,
              max: 480,
              "data-ocid": "analytics.goal-input"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "minutes/day" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "sm",
              variant: "outline",
              className: "h-7 text-xs px-2",
              onClick: saveGoal,
              "data-ocid": "analytics.save-goal-btn",
              children: "Save"
            }
          )
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-2xl font-bold font-display text-foreground", children: [
            goal,
            "m"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "daily goal" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => {
                setEditVal(String(goal));
                setEditing(true);
              },
              "data-ocid": "analytics.edit-goal-btn",
              className: "ml-auto text-xs text-primary/70 hover:text-primary transition-smooth underline-offset-2 hover:underline",
              children: "Edit"
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-[10px] text-muted-foreground mb-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              formatMinutes(todayMinutes),
              " done today"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              Math.round(progressPct),
              "%"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: cn(
                "h-full rounded-full transition-smooth",
                progressColor
              ),
              initial: { width: 0 },
              animate: { width: `${progressPct}%` },
              transition: { delay: 0.4, duration: 0.7, ease: "easeOut" },
              style: {
                boxShadow: achieved ? "0 0 8px oklch(0.72 0.18 142 / 0.4)" : "none"
              },
              "data-ocid": "analytics.goal-progress"
            }
          ) })
        ] })
      ]
    }
  );
}
function XPStreakCard({
  userData,
  sessions
}) {
  const xp = userData.xp ?? 0;
  const streak = userData.streak ?? 0;
  const recentXP = sessions.slice(-5).map((s) => ({
    date: s.date.slice(0, 10),
    xp: s.xpEarned ?? s.durationMinutes
  }));
  const level = Math.floor(xp / 100) + 1;
  const levelProgress = xp % 100;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: 0.3 },
      className: "card-glass rounded-2xl p-5 space-y-4",
      "data-ocid": "analytics.xp-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-lg bg-chart-5/10 border border-chart-5/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-3.5 h-3.5 text-chart-5" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-sm", children: "XP & Streak" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl font-display font-bold text-chart-5", children: xp }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "Total XP" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-12 bg-border" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-3xl font-display font-bold text-orange-400 flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "w-6 h-6 text-orange-400" }),
              streak
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "Day streak" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-12 bg-border" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-3xl font-display font-bold text-primary", children: [
              "Lv.",
              level
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground", children: [
              levelProgress,
              "/100 XP"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground mb-1.5", children: [
            "Level ",
            level,
            " → ",
            level + 1
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "h-full rounded-full bg-chart-5",
              initial: { width: 0 },
              animate: { width: `${levelProgress}%` },
              transition: { delay: 0.5, duration: 0.7, ease: "easeOut" },
              style: { boxShadow: "0 0 6px oklch(var(--chart-5)/0.4)" },
              "data-ocid": "analytics.xp-progress"
            }
          ) })
        ] }),
        recentXP.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground uppercase tracking-wide mb-2", children: "Recent sessions" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5", children: recentXP.slice().reverse().map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center justify-between",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground font-mono", children: s.date }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Badge,
                  {
                    variant: "outline",
                    className: "text-[10px] border-chart-5/30 text-chart-5",
                    children: [
                      "+",
                      s.xp,
                      " XP"
                    ]
                  }
                )
              ]
            },
            `xp-${s.date}-${s.xp}`
          )) })
        ] }),
        streak === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground/60 text-center", children: "Start a revision session today to build your streak 🔥" })
      ]
    }
  );
}
function AnalyticsHeader({
  username,
  xp,
  streak,
  todayMinutes
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: -10 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.35 },
      className: "card-glass rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3",
      "data-ocid": "analytics.header",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-10 h-10 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center",
              style: { boxShadow: "0 0 16px oklch(var(--primary)/0.2)" },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-5 h-5 text-primary" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-lg font-bold text-foreground leading-tight", children: "Analytics" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              "Logged in as",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-semibold", children: username })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-chart-5/10 border border-chart-5/20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-3.5 h-3.5 text-chart-5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-bold font-mono text-chart-5", children: [
              xp,
              " XP"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-400/10 border border-orange-400/20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "w-3.5 h-3.5 text-orange-400" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-bold font-mono text-orange-400", children: [
              streak,
              "d streak"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-3.5 h-3.5 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-bold font-mono text-primary", children: [
              formatMinutes(todayMinutes),
              " today"
            ] })
          ] })
        ] })
      ]
    }
  );
}
function AnalyticsPage() {
  const [username] = reactExports.useState(() => getCurrentUsername());
  const [userData, setUserData] = reactExports.useState(
    () => username ? loadUserData(username) : {}
  );
  reactExports.useEffect(() => {
    if (!username) return;
    const refresh = () => setUserData(loadUserData(username));
    refresh();
    window.addEventListener("focus", refresh);
    return () => window.removeEventListener("focus", refresh);
  }, [username]);
  const sessions = reactExports.useMemo(
    () => userData.revisionSessions ?? [],
    [userData]
  );
  const subjectUsage = reactExports.useMemo(
    () => userData.subjectUsage ?? {},
    [userData]
  );
  const quizStats = reactExports.useMemo(
    () => userData.quizStats ?? {
      totalAttempted: 0,
      correct: 0,
      wrong: 0,
      history: [],
      weakAreas: []
    },
    [userData]
  );
  const todayMinutes = reactExports.useMemo(() => {
    const today = todayKey();
    return sessions.filter((s) => s.date.slice(0, 10) === today).reduce((a, s) => a + s.durationMinutes, 0);
  }, [sessions]);
  if (!username) return /* @__PURE__ */ jsxRuntimeExports.jsx(NoUserBanner, {});
  const xp = userData.xp ?? 0;
  const streak = userData.streak ?? 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(SectionErrorBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 md:p-6 max-w-4xl mx-auto space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionErrorBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      AnalyticsHeader,
      {
        username,
        xp,
        streak,
        todayMinutes
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionErrorBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(StudyTimeCard, { sessions }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionErrorBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(SubjectUsageCard, { usage: subjectUsage }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionErrorBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(QuizAccuracyCard, { quizStats }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionErrorBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        GoalsCard,
        {
          username,
          userData,
          todayMinutes
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionErrorBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(XPStreakCard, { userData, sessions }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4" })
  ] }) });
}
export {
  AnalyticsPage as default
};
