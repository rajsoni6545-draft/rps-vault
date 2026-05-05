// ─── Gesture System Hook ─────────────────────────────────────────────────────
// Persists settings to localStorage; exposes pad open/close + last gesture.

import { useCallback, useEffect, useState } from "react";

export interface CustomGesture {
  name: string;
  points: Array<{ x: number; y: number }>;
}

export interface GestureSettings {
  enabled: boolean;
  sensitivity: number;
  trainingMode: boolean;
  showTutorial: boolean;
  customGestures: CustomGesture[];
}

const STORAGE_KEY = "rps-vault-gesture-settings";

const DEFAULT_SETTINGS: GestureSettings = {
  enabled: false,
  sensitivity: 0.7,
  trainingMode: false,
  showTutorial: true,
  customGestures: [],
};

function loadSettings(): GestureSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

function saveSettings(s: GestureSettings): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
  } catch {
    // silently ignore storage errors
  }
}

export function useGestureSystem() {
  const [settings, setSettings] = useState<GestureSettings>(loadSettings);
  const [isPadOpen, setIsPadOpen] = useState(false);
  const [lastGesture, setLastGestureState] = useState<{
    name: string;
    confidence: number;
  } | null>(null);

  // Persist on every settings change
  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  const updateSettings = useCallback((partial: Partial<GestureSettings>) => {
    setSettings((prev) => ({ ...prev, ...partial }));
  }, []);

  const openPad = useCallback(() => setIsPadOpen(true), []);
  const closePad = useCallback(() => setIsPadOpen(false), []);

  const setLastGesture = useCallback(
    (g: { name: string; confidence: number } | null) => {
      setLastGestureState(g);
    },
    [],
  );

  const addCustomGesture = useCallback(
    (name: string, points: Array<{ x: number; y: number }>) => {
      setSettings((prev) => {
        const filtered = prev.customGestures.filter(
          (g) => g.name.toLowerCase() !== name.toLowerCase(),
        );
        return {
          ...prev,
          customGestures: [...filtered, { name, points }],
        };
      });
    },
    [],
  );

  const removeCustomGesture = useCallback((name: string) => {
    setSettings((prev) => ({
      ...prev,
      customGestures: prev.customGestures.filter(
        (g) => g.name.toLowerCase() !== name.toLowerCase(),
      ),
    }));
  }, []);

  return {
    settings,
    updateSettings,
    isPadOpen,
    openPad,
    closePad,
    lastGesture,
    setLastGesture,
    addCustomGesture,
    removeCustomGesture,
  };
}
