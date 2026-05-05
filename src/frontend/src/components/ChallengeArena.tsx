/**
 * ChallengeArena — Gamified daily/weekly challenge panel.
 * Slide-in from right. Fully isolated — never affects vault on error.
 */

import { cn } from "@/lib/utils";
import { CheckCircle2, Lock, Star, Trophy, X, Zap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  Component,
  type ErrorInfo,
  type ReactNode,
  useCallback,
  useEffect,
  useState,
} from "react";

// ── Error boundary ──────────────────────────────────────────────────────────

class ChallengeArenaBoundary extends Component<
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
      console.warn("[ChallengeArena] error (vault unaffected):", err, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="fixed inset-y-0 right-0 w-[380px] bg-zinc-900 border-l border-zinc-700/50 z-[60] flex items-center justify-center">
          <p className="text-zinc-500 text-sm">
            Feature temporarily unavailable
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

// ── Types ───────────────────────────────────────────────────────────────────

type ChallengeStatus = "in-progress" | "completed" | "locked";

interface Challenge {
  id: string;
  title: string;
  description: string;
  xp: number;
  maxProgress: number;
  getProgress: (data: ChallengeData) => number;
  dependsOn?: string;
}

interface ChallengeData {
  totalStudyTime: number; // seconds
  quizAccuracy: number; // 0-100
  uploadCount: number;
  weeklyUploadCount: number;
  weeklyStudyTime: number; // seconds
  visitStreak: number;
  quizAttempts: number;
  revisionSessions: number;
}

interface StoredChallenges {
  dailyResetAt: number;
  weeklyResetAt: number;
  completedIds: string[];
  progressMap: Record<string, number>;
}

// ── Challenge definitions ───────────────────────────────────────────────────

const DAILY_CHALLENGES: Challenge[] = [
  {
    id: "daily-revision",
    title: "Complete a 15-min revision session",
    description: "Study for at least 15 consecutive minutes",
    xp: 20,
    maxProgress: 15,
    getProgress: (d) => Math.min(15, Math.floor(d.totalStudyTime / 60)),
  },
  {
    id: "daily-quiz",
    title: "Take a quiz with at least 5 questions",
    description: "Answer 5+ questions in any quiz session",
    xp: 15,
    maxProgress: 5,
    getProgress: (d) => Math.min(5, d.quizAttempts),
    dependsOn: "daily-revision",
  },
  {
    id: "daily-upload",
    title: "Upload a file to any subject",
    description: "Share knowledge by uploading a file",
    xp: 10,
    maxProgress: 1,
    getProgress: (d) => Math.min(1, d.uploadCount),
    dependsOn: "daily-quiz",
  },
];

const WEEKLY_CHALLENGES: Challenge[] = [
  {
    id: "weekly-study",
    title: "Study for 3 hours total this week",
    description: "Accumulate 3 hours of revision time",
    xp: 100,
    maxProgress: 180,
    getProgress: (d) => Math.min(180, Math.floor(d.weeklyStudyTime / 60)),
  },
  {
    id: "weekly-streak",
    title: "Complete all daily challenges 3 days in a row",
    description: "Consistency is key — 3 day streak",
    xp: 75,
    maxProgress: 3,
    getProgress: (d) => Math.min(3, d.revisionSessions),
    dependsOn: "weekly-study",
  },
  {
    id: "weekly-accuracy",
    title: "Reach 50% quiz accuracy",
    description: "Score at least 50% in your quiz sessions",
    xp: 50,
    maxProgress: 50,
    getProgress: (d) => Math.min(50, d.quizAccuracy),
    dependsOn: "weekly-streak",
  },
  {
    id: "weekly-uploads",
    title: "Upload 5 files",
    description: "Upload five files across any subject",
    xp: 40,
    maxProgress: 5,
    getProgress: (d) => Math.min(5, d.weeklyUploadCount),
    dependsOn: "weekly-accuracy",
  },
  {
    id: "weekly-visit",
    title: "Visit the vault 7 days straight",
    description: "Open the vault every day for a week",
    xp: 150,
    maxProgress: 7,
    getProgress: (d) => Math.min(7, d.visitStreak),
    dependsOn: "weekly-uploads",
  },
];

// ── Helpers ─────────────────────────────────────────────────────────────────

const STORAGE_KEY = "rps-vault-challenges";

function getMidnight(): number {
  const d = new Date();
  d.setHours(23, 59, 59, 999);
  return d.getTime();
}

function getNextMonday(): number {
  const d = new Date();
  const day = d.getDay(); // 0=Sun, 1=Mon
  const daysUntilMonday = (1 - day + 7) % 7 || 7;
  d.setDate(d.getDate() + daysUntilMonday);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

function loadStoredChallenges(): StoredChallenges {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) throw new Error("no data");
    return JSON.parse(raw) as StoredChallenges;
  } catch {
    return {
      dailyResetAt: getMidnight(),
      weeklyResetAt: getNextMonday(),
      completedIds: [],
      progressMap: {},
    };
  }
}

