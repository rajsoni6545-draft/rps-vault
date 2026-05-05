import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  Activity,
  AlertTriangle,
  ArchiveX,
  BarChart2,
  Calculator,
  ChevronDown,
  ChevronUp,
  Cpu,
  Database,
  Eye,
  EyeOff,
  Fingerprint,
  Gauge,
  HardDrive,
  HelpCircle,
  Keyboard,
  Layers,
  Lock,
  Package,
  RefreshCw,
  RotateCcw,
  Save,
  Settings2,
  Shield,
  ShieldAlert,
  Sliders,
  Trash2,
  Upload,
  User,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import {
  type AIProvider,
  type AccentColor,
  type FontFamily,
  type ThemeMode,
  useSettings,
} from "../hooks/useSettings";
import { setGlobalPerformanceMode } from "../lib/performanceController";
import { useAppStore } from "../store";
import { FingerprintManager } from "./FingerprintManager";
import { WallpaperManager } from "./WallpaperManager";

interface SettingsPanelProps {
  open: boolean;
  onClose: () => void;
  onWallpaperChange?: (url: string | null) => void;
}

const THEMES: { mode: ThemeMode; label: string; preview: string }[] = [
  {
    mode: "dark",
    label: "Dark",
    preview: "bg-[#1a1f2e] border-[#2d3348] text-[#7ed4a0]",
  },
  {
    mode: "light",
    label: "Light",
    preview: "bg-white border-[#e2e8e2] text-[#3a7a5a]",
  },
  {
    mode: "gray",
    label: "Gray",
    preview: "bg-[#e8eceb] border-[#c5cec9] text-[#3a7a5a]",
  },
];

const FONTS: {
  value: FontFamily;
  label: string;
  sample: string;
  style: React.CSSProperties;
}[] = [
  {
    value: "default",
    label: "Default",
    sample: "Aa",
    style: { fontFamily: '"Satoshi", system-ui, sans-serif' },
  },
  {
    value: "serif",
    label: "Serif",
    sample: "Aa",
    style: { fontFamily: "Georgia, serif" },
  },
  {
    value: "mono",
    label: "Mono",
    sample: "Aa",
    style: { fontFamily: '"JetBrains Mono", monospace' },
  },
  {
    value: "rounded",
    label: "Rounded",
    sample: "Aa",
    style: { fontFamily: "Nunito, Poppins, system-ui, sans-serif" },
  },
];

const ACCENTS: { value: AccentColor; label: string; color: string }[] = [
  { value: "green", label: "Green", color: "bg-emerald-500" },
  { value: "purple", label: "Purple", color: "bg-purple-500" },
  { value: "blue", label: "Blue", color: "bg-blue-500" },
  { value: "orange", label: "Orange", color: "bg-orange-500" },
];

const PROVIDERS: { value: AIProvider; label: string; hint: string }[] = [
  {
    value: "openrouter",
    label: "OpenRouter",
    hint: "Free models via openrouter.ai (recommended)",
  },
  {
    value: "huggingface",
    label: "Hugging Face",
    hint: "Free inference API from huggingface.co",
  },
];

// ── Simple toggle row ─────────────────────────────────────────────────────────
function ToggleRow({
  label,
  description,
  checked,
  onChange,
  ocid,
  icon,
  danger,
}: {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  ocid?: string;
  icon?: React.ReactNode;
  danger?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3 py-1">
      <div className="flex items-start gap-2 min-w-0">
        {icon && (
          <span
            className={cn(
              "mt-0.5 shrink-0",
              danger ? "text-destructive" : "text-primary",
            )}
          >
            {icon}
          </span>
        )}
        <div className="min-w-0">
          <p
            className={cn(
              "text-xs font-medium",
              danger ? "text-destructive" : "text-foreground",
            )}
          >
            {label}
          </p>
          {description && (
            <p className="text-[10px] text-muted-foreground leading-relaxed mt-0.5">
              {description}
            </p>
          )}
        </div>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        data-ocid={ocid}
        className={cn(
          "relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          checked ? (danger ? "bg-destructive" : "bg-primary") : "bg-muted",
        )}
      >
        <span
          className={cn(
            "pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow-lg ring-0 transition-transform duration-200",
            checked ? "translate-x-4" : "translate-x-0",
          )}
        />
      </button>
    </div>
  );
}

// ── Action button row ─────────────────────────────────────────────────────────
function ActionButton({
  label,
  description,
  onClick,
  icon,
  ocid,
  variant = "normal",
}: {
  label: string;
  description?: string;
  onClick: () => void;
  icon?: React.ReactNode;
  ocid?: string;
  variant?: "normal" | "danger";
}) {
  return (
    <div className="flex items-center justify-between gap-3 py-1">
      <div className="flex items-start gap-2 min-w-0">
        {icon && (
          <span
            className={cn(
              "mt-0.5 shrink-0 text-xs",
              variant === "danger"
                ? "text-destructive"
                : "text-muted-foreground",
            )}
          >
            {icon}
          </span>
        )}
        <div className="min-w-0">
          <p className="text-xs font-medium text-foreground">{label}</p>
          {description && (
            <p className="text-[10px] text-muted-foreground mt-0.5">
              {description}
            </p>
          )}
        </div>
      </div>
      <Button
        onClick={onClick}
        data-ocid={ocid}
        variant="outline"
        size="sm"
        className={cn(
          "h-7 text-[10px] shrink-0 px-2.5 transition-smooth",
          variant === "danger"
            ? "border-destructive/40 text-destructive hover:bg-destructive/10"
            : "border-border text-muted-foreground hover:border-primary/30 hover:text-primary hover:bg-primary/5",
        )}
      >
        {label}
      </Button>
    </div>
  );
}

// ── Slider row ────────────────────────────────────────────────────────────────
function SliderRow({
  label,
  min,
  max,
  step,
  value,
  onChange,
  ocid,
  format,
}: {
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (v: number) => void;
  ocid?: string;
  format?: (v: number) => string;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <p className="text-xs text-muted-foreground font-medium">{label}</p>
        <span className="text-xs font-mono font-semibold text-primary tabular-nums">
          {format ? format(value) : value}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        data-ocid={ocid}
        aria-label={label}
        className="w-full h-1.5 rounded-full appearance-none cursor-pointer accent-primary"
        style={{
          background: `linear-gradient(to right, oklch(var(--primary)) ${((value - min) / (max - min)) * 100}%, oklch(var(--muted)) ${((value - min) / (max - min)) * 100}%)`,
        }}
      />
    </div>
  );
}

