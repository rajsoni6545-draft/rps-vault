/**
 * usePuzzleUnlock — Mini challenge system that unlocks bonus features.
 *
 * Puzzles:
 * 1. Complete 3 revision sessions in one day → "Dark Pattern" theme accent
 * 2. Get 80%+ accuracy in quiz → "Achievement Badge" next to username
 * 3. Draw 5 gestures correctly → +25 bonus XP daily
 *
 * State is stored in localStorage under "rps-vault-puzzles".
 * All methods are crash-safe — errors are swallowed and false is returned.
 */

import { useCallback, useState } from "react";

// ── Types ─────────────────────────────────────────────────────────────────────

export interface PuzzleEntry {
  unlocked: boolean;
  attempts: number;
  unlockedAt?: number;
}

export interface PuzzleState {
  puzzle1: PuzzleEntry;
  puzzle2: PuzzleEntry;
  puzzle3: PuzzleEntry;
}

// ── Constants ─────────────────────────────────────────────────────────────────

const STORAGE_KEY = "rps-vault-puzzles";

export const PUZZLE_REWARDS: Record<1 | 2 | 3, string> = {
  1: "🎨 Dark Pattern Theme — a unique accent style applied to the vault UI",
  2: "🏅 Achievement Badge — a shiny badge displayed next to your username",
  3: "⚡ +25 Bonus XP Daily — earn extra XP every day you open the vault",
};

const PUZZLE_CONDITIONS: Record<1 | 2 | 3, string> = {
  1: "Complete 3 revision sessions in a single day",
  2: "Achieve 80% or higher accuracy in a quiz",
  3: "Draw 5 gestures correctly using the gesture pad",
};

// ── Storage helpers ───────────────────────────────────────────────────────────

function defaultState(): PuzzleState {
  return {
    puzzle1: { unlocked: false, attempts: 0 },
    puzzle2: { unlocked: false, attempts: 0 },
    puzzle3: { unlocked: false, attempts: 0 },
  };
}

function loadState(): PuzzleState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw) as Partial<PuzzleState>;
    const def = defaultState();
    return {
      puzzle1: { ...def.puzzle1, ...parsed.puzzle1 },
      puzzle2: { ...def.puzzle2, ...parsed.puzzle2 },
      puzzle3: { ...def.puzzle3, ...parsed.puzzle3 },
    };
  } catch {
    return defaultState();
  }
}

function saveState(state: PuzzleState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // storage full or unavailable — ignore
  }
}

// ── Reward helpers ────────────────────────────────────────────────────────────

function applyReward1(): void {
  try {
    localStorage.setItem("rps-vault-theme-extra", "dark-pattern");
    document.body.classList.add("theme-dark-pattern");
  } catch {
    // ignore
  }
}

function applyReward2(): void {
  try {
    const username = localStorage.getItem("rps-vault-username") ?? "user";
    const key = `rps-vault-user-${username}`;
    const raw = localStorage.getItem(key);
    const data = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
    data.hasBadge = true;
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // ignore
  }
}

function applyReward3(): void {
  try {
    const username = localStorage.getItem("rps-vault-username") ?? "user";
    const key = `rps-vault-user-${username}`;
    const raw = localStorage.getItem(key);
    const data = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
    data.dailyBonusXP = 25;
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // ignore
  }
}

// ── Revision session counter (used by checkPuzzle1) ───────────────────────────

function getRevisionSessionsToday(): number {
  try {
    const raw = localStorage.getItem("rps-vault-revision-sessions");
    if (!raw) return 0;
    const data = JSON.parse(raw) as { date: string; count: number };
    const today = new Date().toDateString();
    if (data.date !== today) return 0;
    return data.count ?? 0;
  } catch {
    return 0;
  }
}

// ── Hook ──────────────────────────────────────────────────────────────────────

export function usePuzzleUnlock() {
  const [puzzles, setPuzzles] = useState<PuzzleState>(loadState);

  const persist = useCallback((next: PuzzleState) => {
    saveState(next);
    setPuzzles(next);
  }, []);

  /**
   * checkPuzzle1 — checks if 3 revision sessions completed today.
   * Call after each revision session ends.
   */
  const checkPuzzle1 = useCallback((): boolean => {
    try {
      const current = loadState();
      if (current.puzzle1.unlocked) return true;
      const sessions = getRevisionSessionsToday();
      const attempts = current.puzzle1.attempts + 1;
      if (sessions >= 3) {
        const next: PuzzleState = {
          ...current,
          puzzle1: { unlocked: true, attempts, unlockedAt: Date.now() },
        };
        persist(next);
        applyReward1();
        return true;
      }
      persist({ ...current, puzzle1: { ...current.puzzle1, attempts } });
      return false;
    } catch {
      return false;
    }
  }, [persist]);

  /**
   * checkPuzzle2 — pass the quiz accuracy (0-100).
   * Call after a quiz completes.
   */
  const checkPuzzle2 = useCallback(
    (quizAccuracy: number): boolean => {
      try {
        const current = loadState();
        if (current.puzzle2.unlocked) return true;
        const attempts = current.puzzle2.attempts + 1;
        if (quizAccuracy >= 80) {
          const next: PuzzleState = {
            ...current,
            puzzle2: { unlocked: true, attempts, unlockedAt: Date.now() },
          };
          persist(next);
          applyReward2();
          return true;
        }
        persist({ ...current, puzzle2: { ...current.puzzle2, attempts } });
        return false;
      } catch {
        return false;
      }
    },
    [persist],
  );

  /**
   * checkPuzzle3 — pass total correct gestures drawn.
   * Call from gesture pad after each gesture is recognised.
   */
  const checkPuzzle3 = useCallback(
    (gestureCount: number): boolean => {
      try {
        const current = loadState();
        if (current.puzzle3.unlocked) return true;
        const attempts = current.puzzle3.attempts + 1;
        if (gestureCount >= 5) {
          const next: PuzzleState = {
            ...current,
            puzzle3: { unlocked: true, attempts, unlockedAt: Date.now() },
          };
          persist(next);
          applyReward3();
          return true;
        }
        persist({ ...current, puzzle3: { ...current.puzzle3, attempts } });
        return false;
      } catch {
        return false;
      }
    },
    [persist],
  );

  const isPuzzleUnlocked = useCallback(
    (puzzleId: 1 | 2 | 3): boolean => {
      try {
        return puzzles[`puzzle${puzzleId}` as keyof PuzzleState].unlocked;
      } catch {
        return false;
      }
    },
    [puzzles],
  );

  const getRewardDescription = useCallback((puzzleId: 1 | 2 | 3): string => {
    return PUZZLE_REWARDS[puzzleId] ?? "Unknown reward";
  }, []);

  const getPuzzleCondition = useCallback((puzzleId: 1 | 2 | 3): string => {
    return PUZZLE_CONDITIONS[puzzleId] ?? "Unknown condition";
  }, []);

  return {
    puzzles,
    checkPuzzle1,
    checkPuzzle2,
    checkPuzzle3,
    isPuzzleUnlocked,
    getRewardDescription,
    getPuzzleCondition,
  };
}