function saveStoredChallenges(data: StoredChallenges) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore storage errors
  }
}

function loadUserData(): ChallengeData {
  try {
    const username = localStorage.getItem("rps-vault-username") ?? "user";
    const raw = localStorage.getItem(`rps-vault-user-${username}`);
    const user = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
    return {
      totalStudyTime: (user.totalStudyTime as number) ?? 0,
      quizAccuracy: (user.quizAccuracy as number) ?? 0,
      uploadCount: (user.uploadCount as number) ?? 0,
      weeklyUploadCount: (user.weeklyUploadCount as number) ?? 0,
      weeklyStudyTime: (user.weeklyStudyTime as number) ?? 0,
      visitStreak: (user.visitStreak as number) ?? 0,
      quizAttempts: (user.quizAttempts as number) ?? 0,
      revisionSessions: (user.revisionSessions as number) ?? 0,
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
      revisionSessions: 0,
    };
  }
}

function addXpToUser(xp: number) {
  try {
    const username = localStorage.getItem("rps-vault-username") ?? "user";
    const key = `rps-vault-user-${username}`;
    const raw = localStorage.getItem(key);
    const user = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
    user.xp = ((user.xp as number) ?? 0) + xp;
    localStorage.setItem(key, JSON.stringify(user));
  } catch {
    // ignore
  }
}

function getUserXp(): number {
  try {
    const username = localStorage.getItem("rps-vault-username") ?? "user";
    const raw = localStorage.getItem(`rps-vault-user-${username}`);
    const user = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
    return (user.xp as number) ?? 0;
  } catch {
    return 0;
  }
}

function computeStatus(
  challenge: Challenge,
  completedIds: string[],
  challenges: Challenge[],
  userData: ChallengeData,
): ChallengeStatus {
  if (completedIds.includes(challenge.id)) return "completed";
  if (challenge.dependsOn) {
    const dep = challenges.find((c) => c.id === challenge.dependsOn);
    if (dep && !completedIds.includes(dep.id)) return "locked";
  }
  const progress = challenge.getProgress(userData);
  if (progress >= challenge.maxProgress) return "completed";
  return "in-progress";
}

// ── ChallengeCard ───────────────────────────────────────────────────────────

