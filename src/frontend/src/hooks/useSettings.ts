import { useCallback, useEffect, useState } from "react";

export type ThemeMode = "dark" | "light" | "gray";
export type AIProvider = "openrouter" | "huggingface";
export type FontFamily = "default" | "serif" | "mono" | "rounded";
export type AccentColor = "green" | "purple" | "blue" | "orange";

export interface AISettings {
  apiKey: string;
  provider: AIProvider;
}

export interface StorageInfo {
  usedBytes: number;
  totalBytes: number;
  usedMB: string;
  totalMB: string;
  remainingMB: string;
  fileCount: number;
  usedPercent: number;
  /** legacy alias */
  percentage: number;
}

const SETTINGS_KEY = "cs-vault-ai-settings";
const THEME_KEY = "cs-vault-theme";
const TEXT_OPACITY_KEY = "rps-vault-text-opacity";
const FONT_KEY = "rps-vault-font";
const ACCENT_KEY = "rps-vault-accent";
const TOTAL_BYTES = 5 * 1024 * 1024; // 5 MB localStorage quota

// Accent color OKLCH values (lightness chroma hue)
const ACCENT_VALUES: Record<AccentColor, { light: string; dark: string }> = {
  green: { light: "0.55 0.18 142", dark: "0.72 0.18 142" },
  purple: { light: "0.52 0.22 290", dark: "0.68 0.22 290" },
  blue: { light: "0.52 0.2 230", dark: "0.68 0.2 230" },
  orange: { light: "0.58 0.2 55", dark: "0.72 0.2 55" },
};

// CSS variable overrides per theme
const THEME_VARS: Record<ThemeMode, Record<string, string>> = {
  dark: {}, // empty = use existing .dark CSS class
  light: {
    "--background": "0.98 0.005 250",
    "--foreground": "0.16 0.01 250",
    "--card": "1.0 0.002 250",
    "--card-foreground": "0.16 0.01 250",
    "--popover": "1.0 0.002 250",
    "--popover-foreground": "0.16 0.01 250",
    "--primary": "0.55 0.18 142",
    "--primary-foreground": "0.98 0.005 250",
    "--secondary": "0.94 0.008 250",
    "--secondary-foreground": "0.28 0.01 250",
    "--muted": "0.94 0.008 250",
    "--muted-foreground": "0.5 0.006 250",
    "--accent": "0.55 0.18 142",
    "--accent-foreground": "0.98 0.005 250",
    "--destructive": "0.55 0.22 25",
    "--destructive-foreground": "0.98 0.005 25",
    "--border": "0.88 0.008 250",
    "--input": "0.88 0.008 250",
    "--ring": "0.55 0.18 142",
    "--sidebar": "0.96 0.004 250",
    "--sidebar-foreground": "0.16 0.01 250",
    "--sidebar-primary": "0.55 0.18 142",
    "--sidebar-primary-foreground": "0.98 0.005 250",
    "--sidebar-accent": "0.92 0.006 250",
    "--sidebar-accent-foreground": "0.28 0.01 250",
    "--sidebar-border": "0.88 0.006 250",
    "--sidebar-ring": "0.55 0.18 142",
    "--glow-primary":
      "0 0 20px oklch(0.55 0.18 142 / 0.2), 0 0 40px oklch(0.55 0.18 142 / 0.08)",
    "--glow-accent":
      "0 0 16px oklch(0.55 0.18 142 / 0.15), 0 0 32px oklch(0.55 0.18 142 / 0.06)",
    "--glow-sm": "0 0 8px oklch(0.55 0.18 142 / 0.2)",
  },
  gray: {
    "--background": "0.88 0.006 250",
    "--foreground": "0.18 0.01 250",
    "--card": "0.92 0.004 250",
    "--card-foreground": "0.18 0.01 250",
    "--popover": "0.94 0.004 250",
    "--popover-foreground": "0.18 0.01 250",
    "--primary": "0.58 0.18 142",
    "--primary-foreground": "0.98 0.005 250",
    "--secondary": "0.85 0.006 250",
    "--secondary-foreground": "0.28 0.01 250",
    "--muted": "0.85 0.006 250",
    "--muted-foreground": "0.48 0.008 250",
    "--accent": "0.58 0.18 142",
    "--accent-foreground": "0.98 0.005 250",
    "--destructive": "0.55 0.22 25",
    "--destructive-foreground": "0.98 0.005 25",
    "--border": "0.78 0.008 250",
    "--input": "0.78 0.008 250",
    "--ring": "0.58 0.18 142",
    "--sidebar": "0.86 0.005 250",
    "--sidebar-foreground": "0.18 0.01 250",
    "--sidebar-primary": "0.58 0.18 142",
    "--sidebar-primary-foreground": "0.98 0.005 250",
    "--sidebar-accent": "0.82 0.006 250",
    "--sidebar-accent-foreground": "0.28 0.01 250",
    "--sidebar-border": "0.76 0.006 250",
    "--sidebar-ring": "0.58 0.18 142",
    "--glow-primary":
      "0 0 20px oklch(0.58 0.18 142 / 0.18), 0 0 40px oklch(0.58 0.18 142 / 0.07)",
    "--glow-accent":
      "0 0 16px oklch(0.58 0.18 142 / 0.14), 0 0 32px oklch(0.58 0.18 142 / 0.05)",
    "--glow-sm": "0 0 8px oklch(0.58 0.18 142 / 0.18)",
  },
};

