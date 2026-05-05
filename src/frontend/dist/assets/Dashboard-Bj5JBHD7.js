import { h as createLucideIcon, r as reactExports, j as jsxRuntimeExports, m as motion, d as cn, i as Badge, X, B as Button, g as useUserIdentity, k as useVaultStore, l as Link, F as FileText, n as useNotes, o as useFiles, p as useActivity, q as useStorageStats, s as SectionErrorBoundary, U as Upload, t as Skeleton, v as Star, w as ArrowRight, x as Activity, S as Shield, y as Bot, M as MessageSquare, Z as Zap } from "./index-DejwtqRQ.js";
import { T as Target } from "./target-CKuTued7.js";
import { C as CircleCheck } from "./circle-check-Dn4-vAJG.js";
import { P as Pencil } from "./pencil-Bh1wFQSu.js";
import { C as Clock } from "./clock-BLJTdzBc.js";
import { F as File } from "./file-DoHHbdeO.js";
import { P as Plus } from "./plus-DyG5mP0Z.js";
import { T as TrendingUp } from "./trending-up-jCIlnun7.js";
import { F as FileType2 } from "./file-type-2-qxoKzs0A.js";
import { P as Presentation } from "./presentation-CmMoVMQB.js";
import { P as Pin } from "./pin-GP_R6JNd.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M20 7h-3a2 2 0 0 1-2-2V2", key: "x099mo" }],
  ["path", { d: "M9 18a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h7l4 4v10a2 2 0 0 1-2 2Z", key: "18t6ie" }],
  ["path", { d: "M3 7.6v12.8A1.6 1.6 0 0 0 4.6 22h9.8", key: "1nja0z" }]
];
const Files = createLucideIcon("files", __iconNode);
function todayKey() {
  return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
}
function fmtMinutes(min) {
  if (min === 0) return "0m";
  if (min < 60) return `${min}m`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}