function ChallengeCard({
  challenge,
  status,
  progress,
  onClaim,
}: {
  challenge: Challenge;
  status: ChallengeStatus;
  progress: number;
  onClaim: (id: string, xp: number) => void;
}) {
  const pct = Math.min(
    100,
    Math.round((progress / challenge.maxProgress) * 100),
  );

  return (
    <motion.div
      layout
      className={cn(
        "rounded-xl border p-3.5 transition-colors",
        status === "completed"
          ? "bg-green-500/10 border-green-500/30"
          : status === "locked"
            ? "bg-zinc-800/30 border-zinc-700/30 opacity-60"
            : "bg-zinc-800/60 border-zinc-700/40",
      )}
    >
      <div className="flex items-start gap-3">
        <div
          className={cn(
            "w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5",
            status === "completed"
              ? "bg-green-500/20 text-green-400"
              : status === "locked"
                ? "bg-zinc-700/40 text-zinc-500"
                : "bg-zinc-700/60 text-yellow-400",
          )}
        >
          {status === "completed" ? (
            <CheckCircle2 className="w-4 h-4" />
          ) : status === "locked" ? (
            <Lock className="w-3.5 h-3.5" />
          ) : (
            <Star className="w-3.5 h-3.5" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-0.5">
            <p
              className={cn(
                "text-sm font-semibold leading-tight",
                status === "locked" ? "text-zinc-500" : "text-zinc-100",
              )}
            >
              {challenge.title}
            </p>
            <span
              className={cn(
                "shrink-0 text-xs font-bold px-2 py-0.5 rounded-full",
                status === "completed"
                  ? "bg-green-500/20 text-green-400"
                  : "bg-yellow-500/10 text-yellow-400",
              )}
            >
              +{challenge.xp} XP
            </span>
          </div>
          <p className="text-xs text-zinc-500 mb-2 leading-snug">
            {status === "locked"
              ? "Complete previous challenge first"
              : challenge.description}
          </p>
          {status !== "locked" && (
            <>
              <div className="flex items-center gap-2 mb-2">
                <div className="flex-1 h-1.5 bg-zinc-700/60 rounded-full overflow-hidden">
                  <motion.div
                    className={cn(
                      "h-full rounded-full",
                      status === "completed" ? "bg-green-400" : "bg-yellow-400",
                    )}
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  />
                </div>
                <span className="text-xs text-zinc-400 w-8 text-right shrink-0">
                  {pct}%
                </span>
              </div>
              {status === "completed" && (
                <button
                  type="button"
                  onClick={() => onClaim(challenge.id, challenge.xp)}
                  data-ocid={`challenge-arena.claim_button.${challenge.id}`}
                  className="text-xs text-green-400 font-semibold hover:text-green-300 transition-colors"
                >
                  ✓ Completed
                </button>
              )}
              {status === "in-progress" && (
                <span className="text-xs text-zinc-500">
                  {progress} / {challenge.maxProgress}
                </span>
              )}
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// ── Inner component ─────────────────────────────────────────────────────────

function ChallengeArenaInner({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<"daily" | "weekly">("daily");
  const [stored, setStored] = useState<StoredChallenges>(loadStoredChallenges);
  const [userData, setUserData] = useState<ChallengeData>(loadUserData);
  const [xp, setXp] = useState<number>(getUserXp);

  // Reset expired challenges
  useEffect(() => {
    try {
      const now = Date.now();
      let changed = false;
      const next = { ...stored };
      if (now > stored.dailyResetAt) {
        next.dailyResetAt = getMidnight();
        next.completedIds = next.completedIds.filter(
          (id) => !DAILY_CHALLENGES.some((c) => c.id === id),
        );
        changed = true;
      }
      if (now > stored.weeklyResetAt) {
        next.weeklyResetAt = getNextMonday();
        next.completedIds = next.completedIds.filter(
          (id) => !WEEKLY_CHALLENGES.some((c) => c.id === id),
        );
        changed = true;
      }
      if (changed) {
        setStored(next);
        saveStoredChallenges(next);
      }
    } catch {
      // ignore
    }
  }, [stored]);

  // Refresh user data when panel opens
  useEffect(() => {
    if (isOpen) {
      setUserData(loadUserData());
      setXp(getUserXp());
    }
  }, [isOpen]);

  const handleClaim = useCallback(
    (id: string, xpAmount: number) => {
      try {
        if (stored.completedIds.includes(id)) return;
        const next: StoredChallenges = {
          ...stored,
          completedIds: [...stored.completedIds, id],
        };
        setStored(next);
        saveStoredChallenges(next);
        addXpToUser(xpAmount);
        setXp((prev) => prev + xpAmount);
      } catch {
        // ignore
      }
    },
    [stored],
  );

  const challenges = tab === "daily" ? DAILY_CHALLENGES : WEEKLY_CHALLENGES;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-[59]"
            onClick={onClose}
          />
          {/* Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 340, damping: 34 }}
            className="fixed inset-y-0 right-0 w-[380px] max-w-full bg-zinc-900 border-l border-zinc-700/50 z-[60] flex flex-col"
            data-ocid="challenge-arena.panel"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-zinc-700/50 bg-zinc-900/90 backdrop-blur-sm shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-yellow-500/15 flex items-center justify-center">
                  <Trophy className="w-4 h-4 text-yellow-400" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-zinc-100">
                    Challenge Arena
                  </h2>
                  <p className="text-xs text-zinc-500">Earn XP, climb ranks</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                data-ocid="challenge-arena.close_button"
                aria-label="Close challenge arena"
                className="w-7 h-7 rounded-lg flex items-center justify-center text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* XP widget */}
            <div className="mx-4 mt-3 mb-2 rounded-xl bg-gradient-to-r from-yellow-500/10 to-amber-500/10 border border-yellow-500/20 px-4 py-3 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-yellow-500/20 flex items-center justify-center">
                <Zap className="w-5 h-5 text-yellow-400" />
              </div>
              <div>
                <p className="text-xs text-zinc-400">Total XP Earned</p>
                <p className="text-xl font-bold text-yellow-400">
                  {xp.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 mx-4 mb-3 mt-1 bg-zinc-800/60 rounded-lg p-0.5 shrink-0">
              {(["daily", "weekly"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTab(t)}
                  data-ocid={`challenge-arena.${t}_tab`}
                  className={cn(
                    "flex-1 py-1.5 text-xs font-semibold rounded-md transition-colors capitalize",
                    tab === t
                      ? "bg-zinc-700 text-zinc-100"
                      : "text-zinc-500 hover:text-zinc-300",
                  )}
                >
                  {t === "daily" ? "📅 Daily" : "📆 Weekly"}
                </button>
              ))}
            </div>

            {/* Challenge list */}
            <div className="flex-1 overflow-y-auto px-4 pb-6 space-y-2.5">
              {challenges.map((challenge) => {
                const status = computeStatus(
                  challenge,
                  stored.completedIds,
                  challenges,
                  userData,
                );
                const progress = challenge.getProgress(userData);
                return (
                  <ChallengeCard
                    key={challenge.id}
                    challenge={challenge}
                    status={status}
                    progress={progress}
                    onClaim={handleClaim}
                  />
                );
              })}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ── Public export ───────────────────────────────────────────────────────────

export function ChallengeArena({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  return (
    <ChallengeArenaBoundary>
      <ChallengeArenaInner isOpen={isOpen} onClose={onClose} />
    </ChallengeArenaBoundary>
  );
}