const FONT_STACKS: Record<FontFamily, string> = {
  default: '"Satoshi", system-ui, sans-serif',
  serif: "Georgia, 'Times New Roman', serif",
  mono: '"JetBrains Mono", "Courier New", monospace',
  rounded: "Nunito, Poppins, system-ui, sans-serif",
};

function applyTheme(mode: ThemeMode) {
  const root = document.documentElement;
  const allVarNames = new Set([
    ...Object.keys(THEME_VARS.light),
    ...Object.keys(THEME_VARS.gray),
  ]);
  for (const v of allVarNames) {
    root.style.removeProperty(v);
  }

  if (mode === "dark") {
    root.classList.add("dark");
    root.style.colorScheme = "dark";
  } else {
    root.classList.remove("dark");
    root.style.colorScheme = "light";
    const vars = THEME_VARS[mode];
    for (const [key, val] of Object.entries(vars)) {
      root.style.setProperty(key, val);
    }
  }
}

function applyTextOpacity(opacity: number) {
  try {
    document.documentElement.style.setProperty(
      "--text-opacity",
      String(opacity),
    );
  } catch {}
}

function applyFont(font: FontFamily) {
  try {
    document.body.style.fontFamily = FONT_STACKS[font];
  } catch {}
}

function applyAccent(accent: AccentColor, mode: ThemeMode) {
  try {
    const root = document.documentElement;
    const isDark = mode === "dark";
    const val = isDark
      ? ACCENT_VALUES[accent].dark
      : ACCENT_VALUES[accent].light;
    root.style.setProperty("--primary", val);
    root.style.setProperty("--accent", val);
    root.style.setProperty("--ring", val);
    root.style.setProperty("--sidebar-primary", val);
    root.style.setProperty("--sidebar-ring", val);
    // Update glow vars to match accent
    const glowSm = `0 0 8px oklch(${val} / 0.3)`;
    const glowPrimary = `0 0 20px oklch(${val} / 0.28), 0 0 40px oklch(${val} / 0.1)`;
    const glowAccent = `0 0 16px oklch(${val} / 0.22), 0 0 32px oklch(${val} / 0.08)`;
    root.style.setProperty("--glow-sm", glowSm);
    root.style.setProperty("--glow-primary", glowPrimary);
    root.style.setProperty("--glow-accent", glowAccent);
  } catch {}
}

function calcStorageInfo(): StorageInfo {
  let totalBytes = 0;
  let fileCount = 0;

  for (const key in localStorage) {
    if (!Object.prototype.hasOwnProperty.call(localStorage, key)) continue;
    try {
      const val = localStorage.getItem(key) ?? "";
      totalBytes += val.length * 2 + key.length * 2;
      if (key.startsWith("rps-vault") || key.startsWith("cs-vault")) {
        fileCount++;
      }
    } catch {}
  }

  const usedPercent = Math.min(
    Math.round((totalBytes / TOTAL_BYTES) * 100),
    100,
  );
  const remainingBytes = Math.max(TOTAL_BYTES - totalBytes, 0);

  return {
    usedBytes: totalBytes,
    totalBytes: TOTAL_BYTES,
    usedMB: (totalBytes / (1024 * 1024)).toFixed(2),
    totalMB: (TOTAL_BYTES / (1024 * 1024)).toFixed(2),
    remainingMB: (remainingBytes / (1024 * 1024)).toFixed(2),
    fileCount,
    usedPercent,
    percentage: usedPercent,
  };
}

