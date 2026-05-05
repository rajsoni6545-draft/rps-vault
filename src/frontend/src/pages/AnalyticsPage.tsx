/**
 * AnalyticsPage — Per-user study analytics dashboard.
 * Reads all data from localStorage (rps-vault-user-{username}).
 * No backend calls. Each card wrapped in SectionErrorBoundary.
 */

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  BookOpen,
  Brain,
  CheckCircle2,
  Flame,
  Star,
  Target,
  TrendingUp,
  User,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { SectionErrorBoundary } from "../components/SectionErrorBoundary";

// ──────────────────────────── Types ───────────────────────────────

interface RevisionSession {
  date: string; // YYYY-MM-DD
  durationMinutes: number;
  xpEarned?: number;
}

interface QuizSession {
  date: string;
  score: number;
  total: number;
  accuracy: number;
  weakSubjects: string[];
}

interface QuizStats {
  totalAttempted: number;
  correct: number;
  wrong: number;
  history: QuizSession[];
  weakAreas: string[];
}

interface UserData {
  username?: string;
  xp?: number;
  streak?: number;
  dailyGoalMinutes?: number;
  revisionSessions?: RevisionSession[];
  subjectUsage?: Record<string, number>; // subject -> minutes
  quizStats?: QuizStats;
}

// ──────────────────────────── localStorage helpers ────────────────

function loadUserData(username: string): UserData {
  try {
    const raw = localStorage.getItem(`rps-vault-user-${username}`);
    if (!raw) return {};
    return JSON.parse(raw) as UserData;
  } catch {
    return {};
  }
}

function saveUserData(username: string, data: UserData): void {
  try {
    const raw = localStorage.getItem(`rps-vault-user-${username}`);
    const existing: UserData = raw ? (JSON.parse(raw) as UserData) : {};
    localStorage.setItem(
      `rps-vault-user-${username}`,
      JSON.stringify({ ...existing, ...data }),
    );
  } catch {
    // silently ignore
  }
}

function getCurrentUsername(): string {
  try {
    return localStorage.getItem("rps-vault-current-user") ?? "";
  } catch {
    return "";
  }
}

function formatMinutes(total: number): string {
  if (total < 60) return `${Math.round(total)}m`;
  const h = Math.floor(total / 60);
  const m = Math.round(total % 60);
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function getLastNDays(n: number): string[] {
  const days: string[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d.toISOString().slice(0, 10));
  }
  return days;
}

function dayLabel(dateStr: string): string {
  const d = new Date(`${dateStr}T00:00:00`);
  return d.toLocaleDateString(undefined, { weekday: "short" }).slice(0, 2);
}

// ──────────────────────────── No-User Banner ──────────────────────

function NoUserBanner() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-16 text-center"
      data-ocid="analytics.no-user-state"
    >
      <div className="w-16 h-16 rounded-2xl bg-destructive/10 border border-destructive/20 flex items-center justify-center mb-4">
        <AlertTriangle className="w-8 h-8 text-destructive" />
      </div>
      <h2 className="font-display text-lg font-bold text-foreground mb-2">
        Profile Not Set Up
      </h2>
      <p className="text-sm text-muted-foreground mb-6 max-w-xs">
        Set your username from the vault home page to see your personal
        analytics.
      </p>
      <Link to="/vault">
        <Button data-ocid="analytics.setup-btn" className="gap-2">
          <User className="w-4 h-4" /> Go to Vault
        </Button>
      </Link>
    </motion.div>
  );
}

// ──────────────────────────── Study Time Card ─────────────────────

