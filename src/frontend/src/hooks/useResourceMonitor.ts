/**
 * useResourceMonitor — estimates CPU load (via rAF delta), memory, and battery.
 * Only runs when the panel is open — no background drain.
 */

import { useCallback, useRef, useState } from "react";

export interface ResourceSnapshot {
  fps: number;
  memoryEstimateMB: number | null;
  batteryLevel: number | null; // 0–100 or null if unavailable
  batteryCharging: boolean | null;
}

// Extend Performance to include non-standard memory API
interface PerformanceWithMemory extends Performance {
  memory?: {
    usedJSHeapSize: number;
    jsHeapSizeLimit: number;
    totalJSHeapSize: number;
  };
}

// navigator.getBattery is not in standard TS types yet
interface BatteryManager {
  level: number;
  charging: boolean;
}
interface NavigatorWithBattery extends Navigator {
  getBattery?: () => Promise<BatteryManager>;
}

function estimateMemoryMB(): number | null {
  try {
    const perf = performance as PerformanceWithMemory;
    if (perf.memory) {
      return Math.round(perf.memory.usedJSHeapSize / 1024 / 1024);
    }
    // Fallback: estimate from localStorage size
    let lsSize = 0;
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i) ?? "";
        lsSize += (localStorage.getItem(key) ?? "").length * 2; // UTF-16
      }
    } catch {
      lsSize = 0;
    }
    return Math.round((lsSize / 1024 / 1024) * 10) / 10 + 8; // +8MB base estimate
  } catch {
    return null;
  }
}

export function useResourceMonitor() {
  const [snapshot, setSnapshot] = useState<ResourceSnapshot>({
    fps: 60,
    memoryEstimateMB: null,
    batteryLevel: null,
    batteryCharging: null,
  });

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const rafRef = useRef<number | null>(null);
  const fpsFrames = useRef<number[]>([]);

  const measureFps = useCallback(() => {
    const now = performance.now();
    fpsFrames.current.push(now);
    // Keep only frames from the last second
    const cutoff = now - 1000;
    fpsFrames.current = fpsFrames.current.filter((t) => t >= cutoff);
    rafRef.current = requestAnimationFrame(measureFps);
  }, []);

  const startMonitoring = useCallback(async () => {
    try {
      // Start rAF FPS sampler
      fpsFrames.current = [];
      rafRef.current = requestAnimationFrame(measureFps);

      // Get battery once (it changes rarely)
      let batteryLevel: number | null = null;
      let batteryCharging: boolean | null = null;
      try {
        const nav = navigator as NavigatorWithBattery;
        if (nav.getBattery) {
          const battery = await nav.getBattery();
          batteryLevel = Math.round(battery.level * 100);
          batteryCharging = battery.charging;
        }
      } catch {
        // Battery API not available — leave null
      }

      // Poll every 2 seconds
      intervalRef.current = setInterval(() => {
        try {
          const fps = fpsFrames.current.length; // frames in last second
          setSnapshot({
            fps: Math.min(fps, 120),
            memoryEstimateMB: estimateMemoryMB(),
            batteryLevel,
            batteryCharging,
          });
        } catch {
          // silently ignore
        }
      }, 2000);
    } catch {
      // silently ignore — monitor failure is non-critical
    }
  }, [measureFps]);

  const stopMonitoring = useCallback(() => {
    try {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    } catch {
      // silently ignore
    }
  }, []);

  return {
    fps: snapshot.fps,
    memoryEstimateMB: snapshot.memoryEstimateMB,
    batteryLevel: snapshot.batteryLevel,
    batteryCharging: snapshot.batteryCharging,
    startMonitoring,
    stopMonitoring,
  };
}
