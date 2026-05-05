/**
 * useWrongAttempts — Tracks consecutive wrong password attempts per context.
 * Exposes a shouldTriggerDefense flag that becomes true at count >= 3.
 * Resets cleanly after defense mode dismisses.
 */

import { useCallback, useState } from "react";

export interface UseWrongAttemptsReturn {
  attemptCount: number;
  recordWrongAttempt: () => void;
  resetAttempts: () => void;
  /** true once attemptCount reaches 3 — remains true until resetAttempts() is called */
  shouldTriggerDefense: boolean;
}

export function useWrongAttempts(): UseWrongAttemptsReturn {
  const [attemptCount, setAttemptCount] = useState(0);

  const recordWrongAttempt = useCallback(() => {
    setAttemptCount((prev) => prev + 1);
  }, []);

  const resetAttempts = useCallback(() => {
    setAttemptCount(0);
  }, []);

  return {
    attemptCount,
    recordWrongAttempt,
    resetAttempts,
    shouldTriggerDefense: attemptCount >= 3,
  };
}
