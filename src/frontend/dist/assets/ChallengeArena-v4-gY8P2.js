import { j as jsxRuntimeExports, r as reactExports, A as AnimatePresence, m as motion, aM as Trophy, X, Z as Zap, d as cn, L as Lock, v as Star } from "./index-DejwtqRQ.js";
import { C as CircleCheck } from "./circle-check-Dn4-vAJG.js";
class ChallengeArenaBoundary extends reactExports.Component {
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
    if (this.state.hasError) {
      return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-y-0 right-0 w-[380px] bg-zinc-900 border-l border-zinc-700/50 z-[60] flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-zinc-500 text-sm", children: "Feature temporarily unavailable" }) });
    }
    return this.props.children;
  }
}
const DAILY_CHALLENGES = [
  {
    id: "daily-revision",
    title: "Complete a 15-min revision session",
    description: "Study for at least 15 consecutive minutes",
    xp: 20,
    maxProgress: 15,
    getProgress: (d) => Math.min(15, Math.floor(d.totalStudyTime / 60))
  },
  {
    id: "daily-quiz",
    title: "Take a quiz with at least 5 questions",
    description: "Answer 5+ questions in any quiz session",
    xp: 15,
    maxProgress: 5,
    getProgress: (d) => Math.min(5, d.quizAttempts),
    dependsOn: "daily-revision"
  },
  {
    id: "daily-upload",
    title: "Upload a file to any subject",
    description: "Share knowledge by uploading a file",
    xp: 10,
    maxProgress: 1,
    getProgress: (d) => Math.min(1, d.uploadCount),
    dependsOn: "daily-quiz"
  }
];
const WEEKLY_CHALLENGES = [
  {
    id: "weekly-study",
    title: "Study for 3 hours total this week",
    description: "Accumulate 3 hours of revision time",
    xp: 100,
    maxProgress: 180,
    getProgress: (d) => Math.min(180, Math.floor(d.weeklyStudyTime / 60))
  },
  {
    id: "weekly-streak",
    title: "Complete all daily challenges 3 days in a row",
    description: "Consistency is key — 3 day streak",
    xp: 75,
    maxProgress: 3,
    getProgress: (d) => Math.min(3, d.revisionSessions),
    dependsOn: "weekly-study"
  },
  {
    id: "weekly-accuracy",
    title: "Reach 50% quiz accuracy",
    description: "Score at least 50% in your quiz sessions",
    xp: 50,
    maxProgress: 50,
    getProgress: (d) => Math.min(50, d.quizAccuracy),
    dependsOn: "weekly-streak"
  },
  {
    id: "weekly-uploads",
    title: "Upload 5 files",
    description: "Upload five files across any subject",
    xp: 40,
    maxProgress: 5,
    getProgress: (d) => Math.min(5, d.weeklyUploadCount),
    dependsOn: "weekly-accuracy"
  },
  {
    id: "weekly-visit",
    title: "Visit the vault 7 days straight",
    description: "Open the vault every day for a week",
    xp: 150,
    maxProgress: 7,
    getProgress: (d) => Math.min(7, d.visitStreak),
    dependsOn: "weekly-uploads"
  }
];
const STORAGE_KEY = "rps-vault-challenges";
function getMidnight() {
  const d = /* @__PURE__ */ new Date();
  d.setHours(23, 59, 59, 999);
  return d.getTime();
}
function getNextMonday() {
  const d = /* @__PURE__ */ new Date();
  const day = d.getDay();
  const daysUntilMonday = (1 - day + 7) % 7 || 7;
  d.setDate(d.getDate() + daysUntilMonday);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}
