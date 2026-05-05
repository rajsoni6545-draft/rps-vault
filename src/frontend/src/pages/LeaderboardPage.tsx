/**
 * LeaderboardPage — Aggregates real per-user localStorage data to rank all
 * users on this device by XP, study time, and streak.
 * Fully isolated — any error stays inside SectionErrorBoundary.
 */

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { SectionErrorBoundary } from "../components/SectionErrorBoundary";
import { useUserIdentity } from "../hooks/useUserIdentity";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function weekKeys(): string[] {
  const keys: string[] = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    keys.push(d.toISOString().slice(0, 10));
  }
  return keys;
}

function fmtMinutes(min: number): string {
  if (min < 60) return `${min}m`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

type Tab = "today" | "week" | "alltime";
type Column = "xp" | "time" | "streak";

interface LeaderRow {
  username: string;
  xp: number;
  time: number; // minutes
  streak: number;
  rank: number;
}

// ─── Inner component (isolates all logic) ─────────────────────────────────────

function LeaderboardInner() {
  const { getCurrentUser, getAllUsers, getUserData } = useUserIdentity();
  const currentUser = getCurrentUser();
  const [tab, setTab] = useState<Tab>("alltime");
  const [col, setCol] = useState<Column>("xp");

  const today = todayKey();
  const weekDays = weekKeys();

  const rows = useMemo<LeaderRow[]>(() => {
    const users = getAllUsers();
    const unsorted = users.map(({ username }) => {
      const data = getUserData(username);

      let xp = 0;
      let time = 0;

      if (tab === "today") {
        time = data.dailyStudyMinutes[today] ?? 0;
        xp = data.revisionSessions
          .filter((s) => s.date === today)
          .reduce((sum, s) => sum + s.xpEarned, 0);
      } else if (tab === "week") {
        time = weekDays.reduce(
          (sum, d) => sum + (data.dailyStudyMinutes[d] ?? 0),
          0,
        );
        xp = data.revisionSessions
          .filter((s) => weekDays.includes(s.date))
          .reduce((sum, s) => sum + s.xpEarned, 0);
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

  const rankMedal = (rank: number) => {
    if (rank === 1) return "🥇";
    if (rank === 2) return "🥈";
    if (rank === 3) return "🥉";
    return `#${rank}`;
  };

  const colValue = (row: LeaderRow) => {
    if (col === "xp") return `${row.xp} XP`;
    if (col === "time") return fmtMinutes(row.time);
    return `${row.streak} days`;
  };

  return (
    <div className="p-4 md:p-6 space-y-5 max-w-3xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-start justify-between gap-3 flex-wrap"
      >
        <div>
          <h1
            className="font-display text-2xl md:text-3xl font-bold text-foreground"
            data-ocid="leaderboard-title"
          >
            🏆 Leaderboard
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Rankings based on real study data from this device
          </p>
        </div>
      </motion.div>

      {/* Period tabs */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.35 }}
        className="flex gap-1 p-1 bg-muted/40 rounded-xl border border-border/60 w-fit"
        data-ocid="leaderboard-period-tabs"
      >
        {(["today", "week", "alltime"] as Tab[]).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            data-ocid={`leaderboard-tab-${t}`}
            className={cn(
              "px-4 py-1.5 rounded-lg text-sm font-medium transition-smooth",
              tab === t
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {t === "today" ? "Today" : t === "week" ? "This Week" : "All Time"}
          </button>
        ))}
      </motion.div>

      {/* Column toggle */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.35 }}
        className="flex gap-2 flex-wrap"
        data-ocid="leaderboard-col-toggle"
      >
        {(
          [
            { id: "xp", label: "⚡ XP" },
            { id: "time", label: "📚 Study Time" },
            { id: "streak", label: "🔥 Streak" },
          ] as { id: Column; label: string }[]
        ).map(({ id, label }) => (
          <Button
            key={id}
            variant={col === id ? "default" : "outline"}
            size="sm"
            onClick={() => setCol(id)}
            data-ocid={`leaderboard-col-${id}`}
            className={cn(
              "text-xs transition-smooth",
              col === id
                ? "bg-accent text-accent-foreground border-accent/40"
                : "hover:border-primary/30 hover:text-primary",
            )}
          >
            {label}
          </Button>
        ))}
      </motion.div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.4 }}
        className="card-glass rounded-xl overflow-hidden"
        data-ocid="leaderboard-table"
      >
        {/* Header row */}
        <div className="grid grid-cols-[48px_1fr_auto_auto] gap-2 px-4 py-3 border-b border-border/60 bg-muted/30">
          <span className="text-[11px] uppercase tracking-widest text-muted-foreground font-semibold">
            Rank
          </span>
          <span className="text-[11px] uppercase tracking-widest text-muted-foreground font-semibold">
            User
          </span>
          <span className="text-[11px] uppercase tracking-widest text-muted-foreground font-semibold text-right">
            {col === "xp" ? "XP" : col === "time" ? "Time" : "Streak"}
          </span>
          <span className="text-[11px] uppercase tracking-widest text-muted-foreground font-semibold text-right w-14">
            Streak
          </span>
        </div>

        {/* Empty state */}
        {!hasData && (
          <div
            className="flex flex-col items-center justify-center py-12 text-center gap-3 px-4"
            data-ocid="leaderboard-empty-state"
          >
            <span className="text-4xl">📖</span>
            <p className="text-sm font-medium text-foreground">
              No study data yet
            </p>
            <p className="text-xs text-muted-foreground max-w-xs">
              Start a revision session to appear on the leaderboard!
            </p>
          </div>
        )}

        {/* Rows */}
        {hasData &&
          rows.map((row, i) => {
            const isMe = row.username === currentUser;
            const top3 = row.rank <= 3;

            return (
              <motion.div
                key={row.username}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.22 + i * 0.05, duration: 0.3 }}
                data-ocid={`leaderboard-row.item.${i + 1}`}
                className={cn(
                  "grid grid-cols-[48px_1fr_auto_auto] gap-2 items-center px-4 py-3 border-b border-border/40 last:border-0 transition-smooth",
                  isMe
                    ? "bg-primary/8 border-l-2 border-l-primary"
                    : top3
                      ? "hover:bg-muted/30"
                      : "hover:bg-muted/20",
                )}
              >
                {/* Rank */}
                <span
                  className={cn(
                    "font-display font-bold text-sm",
                    row.rank === 1
                      ? "text-chart-5"
                      : row.rank === 2
                        ? "text-muted-foreground"
                        : row.rank === 3
                          ? "text-chart-3"
                          : "text-muted-foreground/60",
                  )}
                >
                  {rankMedal(row.rank)}
                </span>

                {/* Username */}
                <div className="flex items-center gap-2 min-w-0">
                  <div
                    className={cn(
                      "w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0",
                      isMe
                        ? "bg-primary/20 text-primary border border-primary/30"
                        : "bg-muted text-muted-foreground border border-border",
                    )}
                  >
                    {row.username.slice(0, 2).toUpperCase()}
                  </div>
                  <span
                    className={cn(
                      "text-sm font-medium truncate",
                      isMe ? "text-primary" : "text-foreground",
                    )}
                  >
                    {row.username}
                    {isMe && (
                      <Badge className="ml-1.5 text-[9px] px-1 py-0 badge-glow">
                        You
                      </Badge>
                    )}
                  </span>
                </div>

                {/* Primary metric */}
                <span
                  className={cn(
                    "text-sm font-semibold text-right font-mono tabular-nums",
                    top3 ? "text-primary" : "text-foreground",
                  )}
                >
                  {colValue(row)}
                </span>

                {/* Streak */}
                <span className="text-xs text-right w-14 tabular-nums text-muted-foreground">
                  {row.streak > 0 ? `🔥 ${row.streak}d` : "—"}
                </span>
              </motion.div>
            );
          })}
      </motion.div>

      <div className="h-4" />
    </div>
  );
}

// ─── Export ───────────────────────────────────────────────────────────────────

export default function LeaderboardPage() {
  return (
    <SectionErrorBoundary>
      <LeaderboardInner />
    </SectionErrorBoundary>
  );
}
