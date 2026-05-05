/**
 * useGhostMode — Ghost Mode UI system.
 *
 * After 3 minutes of user inactivity the vault dims and blurs file names.
 * Any interaction instantly restores the full UI. Ghost mode can also be
 * toggled from Settings. Entirely crash-isolated.
 */
import { useEffect, useRef, useState } from "react";
import { useVaultStore } from "../store";

const IDLE_TIMEOUT_MS = 3 * 60 * 1000; // 3 minutes

const INTERACTION_EVENTS: (keyof DocumentEventMap)[] = [
  "mousemove",
  "mousedown",
  "keydown",
  "touchstart",
  "scroll",
  "wheel",
  "click",
];

export function useGhostMode() {
  const { ghostModeEnabled } = useVaultStore();
  const [isGhost, setIsGhost] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      if (!ghostModeEnabled) {
        // Ghost mode disabled — make sure we're always visible
        setIsGhost(false);
        if (timerRef.current) clearTimeout(timerRef.current);
        return;
      }

      const resetTimer = () => {
        try {
          if (isGhost) setIsGhost(false);
          if (timerRef.current) clearTimeout(timerRef.current);
          timerRef.current = setTimeout(() => {
            setIsGhost(true);
          }, IDLE_TIMEOUT_MS);
        } catch {
          /* isolated */
        }
      };

      // Start the timer immediately
      resetTimer();

      for (const event of INTERACTION_EVENTS) {
        document.addEventListener(event, resetTimer, { passive: true });
      }

      return () => {
        if (timerRef.current) clearTimeout(timerRef.current);
        for (const event of INTERACTION_EVENTS) {
          document.removeEventListener(event, resetTimer);
        }
      };
    } catch {
      // Ghost mode failure is fully isolated — vault always works
    }
  }, [ghostModeEnabled, isGhost]);

  const exitGhostMode = () => {
    try {
      setIsGhost(false);
    } catch {
      /* isolated */
    }
  };

  return { isGhost, exitGhostMode };
}