// ── Section card (collapsible) ────────────────────────────────────────────────
function SectionCard({
  title,
  children,
  defaultOpen = true,
  badge,
  icon,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  badge?: string;
  icon?: React.ReactNode;
}) {
  const [expanded, setExpanded] = useState(defaultOpen);
  return (
    <div className="card-glass rounded-xl overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="w-full flex items-center justify-between px-4 py-3 hover:bg-primary/5 transition-smooth"
      >
        <div className="flex items-center gap-2">
          {icon && <span className="text-primary">{icon}</span>}
          <span className="text-xs font-semibold text-primary uppercase tracking-widest">
            {title}
          </span>
          {badge && (
            <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-primary/15 text-primary border border-primary/25 leading-none">
              {badge}
            </span>
          )}
        </div>
        {expanded ? (
          <ChevronUp className="w-3.5 h-3.5 text-muted-foreground" />
        ) : (
          <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
        )}
      </button>
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 space-y-3">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function StorageBar({ percent }: { percent: number }) {
  const barClass =
    percent > 85
      ? "storage-bar-danger"
      : percent > 65
        ? "storage-bar-high"
        : percent > 40
          ? "storage-bar-mid"
          : "storage-bar-low";

  const labelColor =
    percent > 85
      ? "text-destructive"
      : percent > 65
        ? "text-yellow-500"
        : "text-primary";

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <span className={cn("text-xs font-semibold tabular-nums", labelColor)}>
          {percent}%
        </span>
        <span className="text-[10px] text-muted-foreground">used</span>
      </div>
      <div className="w-full h-2.5 rounded-full bg-muted/60 overflow-hidden">
        <motion.div
          className={cn("h-full rounded-full", barClass)}
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

function ThemePreviewCard({
  theme,
  font,
  opacity,
}: {
  theme: ThemeMode;
  font: FontFamily;
  opacity: number;
}) {
  const fontStyles: Record<FontFamily, React.CSSProperties> = {
    default: { fontFamily: '"Satoshi", system-ui, sans-serif' },
    serif: { fontFamily: "Georgia, serif" },
    mono: { fontFamily: '"JetBrains Mono", monospace' },
    rounded: { fontFamily: "Nunito, Poppins, system-ui, sans-serif" },
  };

  const themePreview: Record<
    ThemeMode,
    { bg: string; text: string; accent: string; border: string }
  > = {
    dark: {
      bg: "#151c2c",
      text: "#e8edf5",
      accent: "#7ed4a0",
      border: "#2d3a52",
    },
    light: {
      bg: "#f9fafb",
      text: "#1a2235",
      accent: "#3d8c6a",
      border: "#e2e8f0",
    },
    gray: {
      bg: "#e4eae8",
      text: "#1e2b3a",
      accent: "#3d8c6a",
      border: "#c8d4ce",
    },
  };

  const p = themePreview[theme];

  return (
    <div
      className="w-full rounded-lg p-3 border text-[10px] transition-smooth"
      style={{ background: p.bg, borderColor: p.border, opacity }}
    >
      <div
        className="font-semibold text-xs mb-1"
        style={{ color: p.accent, ...fontStyles[font] }}
      >
        RPS Digital Vault
      </div>
      <div
        className="leading-relaxed"
        style={{ color: p.text, ...fontStyles[font] }}
      >
        Notes · Files · AI Chat
      </div>
      <div
        className="mt-1.5 inline-block px-2 py-0.5 rounded text-[9px] font-medium"
        style={{
          background: `${p.accent}22`,
          color: p.accent,
          border: `1px solid ${p.accent}44`,
          ...fontStyles[font],
        }}
      >
        {theme} · {font} · {Math.round(opacity * 100)}%
      </div>
    </div>
  );
}

// ── Secure Delete Modal ───────────────────────────────────────────────────────
const SECURE_DELETE_PASSWORD = "filedelete100%rpsvault";

function SecureDeleteModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [pass, setPass] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [step, setStep] = useState<
    "input" | "confirm" | "fake-defense" | "done"
  >("input");
  const [attempts, setAttempts] = useState(0);
  const [fakeMsg, setFakeMsg] = useState("");

  const FAKE_MSGS = [
    "🔴 Locating device… (GPS enabled)",
    "📷 Capturing photo via front camera…",
    "📤 Sending data to security server…",
    "🔍 Scanning vault for unauthorized access…",
    "⚠️ Alert sent to registered contact",
  ];

  const handleSubmit = () => {
    if (pass === SECURE_DELETE_PASSWORD) {
      setStep("confirm");
    } else {
      const next = attempts + 1;
      setAttempts(next);
      if (next >= 3) {
        setStep("fake-defense");
        let i = 0;
        const tick = () => {
          setFakeMsg(FAKE_MSGS[i % FAKE_MSGS.length]);
          i++;
          if (i < FAKE_MSGS.length * 2) setTimeout(tick, 1200);
        };
        tick();
        setTimeout(() => {
          setStep("input");
          setAttempts(0);
          setPass("");
          setFakeMsg("");
        }, 8000);
      }
      setPass("");
    }
  };

  const handleConfirm = () => {
    try {
      const keys = Object.keys(localStorage).filter(
        (k) => k.startsWith("rps-vault") || k.startsWith("cs-vault"),
      );
      for (const k of keys) localStorage.removeItem(k);
    } catch {}
    setStep("done");
  };

  const handleClose = () => {
    setPass("");
    setStep("input");
    setAttempts(0);
    setFakeMsg("");
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div
        role="button"
        tabIndex={0}
        aria-label="Close dialog"
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={step === "fake-defense" ? undefined : handleClose}
        onKeyDown={(e) => {
          if (e.key === "Escape" && step !== "fake-defense") handleClose();
        }}
      />
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className={cn(
          "relative w-full max-w-sm rounded-2xl border p-6 space-y-4 z-10",
          step === "fake-defense"
            ? "bg-destructive/10 border-destructive/50"
            : "card-glass border-border",
        )}
        data-ocid="settings.secure_delete.dialog"
      >
        {step === "fake-defense" ? (
          <div className="text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-destructive/20 border border-destructive/40 flex items-center justify-center mx-auto animate-pulse">
              <ShieldAlert className="w-6 h-6 text-destructive" />
            </div>
            <p className="text-sm font-bold text-destructive uppercase tracking-widest">
              ⚠️ Security Alert
            </p>
            <p className="text-xs text-destructive/80 font-mono animate-pulse min-h-[40px]">
              {fakeMsg}
            </p>
            <p className="text-[10px] text-muted-foreground">
              Resetting in a moment…
            </p>
          </div>
        ) : step === "done" ? (
          <div className="text-center space-y-3">
            <p className="text-sm font-semibold text-foreground">
              ✅ Vault Reset Complete
            </p>
            <p className="text-xs text-muted-foreground">
              All vault data has been permanently deleted.
            </p>
            <Button
              onClick={handleClose}
              size="sm"
              className="w-full h-8 text-xs"
              data-ocid="settings.secure_delete.close_button"
            >
              Close
            </Button>
          </div>
        ) : step === "confirm" ? (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-destructive shrink-0" />
              <p className="text-sm font-semibold text-destructive">
                Confirm Ultimate Reset?
              </p>
            </div>
            <p className="text-xs text-muted-foreground">
              This will permanently delete ALL vault data — files, notes, chat,
              settings, and user data. This action cannot be undone.
            </p>
            <div className="flex gap-2">
              <Button
                onClick={handleClose}
                variant="outline"
                size="sm"
                className="flex-1 h-8 text-xs"
                data-ocid="settings.secure_delete.cancel_button"
              >
                Cancel
              </Button>
              <Button
                onClick={handleConfirm}
                size="sm"
                className="flex-1 h-8 text-xs bg-destructive hover:bg-destructive/90 text-destructive-foreground"
                data-ocid="settings.secure_delete.confirm_button"
              >
                Yes, Delete Everything
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Trash2 className="w-4 h-4 text-destructive" />
                <p className="text-sm font-semibold text-foreground">
                  Ultimate Reset
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="text-muted-foreground hover:text-foreground"
                data-ocid="settings.secure_delete.close_button"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-muted-foreground">
              Enter the deletion password to permanently wipe all vault data.
            </p>
            {attempts > 0 && (
              <p className="text-[10px] text-destructive bg-destructive/10 border border-destructive/20 rounded px-2.5 py-1.5">
                ⚠️ Wrong password ({attempts}/3 attempts)
              </p>
            )}
            <div className="relative">
              <Input
                type={showPass ? "text" : "password"}
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                placeholder="Enter deletion password"
                data-ocid="settings.secure_delete.input"
                className="pr-9 h-9 text-xs"
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {showPass ? (
                  <EyeOff className="w-3.5 h-3.5" />
                ) : (
                  <Eye className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
            <Button
              onClick={handleSubmit}
              size="sm"
              className="w-full h-8 text-xs bg-destructive hover:bg-destructive/90 text-destructive-foreground"
              data-ocid="settings.secure_delete.submit_button"
            >
              Proceed
            </Button>
          </div>
        )}
      </motion.div>
    </div>
  );
}

// ── Main SettingsPanel ────────────────────────────────────────────────────────
export function SettingsPanel({
  open,
  onClose,
  onWallpaperChange,
}: SettingsPanelProps) {
  const {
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
    getConfigJSON,
  } = useSettings();

  const [localKey, setLocalKey] = useState(aiSettings.apiKey);
  const [localProvider, setLocalProvider] = useState(aiSettings.provider);
  const [showKey, setShowKey] = useState(false);
  const [saved, setSaved] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [storageRefreshing, setStorageRefreshing] = useState(false);
  const [secureDeleteOpen, setSecureDeleteOpen] = useState(false);

  // Extra local settings stored in localStorage
  const [fakeDefenseOn, setFakeDefenseOn] = useState(() => {
    try {
      return localStorage.getItem("rps-vault-fake-defense") === "true";
    } catch {
      return false;
    }
  });
  const [animSpeed, setAnimSpeed] = useState(() => {
    try {
      return Number(localStorage.getItem("rps-vault-anim-speed") ?? "1");
    } catch {
      return 1;
    }
  });
  const [lazyLoading, setLazyLoading] = useState(() => {
    try {
      return localStorage.getItem("rps-vault-lazy-loading") !== "false";
    } catch {
      return true;
    }
  });
  const [safeMode, setSafeMode] = useState(() => {
    try {
      return localStorage.getItem("rps-vault-safe-mode") === "true";
    } catch {
      return false;
    }
  });
  const [dataCompression, setDataCompression] = useState(() => {
    try {
      return localStorage.getItem("rps-vault-data-compress") === "true";
    } catch {
      return false;
    }
  });
  const [backupReminder, setBackupReminder] = useState(() => {
    try {
      return localStorage.getItem("rps-vault-backup-reminder") !== "false";
    } catch {
      return true;
    }
  });
  const [gestureSensitivity, setGestureSensitivity] = useState(() => {
    try {
      return Number(localStorage.getItem("rps-vault-gesture-sens") ?? "50");
    } catch {
      return 50;
    }
  });
  const [dualMode, setDualMode] = useState(() => {
    try {
      return localStorage.getItem("rps-vault-dual-mode") === "hardcore";
    } catch {
      return false;
    }
  });
  const [calcSound, setCalcSound] = useState(() => {
    try {
      return localStorage.getItem("rps-vault-calc-sound") !== "false";
    } catch {
      return true;
    }
  });
  const [calcVibration, setCalcVibration] = useState(() => {
    try {
      return localStorage.getItem("rps-vault-calc-vibration") !== "false";
    } catch {
      return true;
    }
  });
  const [calcDefaultMode, setCalcDefaultMode] = useState<
    "basic" | "scientific"
  >(() => {
    try {
      return (
        (localStorage.getItem("rps-vault-calc-mode") as
          | "basic"
          | "scientific") ?? "basic"
      );
    } catch {
      return "basic";
    }
  });
  const [calcPrecision, setCalcPrecision] = useState(() => {
    try {
      return Number(localStorage.getItem("rps-vault-calc-precision") ?? "2");
    } catch {
      return 2;
    }
  });

  const performanceMode = useAppStore((s) => s.performanceMode);
  const togglePerformanceMode = useAppStore((s) => s.togglePerformanceMode);

  const configJSON = getConfigJSON();

  // Cache stats
  const cacheItemCount = Object.keys(localStorage).filter(
    (k) => k.startsWith("rps-vault") || k.startsWith("cs-vault"),
  ).length;

  useEffect(() => {
    if (open) refreshStorageInfo();
  }, [open, refreshStorageInfo]);

  const handleSaveAPI = useCallback(() => {
    saveAISettings({ apiKey: localKey, provider: localProvider });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }, [localKey, localProvider, saveAISettings]);

  const handleClearKey = useCallback(() => {
    clearAPIKey();
    setLocalKey("");
    setSaved(false);
  }, [clearAPIKey]);

  const handleReset = useCallback(() => {
    if (confirmReset) {
      resetAll();
      setLocalKey("");
      setLocalProvider("openrouter");
      setConfirmReset(false);
    } else {
      setConfirmReset(true);
      setTimeout(() => setConfirmReset(false), 4000);
    }
  }, [confirmReset, resetAll]);

  const handleRefreshStorage = useCallback(() => {
    setStorageRefreshing(true);
    refreshStorageInfo();
    setTimeout(() => setStorageRefreshing(false), 600);
  }, [refreshStorageInfo]);

  const handlePerformanceModeToggle = useCallback(() => {
    try {
      setGlobalPerformanceMode(!performanceMode);
      togglePerformanceMode();
    } catch {
      // safe fallback
    }
  }, [performanceMode, togglePerformanceMode]);

  const persist = (key: string, val: string) => {
    try {
      localStorage.setItem(key, val);
    } catch {}
  };

  const handleClearCache = useCallback(() => {
    try {
      const keysToRemove = Object.keys(localStorage).filter(
        (k) =>
          k.startsWith("rps-vault-cache") ||
          k.startsWith("cs-vault-cache") ||
          k.includes("-offline-"),
      );
      for (const k of keysToRemove) localStorage.removeItem(k);
      refreshStorageInfo();
    } catch {}
  }, [refreshStorageInfo]);

  const handleGhostCleanup = useCallback(() => {
    try {
      const keysToRemove = Object.keys(localStorage).filter(
        (k) =>
          k.includes("-partial") ||
          k.includes("-chunk-") ||
          k.includes("-session-"),
      );
      for (const k of keysToRemove) localStorage.removeItem(k);
      refreshStorageInfo();
    } catch {}
  }, [refreshStorageInfo]);

  const handleExportData = useCallback(() => {
    try {
      const data: Record<string, string> = {};
      for (const key of Object.keys(localStorage)) {
        if (key.startsWith("rps-vault") || key.startsWith("cs-vault")) {
          data[key] = localStorage.getItem(key) ?? "";
        }
      }
      const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `rps-vault-backup-${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {}
  }, []);

  const handleImportData = useCallback(() => {
    try {
      const input = document.createElement("input");
      input.type = "file";
      input.accept = ".json";
      input.onchange = (e) => {
        const file = (e.target as HTMLInputElement).files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
          try {
            const data = JSON.parse(ev.target?.result as string) as Record<
              string,
              string
            >;
            for (const [k, v] of Object.entries(data)) {
              if (k.startsWith("rps-vault") || k.startsWith("cs-vault")) {
                localStorage.setItem(k, v);
              }
            }
            refreshStorageInfo();
          } catch {}
        };
        reader.readAsText(file);
      };
      input.click();
    } catch {}
  }, [refreshStorageInfo]);

  const handleClearUndoStack = useCallback(() => {
    try {
      localStorage.removeItem("rps-vault-action-history");
    } catch {}
  }, []);

  const handleTutorialReplay = useCallback(() => {
    try {
      localStorage.removeItem("rps-vault-tutorial-done");
      window.location.reload();
    } catch {}
  }, []);

  return (
    <>
      <SecureDeleteModal
        open={secureDeleteOpen}
        onClose={() => setSecureDeleteOpen(false)}
      />

      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              key="settings-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[90] bg-background/70 backdrop-blur-sm"
              onClick={onClose}
            />

            {/* Panel */}
            <motion.div
              key="settings-panel"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed right-0 top-0 bottom-0 z-[95] w-full sm:max-w-sm flex flex-col"
              style={{
                background: "oklch(var(--background))",
                borderLeft: "1px solid oklch(var(--border))",
                boxShadow: "-8px 0 32px rgba(0,0,0,0.3)",
              }}
              data-ocid="settings.dialog"
            >
              {/* Panel header */}
              <div
                className="shrink-0 flex items-center justify-between px-4 h-14 border-b border-border"
                style={{
                  background: "oklch(var(--card) / 0.9)",
                  backdropFilter: "blur(12px)",
                }}
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg">⚙️</span>
                  <h2 className="font-display font-bold text-sm text-foreground">
                    Settings
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  data-ocid="settings.close_button"
                  aria-label="Close settings"
                  className="w-8 h-8 rounded-md flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Scrollable content */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {/* ── Section 1: General ──────────────────────────────── */}
                <SectionCard
                  title="General"
                  defaultOpen={true}
                  icon={<User className="w-3.5 h-3.5" />}
                >
                  {/* Username display */}
                  <div className="rounded-lg bg-muted/30 border border-border px-3 py-2.5 flex items-center gap-2.5">
                    <User className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[10px] text-muted-foreground">
                        Logged in as
                      </p>
                      <p className="text-xs font-semibold text-foreground truncate">
                        {(() => {
                          try {
                            return (
                              localStorage.getItem("rps-vault-current-user") ||
                              "Not set"
                            );
                          } catch {
                            return "Not set";
                          }
                        })()}
                      </p>
                    </div>
                  </div>

                  {/* Theme mode */}
                  <div>
                    <p className="text-xs text-muted-foreground font-medium mb-2">
                      Theme
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {THEMES.map((t) => (
                        <button
                          key={t.mode}
                          type="button"
                          onClick={() => setTheme(t.mode)}
                          data-ocid={`settings.theme.${t.mode}`}
                          className={cn(
                            "flex flex-col items-center gap-1.5 p-2 rounded-lg border transition-smooth",
                            theme === t.mode
                              ? "border-primary/60 bg-primary/10"
                              : "border-border hover:border-primary/30 hover:bg-muted/30",
                          )}
                        >
                          <div
                            className={cn(
                              "w-8 h-8 rounded-md border",
                              t.preview,
                            )}
                            style={{ borderWidth: "1.5px" }}
                          />
                          <span
                            className={cn(
                              "text-[10px] font-medium",
                              theme === t.mode
                                ? "text-primary"
                                : "text-muted-foreground",
                            )}
                          >
                            {t.label}
                          </span>
                          {theme === t.mode && (
                            <span className="w-1 h-1 rounded-full bg-primary" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Accent color */}
                  <div>
                    <p className="text-xs text-muted-foreground font-medium mb-2">
                      Accent Color
                    </p>
                    <div className="grid grid-cols-4 gap-2">
                      {ACCENTS.map((a) => (
                        <button
                          key={a.value}
                          type="button"
                          onClick={() => setAccent(a.value)}
                          data-ocid={`settings.accent.${a.value}`}
                          className={cn(
                            "flex flex-col items-center gap-1.5 p-2 rounded-lg border transition-smooth",
                            accent === a.value
                              ? "border-primary/60 bg-primary/10"
                              : "border-border hover:border-border/60 hover:bg-muted/30",
                          )}
                        >
                          <div
                            className={cn("w-6 h-6 rounded-full", a.color)}
                          />
                          <span
                            className={cn(
                              "text-[9px] font-medium",
                              accent === a.value
                                ? "text-primary"
                                : "text-muted-foreground",
                            )}
                          >
                            {a.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Font */}
                  <div>
                    <p className="text-xs text-muted-foreground font-medium mb-2">
                      Font Style
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {FONTS.map((f) => (
                        <button
                          key={f.value}
                          type="button"
                          onClick={() => setFont(f.value)}
                          data-ocid={`settings.font.${f.value}`}
                          className={cn(
                            "flex items-center gap-2.5 px-3 py-2 rounded-lg border transition-smooth text-left",
                            font === f.value
                              ? "border-primary/60 bg-primary/10 text-foreground"
                              : "border-border hover:border-primary/25 hover:bg-muted/30 text-muted-foreground",
                          )}
                        >
                          <span
                            className="text-base font-bold w-6 text-center shrink-0"
                            style={f.style}
                          >
                            {f.sample}
                          </span>
                          <span className="text-[11px] font-medium">
                            {f.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Text opacity */}
                  <SliderRow
                    label="Text Opacity"
                    min={10}
                    max={100}
                    step={5}
                    value={Math.round(textOpacity * 100)}
                    onChange={(v) => setTextOpacity(v / 100)}
                    ocid="settings.text_opacity.input"
                    format={(v) => `${v}%`}
                  />

                  <ThemePreviewCard
                    theme={theme}
                    font={font}
                    opacity={textOpacity}
                  />

                  {/* Wallpaper */}
                  <div className="border-t border-border pt-3">
                    <p className="text-xs text-muted-foreground font-medium mb-2">
                      Wallpaper
                    </p>
                    <WallpaperManager onWallpaperChange={onWallpaperChange} />
                  </div>
                </SectionCard>

                {/* ── Section 2: Performance ─────────────────────────── */}
                <SectionCard
                  title="Performance"
                  defaultOpen={false}
                  icon={<Gauge className="w-3.5 h-3.5" />}
                >
                  <ToggleRow
                    label="Performance Mode"
                    description="Load modules only when clicked. Reduces background tasks."
                    checked={performanceMode}
                    onChange={handlePerformanceModeToggle}
                    ocid="settings.performance_mode.toggle"
                    icon={<Zap className="w-3.5 h-3.5" />}
                  />

                  <SliderRow
                    label="Animation Speed"
                    min={0.5}
                    max={2}
                    step={0.25}
                    value={animSpeed}
                    onChange={(v) => {
                      setAnimSpeed(v);
                      persist("rps-vault-anim-speed", String(v));
                    }}
                    ocid="settings.anim_speed.input"
                    format={(v) => `${v}x`}
                  />

                  <ToggleRow
                    label="Lazy Loading"
                    description="Load images and files only when visible on screen."
                    checked={lazyLoading}
                    onChange={(v) => {
                      setLazyLoading(v);
                      persist("rps-vault-lazy-loading", String(v));
                    }}
                    ocid="settings.lazy_loading.toggle"
                    icon={<Layers className="w-3.5 h-3.5" />}
                  />

                  <ToggleRow
                    label="Safe Mode"
                    description="Disables heavy features on startup. Use if vault is slow or crashing."
                    checked={safeMode}
                    onChange={(v) => {
                      setSafeMode(v);
                      persist("rps-vault-safe-mode", String(v));
                    }}
                    ocid="settings.safe_mode.toggle"
                    icon={<Shield className="w-3.5 h-3.5" />}
                  />
                </SectionCard>

                {/* ── Section 3: Storage ─────────────────────────────── */}
                <SectionCard
                  title="Storage"
                  defaultOpen={false}
                  icon={<HardDrive className="w-3.5 h-3.5" />}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <HardDrive className="w-3.5 h-3.5" />
                      <span className="text-xs font-medium">
                        Browser Storage
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleRefreshStorage}
                      aria-label="Refresh storage info"
                      data-ocid="settings.storage.refresh_button"
                      className="p-1 rounded text-muted-foreground hover:text-primary hover:bg-primary/10 transition-smooth"
                    >
                      <RefreshCw
                        className={cn(
                          "w-3 h-3 transition-transform duration-500",
                          storageRefreshing && "animate-spin",
                        )}
                      />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-lg bg-muted/30 border border-border px-3 py-2 space-y-0.5">
                      <p className="text-[10px] text-muted-foreground">Used</p>
                      <p className="text-sm font-semibold font-mono text-foreground">
                        {storageInfo.usedMB}
                        <span className="text-[10px] font-normal text-muted-foreground ml-0.5">
                          MB
                        </span>
                      </p>
                    </div>
                    <div className="rounded-lg bg-muted/30 border border-border px-3 py-2 space-y-0.5">
                      <p className="text-[10px] text-muted-foreground">
                        Remaining
                      </p>
                      <p className="text-sm font-semibold font-mono text-foreground">
                        {storageInfo.remainingMB}
                        <span className="text-[10px] font-normal text-muted-foreground ml-0.5">
                          MB
                        </span>
                      </p>
                    </div>
                  </div>

                  <StorageBar percent={storageInfo.usedPercent} />

                  <div className="flex items-center justify-between text-[10px] text-muted-foreground/70">
                    <span>Total: {storageInfo.totalMB} MB (localStorage)</span>
                    <span className="font-mono">
                      {storageInfo.fileCount} keys
                    </span>
                  </div>

                  {storageInfo.usedPercent > 85 && (
                    <p className="text-[10px] text-destructive bg-destructive/10 border border-destructive/20 rounded px-2.5 py-1.5">
                      ⚠️ Storage almost full. Consider clearing cache or
                      resetting.
                    </p>
                  )}

                  {/* Cache stats */}
                  <div className="rounded-lg bg-muted/20 border border-border px-3 py-2.5 space-y-1">
                    <p className="text-[10px] text-muted-foreground font-medium flex items-center gap-1.5">
                      <Package className="w-3 h-3" /> Cache
                    </p>
                    <p className="text-xs text-foreground">
                      <span className="font-semibold font-mono">
                        {cacheItemCount}
                      </span>{" "}
                      <span className="text-muted-foreground">
                        cached items
                      </span>
                    </p>
                  </div>

                  <ActionButton
                    label="Clear Cache"
                    description="Removes temporary cached data"
                    onClick={handleClearCache}
                    icon={<ArchiveX className="w-3.5 h-3.5" />}
                    ocid="settings.storage.clear_cache_button"
                  />

                  <ActionButton
                    label="Ghost File Cleanup"
                    description="Removes incomplete/partial upload remnants"
                    onClick={handleGhostCleanup}
                    icon={<Trash2 className="w-3.5 h-3.5" />}
                    ocid="settings.storage.ghost_cleanup_button"
                  />
                </SectionCard>

                {/* ── Section 4: Security ────────────────────────────── */}
                <SectionCard
                  title="Security"
                  defaultOpen={false}
                  icon={<Shield className="w-3.5 h-3.5" />}
                >
                  {/* Fingerprint manager */}
                  <div className="space-y-1.5">
                    <p className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                      <Fingerprint className="w-3.5 h-3.5 text-primary" />
                      Fingerprint Security
                    </p>
                    <FingerprintManager />
                  </div>

                  <div className="border-t border-border pt-3 space-y-3">
                    <ToggleRow
                      label="Fake Defense Mode"
                      description="Shows a fake security warning after 3 wrong password attempts."
                      checked={fakeDefenseOn}
                      onChange={(v) => {
                        setFakeDefenseOn(v);
                        persist("rps-vault-fake-defense", String(v));
                      }}
                      ocid="settings.fake_defense.toggle"
                      icon={<ShieldAlert className="w-3.5 h-3.5" />}
                    />

                    <div className="rounded-lg bg-muted/20 border border-border px-3 py-2 space-y-1">
                      <p className="text-[10px] text-muted-foreground font-medium">
                        Defense trigger count
                      </p>
                      <p className="text-xs text-foreground">
                        Activates after{" "}
                        <span className="font-semibold text-primary">3</span>{" "}
                        wrong attempts
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        Visual only — no real data capture
                      </p>
                    </div>

                    <div className="pt-1 border-t border-border">
                      <p className="text-xs text-muted-foreground font-medium mb-2 flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-destructive" />
                        Danger Zone
                      </p>
                      <Button
                        onClick={() => setSecureDeleteOpen(true)}
                        data-ocid="settings.ultimate_reset.open_modal_button"
                        variant="outline"
                        size="sm"
                        className="w-full h-8 text-xs border-destructive/30 text-destructive hover:bg-destructive/10 hover:border-destructive/50"
                      >
                        <Trash2 className="w-3 h-3 mr-1.5" />
                        Ultimate Reset (Secure Delete)
                      </Button>
                      <p className="text-[10px] text-muted-foreground/60 text-center mt-1">
                        Permanently wipes all vault data
                      </p>
                    </div>
                  </div>
                </SectionCard>

                {/* ── Section 5: Data ────────────────────────────────── */}
                <SectionCard
                  title="Data"
                  defaultOpen={false}
                  icon={<Database className="w-3.5 h-3.5" />}
                >
                  <ActionButton
                    label="Export Data"
                    description="Save all vault data as a JSON backup file"
                    onClick={handleExportData}
                    icon={<Upload className="w-3.5 h-3.5" />}
                    ocid="settings.data.export_button"
                  />

                  <ActionButton
                    label="Import Data"
                    description="Restore vault data from a JSON backup file"
                    onClick={handleImportData}
                    icon={<Database className="w-3.5 h-3.5" />}
                    ocid="settings.data.import_button"
                  />

                  <ToggleRow
                    label="Data Compression"
                    description="Shrinks note data to save storage space."
                    checked={dataCompression}
                    onChange={(v) => {
                      setDataCompression(v);
                      persist("rps-vault-data-compress", String(v));
                    }}
                    ocid="settings.data.compression.toggle"
                    icon={<Package className="w-3.5 h-3.5" />}
                  />

                  <ToggleRow
                    label="Backup Reminder"
                    description="Remind you to export data every 7 days."
                    checked={backupReminder}
                    onChange={(v) => {
                      setBackupReminder(v);
                      persist("rps-vault-backup-reminder", String(v));
                    }}
                    ocid="settings.data.backup_reminder.toggle"
                    icon={<Save className="w-3.5 h-3.5" />}
                  />
                </SectionCard>

                {/* ── Section 6: Advanced ───────────────────────────── */}
                <SectionCard
                  title="Advanced"
                  defaultOpen={false}
                  icon={<Settings2 className="w-3.5 h-3.5" />}
                >
                  <SliderRow
                    label="Gesture Sensitivity"
                    min={10}
                    max={100}
                    step={5}
                    value={gestureSensitivity}
                    onChange={(v) => {
                      setGestureSensitivity(v);
                      persist("rps-vault-gesture-sens", String(v));
                    }}
                    ocid="settings.advanced.gesture_sens.input"
                    format={(v) => `${v}%`}
                  />

                  <ToggleRow
                    label="Hardcore UI Mode"
                    description="Dense layout with all features visible. Toggle to Casual for a simpler view."
                    checked={dualMode}
                    onChange={(v) => {
                      setDualMode(v);
                      persist("rps-vault-dual-mode", v ? "hardcore" : "casual");
                    }}
                    ocid="settings.advanced.dual_mode.toggle"
                    icon={<Sliders className="w-3.5 h-3.5" />}
                  />

                  <ActionButton
                    label="Clear Undo Stack"
                    description="Removes all tracked actions from history"
                    onClick={handleClearUndoStack}
                    icon={<RotateCcw className="w-3.5 h-3.5" />}
                    ocid="settings.advanced.clear_undo_button"
                  />

                  {/* Audit/Resource info placeholders */}
                  <div className="rounded-lg bg-muted/20 border border-border px-3 py-2.5 space-y-1.5">
                    <p className="text-[10px] text-muted-foreground font-medium flex items-center gap-1.5">
                      <Activity className="w-3 h-3" /> Resource Monitor
                    </p>
                    <div className="grid grid-cols-3 gap-1 text-[10px]">
                      <div className="text-center">
                        <p className="text-muted-foreground">Session</p>
                        <p className="font-semibold text-foreground">
                          {Math.round(performance.now() / 60000)}m
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-muted-foreground">Keys</p>
                        <p className="font-semibold text-foreground">
                          {Object.keys(localStorage).length}
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-muted-foreground">Cache</p>
                        <p className="font-semibold text-foreground">
                          {cacheItemCount}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Audit log placeholder */}
                  <div className="rounded-lg bg-muted/20 border border-border px-3 py-2 space-y-1">
                    <p className="text-[10px] text-muted-foreground font-medium flex items-center gap-1.5">
                      <BarChart2 className="w-3 h-3" /> Audit Log
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      {(() => {
                        try {
                          const log = JSON.parse(
                            localStorage.getItem("rps-vault-audit-log") ?? "[]",
                          ) as unknown[];
                          return `${log.length} recorded events`;
                        } catch {
                          return "0 recorded events";
                        }
                      })()}
                    </p>
                  </div>

                  {/* Config JSON */}
                  <div className="space-y-2 border-t border-border pt-3">
                    <label
                      htmlFor="settings-config-json"
                      className="text-xs text-muted-foreground font-medium"
                    >
                      Current Config (read-only)
                    </label>
                    <textarea
                      id="settings-config-json"
                      readOnly
                      value={configJSON}
                      data-ocid="settings.config.textarea"
                      rows={6}
                      className={cn(
                        "w-full px-3 py-2 text-[10px] font-mono rounded-lg resize-none",
                        "bg-muted/30 border border-border text-muted-foreground",
                        "focus:outline-none",
                      )}
                    />
                  </div>

                  {/* Reset all */}
                  <div className="pt-1">
                    <Button
                      onClick={handleReset}
                      data-ocid="settings.reset_button"
                      variant="outline"
                      size="sm"
                      className={cn(
                        "w-full h-8 text-xs transition-smooth",
                        confirmReset
                          ? "border-destructive text-destructive bg-destructive/10 hover:bg-destructive/20"
                          : "border-border text-muted-foreground hover:border-destructive/40 hover:text-destructive hover:bg-destructive/5",
                      )}
                    >
                      <RotateCcw className="w-3 h-3 mr-1.5" />
                      {confirmReset
                        ? "⚠️ Tap again to confirm reset"
                        : "Reset All Settings"}
                    </Button>
                    {confirmReset && (
                      <p className="text-[10px] text-destructive/80 text-center mt-1">
                        This clears all API keys, chat history, theme, font, and
                        accent settings.
                      </p>
                    )}
                  </div>

                  {/* Calculator sub-section */}
                  <div className="border-t border-border pt-3 space-y-3">
                    <p className="text-xs font-semibold text-primary uppercase tracking-widest flex items-center gap-1.5">
                      <Calculator className="w-3.5 h-3.5" />
                      Calculator
                    </p>

                    <ToggleRow
                      label="Sound Effects"
                      description="Play click sounds on button presses."
                      checked={calcSound}
                      onChange={(v) => {
                        setCalcSound(v);
                        persist("rps-vault-calc-sound", String(v));
                      }}
                      ocid="settings.calculator.sound.toggle"
                    />

                    <ToggleRow
                      label="Vibration Feedback"
                      description="Vibrate device on button press (mobile)."
                      checked={calcVibration}
                      onChange={(v) => {
                        setCalcVibration(v);
                        persist("rps-vault-calc-vibration", String(v));
                      }}
                      ocid="settings.calculator.vibration.toggle"
                    />

                    <div className="space-y-1.5">
                      <p className="text-xs text-muted-foreground font-medium">
                        Default Mode
                      </p>
                      <div className="flex gap-2">
                        {(["basic", "scientific"] as const).map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => {
                              setCalcDefaultMode(m);
                              persist("rps-vault-calc-mode", m);
                            }}
                            data-ocid={`settings.calculator.mode.${m}`}
                            className={cn(
                              "flex-1 py-1.5 px-3 rounded-lg border text-xs font-medium transition-smooth",
                              calcDefaultMode === m
                                ? "border-primary/60 bg-primary/10 text-primary"
                                : "border-border text-muted-foreground hover:border-primary/30",
                            )}
                          >
                            {m.charAt(0).toUpperCase() + m.slice(1)}
                          </button>
                        ))}
                      </div>
                    </div>

                    <SliderRow
                      label="Decimal Precision"
                      min={0}
                      max={10}
                      step={1}
                      value={calcPrecision}
                      onChange={(v) => {
                        setCalcPrecision(v);
                        persist("rps-vault-calc-precision", String(v));
                      }}
                      ocid="settings.calculator.precision.input"
                      format={(v) => `${v} dp`}
                    />
                  </div>
                </SectionCard>

                {/* ── Section 7: API Settings ────────────────────────── */}
                <SectionCard
                  title="AI Settings"
                  defaultOpen={false}
                  icon={<Cpu className="w-3.5 h-3.5" />}
                >
                  <div className="space-y-2">
                    <p className="text-xs text-muted-foreground font-medium">
                      API Provider
                    </p>
                    <div className="flex flex-col gap-1.5">
                      {PROVIDERS.map((p) => (
                        <button
                          key={p.value}
                          type="button"
                          onClick={() => setLocalProvider(p.value)}
                          data-ocid={`settings.provider.${p.value}`}
                          className={cn(
                            "flex items-start gap-2.5 px-3 py-2.5 rounded-lg text-left transition-smooth border",
                            localProvider === p.value
                              ? "border-primary/50 bg-primary/10 text-foreground"
                              : "border-border bg-muted/20 text-muted-foreground hover:border-primary/25 hover:bg-muted/40",
                          )}
                        >
                          <span
                            className={cn(
                              "mt-0.5 w-3.5 h-3.5 rounded-full border-2 shrink-0 transition-smooth",
                              localProvider === p.value
                                ? "border-primary bg-primary"
                                : "border-muted-foreground/50",
                            )}
                          />
                          <div>
                            <p className="text-xs font-medium">{p.label}</p>
                            <p className="text-[10px] opacity-70 mt-0.5">
                              {p.hint}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="settings-api-key"
                      className="text-xs text-muted-foreground font-medium"
                    >
                      API Key
                    </label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Input
                          id="settings-api-key"
                          type={showKey ? "text" : "password"}
                          value={localKey}
                          onChange={(e) => setLocalKey(e.target.value)}
                          placeholder="Paste your API key here"
                          data-ocid="settings.api_key.input"
                          className="pr-9 h-9 text-xs input-glow bg-muted/40"
                        />
                        <button
                          type="button"
                          onClick={() => setShowKey((v) => !v)}
                          aria-label={showKey ? "Hide key" : "Show key"}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth"
                        >
                          {showKey ? (
                            <EyeOff className="w-3.5 h-3.5" />
                          ) : (
                            <Eye className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>
                    <div className="text-[10px] text-muted-foreground/70 px-1">
                      {aiSettings.apiKey
                        ? "✅ API key is saved"
                        : "⚠️ No API key set"}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={handleSaveAPI}
                        data-ocid="settings.api_key.save_button"
                        size="sm"
                        className={cn(
                          "flex-1 h-8 text-xs btn-glow transition-smooth",
                          saved &&
                            "bg-primary/20 text-primary border border-primary/30",
                        )}
                      >
                        <Save className="w-3 h-3 mr-1.5" />
                        {saved ? "Saved!" : "Save"}
                      </Button>
                      {aiSettings.apiKey && (
                        <Button
                          onClick={handleClearKey}
                          data-ocid="settings.api_key.clear_button"
                          variant="outline"
                          size="sm"
                          className="h-8 text-xs border-destructive/30 text-destructive hover:bg-destructive/10"
                        >
                          Clear
                        </Button>
                      )}
                    </div>
                    <p className="text-[10px] text-muted-foreground/50 leading-relaxed">
                      🔐 Key stored in localStorage (browser only).
                    </p>
                  </div>
                </SectionCard>

                {/* ── Section 8: Help ───────────────────────────────── */}
                <SectionCard
                  title="Help"
                  defaultOpen={false}
                  icon={<HelpCircle className="w-3.5 h-3.5" />}
                >
                  <ActionButton
                    label="Replay Tutorial"
                    description="Restart the onboarding walkthrough"
                    onClick={handleTutorialReplay}
                    icon={<RotateCcw className="w-3.5 h-3.5" />}
                    ocid="settings.help.tutorial_replay_button"
                  />

                  <div className="rounded-lg bg-muted/20 border border-border p-3 space-y-2">
                    <p className="text-xs font-medium text-foreground flex items-center gap-1.5">
                      <Keyboard className="w-3.5 h-3.5 text-primary" />
                      Keyboard Shortcuts
                    </p>
                    <div className="space-y-1">
                      {[
                        ["Ctrl+K", "Command Palette"],
                        ["Ctrl+Z", "Undo last action"],
                        ["Ctrl+/", "Toggle Gesture Pad"],
                        ["Ctrl+H", "Open Help"],
                        ["Ctrl+Shift+R", "Start Revision"],
                        ["Esc", "Close any panel"],
                      ].map(([key, desc]) => (
                        <div
                          key={key}
                          className="flex items-center justify-between"
                        >
                          <span className="text-[10px] text-muted-foreground">
                            {desc}
                          </span>
                          <kbd className="px-1.5 py-0.5 rounded bg-muted text-foreground font-mono text-[9px]">
                            {key}
                          </kbd>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-lg bg-muted/20 border border-border p-3 space-y-1.5">
                    <p className="text-xs font-medium text-foreground">
                      About RPS Digital Vault
                    </p>
                    <p className="text-[10px] text-muted-foreground leading-relaxed">
                      A collaborative digital vault for students — upload files,
                      take notes, study with revision tools, and track your
                      progress. Powered by Internet Computer.
                    </p>
                    <p className="text-[10px] text-muted-foreground/60">
                      Version 1.0 · Built with caffeine.ai
                    </p>
                  </div>

                  <div className="rounded-lg bg-muted/20 border border-border p-3 space-y-1">
                    <p className="text-xs font-medium text-foreground">
                      Credits
                    </p>
                    <p className="text-[10px] text-muted-foreground leading-relaxed">
                      Built for students of RPS. Powered by React, TypeScript,
                      Tailwind CSS, Firebase, and the Internet Computer
                      blockchain.
                    </p>
                  </div>
                </SectionCard>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
