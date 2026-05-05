// ─── Revision Timer with XP + Streak ─────────────────────────────────────────
// All state is local — no backend calls needed.
// XP formula: 1 XP per minute + 10 bonus if session > 30 minutes.
// Streak resets if user skips a calendar day.

import { useCallback, useEffect, useRef, useState } from "react";
import { useUserIdentity } from "./useUserIdentity";

export interface SessionSummary {
  minutes: number;
  xpEarned: number;
  newStreak: number;
}

function todayStr(): string {
  return new Date().toISOString().slice(0, 10); // YYYY-MM-DD
}

function yesterdayStr(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

export function useRevisionTimer() {
  const { getCurrentUser, getUserData, updateUserData } = useUserIdentity();

  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [sessionXP, setSessionXP] = useState(0);

  // Internal tick interval ref
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  // Track elapsed at the moment of pause
  const pausedElapsedRef = useRef(0);
  // Track session start wallclock time for accurate elapsed calculation
  const startTimeRef = useRef<number>(0);

  const clearTick = useCallback(() => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => clearTick();
  }, [clearTick]);

  // Recompute sessionXP whenever elapsed changes
  useEffect(() => {
    const minutes = Math.floor(elapsedSeconds / 60);
    const xp = minutes + (minutes > 30 ? 10 : 0);
    setSessionXP(xp);
  }, [elapsedSeconds]);

  function start(): void {
    if (isRunning) return;
    pausedElapsedRef.current = 0;
    startTimeRef.current = Date.now();
    setElapsedSeconds(0);
    setIsRunning(true);
    setIsPaused(false);

    intervalRef.current = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);
      setElapsedSeconds(elapsed);
    }, 1000);
  }

  function pause(): void {
    if (!isRunning || isPaused) return;
    clearTick();
    pausedElapsedRef.current = Math.floor(
      (Date.now() - startTimeRef.current) / 1000,
    );
    setElapsedSeconds(pausedElapsedRef.current);
    setIsPaused(true);
  }

  function resume(): void {
    if (!isRunning || !isPaused) return;
    // Shift startTime so that elapsed continues from where we paused
    startTimeRef.current = Date.now() - pausedElapsedRef.current * 1000;
    setIsPaused(false);

    intervalRef.current = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);
      setElapsedSeconds(elapsed);
    }, 1000);
  }

  function end(): SessionSummary {
    clearTick();
    setIsRunning(false);
    setIsPaused(false);

    const totalSeconds = isPaused
      ? pausedElapsedRef.current
      : Math.floor((Date.now() - startTimeRef.current) / 1000);

    const minutes = Math.floor(totalSeconds / 60);
    const xpEarned = minutes + (minutes > 30 ? 10 : 0);
    const today = todayStr();
    const username = getCurrentUser();

    let newStreak = 1;

    if (username) {
      try {
        const data = getUserData(username);
        const last = data.lastStudyDate;

        // Compute streak
        if (last === today) {
          newStreak = data.streak || 1; // same day — no change
        } else if (last === yesterdayStr()) {
          newStreak = (data.streak || 0) + 1; // consecutive day
        } else {
          newStreak = 1; // skipped a day — reset
        }

        // Update daily minutes map
        const daily = { ...data.dailyStudyMinutes };
        daily[today] = (daily[today] || 0) + minutes;

        // Append session record
        const sessions = [
          ...data.revisionSessions,
          { date: today, durationMinutes: minutes, xpEarned },
        ];

        updateUserData(username, {
          xp: (data.xp || 0) + xpEarned,
          streak: newStreak,
          lastStudyDate: today,
          totalStudyMinutes: (data.totalStudyMinutes || 0) + minutes,
          dailyStudyMinutes: daily,
          revisionSessions: sessions,
        });
      } catch (err) {
        if (import.meta.env.DEV)
          console.warn("[useRevisionTimer] end error:", err);
      }
    }

    // Reset local state
    setElapsedSeconds(0);
    setSessionXP(0);

    return { minutes, xpEarned, newStreak };
  }

  function getFormattedTime(overrideSeconds?: number): string {
    const total =
      overrideSeconds !== undefined ? overrideSeconds : elapsedSeconds;
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    const pad = (n: number) => String(n).padStart(2, "0");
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
    getFormattedTime,
  };
}