export function useSettings() {
  const [aiSettings, setAISettings] = useState<AISettings>(() => {
    try {
      const stored = localStorage.getItem(SETTINGS_KEY);
      if (stored) return JSON.parse(stored) as AISettings;
    } catch {}
    return { apiKey: "", provider: "openrouter" };
  });

  const [theme, setThemeState] = useState<ThemeMode>(() => {
    try {
      const stored = localStorage.getItem(THEME_KEY) as ThemeMode | null;
      if (stored && ["dark", "light", "gray"].includes(stored)) return stored;
    } catch {}
    return "dark";
  });

  const [textOpacity, setTextOpacityState] = useState<number>(() => {
    try {
      const stored = localStorage.getItem(TEXT_OPACITY_KEY);
      if (stored) {
        const val = Number.parseFloat(stored);
        if (!Number.isNaN(val) && val >= 0.1 && val <= 1) return val;
      }
    } catch {}
    return 1;
  });

  const [font, setFontState] = useState<FontFamily>(() => {
    try {
      const stored = localStorage.getItem(FONT_KEY) as FontFamily | null;
      if (stored && ["default", "serif", "mono", "rounded"].includes(stored))
        return stored;
    } catch {}
    return "default";
  });

  const [accent, setAccentState] = useState<AccentColor>(() => {
    try {
      const stored = localStorage.getItem(ACCENT_KEY) as AccentColor | null;
      if (stored && ["green", "purple", "blue", "orange"].includes(stored))
        return stored;
    } catch {}
    return "green";
  });

  const [storageInfo, setStorageInfo] = useState<StorageInfo>(calcStorageInfo);

  // Apply theme, font, opacity, accent on mount and on changes
  useEffect(() => {
    applyTheme(theme);
    if (accent !== "green") applyAccent(accent, theme);
  }, [theme, accent]);

  useEffect(() => {
    applyTextOpacity(textOpacity);
  }, [textOpacity]);

  useEffect(() => {
    applyFont(font);
  }, [font]);

  const refreshStorageInfo = useCallback(() => {
    setStorageInfo(calcStorageInfo());
  }, []);

  const saveAISettings = useCallback((settings: AISettings) => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    setAISettings(settings);
    setStorageInfo(calcStorageInfo());
  }, []);

  const clearAPIKey = useCallback(() => {
    const updated = { ...aiSettings, apiKey: "" };
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(updated));
    setAISettings(updated);
    setStorageInfo(calcStorageInfo());
  }, [aiSettings]);

  const setTheme = useCallback((mode: ThemeMode) => {
    localStorage.setItem(THEME_KEY, mode);
    setThemeState(mode);
    applyTheme(mode);
  }, []);

  const setTextOpacity = useCallback((value: number) => {
    const clamped = Math.min(1, Math.max(0.1, value));
    localStorage.setItem(TEXT_OPACITY_KEY, String(clamped));
    setTextOpacityState(clamped);
    applyTextOpacity(clamped);
  }, []);

  const setFont = useCallback((value: FontFamily) => {
    localStorage.setItem(FONT_KEY, value);
    setFontState(value);
    applyFont(value);
  }, []);

  const setAccent = useCallback(
    (value: AccentColor) => {
      localStorage.setItem(ACCENT_KEY, value);
      setAccentState(value);
      applyAccent(value, theme);
    },
    [theme],
  );

  const resetAll = useCallback(() => {
    localStorage.removeItem(SETTINGS_KEY);
    localStorage.removeItem(THEME_KEY);
    localStorage.removeItem(TEXT_OPACITY_KEY);
    localStorage.removeItem(FONT_KEY);
    localStorage.removeItem(ACCENT_KEY);
    localStorage.removeItem("cs-vault-chat");
    setAISettings({ apiKey: "", provider: "openrouter" });
    setThemeState("dark");
    setTextOpacityState(1);
    setFontState("default");
    setAccentState("green");
    applyTheme("dark");
    applyTextOpacity(1);
    applyFont("default");
    setStorageInfo(calcStorageInfo());
  }, []);

  /** @deprecated use storageInfo instead */
  const getStorageInfo = useCallback(() => calcStorageInfo(), []);

  const getConfigJSON = useCallback(() => {
    const chatRaw = localStorage.getItem("cs-vault-chat");
    const chatCount = chatRaw ? (JSON.parse(chatRaw) as unknown[]).length : 0;
    return JSON.stringify(
      {
        provider: aiSettings.provider,
        apiKeySet: aiSettings.apiKey.length > 0,
        theme,
        font,
        textOpacity,
        accent,
        chatMessageCount: chatCount,
      },
      null,
      2,
    );
  }, [aiSettings, theme, font, textOpacity, accent]);

  return {
    aiSettings,
    theme,
    textOpacity,
    font,
    accent,
    storageInfo,
    refreshStorageInfo,
    saveAISettings,
    clearAPIKey,
    setTheme,
    setTextOpacity,
    setFont,
    setAccent,
    resetAll,
    getStorageInfo,
    getConfigJSON,
  };
}

// Singleton init — call once at app startup (in App.tsx or main.tsx)
export function initTheme() {
  try {
    const storedTheme = localStorage.getItem(THEME_KEY) as ThemeMode | null;
    const mode =
      storedTheme && ["dark", "light", "gray"].includes(storedTheme)
        ? storedTheme
        : "dark";
    applyTheme(mode);

    // Apply text opacity
    const storedOpacity = localStorage.getItem(TEXT_OPACITY_KEY);
    if (storedOpacity) {
      const val = Number.parseFloat(storedOpacity);
      if (!Number.isNaN(val)) applyTextOpacity(val);
    }

    // Apply font
    const storedFont = localStorage.getItem(FONT_KEY) as FontFamily | null;
    if (
      storedFont &&
      ["default", "serif", "mono", "rounded"].includes(storedFont)
    ) {
      applyFont(storedFont);
    }

    // Apply accent if not green (green = default, no override needed)
    const storedAccent = localStorage.getItem(ACCENT_KEY) as AccentColor | null;
    if (
      storedAccent &&
      storedAccent !== "green" &&
      ["purple", "blue", "orange"].includes(storedAccent)
    ) {
      applyAccent(storedAccent, mode);
    }
  } catch {}
}