function loadStoredChallenges() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) throw new Error("no data");
    return JSON.parse(raw);
  } catch {
    return {
      dailyResetAt: getMidnight(),
      weeklyResetAt: getNextMonday(),
      completedIds: [],
      progressMap: {}
    };
  }
}
function saveStoredChallenges(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
  }
}
function loadUserData() {
  try {
    const username = localStorage.getItem("rps-vault-username") ?? "user";
    const raw = localStorage.getItem(`rps-vault-user-${username}`);
    const user = raw ? JSON.parse(raw) : {};
    return {
      totalStudyTime: user.totalStudyTime ?? 0,
      quizAccuracy: user.quizAccuracy ?? 0,
      uploadCount: user.uploadCount ?? 0,
      weeklyUploadCount: user.weeklyUploadCount ?? 0,
      weeklyStudyTime: user.weeklyStudyTime ?? 0,
      visitStreak: user.visitStreak ?? 0,
      quizAttempts: user.quizAttempts ?? 0,
      revisionSessions: user.revisionSessions ?? 0
    };
  } catch {
    return {
      totalStudyTime: 0,
      quizAccuracy: 0,
      uploadCount: 0,
      weeklyUploadCount: 0,
      weeklyStudyTime: 0,
      visitStreak: 0,
      quizAttempts: 0,
      revisionSessions: 0
    };
  }
}
function addXpToUser(xp) {
  try {
    const username = localStorage.getItem("rps-vault-username") ?? "user";
    const key = `rps-vault-user-${username}`;
    const raw = localStorage.getItem(key);
    const user = raw ? JSON.parse(raw) : {};
    user.xp = (user.xp ?? 0) + xp;
    localStorage.setItem(key, JSON.stringify(user));
  } catch {
  }
}
function getUserXp() {
  try {
    const username = localStorage.getItem("rps-vault-username") ?? "user";
    const raw = localStorage.getItem(`rps-vault-user-${username}`);
    const user = raw ? JSON.parse(raw) : {};
    return user.xp ?? 0;
  } catch {
    return 0;
  }
}
function computeStatus(challenge, completedIds, challenges, userData) {
  if (completedIds.includes(challenge.id)) return "completed";
  if (challenge.dependsOn) {
    const dep = challenges.find((c) => c.id === challenge.dependsOn);
    if (dep && !completedIds.includes(dep.id)) return "locked";
  }
  const progress = challenge.getProgress(userData);
  if (progress >= challenge.maxProgress) return "completed";
  return "in-progress";
}
function ChallengeCard({
  challenge,
  status,
  progress,
  onClaim
}) {
  const pct = Math.min(
    100,
    Math.round(progress / challenge.maxProgress * 100)
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      layout: true,
      className: cn(
        "rounded-xl border p-3.5 transition-colors",
        status === "completed" ? "bg-green-500/10 border-green-500/30" : status === "locked" ? "bg-zinc-800/30 border-zinc-700/30 opacity-60" : "bg-zinc-800/60 border-zinc-700/40"
      ),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn(
              "w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5",
              status === "completed" ? "bg-green-500/20 text-green-400" : status === "locked" ? "bg-zinc-700/40 text-zinc-500" : "bg-zinc-700/60 text-yellow-400"
            ),
            children: status === "completed" ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4" }) : status === "locked" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3.5 h-3.5" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 mb-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: cn(
                  "text-sm font-semibold leading-tight",
                  status === "locked" ? "text-zinc-500" : "text-zinc-100"
                ),
                children: challenge.title
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                className: cn(
                  "shrink-0 text-xs font-bold px-2 py-0.5 rounded-full",
                  status === "completed" ? "bg-green-500/20 text-green-400" : "bg-yellow-500/10 text-yellow-400"
                ),
                children: [
                  "+",
                  challenge.xp,
                  " XP"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-500 mb-2 leading-snug", children: status === "locked" ? "Complete previous challenge first" : challenge.description }),
          status !== "locked" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-1.5 bg-zinc-700/60 rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  className: cn(
                    "h-full rounded-full",
                    status === "completed" ? "bg-green-400" : "bg-yellow-400"
                  ),
                  initial: { width: 0 },
                  animate: { width: `${pct}%` },
                  transition: { duration: 0.6, ease: "easeOut" }
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-zinc-400 w-8 text-right shrink-0", children: [
                pct,
                "%"
              ] })
            ] }),
            status === "completed" && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => onClaim(challenge.id, challenge.xp),
                "data-ocid": `challenge-arena.claim_button.${challenge.id}`,
                className: "text-xs text-green-400 font-semibold hover:text-green-300 transition-colors",
                children: "✓ Completed"
              }
            ),
            status === "in-progress" && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-zinc-500", children: [
              progress,
              " / ",
              challenge.maxProgress
            ] })
          ] })
        ] })
      ] })
    }
  );
}
function ChallengeArenaInner({
  isOpen,
  onClose
}) {
  const [tab, setTab] = reactExports.useState("daily");
  const [stored, setStored] = reactExports.useState(loadStoredChallenges);
  const [userData, setUserData] = reactExports.useState(loadUserData);
  const [xp, setXp] = reactExports.useState(getUserXp);
  reactExports.useEffect(() => {
    try {
      const now = Date.now();
      let changed = false;
      const next = { ...stored };
      if (now > stored.dailyResetAt) {
        next.dailyResetAt = getMidnight();
        next.completedIds = next.completedIds.filter(
          (id) => !DAILY_CHALLENGES.some((c) => c.id === id)
        );
        changed = true;
      }
      if (now > stored.weeklyResetAt) {
        next.weeklyResetAt = getNextMonday();
        next.completedIds = next.completedIds.filter(
          (id) => !WEEKLY_CHALLENGES.some((c) => c.id === id)
        );
        changed = true;
      }
      if (changed) {
        setStored(next);
        saveStoredChallenges(next);
      }
    } catch {
    }
  }, [stored]);
  reactExports.useEffect(() => {
    if (isOpen) {
      setUserData(loadUserData());
      setXp(getUserXp());
    }
  }, [isOpen]);
  const handleClaim = reactExports.useCallback(
    (id, xpAmount) => {
      try {
        if (stored.completedIds.includes(id)) return;
        const next = {
          ...stored,
          completedIds: [...stored.completedIds, id]
        };
        setStored(next);
        saveStoredChallenges(next);
        addXpToUser(xpAmount);
        setXp((prev) => prev + xpAmount);
      } catch {
      }
    },
    [stored]
  );
  const challenges = tab === "daily" ? DAILY_CHALLENGES : WEEKLY_CHALLENGES;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: isOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        className: "fixed inset-0 bg-black/40 z-[59]",
        onClick: onClose
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { x: "100%" },
        animate: { x: 0 },
        exit: { x: "100%" },
        transition: { type: "spring", stiffness: 340, damping: 34 },
        className: "fixed inset-y-0 right-0 w-[380px] max-w-full bg-zinc-900 border-l border-zinc-700/50 z-[60] flex flex-col",
        "data-ocid": "challenge-arena.panel",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3.5 border-b border-zinc-700/50 bg-zinc-900/90 backdrop-blur-sm shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-yellow-500/15 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-4 h-4 text-yellow-400" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-bold text-zinc-100", children: "Challenge Arena" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-500", children: "Earn XP, climb ranks" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: onClose,
                "data-ocid": "challenge-arena.close_button",
                "aria-label": "Close challenge arena",
                className: "w-7 h-7 rounded-lg flex items-center justify-center text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 transition-colors",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-4 mt-3 mb-2 rounded-xl bg-gradient-to-r from-yellow-500/10 to-amber-500/10 border border-yellow-500/20 px-4 py-3 flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-yellow-500/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-5 h-5 text-yellow-400" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-400", children: "Total XP Earned" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold text-yellow-400", children: xp.toLocaleString() })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 mx-4 mb-3 mt-1 bg-zinc-800/60 rounded-lg p-0.5 shrink-0", children: ["daily", "weekly"].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setTab(t),
              "data-ocid": `challenge-arena.${t}_tab`,
              className: cn(
                "flex-1 py-1.5 text-xs font-semibold rounded-md transition-colors capitalize",
                tab === t ? "bg-zinc-700 text-zinc-100" : "text-zinc-500 hover:text-zinc-300"
              ),
              children: t === "daily" ? "📅 Daily" : "📆 Weekly"
            },
            t
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto px-4 pb-6 space-y-2.5", children: challenges.map((challenge) => {
            const status = computeStatus(
              challenge,
              stored.completedIds,
              challenges,
              userData
            );
            const progress = challenge.getProgress(userData);
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              ChallengeCard,
              {
                challenge,
                status,
                progress,
                onClaim: handleClaim
              },
              challenge.id
            );
          }) })
        ]
      }
    )
  ] }) });
}
function ChallengeArena({
  isOpen,
  onClose
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ChallengeArenaBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChallengeArenaInner, { isOpen, onClose }) });
}
export {
  ChallengeArena
};