function StudyTimeCard({ sessions }: { sessions: RevisionSession[] }) {
  const days = getLastNDays(7);

  const minutesByDay = useMemo(() => {
    const map: Record<string, number> = {};
    for (const d of days) map[d] = 0;
    for (const s of sessions) {
      const day = s.date.slice(0, 10);
      if (map[day] !== undefined) map[day] += s.durationMinutes;
    }
    return map;
  }, [sessions, days]);

  const todayMinutes = minutesByDay[todayKey()] ?? 0;
  const weekMinutes = Object.values(minutesByDay).reduce((a, b) => a + b, 0);
  const totalMinutes = sessions.reduce((a, s) => a + s.durationMinutes, 0);
  const maxBarMins = Math.max(...Object.values(minutesByDay), 1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="card-glass rounded-2xl p-5 space-y-4"
      data-ocid="analytics.study-time-card"
    >
      <div className="flex items-center gap-2 mb-1">
        <div className="w-7 h-7 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
          <BookOpen className="w-3.5 h-3.5 text-primary" />
        </div>
        <h3 className="font-display font-semibold text-foreground text-sm">
          Study Time
        </h3>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "All-time", value: formatMinutes(totalMinutes) },
          { label: "This week", value: formatMinutes(weekMinutes) },
          { label: "Today", value: formatMinutes(todayMinutes) },
        ].map(({ label, value }) => (
          <div key={label} className="rounded-xl bg-muted/40 p-3 text-center">
            <p className="text-base font-bold font-display text-foreground">
              {value}
            </p>
            <p className="text-[10px] text-muted-foreground mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* 7-day bar chart */}
      <div>
        <p className="text-[10px] text-muted-foreground uppercase tracking-wide mb-2">
          Last 7 days
        </p>
        <div
          className="flex items-end gap-1.5 h-20"
          data-ocid="analytics.study-chart"
        >
          {days.map((day) => {
            const mins = minutesByDay[day] ?? 0;
            const heightPct = Math.max(
              (mins / maxBarMins) * 100,
              mins > 0 ? 6 : 2,
            );
            const isToday = day === todayKey();
            return (
              <div
                key={day}
                className="flex-1 flex flex-col items-center gap-1"
              >
                <div
                  className="w-full relative flex items-end"
                  style={{ height: "68px" }}
                >
                  <div
                    className={cn(
                      "w-full rounded-t-md transition-smooth",
                      isToday ? "bg-primary" : "bg-primary/30",
                    )}
                    style={{
                      height: `${heightPct}%`,
                      minHeight: "2px",
                      boxShadow: isToday
                        ? "0 0 8px oklch(var(--primary)/0.4)"
                        : "none",
                    }}
                    title={`${dayLabel(day)}: ${formatMinutes(mins)}`}
                  />
                </div>
                <span
                  className={cn(
                    "text-[9px]",
                    isToday
                      ? "text-primary font-bold"
                      : "text-muted-foreground/60",
                  )}
                >
                  {dayLabel(day)}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

// ──────────────────────────── Subject Usage Card ──────────────────

function SubjectUsageCard({ usage }: { usage: Record<string, number> }) {
  const sorted = useMemo(() => {
    return Object.entries(usage)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5);
  }, [usage]);

  const maxMins = sorted[0]?.[1] ?? 1;
  const topSubject = sorted[0]?.[0] ?? null;

  const SUBJECT_COLORS: Record<string, string> = {
    Physics: "oklch(0.65 0.16 190)",
    Chemistry: "oklch(0.65 0.2 25)",
    Biology: "oklch(0.72 0.18 142)",
    Maths: "oklch(0.7 0.12 85)",
    History: "oklch(0.65 0.15 340)",
    Geography: "oklch(0.72 0.18 142)",
    English: "oklch(0.65 0.16 190)",
    Economics: "oklch(0.7 0.12 85)",
    General: "oklch(0.52 0.012 250)",
  };

  function getColor(subject: string): string {
    return SUBJECT_COLORS[subject] ?? "oklch(var(--primary))";
  }

  if (sorted.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="card-glass rounded-2xl p-5"
        data-ocid="analytics.subject-card"
      >
        <div className="flex items-center gap-2 mb-4">
          <div className="w-7 h-7 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center">
            <Star className="w-3.5 h-3.5 text-accent" />
          </div>
          <h3 className="font-display font-semibold text-foreground text-sm">
            Subject Usage
          </h3>
        </div>
        <p className="text-sm text-muted-foreground text-center py-6">
          No subject data yet.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
      className="card-glass rounded-2xl p-5 space-y-4"
      data-ocid="analytics.subject-card"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center">
            <Star className="w-3.5 h-3.5 text-accent" />
          </div>
          <h3 className="font-display font-semibold text-foreground text-sm">
            Subject Usage
          </h3>
        </div>
        {topSubject && (
          <Badge
            variant="outline"
            className="text-[10px] border-primary/30 text-primary"
          >
            Most: {topSubject}
          </Badge>
        )}
      </div>

      <div className="space-y-3">
        {sorted.map(([subject, mins]) => {
          const pct = Math.max((mins / maxMins) * 100, 4);
          const color = getColor(subject);
          return (
            <div key={subject} className="space-y-1">
              <div className="flex justify-between items-center">
                <span className="text-xs font-medium text-foreground">
                  {subject}
                </span>
                <span className="text-[10px] font-mono text-muted-foreground">
                  {formatMinutes(mins)}
                </span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-smooth"
                  style={{
                    width: `${pct}%`,
                    background: color,
                    boxShadow: `0 0 6px ${color}60`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

// ──────────────────────────── Quiz Accuracy Card ──────────────────

function QuizAccuracyCard({ quizStats }: { quizStats: QuizStats }) {
  const overallAccuracy =
    quizStats.totalAttempted > 0
      ? (quizStats.correct / quizStats.totalAttempted) * 100
      : 0;

  // Last 5 sessions sparkline values (0-100)
  const sparkline = quizStats.history.slice(-5).map((s) => s.accuracy);

  const accuracyColor =
    overallAccuracy >= 80
      ? "text-emerald-400"
      : overallAccuracy >= 50
        ? "text-yellow-400"
        : "text-destructive";

  const maxSpark = Math.max(...sparkline, 1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="card-glass rounded-2xl p-5 space-y-4"
      data-ocid="analytics.quiz-card"
    >
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
          <Brain className="w-3.5 h-3.5 text-primary" />
        </div>
        <h3 className="font-display font-semibold text-foreground text-sm">
          Quiz Accuracy
        </h3>
      </div>

      {/* Big number */}
      <div className="flex items-end gap-3">
        <p
          className={cn(
            "text-5xl font-display font-bold leading-none",
            accuracyColor,
          )}
        >
          {overallAccuracy.toFixed(0)}%
        </p>
        <div className="pb-1">
          <p className="text-xs text-muted-foreground">
            {quizStats.totalAttempted} total
          </p>
          <div className="flex items-center gap-1 mt-0.5">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            <span className="text-[10px] text-muted-foreground">
              {Math.floor(quizStats.correct)} correct
            </span>
          </div>
        </div>
      </div>

      {/* Sparkline — last 5 sessions */}
      {sparkline.length > 1 && (
        <div data-ocid="analytics.quiz-sparkline">
          <p className="text-[10px] text-muted-foreground uppercase tracking-wide mb-2">
            Last 5 sessions
          </p>
          <div className="flex items-end gap-1.5 h-10">
            {sparkline.map((val, i) => {
              const h = Math.max((val / maxSpark) * 100, 5);
              const sparkColor =
                val >= 80
                  ? "bg-emerald-400"
                  : val >= 50
                    ? "bg-yellow-400"
                    : "bg-destructive/70";
              // Use value+index string as a stable display key for sparkline dots
              const sparkKey = `spark-val${Math.round(val)}-pos${i}`;
              return (
                <div
                  key={sparkKey}
                  className="flex-1 flex items-end"
                  style={{ height: "40px" }}
                >
                  <div
                    className={cn(
                      "w-full rounded-t-sm transition-smooth",
                      sparkColor,
                    )}
                    style={{ height: `${h}%`, minHeight: "2px" }}
                    title={`${val.toFixed(0)}%`}
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Weak areas */}
      {quizStats.weakAreas.length > 0 && (
        <div>
          <p className="text-[10px] text-muted-foreground uppercase tracking-wide mb-1.5">
            Needs work
          </p>
          <div className="flex flex-wrap gap-1.5">
            {quizStats.weakAreas.map((area) => (
              <Badge
                key={area}
                variant="outline"
                className="text-[10px] border-yellow-500/30 text-yellow-400"
              >
                {area}
              </Badge>
            ))}
          </div>
        </div>
      )}

      <Link to="/vault/study/quiz">
        <Button
          variant="outline"
          size="sm"
          className="w-full text-xs gap-1.5 hover:border-primary/40 hover:text-primary transition-smooth"
          data-ocid="analytics.take-quiz-btn"
        >
          <Brain className="w-3.5 h-3.5" /> Take a Quiz
        </Button>
      </Link>
    </motion.div>
  );
}

// ──────────────────────────── Goals Card ─────────────────────────

function GoalsCard({
  username,
  userData,
  todayMinutes,
}: {
  username: string;
  userData: UserData;
  todayMinutes: number;
}) {
  const [goal, setGoal] = useState(userData.dailyGoalMinutes ?? 60);
  const [editing, setEditing] = useState(false);
  const [editVal, setEditVal] = useState(String(goal));

  const progressPct = Math.min((todayMinutes / goal) * 100, 100);
  const achieved = todayMinutes >= goal;

  const saveGoal = useCallback(() => {
    const n = Number.parseInt(editVal, 10);
    if (!Number.isNaN(n) && n > 0) {
      setGoal(n);
      saveUserData(username, { dailyGoalMinutes: n });
    }
    setEditing(false);
  }, [editVal, username]);

  const progressColor = achieved
    ? "bg-emerald-400"
    : progressPct >= 60
      ? "bg-primary"
      : "bg-primary/50";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25 }}
      className="card-glass rounded-2xl p-5 space-y-4"
      data-ocid="analytics.goals-card"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-chart-3/10 border border-chart-3/20 flex items-center justify-center">
            <Target className="w-3.5 h-3.5 text-chart-3" />
          </div>
          <h3 className="font-display font-semibold text-foreground text-sm">
            Daily Goal
          </h3>
        </div>
        {achieved && (
          <Badge className="text-[10px] bg-emerald-500/15 text-emerald-400 border-emerald-500/30">
            Achieved! 🎉
          </Badge>
        )}
      </div>

      {/* Goal setter */}
      <div className="flex items-center gap-2">
        {editing ? (
          <>
            <Input
              type="number"
              value={editVal}
              onChange={(e) => setEditVal(e.target.value)}
              onBlur={saveGoal}
              onKeyDown={(e) => e.key === "Enter" && saveGoal()}
              autoFocus
              className="w-20 h-8 text-sm text-center"
              min={1}
              max={480}
              data-ocid="analytics.goal-input"
            />
            <span className="text-xs text-muted-foreground">minutes/day</span>
            <Button
              size="sm"
              variant="outline"
              className="h-7 text-xs px-2"
              onClick={saveGoal}
              data-ocid="analytics.save-goal-btn"
            >
              Save
            </Button>
          </>
        ) : (
          <>
            <span className="text-2xl font-bold font-display text-foreground">
              {goal}m
            </span>
            <span className="text-xs text-muted-foreground">daily goal</span>
            <button
              type="button"
              onClick={() => {
                setEditVal(String(goal));
                setEditing(true);
              }}
              data-ocid="analytics.edit-goal-btn"
              className="ml-auto text-xs text-primary/70 hover:text-primary transition-smooth underline-offset-2 hover:underline"
            >
              Edit
            </button>
          </>
        )}
      </div>

      {/* Progress bar */}
      <div>
        <div className="flex justify-between text-[10px] text-muted-foreground mb-1.5">
          <span>{formatMinutes(todayMinutes)} done today</span>
          <span>{Math.round(progressPct)}%</span>
        </div>
        <div className="h-3 bg-muted rounded-full overflow-hidden">
          <motion.div
            className={cn(
              "h-full rounded-full transition-smooth",
              progressColor,
            )}
            initial={{ width: 0 }}
            animate={{ width: `${progressPct}%` }}
            transition={{ delay: 0.4, duration: 0.7, ease: "easeOut" }}
            style={{
              boxShadow: achieved
                ? "0 0 8px oklch(0.72 0.18 142 / 0.4)"
                : "none",
            }}
            data-ocid="analytics.goal-progress"
          />
        </div>
      </div>
    </motion.div>
  );
}

// ──────────────────────────── XP + Streak Card ────────────────────

function XPStreakCard({
  userData,
  sessions,
}: { userData: UserData; sessions: RevisionSession[] }) {
  const xp = userData.xp ?? 0;
  const streak = userData.streak ?? 0;

  // Recent XP from last 5 sessions
  const recentXP = sessions.slice(-5).map((s) => ({
    date: s.date.slice(0, 10),
    xp: s.xpEarned ?? s.durationMinutes,
  }));

  // XP level (every 100 XP = 1 level)
  const level = Math.floor(xp / 100) + 1;
  const levelProgress = xp % 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="card-glass rounded-2xl p-5 space-y-4"
      data-ocid="analytics.xp-card"
    >
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-lg bg-chart-5/10 border border-chart-5/20 flex items-center justify-center">
          <Zap className="w-3.5 h-3.5 text-chart-5" />
        </div>
        <h3 className="font-display font-semibold text-foreground text-sm">
          XP &amp; Streak
        </h3>
      </div>

      {/* XP + streak display */}
      <div className="flex items-center gap-4">
        <div className="text-center">
          <p className="text-3xl font-display font-bold text-chart-5">{xp}</p>
          <p className="text-[10px] text-muted-foreground">Total XP</p>
        </div>
        <div className="w-px h-12 bg-border" />
        <div className="text-center">
          <p className="text-3xl font-display font-bold text-orange-400 flex items-center gap-1">
            <Flame className="w-6 h-6 text-orange-400" />
            {streak}
          </p>
          <p className="text-[10px] text-muted-foreground">Day streak</p>
        </div>
        <div className="w-px h-12 bg-border" />
        <div className="text-center">
          <p className="text-3xl font-display font-bold text-primary">
            Lv.{level}
          </p>
          <p className="text-[10px] text-muted-foreground">
            {levelProgress}/100 XP
          </p>
        </div>
      </div>

      {/* Level progress */}
      <div>
        <p className="text-[10px] text-muted-foreground mb-1.5">
          Level {level} → {level + 1}
        </p>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-chart-5"
            initial={{ width: 0 }}
            animate={{ width: `${levelProgress}%` }}
            transition={{ delay: 0.5, duration: 0.7, ease: "easeOut" }}
            style={{ boxShadow: "0 0 6px oklch(var(--chart-5)/0.4)" }}
            data-ocid="analytics.xp-progress"
          />
        </div>
      </div>

      {/* Recent XP */}
      {recentXP.length > 0 && (
        <div>
          <p className="text-[10px] text-muted-foreground uppercase tracking-wide mb-2">
            Recent sessions
          </p>
          <div className="space-y-1.5">
            {recentXP
              .slice()
              .reverse()
              .map((s) => (
                <div
                  key={`xp-${s.date}-${s.xp}`}
                  className="flex items-center justify-between"
                >
                  <span className="text-[11px] text-muted-foreground font-mono">
                    {s.date}
                  </span>
                  <Badge
                    variant="outline"
                    className="text-[10px] border-chart-5/30 text-chart-5"
                  >
                    +{s.xp} XP
                  </Badge>
                </div>
              ))}
          </div>
        </div>
      )}

      {streak === 0 && (
        <p className="text-[10px] text-muted-foreground/60 text-center">
          Start a revision session today to build your streak 🔥
        </p>
      )}
    </motion.div>
  );
}

// ──────────────────────────── Header strip ────────────────────────

function AnalyticsHeader({
  username,
  xp,
  streak,
  todayMinutes,
}: {
  username: string;
  xp: number;
  streak: number;
  todayMinutes: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="card-glass rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3"
      data-ocid="analytics.header"
    >
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center"
          style={{ boxShadow: "0 0 16px oklch(var(--primary)/0.2)" }}
        >
          <TrendingUp className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h1 className="font-display text-lg font-bold text-foreground leading-tight">
            Analytics
          </h1>
          <p className="text-xs text-muted-foreground">
            Logged in as{" "}
            <span className="text-primary font-semibold">{username}</span>
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-chart-5/10 border border-chart-5/20">
          <Zap className="w-3.5 h-3.5 text-chart-5" />
          <span className="text-xs font-bold font-mono text-chart-5">
            {xp} XP
          </span>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-400/10 border border-orange-400/20">
          <Flame className="w-3.5 h-3.5 text-orange-400" />
          <span className="text-xs font-bold font-mono text-orange-400">
            {streak}d streak
          </span>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20">
          <BookOpen className="w-3.5 h-3.5 text-primary" />
          <span className="text-xs font-bold font-mono text-primary">
            {formatMinutes(todayMinutes)} today
          </span>
        </div>
      </div>
    </motion.div>
  );
}

// ──────────────────────────── Main Page ───────────────────────────

export default function AnalyticsPage() {
  const [username] = useState(() => getCurrentUsername());
  const [userData, setUserData] = useState<UserData>(() =>
    username ? loadUserData(username) : {},
  );

  // Refresh on mount and when window gets focus (near-real-time)
  useEffect(() => {
    if (!username) return;
    const refresh = () => setUserData(loadUserData(username));
    refresh();
    window.addEventListener("focus", refresh);
    return () => window.removeEventListener("focus", refresh);
  }, [username]);

  const sessions: RevisionSession[] = useMemo(
    () => userData.revisionSessions ?? [],
    [userData],
  );

  const subjectUsage: Record<string, number> = useMemo(
    () => userData.subjectUsage ?? {},
    [userData],
  );

  const quizStats: QuizStats = useMemo(
    () =>
      userData.quizStats ?? {
        totalAttempted: 0,
        correct: 0,
        wrong: 0,
        history: [],
        weakAreas: [],
      },
    [userData],
  );

  const todayMinutes = useMemo(() => {
    const today = todayKey();
    return sessions
      .filter((s) => s.date.slice(0, 10) === today)
      .reduce((a, s) => a + s.durationMinutes, 0);
  }, [sessions]);

  if (!username) return <NoUserBanner />;

  const xp = userData.xp ?? 0;
  const streak = userData.streak ?? 0;

  return (
    <SectionErrorBoundary>
      <div className="p-4 md:p-6 max-w-4xl mx-auto space-y-4">
        {/* Header */}
        <SectionErrorBoundary>
          <AnalyticsHeader
            username={username}
            xp={xp}
            streak={streak}
            todayMinutes={todayMinutes}
          />
        </SectionErrorBoundary>

        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Study time */}
          <SectionErrorBoundary>
            <StudyTimeCard sessions={sessions} />
          </SectionErrorBoundary>

          {/* Subject usage */}
          <SectionErrorBoundary>
            <SubjectUsageCard usage={subjectUsage} />
          </SectionErrorBoundary>

          {/* Quiz accuracy */}
          <SectionErrorBoundary>
            <QuizAccuracyCard quizStats={quizStats} />
          </SectionErrorBoundary>

          {/* Daily goals */}
          <SectionErrorBoundary>
            <GoalsCard
              username={username}
              userData={userData}
              todayMinutes={todayMinutes}
            />
          </SectionErrorBoundary>
        </div>

        {/* XP + Streak — full width */}
        <SectionErrorBoundary>
          <XPStreakCard userData={userData} sessions={sessions} />
        </SectionErrorBoundary>

        <div className="h-4" />
      </div>
    </SectionErrorBoundary>
  );
}
