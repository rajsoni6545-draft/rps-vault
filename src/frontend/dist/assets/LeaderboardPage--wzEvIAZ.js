import { j as jsxRuntimeExports, s as SectionErrorBoundary, r as reactExports, m as motion, d as cn, B as Button, i as Badge, g as useUserIdentity } from "./index-DejwtqRQ.js";
function todayKey() {
  return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
}
function weekKeys() {
  const keys = [];
  for (let i = 0; i < 7; i++) {
    const d = /* @__PURE__ */ new Date();
    d.setDate(d.getDate() - i);
    keys.push(d.toISOString().slice(0, 10));
  }
  return keys;
}
function fmtMinutes(min) {
  if (min < 60) return `${min}m`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}
function LeaderboardInner() {
  const { getCurrentUser, getAllUsers, getUserData } = useUserIdentity();
  const currentUser = getCurrentUser();
  const [tab, setTab] = reactExports.useState("alltime");
  const [col, setCol] = reactExports.useState("xp");
  const today = todayKey();
  const weekDays = weekKeys();
  const rows = reactExports.useMemo(() => {
    const users = getAllUsers();
    const unsorted = users.map(({ username }) => {
      const data = getUserData(username);
      let xp = 0;
      let time = 0;
      if (tab === "today") {
        time = data.dailyStudyMinutes[today] ?? 0;
        xp = data.revisionSessions.filter((s) => s.date === today).reduce((sum, s) => sum + s.xpEarned, 0);
      } else if (tab === "week") {
        time = weekDays.reduce(
          (sum, d) => sum + (data.dailyStudyMinutes[d] ?? 0),
          0
        );
        xp = data.revisionSessions.filter((s) => weekDays.includes(s.date)).reduce((sum, s) => sum + s.xpEarned, 0);
      } else {
        xp = data.xp;
        time = data.totalStudyMinutes;
      }
      return { username, xp, time, streak: data.streak, rank: 0 };
    });
    const sorted = [...unsorted].sort((a, b) => {
      if (col === "xp") return b.xp - a.xp;
      if (col === "time") return b.time - a.time;
      return b.streak - a.streak;
    });
    return sorted.map((row, i) => ({ ...row, rank: i + 1 }));
  }, [tab, col, getAllUsers, getUserData, today, weekDays]);
  const hasData = rows.some((r) => r.xp > 0 || r.time > 0 || r.streak > 0);
  const rankMedal = (rank) => {
    if (rank === 1) return "🥇";
    if (rank === 2) return "🥈";
    if (rank === 3) return "🥉";
    return `#${rank}`;
  };
  const colValue = (row) => {
    if (col === "xp") return `${row.xp} XP`;
    if (col === "time") return fmtMinutes(row.time);
    return `${row.streak} days`;
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 md:p-6 space-y-5 max-w-3xl mx-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: -12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4 },
        className: "flex items-start justify-between gap-3 flex-wrap",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h1",
            {
              className: "font-display text-2xl md:text-3xl font-bold text-foreground",
              "data-ocid": "leaderboard-title",
              children: "🏆 Leaderboard"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Rankings based on real study data from this device" })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.1, duration: 0.35 },
        className: "flex gap-1 p-1 bg-muted/40 rounded-xl border border-border/60 w-fit",
        "data-ocid": "leaderboard-period-tabs",
        children: ["today", "week", "alltime"].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setTab(t),
            "data-ocid": `leaderboard-tab-${t}`,
            className: cn(
              "px-4 py-1.5 rounded-lg text-sm font-medium transition-smooth",
              tab === t ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
            ),
            children: t === "today" ? "Today" : t === "week" ? "This Week" : "All Time"
          },
          t
        ))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.15, duration: 0.35 },
        className: "flex gap-2 flex-wrap",
        "data-ocid": "leaderboard-col-toggle",
        children: [
          { id: "xp", label: "⚡ XP" },
          { id: "time", label: "📚 Study Time" },
          { id: "streak", label: "🔥 Streak" }
        ].map(({ id, label }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: col === id ? "default" : "outline",
            size: "sm",
            onClick: () => setCol(id),
            "data-ocid": `leaderboard-col-${id}`,
            className: cn(
              "text-xs transition-smooth",
              col === id ? "bg-accent text-accent-foreground border-accent/40" : "hover:border-primary/30 hover:text-primary"
            ),
            children: label
          },
          id
        ))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.2, duration: 0.4 },
        className: "card-glass rounded-xl overflow-hidden",
        "data-ocid": "leaderboard-table",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[48px_1fr_auto_auto] gap-2 px-4 py-3 border-b border-border/60 bg-muted/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] uppercase tracking-widest text-muted-foreground font-semibold", children: "Rank" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] uppercase tracking-widest text-muted-foreground font-semibold", children: "User" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] uppercase tracking-widest text-muted-foreground font-semibold text-right", children: col === "xp" ? "XP" : col === "time" ? "Time" : "Streak" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] uppercase tracking-widest text-muted-foreground font-semibold text-right w-14", children: "Streak" })
          ] }),
          !hasData && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col items-center justify-center py-12 text-center gap-3 px-4",
              "data-ocid": "leaderboard-empty-state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl", children: "📖" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "No study data yet" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground max-w-xs", children: "Start a revision session to appear on the leaderboard!" })
              ]
            }
          ),
          hasData && rows.map((row, i) => {
            const isMe = row.username === currentUser;
            const top3 = row.rank <= 3;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, x: -8 },
                animate: { opacity: 1, x: 0 },
                transition: { delay: 0.22 + i * 0.05, duration: 0.3 },
                "data-ocid": `leaderboard-row.item.${i + 1}`,
                className: cn(
                  "grid grid-cols-[48px_1fr_auto_auto] gap-2 items-center px-4 py-3 border-b border-border/40 last:border-0 transition-smooth",
                  isMe ? "bg-primary/8 border-l-2 border-l-primary" : top3 ? "hover:bg-muted/30" : "hover:bg-muted/20"
                ),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: cn(
                        "font-display font-bold text-sm",
                        row.rank === 1 ? "text-chart-5" : row.rank === 2 ? "text-muted-foreground" : row.rank === 3 ? "text-chart-3" : "text-muted-foreground/60"
                      ),
                      children: rankMedal(row.rank)
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: cn(
                          "w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0",
                          isMe ? "bg-primary/20 text-primary border border-primary/30" : "bg-muted text-muted-foreground border border-border"
                        ),
                        children: row.username.slice(0, 2).toUpperCase()
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "span",
                      {
                        className: cn(
                          "text-sm font-medium truncate",
                          isMe ? "text-primary" : "text-foreground"
                        ),
                        children: [
                          row.username,
                          isMe && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "ml-1.5 text-[9px] px-1 py-0 badge-glow", children: "You" })
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: cn(
                        "text-sm font-semibold text-right font-mono tabular-nums",
                        top3 ? "text-primary" : "text-foreground"
                      ),
                      children: colValue(row)
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-right w-14 tabular-nums text-muted-foreground", children: row.streak > 0 ? `🔥 ${row.streak}d` : "—" })
                ]
              },
              row.username
            );
          })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4" })
  ] });
}
function LeaderboardPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(SectionErrorBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(LeaderboardInner, {}) });
}
export {
  LeaderboardPage as default
};