function ProgressBar({
  pct,
  achieved
}) {
  const clamped = Math.min(pct, 100);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative h-3 rounded-full overflow-hidden bg-muted/60", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      className: cn(
        "h-full rounded-full",
        achieved ? "bg-gradient-to-r from-primary to-accent" : "bg-gradient-to-r from-primary/70 to-primary"
      ),
      initial: { width: 0 },
      animate: { width: `${clamped}%` },
      transition: { duration: 0.7, ease: "easeOut", delay: 0.1 },
      style: {
        boxShadow: achieved ? "0 0 10px oklch(var(--primary)/0.5)" : "0 0 6px oklch(var(--primary)/0.3)"
      }
    }
  ) });
}
function DailyGoalWidget() {
  const { getCurrentUser, getUserData, updateUserData } = useUserIdentity();
  const currentUser = getCurrentUser();
  const [editing, setEditing] = reactExports.useState(false);
  const [draft, setDraft] = reactExports.useState("");
  if (!currentUser) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "card-glass rounded-xl p-5 flex items-center gap-3",
        "data-ocid": "daily-goal-widget",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Target, { className: "w-5 h-5 text-muted-foreground shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Set up your profile to track daily goals" })
        ]
      }
    );
  }
  const data = getUserData(currentUser);
  const today = todayKey();
  const todayMinutes = data.dailyStudyMinutes[today] ?? 0;
  const goalMinutes = data.dailyGoalMinutes ?? 60;
  const pct = goalMinutes > 0 ? todayMinutes / goalMinutes * 100 : 0;
  const achieved = pct >= 100;
  function saveGoal() {
    const val = Number.parseInt(draft, 10);
    if (!Number.isNaN(val) && val > 0 && val <= 1440 && currentUser) {
      updateUserData(currentUser, { dailyGoalMinutes: val });
    }
    setEditing(false);
  }
  function startEdit() {
    setDraft(String(goalMinutes));
    setEditing(true);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 12 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.4, ease: "easeOut" },
      className: cn(
        "card-glass rounded-xl p-5 space-y-3 transition-smooth",
        achieved && "border-primary/30"
      ),
      "data-ocid": "daily-goal-widget",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: cn(
                  "w-7 h-7 rounded-lg flex items-center justify-center border",
                  achieved ? "bg-primary/15 border-primary/35" : "bg-muted/60 border-border"
                ),
                style: achieved ? { boxShadow: "0 0 10px oklch(var(--primary)/0.2)" } : void 0,
                children: achieved ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3.5 h-3.5 text-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Target, { className: "w-3.5 h-3.5 text-muted-foreground" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-foreground text-sm", children: "Daily Goal" }),
            achieved && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "text-[9px] px-1.5 py-0 badge-glow", children: "🎯 Achieved!" })
          ] }),
          editing ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "aria-label": "Cancel edit goal",
              onClick: () => setEditing(false),
              className: "text-muted-foreground hover:text-foreground transition-smooth",
              "data-ocid": "daily-goal-cancel-button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "aria-label": "Edit daily goal",
              onClick: startEdit,
              className: "text-muted-foreground hover:text-primary transition-smooth",
              "data-ocid": "daily-goal-edit-button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3.5 h-3.5" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-2xl font-bold text-foreground tabular-nums", children: fmtMinutes(todayMinutes) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground", children: [
            "/ ",
            fmtMinutes(goalMinutes)
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto text-xs font-mono text-muted-foreground tabular-nums", children: [
            Math.min(Math.round(pct), 100),
            "%"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ProgressBar, { pct, achieved }),
        editing && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, height: 0 },
            animate: { opacity: 1, height: "auto" },
            transition: { duration: 0.2 },
            className: "flex items-center gap-2 pt-1",
            "data-ocid": "daily-goal-edit-panel",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "number",
                  min: 1,
                  max: 1440,
                  value: draft,
                  onChange: (e) => setDraft(e.target.value),
                  onKeyDown: (e) => {
                    if (e.key === "Enter") saveGoal();
                    if (e.key === "Escape") setEditing(false);
                  },
                  placeholder: "Minutes",
                  className: "flex-1 px-3 py-1.5 text-sm rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-primary/50 transition-smooth",
                  "data-ocid": "daily-goal-input",
                  ref: (el) => el == null ? void 0 : el.focus()
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "sm",
                  onClick: saveGoal,
                  className: "text-xs",
                  "data-ocid": "daily-goal-save-button",
                  children: "Save"
                }
              )
            ]
          }
        ),
        !editing && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground/60", children: achieved ? "You've hit your target for today. Keep it up! 🚀" : `${fmtMinutes(Math.max(0, goalMinutes - todayMinutes))} remaining to reach your goal` })
      ]
    }
  );
}
class WidgetBoundary extends reactExports.Component {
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
const SUBJECT_EMOJIS = {
  Geography: "🌍",
  Civics: "🏛️",
  History: "📜",
  Economics: "📈",
  Biology: "🧬",
  Chemistry: "🧪",
  Physics: "⚡",
  English: "📖",
  Maths: "📐",
  Hindi: "🇮🇳",
  Sanskrit: "🕉️",
  IT: "💻",
  AI: "🤖",
  General: "📁"
};
function RecentActivityWidgetInner() {
  const recentItems = useVaultStore((s) => s.recentItems);
  const cachedFiles = useVaultStore((s) => s.cachedFiles);
  if (recentItems.length === 0) return null;
  const topItems = recentItems.slice(0, 5);
  const recentSubjects = [];
  for (const item of recentItems) {
    if (item.type === "file") {
      const file = cachedFiles.find((f) => f.id === item.id);
      const subj = (file == null ? void 0 : file.subject) ?? "General";
      if (!recentSubjects.includes(subj) && recentSubjects.length < 3) {
        recentSubjects.push(subj);
      }
    }
    if (recentSubjects.length >= 3) break;
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "card-glass rounded-xl p-4",
      "data-ocid": "recent-activity-widget",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 h-6 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground text-sm", children: "Recently Opened" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex gap-2 overflow-x-auto pb-1 scrollbar-none",
            "data-ocid": "recent-items-list",
            children: topItems.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: item.type === "note" ? "/vault/notes" : "/vault/files",
                search: item.type === "note" ? { filter: "", noteId: item.id } : {},
                "data-ocid": `recent-item.${i + 1}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: cn(
                      "flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-smooth",
                      "bg-muted/40 border-border/60 hover:border-primary/40 hover:bg-primary/5",
                      "whitespace-nowrap shrink-0 min-h-[44px]"
                    ),
                    children: [
                      item.type === "note" ? /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-3.5 h-3.5 text-primary shrink-0" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(File, { className: "w-3.5 h-3.5 text-accent shrink-0" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-foreground max-w-[120px] truncate", children: item.name })
                    ]
                  }
                )
              },
              item.id
            ))
          }
        ),
        recentSubjects.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 pt-3 border-t border-border/40", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground mb-2 uppercase tracking-wide font-medium", children: "Recent Subjects" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 overflow-x-auto pb-0.5 scrollbar-none", children: recentSubjects.map((subj) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/vault/files",
              "data-ocid": `recent-subject.${subj.toLowerCase()}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: cn(
                    "flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border transition-smooth",
                    "bg-muted/30 border-border/40 hover:border-accent/40 hover:bg-accent/5",
                    "whitespace-nowrap shrink-0 min-h-[36px]"
                  ),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "text-base leading-none",
                        role: "img",
                        "aria-label": subj,
                        children: SUBJECT_EMOJIS[subj] ?? "📁"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-foreground", children: subj })
                  ]
                }
              )
            },
            subj
          )) })
        ] })
      ]
    }
  );
}
function RecentActivityWidget() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(WidgetBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(RecentActivityWidgetInner, {}) });
}
function formatBytes(bytes) {
  const n = Number(bytes);
  if (n >= 1073741824) return `${(n / 1073741824).toFixed(1)} GB`;
  if (n >= 1048576) return `${(n / 1048576).toFixed(1)} MB`;
  if (n >= 1024) return `${(n / 1024).toFixed(0)} KB`;
  return `${n} B`;
}
function relativeTime(ts) {
  const diff = Date.now() - Number(ts / 1000000n);
  const mins = Math.floor(diff / 6e4);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(Number(ts / 1000000n)).toLocaleDateString();
}
function fileIcon(type) {
  if (type === "pdf") return /* @__PURE__ */ jsxRuntimeExports.jsx(FileType2, { className: "w-4 h-4 text-destructive" });
  if (type === "pptx") return /* @__PURE__ */ jsxRuntimeExports.jsx(Presentation, { className: "w-4 h-4 text-accent" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(File, { className: "w-4 h-4 text-muted-foreground" });
}
function activityIcon(action) {
  const base = "w-3.5 h-3.5";
  switch (action) {
    case "uploaded":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: `${base} text-accent` });
    case "created":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: `${base} text-primary` });
    case "edited":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: `${base} text-chart-2` });
    case "deleted":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: `${base} text-destructive` });
    case "pinned":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Pin, { className: `${base} text-chart-3` });
    default:
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: `${base} text-muted-foreground` });
  }
}
function StatCard({
  icon,
  label,
  value,
  delay,
  accentColor = "accent"
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { delay, duration: 0.4, ease: "easeOut" },
      className: "card-glass rounded-xl p-4 flex items-center gap-4 stat-card-hover group cursor-default",
      "data-ocid": "dashboard-stat-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn(
              "w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-smooth group-hover:scale-110",
              `bg-${accentColor}/10 border border-${accentColor}/20`
            ),
            children: icon
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-display font-bold text-foreground leading-none", children: value }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: label })
        ] })
      ]
    }
  );
}
function StorageBar({ used, total }) {
  const pct = Math.min(Number(used) / Number(total) * 100, 100);
  const danger = pct > 80;
  const mid = pct > 60;
  const barClass = danger ? "storage-bar-danger" : mid ? "storage-bar-high" : "storage-bar-low";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: 0.05, duration: 0.4, ease: "easeOut" },
      className: "card-glass rounded-xl p-5 col-span-full",
      "data-ocid": "dashboard-storage-bar",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3 gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-7 h-7 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center",
                style: { boxShadow: "0 0 8px oklch(var(--accent)/0.15)" },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-3.5 h-3.5 text-accent" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-foreground text-sm", children: "Vault Storage" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground font-mono", children: [
            formatBytes(used),
            " / ",
            formatBytes(total)
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-muted rounded-full overflow-hidden relative", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: cn("h-full rounded-full progress-shimmer", barClass),
            initial: { width: 0 },
            animate: { width: `${pct}%` },
            transition: { delay: 0.3, duration: 0.8, ease: "easeOut" },
            style: {
              boxShadow: pct > 0 ? `0 0 8px oklch(${danger ? "0.55 0.22 25" : "0.72 0.18 142"}/0.5)` : "none"
            }
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-2 font-mono", children: [
          pct.toFixed(1),
          "% used ·",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: danger ? "text-destructive/70" : "text-primary/70", children: [
            formatBytes(total - used),
            " available"
          ] })
        ] })
      ]
    }
  );
}
function RecentCard({ item, delay }) {
  const isNote = item.kind === "note";
  const title = isNote ? item.note.title : item.file.name;
  const meta = isNote ? relativeTime(item.note.updatedAt) : `${formatBytes(item.file.size)} · ${relativeTime(item.file.uploadedAt)}`;
  const inner = /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-3 p-3 rounded-lg bg-muted/30 border border-border/60 hover:border-primary/35 hover:bg-primary/5 transition-smooth group cursor-pointer",
      "data-ocid": "dashboard-recent-item",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-9 h-9 rounded-lg bg-card border border-border flex items-center justify-center shrink-0 group-hover:border-primary/30 transition-smooth",
            style: {
              boxShadow: "inset 0 1px 0 oklch(var(--foreground)/0.03)"
            },
            children: isNote ? /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-4 h-4 text-primary" }) : fileIcon(item.file.fileType)
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate group-hover:text-primary transition-smooth", children: title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: meta })
        ] }),
        isNote ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "outline",
            className: "text-[10px] shrink-0 border-primary/20 text-primary/70",
            children: "note"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "outline",
            className: "text-[10px] shrink-0 font-mono border-accent/20 text-accent/70",
            children: item.file.fileType
          }
        )
      ]
    }
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, x: -12 },
      animate: { opacity: 1, x: 0 },
      transition: { delay, duration: 0.35, ease: "easeOut" },
      children: isNote ? /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/vault/notes", search: { filter: "", noteId: item.note.id }, children: inner }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/vault/files", children: inner })
    }
  );
}
function ActivityRow({
  entry,
  delay
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, x: 12 },
      animate: { opacity: 1, x: 0 },
      transition: { delay, duration: 0.35, ease: "easeOut" },
      className: "flex items-start gap-3 py-2.5 border-b border-border/40 last:border-0 activity-accent",
      "data-ocid": "dashboard-activity-row",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-6 h-6 rounded-full bg-card border border-border flex items-center justify-center shrink-0 mt-0.5",
            style: { boxShadow: "0 0 4px oklch(var(--accent)/0.12)" },
            children: activityIcon(entry.action)
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-foreground leading-snug", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium capitalize", children: entry.action }),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground truncate inline-block max-w-[180px] align-bottom", children: entry.targetName })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground/60 mt-0.5 font-mono", children: relativeTime(entry.timestamp) })
        ] })
      ]
    }
  );
}
function FavoriteChip({
  item,
  delay
}) {
  const isNote = item.kind === "note";
  const title = isNote ? item.data.title : item.data.name;
  const chipClass = "flex items-center gap-2 px-3 py-2 rounded-lg bg-accent/8 border border-accent/20 hover:bg-accent/15 hover:border-accent/45 transition-smooth group";
  const chipContent = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3.5 h-3.5 text-accent shrink-0 fill-accent" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-foreground truncate max-w-[140px] group-hover:text-accent transition-smooth", children: title }),
    !isNote && /* @__PURE__ */ jsxRuntimeExports.jsx(
      Badge,
      {
        variant: "secondary",
        className: "text-[9px] shrink-0 ml-auto font-mono",
        children: item.data.fileType
      }
    )
  ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.9 },
      animate: { opacity: 1, scale: 1 },
      transition: { delay, duration: 0.3, ease: "easeOut" },
      "data-ocid": "dashboard-favorite-chip",
      children: isNote ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/vault/notes",
          search: { filter: "", noteId: item.data.id },
          className: chipClass,
          children: chipContent
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/vault/files", className: chipClass, children: chipContent })
    }
  );
}
function WelcomeScreen({ onOpenAI }) {
  const actions = [
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-6 h-6 text-primary" }),
      label: "Upload a file",
      description: "PDFs, slides, images and more",
      to: "/vault/files",
      isNote: false,
      ocid: "welcome-upload-btn"
    },
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-6 h-6 text-accent" }),
      label: "Create a note",
      description: "Capture ideas and study notes",
      to: "/vault/notes",
      isNote: true,
      ocid: "welcome-note-btn"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 24 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
      className: "flex flex-col items-center justify-center min-h-[60vh] text-center px-4",
      "data-ocid": "welcome-screen",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-24 h-24 rounded-3xl bg-primary/10 border-2 border-primary/25 flex items-center justify-center mb-6",
            style: { boxShadow: "0 0 48px oklch(var(--primary)/0.18)" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-10 h-10 text-primary" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.h1,
          {
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.12, duration: 0.4 },
            className: "font-display text-3xl md:text-4xl font-bold text-foreground mb-3",
            children: [
              "Welcome to",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-primary",
                  style: { textShadow: "0 0 28px oklch(var(--primary)/0.35)" },
                  children: "RPS Digital Vault"
                }
              ),
              " ",
              "🚀"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.p,
          {
            initial: { opacity: 0, y: 8 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.2, duration: 0.4 },
            className: "text-muted-foreground text-base max-w-md mb-10",
            children: "Your digital space for notes, files, and AI-powered learning. Get started by choosing an action below."
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.28, duration: 0.4 },
            className: "grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl mb-6",
            children: [
              actions.map((action, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { opacity: 0, scale: 0.92 },
                  animate: { opacity: 1, scale: 1 },
                  transition: { delay: 0.32 + i * 0.08, duration: 0.3 },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Link,
                    {
                      to: action.to,
                      search: action.isNote ? { filter: "", noteId: "" } : {},
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          className: "card-glass rounded-xl p-5 flex flex-col items-center gap-3 hover:border-primary/40 hover:bg-primary/5 transition-smooth cursor-pointer group",
                          "data-ocid": action.ocid,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center group-hover:border-primary/30 group-hover:scale-110 transition-smooth", children: action.icon }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm group-hover:text-primary transition-smooth", children: action.label }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: action.description })
                            ] })
                          ]
                        }
                      )
                    }
                  )
                },
                action.ocid
              )),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { opacity: 0, scale: 0.92 },
                  animate: { opacity: 1, scale: 1 },
                  transition: { delay: 0.48, duration: 0.3 },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: onOpenAI,
                      className: "w-full card-glass rounded-xl p-5 flex flex-col items-center gap-3 hover:border-primary/40 hover:bg-primary/5 transition-smooth cursor-pointer group",
                      "data-ocid": "welcome-ai-btn",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center group-hover:border-primary/30 group-hover:scale-110 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bot, { className: "w-6 h-6 text-chart-3" }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm group-hover:text-primary transition-smooth", children: "Ask AI" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Get AI-powered help instantly" })
                        ] })
                      ]
                    }
                  )
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.p,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { delay: 0.6, duration: 0.4 },
            className: "text-xs text-muted-foreground/50 flex items-center gap-1.5",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "w-3 h-3" }),
              "Your vault is secure and ready to use"
            ]
          }
        )
      ]
    }
  );
}
function EmptyState({
  icon,
  title,
  hint,
  toNotes,
  toLabel
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col items-center justify-center py-8 text-center gap-2",
      "data-ocid": "dashboard-empty-state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-11 h-11 rounded-full bg-muted border border-border flex items-center justify-center mb-1",
            style: { boxShadow: "0 0 12px oklch(var(--muted-foreground)/0.1)" },
            children: icon
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground max-w-[200px]", children: hint }),
        toNotes ? /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/vault/notes", search: { filter: "", noteId: "" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            className: "mt-2 text-xs hover:border-primary/40 hover:text-primary transition-smooth",
            children: [
              toLabel,
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3 h-3 ml-1" })
            ]
          }
        ) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/vault/files", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            className: "mt-2 text-xs hover:border-primary/40 hover:text-primary transition-smooth",
            children: [
              toLabel,
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3 h-3 ml-1" })
            ]
          }
        ) })
      ]
    }
  );
}
function DashboardPage() {
  const {
    data: notes = [],
    isLoading: notesLoading,
    fetchStatus: notesFetchStatus
  } = useNotes();
  const {
    data: files = [],
    isLoading: filesLoading,
    fetchStatus: filesFetchStatus
  } = useFiles();
  const { data: activity = [], isLoading: activityLoading } = useActivity();
  const { data: storage, isLoading: storageLoading } = useStorageStats();
  const notesActuallyLoading = notesLoading && notesFetchStatus !== "idle";
  const filesActuallyLoading = filesLoading && filesFetchStatus !== "idle";
  const loading = notesActuallyLoading || filesActuallyLoading;
  const backendUnavailable = notesFetchStatus === "idle" && filesFetchStatus === "idle";
  const isFirstVisit = !loading && notes.length === 0 && files.length === 0 || backendUnavailable;
  const openAIChat = () => {
    const aiBtn = document.querySelector(
      "[data-ocid='ai-chat-open-btn']"
    );
    aiBtn == null ? void 0 : aiBtn.click();
  };
  const recentItems = [
    ...notes.map((n) => ({ kind: "note", note: n })),
    ...files.map((f) => ({ kind: "file", file: f }))
  ].sort((a, b) => {
    const ta = a.kind === "note" ? a.note.updatedAt : a.file.uploadedAt;
    const tb = b.kind === "note" ? b.note.updatedAt : b.file.uploadedAt;
    return Number(tb - ta);
  }).slice(0, 5);
  const favoriteNotes = notes.filter((n) => n.isFavorite);
  const favoriteFiles = files.filter((f) => f.isFavorite);
  const allFavorites = [
    ...favoriteNotes.map((n) => ({ kind: "note", data: n })),
    ...favoriteFiles.map((f) => ({ kind: "file", data: f }))
  ];
  const recentActivityCount = activity.filter(
    (a) => Date.now() - Number(a.timestamp / 1000000n) < 864e5
  ).length;
  const hour = (/* @__PURE__ */ new Date()).getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    SectionErrorBoundary,
    {
      fallback: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center min-h-[60vh] text-center px-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4",
            style: { boxShadow: "0 0 32px oklch(var(--primary)/0.15)" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-8 h-8 text-primary" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-bold text-foreground mb-2", children: "RPS Digital Vault" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-sm mb-6", children: "Your vault is ready. The backend is warming up — notes and files will appear shortly." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          WelcomeScreen,
          {
            onOpenAI: () => {
              const aiBtn = document.querySelector(
                "[data-ocid='ai-chat-open-btn']"
              );
              aiBtn == null ? void 0 : aiBtn.click();
            }
          }
        )
      ] }),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 md:p-6 space-y-6 max-w-7xl mx-auto", children: [
        isFirstVisit && /* @__PURE__ */ jsxRuntimeExports.jsx(WelcomeScreen, { onOpenAI: openAIChat }),
        !isFirstVisit && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: -12 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.4, ease: "easeOut" },
              className: "flex items-start justify-between gap-4 flex-wrap",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-2xl md:text-3xl font-bold text-foreground tracking-tight", children: [
                    greeting,
                    ",",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "text-primary",
                        style: {
                          textShadow: "0 0 24px oklch(var(--primary)/0.35)"
                        },
                        children: "Scholar"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Your vault is secure and ready. Here's what's happening." })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/vault/notes", search: { filter: "", noteId: "" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      size: "sm",
                      variant: "outline",
                      className: "gap-1.5 text-xs hover:border-primary/40 hover:text-primary hover:bg-primary/5 transition-smooth",
                      "data-ocid": "dashboard-add-note-btn",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5" }),
                        " New Note"
                      ]
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/vault/files", search: {}, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      size: "sm",
                      className: "gap-1.5 text-xs bg-accent hover:bg-accent/90 text-accent-foreground btn-glow",
                      "data-ocid": "dashboard-upload-btn",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-3.5 h-3.5" }),
                        " Upload"
                      ]
                    }
                  ) })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SectionErrorBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(RecentActivityWidget, {}) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SectionErrorBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3", children: [
            storageLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-full h-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-full w-full rounded-xl" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
              StorageBar,
              {
                used: (storage == null ? void 0 : storage.used) ?? BigInt(0),
                total: (storage == null ? void 0 : storage.total) ?? BigInt(1073741824)
              }
            ),
            loading ? ["s1", "s2", "s3", "s4"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 rounded-xl" }, k)) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatCard,
                {
                  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-5 h-5 text-accent" }),
                  label: "Total Notes",
                  value: notes.length,
                  delay: 0.1,
                  accentColor: "accent"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatCard,
                {
                  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Files, { className: "w-5 h-5 text-primary" }),
                  label: "Total Files",
                  value: files.length,
                  delay: 0.15,
                  accentColor: "primary"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatCard,
                {
                  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-5 h-5 text-chart-3" }),
                  label: "Active Today",
                  value: recentActivityCount,
                  delay: 0.2,
                  accentColor: "chart-3"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatCard,
                {
                  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-5 h-5 text-chart-5" }),
                  label: "Favorites",
                  value: allFavorites.length,
                  delay: 0.25,
                  accentColor: "chart-5"
                }
              )
            ] })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SectionErrorBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.section,
              {
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.2, duration: 0.4, ease: "easeOut" },
                className: "lg:col-span-2 card-glass rounded-xl p-5",
                "data-ocid": "dashboard-recent-section",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 h-6 rounded-md bg-accent/10 border border-accent/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5 text-accent" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground text-sm", children: "Recently Added" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/vault/search", search: { q: "" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-accent hover:text-primary transition-smooth flex items-center gap-1", children: [
                      "View all ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3 h-3" })
                    ] }) })
                  ] }),
                  loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: ["r1", "r2", "r3", "r4"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-full rounded-lg" }, k)) }) : recentItems.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    EmptyState,
                    {
                      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-5 h-5 text-muted-foreground" }),
                      title: "Nothing yet",
                      hint: "Upload a file or create a note to see recent activity here.",
                      toNotes: false,
                      toLabel: "Upload file"
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: recentItems.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    RecentCard,
                    {
                      item,
                      delay: 0.25 + i * 0.07
                    },
                    item.kind === "note" ? item.note.id : item.file.id
                  )) })
                ]
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SectionErrorBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.section,
              {
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.3, duration: 0.4, ease: "easeOut" },
                className: "card-glass rounded-xl p-5 flex flex-col",
                "data-ocid": "dashboard-activity-section",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 h-6 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-3.5 h-3.5 text-primary" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground text-sm", children: "Activity" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/vault/activity", search: {}, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-accent hover:text-primary transition-smooth flex items-center gap-1", children: [
                      "Full log ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3 h-3" })
                    ] }) })
                  ] }),
                  activityLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3 flex-1", children: ["ac1", "ac2", "ac3", "ac4", "ac5"].map(
                    (k) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Skeleton,
                      {
                        className: "h-10 w-full rounded-lg"
                      },
                      k
                    )
                  ) }) : activity.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    EmptyState,
                    {
                      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-5 h-5 text-muted-foreground" }),
                      title: "No activity yet",
                      hint: "Your actions will appear here as you use the vault.",
                      toNotes: true,
                      toLabel: "Create a note"
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto max-h-72 pr-1", children: activity.slice(0, 10).map((entry, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    ActivityRow,
                    {
                      entry,
                      delay: 0.35 + i * 0.05
                    },
                    entry.id
                  )) })
                ]
              }
            ) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SectionErrorBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.section,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.4, duration: 0.4, ease: "easeOut" },
              className: "card-glass rounded-xl p-5",
              "data-ocid": "dashboard-favorites-section",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 h-6 rounded-md bg-accent/10 border border-accent/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3.5 h-3.5 text-accent fill-accent" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground text-sm", children: "Favorites" }),
                  allFavorites.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "secondary",
                      className: "text-[10px] ml-1 badge-glow",
                      children: allFavorites.length
                    }
                  )
                ] }) }),
                loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: ["f1", "f2", "f3"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-40 rounded-lg" }, k)) }) : allFavorites.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-center gap-3 py-4 text-muted-foreground",
                    "data-ocid": "dashboard-favorites-empty",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-4 h-4 shrink-0 opacity-40" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: "Star a note or file to pin it here for quick access." })
                    ]
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: allFavorites.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  FavoriteChip,
                  {
                    item,
                    delay: 0.45 + i * 0.06
                  },
                  item.kind === "note" ? item.data.id : item.data.id
                )) })
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SectionErrorBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DailyGoalWidget, {}) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4" })
        ] })
      ] })
    }
  );
}
export {
  DashboardPage as default
};
