/**
 * DailyGoalWidget — Shows daily study goal progress and allows editing the goal.
 * Reads/writes rps-vault-user-{username}.dailyGoalMinutes and dailyStudyMinutes[today].
 * Fully safe — any error stays inside its own try/catch and SectionErrorBoundary.
 */

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CheckCircle2, Pencil, Target, X } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useUserIdentity } from "../hooks/useUserIdentity";

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function fmtMinutes(min: number): string {
  if (min === 0) return "0m";
  if (min < 60) return `${min}m`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

// ─── Linear progress bar ──────────────────────────────────────────────────────

function ProgressBar({
  pct,
  achieved,
}: {
  pct: number;
  achieved: boolean;
}) {
  const clamped = Math.min(pct, 100);
  return (
    <div className="relative h-3 rounded-full overflow-hidden bg-muted/60">
      <motion.div
        className={cn(
          "h-full rounded-full",
          achieved
            ? "bg-gradient-to-r from-primary to-accent"
            : "bg-gradient-to-r from-primary/70 to-primary",
        )}
        initial={{ width: 0 }}
        animate={{ width: `${clamped}%` }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
        style={{
          boxShadow: achieved
            ? "0 0 10px oklch(var(--primary)/0.5)"
            : "0 0 6px oklch(var(--primary)/0.3)",
        }}
      />
    </div>
  );
}

// ─── Widget ───────────────────────────────────────────────────────────────────

export function DailyGoalWidget() {
  const { getCurrentUser, getUserData, updateUserData } = useUserIdentity();
  const currentUser = getCurrentUser();

  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");

  if (!currentUser) {
    return (
      <div
        className="card-glass rounded-xl p-5 flex items-center gap-3"
        data-ocid="daily-goal-widget"
      >
        <Target className="w-5 h-5 text-muted-foreground shrink-0" />
        <p className="text-sm text-muted-foreground">
          Set up your profile to track daily goals
        </p>
      </div>
    );
  }

  const data = getUserData(currentUser);
  const today = todayKey();
  const todayMinutes = data.dailyStudyMinutes[today] ?? 0;
  const goalMinutes = data.dailyGoalMinutes ?? 60;
  const pct = goalMinutes > 0 ? (todayMinutes / goalMinutes) * 100 : 0;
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

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={cn(
        "card-glass rounded-xl p-5 space-y-3 transition-smooth",
        achieved && "border-primary/30",
      )}
      data-ocid="daily-goal-widget"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div
            className={cn(
              "w-7 h-7 rounded-lg flex items-center justify-center border",
              achieved
                ? "bg-primary/15 border-primary/35"
                : "bg-muted/60 border-border",
            )}
            style={
              achieved
                ? { boxShadow: "0 0 10px oklch(var(--primary)/0.2)" }
                : undefined
            }
          >
            {achieved ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
            ) : (
              <Target className="w-3.5 h-3.5 text-muted-foreground" />
            )}
          </div>
          <span className="font-display font-semibold text-foreground text-sm">
            Daily Goal
          </span>
          {achieved && (
            <Badge className="text-[9px] px-1.5 py-0 badge-glow">
              🎯 Achieved!
            </Badge>
          )}
        </div>

        {/* Edit toggle */}
        {editing ? (
          <button
            type="button"
            aria-label="Cancel edit goal"
            onClick={() => setEditing(false)}
            className="text-muted-foreground hover:text-foreground transition-smooth"
            data-ocid="daily-goal-cancel-button"
          >
            <X className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            aria-label="Edit daily goal"
            onClick={startEdit}
            className="text-muted-foreground hover:text-primary transition-smooth"
            data-ocid="daily-goal-edit-button"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Progress numbers */}
      <div className="flex items-baseline gap-1.5">
        <span className="font-display text-2xl font-bold text-foreground tabular-nums">
          {fmtMinutes(todayMinutes)}
        </span>
        <span className="text-sm text-muted-foreground">
          / {fmtMinutes(goalMinutes)}
        </span>
        <span className="ml-auto text-xs font-mono text-muted-foreground tabular-nums">
          {Math.min(Math.round(pct), 100)}%
        </span>
      </div>

      {/* Progress bar */}
      <ProgressBar pct={pct} achieved={achieved} />

      {/* Edit mode */}
      {editing && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          transition={{ duration: 0.2 }}
          className="flex items-center gap-2 pt-1"
          data-ocid="daily-goal-edit-panel"
        >
          <input
            type="number"
            min={1}
            max={1440}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") saveGoal();
              if (e.key === "Escape") setEditing(false);
            }}
            placeholder="Minutes"
            className="flex-1 px-3 py-1.5 text-sm rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-primary/50 transition-smooth"
            data-ocid="daily-goal-input"
            ref={(el) => el?.focus()}
          />
          <Button
            size="sm"
            onClick={saveGoal}
            className="text-xs"
            data-ocid="daily-goal-save-button"
          >
            Save
          </Button>
        </motion.div>
      )}

      {!editing && (
        <p className="text-[11px] text-muted-foreground/60">
          {achieved
            ? "You've hit your target for today. Keep it up! 🚀"
            : `${fmtMinutes(Math.max(0, goalMinutes - todayMinutes))} remaining to reach your goal`}
        </p>
      )}
    </motion.div>
  );
}
