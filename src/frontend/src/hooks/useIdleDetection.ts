// Detects user idle state and manages background task pausing
import { useEffect, useRef } from "react";
import { useAppStore } from "../store";

const IDLE_TIMEOUT_MS = 30_000; // 30 seconds

const IDLE_EVENTS = [
  "mousedown",
  "mousemove",
  "keypress",
  "scroll",
  "touchstart",
  "click",
] as const;

export function useIdleDetection() {
  const { idleState, setIdleState, performanceMode } = useAppStore();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!performanceMode) {
      // If performance mode is off, always active
      if (idleState !== "active") setIdleState("active");
      return;
    }

    const resetTimer = () => {
      try {
        if (idleState === "idle") setIdleState("active");
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => {
          setIdleState("idle");
        }, IDLE_TIMEOUT_MS);
      } catch (e) {
        console.warn("[IdleDetection] resetTimer failed:", e);
      }
    };

    for (const evt of IDLE_EVENTS) {
      window.addEventListener(evt, resetTimer, { passive: true });
    }
    resetTimer(); // start timer immediately

    return () => {
      for (const evt of IDLE_EVENTS) {
        window.removeEventListener(evt, resetTimer);
      }
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [performanceMode, idleState, setIdleState]);

  return { idleState, isIdle: idleState === "idle" };
}
