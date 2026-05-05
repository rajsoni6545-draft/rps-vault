/**
 * PrecisionControlPanel — Advanced settings panel for all new interaction features.
 * All settings are persisted to localStorage. Isolated: any error shows fallback.
 */

import {
  ChevronDown,
  Clock,
  Eye,
  EyeOff,
  Gauge,
  Layers,
  Lock,
  Navigation,
  RotateCcw,
  Settings2,
  Shield,
  Trash2,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  Component,
  type ReactNode,
  useCallback,
  useEffect,
  useState,
} from "react";

// ── Error boundary ────────────────────────────────────────────────────────────

class PrecisionErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center h-full gap-3 p-8 text-center">
          <Settings2 className="w-8 h-8 text-zinc-600" />
          <p className="text-sm text-zinc-400">
            Feature temporarily unavailable
          </p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
            className="text-xs text-green-400 hover:underline"
          >
            Try again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// ── localStorage helpers ──────────────────────────────────────────────────────

const LS_KEY = "rps-vault-precision-settings";

interface CustomGesture {
  id: string;
  name: string;
  action: string;
}

interface PrecisionSettings {
  // Gesture
  gesturePadEnabled: boolean;
  gestureSensitivity: number;
  trainingMode: boolean;
  customGestures: CustomGesture[];
  // Command Panel
  commandAnimSpeed: "fast" | "normal" | "slow";
  commandAutoExecuteSecs: number;
  commandShowHistory: boolean;
  // Interaction
  dualUiMode: "casual" | "hardcore";
  longPressThresholdMs: 300 | 500 | 800;
  predictiveActions: boolean;
  muscleMemory: boolean;
  // Privacy
  privacyMode: boolean;
  privacyPassword: string;
  blurIntensity: "light" | "medium" | "heavy";
  // Performance
  maxActionHistory: 10 | 20 | 50;
  backgroundTasks: boolean;
  idleThresholdMins: 1 | 2 | 5;
  // Navigation
  multiLayerNav: boolean;
  navStackDepth: 5 | 10 | 20;
  contextAwareHeader: boolean;
}

const DEFAULTS: PrecisionSettings = {
  gesturePadEnabled: true,
  gestureSensitivity: 0.6,
  trainingMode: false,
  customGestures: [],
  commandAnimSpeed: "normal",
  commandAutoExecuteSecs: 0,
  commandShowHistory: true,
  dualUiMode: "casual",
  longPressThresholdMs: 500,
  predictiveActions: true,
  muscleMemory: true,
  privacyMode: false,
  privacyPassword: "",
  blurIntensity: "medium",
  maxActionHistory: 20,
  backgroundTasks: true,
  idleThresholdMins: 2,
  multiLayerNav: true,
  navStackDepth: 10,
  contextAwareHeader: true,
};

function loadSettings(): PrecisionSettings {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return { ...DEFAULTS };
    return { ...DEFAULTS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULTS };
  }
}

function saveSettings(s: PrecisionSettings) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(s));
  } catch {
    /* quota exceeded or private mode — silently ignore */
  }
}

export function getPrecisionSettings(): PrecisionSettings {
  return loadSettings();
}

// ── Sub-components ────────────────────────────────────────────────────────────

interface ToggleProps {
  id: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  desc?: string;
}

function Toggle({ id, checked, onChange, label, desc }: ToggleProps) {
  return (
    <div className="flex items-center justify-between gap-3 py-2">
      <div className="flex-1 min-w-0">
        <label htmlFor={id} className="text-sm text-zinc-200 cursor-pointer">
          {label}
        </label>
        {desc && <p className="text-xs text-zinc-500 mt-0.5">{desc}</p>}
      </div>
      <button
        type="button"
        id={id}
        role="switch"
        aria-checked={checked}
        onClick={() => {
          try {
            onChange(!checked);
          } catch {
            /* isolate */
          }
        }}
        data-ocid={`precision.${id}.toggle`}
        className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500/60 ${
          checked ? "bg-green-500" : "bg-zinc-700"
        }`}
      >
        <span
          className={`pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-200 ${
            checked ? "translate-x-4" : "translate-x-0.5"
          }`}
        />
      </button>
    </div>
  );
}

interface SelectRowProps<T extends string | number> {
  id: string;
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}

function SelectRow<T extends string | number>({
  id,
  label,
  value,
  options,
  onChange,
}: SelectRowProps<T>) {
  return (
    <div className="flex items-center justify-between gap-3 py-2">
      <label htmlFor={id} className="text-sm text-zinc-200">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => {
          try {
            const raw = e.target.value;
            const parsed =
              typeof value === "number" ? (Number(raw) as T) : (raw as T);
            onChange(parsed);
          } catch {
            /* isolate */
          }
        }}
        data-ocid={`precision.${id}.select`}
        className="text-xs text-zinc-200 bg-zinc-800 border border-zinc-700/60 rounded-lg px-2 py-1.5 outline-none focus:border-green-500/50 cursor-pointer"
      >
        {options.map((o) => (
          <option key={String(o.value)} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

interface SectionBlockProps {
  icon: ReactNode;
  title: string;
  id: string;
  isOpen: boolean;
  onToggle: () => void;
  children: ReactNode;
}

function SectionBlock({
  icon,
  title,
  id,
  isOpen,
  onToggle,
  children,
}: SectionBlockProps) {
  return (
    <div className="border border-zinc-700/40 rounded-xl overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        data-ocid={`precision.section.${id}`}
        className="w-full flex items-center gap-3 px-4 py-3 bg-zinc-800/40 hover:bg-zinc-800/70 transition-colors text-left"
      >
        <span className="text-green-400 shrink-0">{icon}</span>
        <span className="flex-1 text-sm font-medium text-zinc-100">
          {title}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-zinc-500 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 py-2 pb-3 bg-zinc-900/70 divide-y divide-zinc-700/30">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Main panel ────────────────────────────────────────────────────────────────

export interface PrecisionControlPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

function PrecisionControlPanelInner({
  isOpen,
  onClose,
}: PrecisionControlPanelProps) {
  const [settings, setSettings] = useState<PrecisionSettings>(loadSettings);
  const [openSections, setOpenSections] = useState<Set<string>>(
    new Set(["gesture"]),
  );
  const [showPasswordInput, setShowPasswordInput] = useState(false);
  const [passwordDraft, setPasswordDraft] = useState("");
  const [savedBanner, setSavedBanner] = useState(false);

  // Persist on every change
  useEffect(() => {
    try {
      saveSettings(settings);
    } catch {
      /* isolate */
    }
  }, [settings]);

  // Keyboard close
  useEffect(() => {
    if (!isOpen) return;
    const handle = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        try {
          onClose();
        } catch {
          /* isolate */
        }
      }
    };
    document.addEventListener("keydown", handle);
    return () => document.removeEventListener("keydown", handle);
  }, [isOpen, onClose]);

  const update = useCallback(
    <K extends keyof PrecisionSettings>(
      key: K,
      value: PrecisionSettings[K],
    ) => {
      try {
        setSettings((prev) => ({ ...prev, [key]: value }));
        setSavedBanner(true);
        setTimeout(() => setSavedBanner(false), 1500);
      } catch {
        /* isolate */
      }
    },
    [],
  );

  const toggleSection = useCallback((id: string) => {
    setOpenSections((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const resetDefaults = useCallback(() => {
    try {
      setSettings({ ...DEFAULTS });
      setSavedBanner(true);
      setTimeout(() => setSavedBanner(false), 1500);
    } catch {
      /* isolate */
    }
  }, []);

  const deleteCustomGesture = useCallback((id: string) => {
    try {
      setSettings((prev) => ({
        ...prev,
        customGestures: prev.customGestures.filter((g) => g.id !== id),
      }));
    } catch {
      /* isolate */
    }
  }, []);

  const setPrivacyPassword = useCallback(() => {
    try {
      if (!passwordDraft.trim()) return;
      update("privacyPassword", passwordDraft.trim());
      setPasswordDraft("");
      setShowPasswordInput(false);
    } catch {
      /* isolate */
    }
  }, [passwordDraft, update]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="pcp-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            key="pcp-panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            data-ocid="precision.panel"
            className="fixed inset-y-0 right-0 z-[90] w-full max-w-md flex flex-col"
            style={{
              background: "rgb(9 9 11 / 0.98)",
              borderLeft: "1px solid rgb(63 63 70 / 0.5)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-zinc-700/50 shrink-0">
              <div className="w-8 h-8 rounded-lg bg-green-500/15 border border-green-500/30 flex items-center justify-center">
                <Gauge className="w-4 h-4 text-green-400" />
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-sm font-semibold text-zinc-100">
                  Precision Controls
                </h2>
                <p className="text-xs text-zinc-500">
                  Advanced interaction settings
                </p>
              </div>
              <div className="flex items-center gap-2">
                {savedBanner && (
                  <motion.span
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-xs text-green-400"
                  >
                    Saved
                  </motion.span>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  data-ocid="precision.close_button"
                  className="w-8 h-8 flex items-center justify-center rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/60 transition-colors"
                  aria-label="Close precision controls"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
              {/* 1. Gesture System */}
              <SectionBlock
                id="gesture"
                icon={<Zap className="w-4 h-4" />}
                title="Gesture System"
                isOpen={openSections.has("gesture")}
                onToggle={() => toggleSection("gesture")}
              >
                <Toggle
                  id="gesturePadEnabled"
                  checked={settings.gesturePadEnabled}
                  onChange={(v) => update("gesturePadEnabled", v)}
                  label="Gesture Pad"
                  desc="Enable the floating gesture drawing pad"
                />
                <div className="py-2 space-y-1">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="gestureSensitivityRange"
                      className="text-sm text-zinc-200"
                    >
                      Sensitivity
                    </label>
                    <span className="text-xs text-zinc-400 font-mono">
                      {settings.gestureSensitivity.toFixed(1)}
                    </span>
                  </div>
                  <input
                    type="range"
                    id="gestureSensitivityRange"
                    min="0.1"
                    max="1.0"
                    step="0.1"
                    value={settings.gestureSensitivity}
                    onChange={(e) =>
                      update(
                        "gestureSensitivity",
                        Number.parseFloat(e.target.value),
                      )
                    }
                    data-ocid="precision.gestureSensitivity.input"
                    className="w-full accent-green-500 cursor-pointer"
                    aria-label="Gesture sensitivity"
                  />
                  <div className="flex justify-between text-[10px] text-zinc-600">
                    <span>Low (0.1)</span>
                    <span>High (1.0)</span>
                  </div>
                </div>
                <Toggle
                  id="trainingMode"
                  checked={settings.trainingMode}
                  onChange={(v) => update("trainingMode", v)}
                  label="Training Mode"
                  desc="Record new gestures from the gesture pad"
                />
                {/* Custom gestures list */}
                <div className="py-2 space-y-2">
                  <p className="text-xs text-zinc-500">
                    Custom Gestures ({settings.customGestures.length})
                  </p>
                  {settings.customGestures.length === 0 ? (
                    <p className="text-xs text-zinc-600 italic">
                      No custom gestures yet — draw in training mode to add one.
                    </p>
                  ) : (
                    <div className="space-y-1">
                      {settings.customGestures.map((g) => (
                        <div
                          key={g.id}
                          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-800/60 border border-zinc-700/40"
                          data-ocid={`precision.custom_gesture.${g.id}`}
                        >
                          <span className="flex-1 text-xs text-zinc-300">
                            {g.name} →{" "}
                            <span className="text-green-400">{g.action}</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => deleteCustomGesture(g.id)}
                            data-ocid={`precision.delete_gesture.${g.id}`}
                            className="text-zinc-600 hover:text-red-400 transition-colors"
                            aria-label={`Delete gesture ${g.name}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={resetDefaults}
                    data-ocid="precision.reset_button"
                    className="flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Reset all to defaults
                  </button>
                </div>
              </SectionBlock>

              {/* 2. Command Panel */}
              <SectionBlock
                id="command"
                icon={<Settings2 className="w-4 h-4" />}
                title="Command Panel"
                isOpen={openSections.has("command")}
                onToggle={() => toggleSection("command")}
              >
                <SelectRow
                  id="commandAnimSpeed"
                  label="Animation speed"
                  value={settings.commandAnimSpeed}
                  options={[
                    { value: "fast", label: "Fast" },
                    { value: "normal", label: "Normal" },
                    { value: "slow", label: "Slow" },
                  ]}
                  onChange={(v) =>
                    update("commandAnimSpeed", v as "fast" | "normal" | "slow")
                  }
                />
                <SelectRow
                  id="commandAutoExecuteSecs"
                  label="Auto-execute after"
                  value={settings.commandAutoExecuteSecs}
                  options={[
                    { value: 0, label: "Never" },
                    { value: 2, label: "2 seconds" },
                    { value: 5, label: "5 seconds" },
                    { value: 10, label: "10 seconds" },
                  ]}
                  onChange={(v) =>
                    update("commandAutoExecuteSecs", v as 0 | 2 | 5 | 10)
                  }
                />
                <Toggle
                  id="commandShowHistory"
                  checked={settings.commandShowHistory}
                  onChange={(v) => update("commandShowHistory", v)}
                  label="Show command history"
                  desc="Display recently used commands in the panel"
                />
              </SectionBlock>

              {/* 3. Interaction */}
              <SectionBlock
                id="interaction"
                icon={<Layers className="w-4 h-4" />}
                title="Interaction"
                isOpen={openSections.has("interaction")}
                onToggle={() => toggleSection("interaction")}
              >
                <SelectRow
                  id="dualUiMode"
                  label="UI Mode"
                  value={settings.dualUiMode}
                  options={[
                    { value: "casual", label: "Casual — simple & clean" },
                    { value: "hardcore", label: "Hardcore — dense & powerful" },
                  ]}
                  onChange={(v) =>
                    update("dualUiMode", v as "casual" | "hardcore")
                  }
                />
                <SelectRow
                  id="longPressThresholdMs"
                  label="Long press threshold"
                  value={settings.longPressThresholdMs}
                  options={[
                    { value: 300, label: "300ms (fast)" },
                    { value: 500, label: "500ms (normal)" },
                    { value: 800, label: "800ms (slow)" },
                  ]}
                  onChange={(v) =>
                    update("longPressThresholdMs", v as 300 | 500 | 800)
                  }
                />
                <Toggle
                  id="predictiveActions"
                  checked={settings.predictiveActions}
                  onChange={(v) => update("predictiveActions", v)}
                  label="Predictive actions"
                  desc="Suggest next actions based on your workflow"
                />
                <Toggle
                  id="muscleMemory"
                  checked={settings.muscleMemory}
                  onChange={(v) => update("muscleMemory", v)}
                  label="Muscle memory suggestions"
                  desc="Learn frequent actions and offer shortcuts"
                />
              </SectionBlock>

              {/* 4. Privacy */}
              <SectionBlock
                id="privacy"
                icon={<Shield className="w-4 h-4" />}
                title="Privacy"
                isOpen={openSections.has("privacy")}
                onToggle={() => toggleSection("privacy")}
              >
                <Toggle
                  id="privacyMode"
                  checked={settings.privacyMode}
                  onChange={(v) => update("privacyMode", v)}
                  label="Privacy Mode"
                  desc="Blur sensitive sections when others are nearby"
                />
                <SelectRow
                  id="blurIntensity"
                  label="Blur intensity"
                  value={settings.blurIntensity}
                  options={[
                    { value: "light", label: "Light" },
                    { value: "medium", label: "Medium" },
                    { value: "heavy", label: "Heavy" },
                  ]}
                  onChange={(v) =>
                    update("blurIntensity", v as "light" | "medium" | "heavy")
                  }
                />
                <div className="py-2 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-zinc-200">
                      Privacy Password
                    </span>
                    <div className="flex items-center gap-2">
                      {settings.privacyPassword && (
                        <span className="text-xs text-green-400">Set ✓</span>
                      )}
                      <button
                        type="button"
                        onClick={() => setShowPasswordInput((v) => !v)}
                        data-ocid="precision.set_privacy_password_button"
                        className="flex items-center gap-1 text-xs text-zinc-400 hover:text-zinc-200 transition-colors"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        {settings.privacyPassword ? "Change" : "Set"}
                      </button>
                    </div>
                  </div>
                  {showPasswordInput && (
                    <div className="flex gap-2">
                      <input
                        type="password"
                        value={passwordDraft}
                        onChange={(e) => setPasswordDraft(e.target.value)}
                        placeholder="Enter new password"
                        data-ocid="precision.privacy_password.input"
                        className="flex-1 px-3 py-1.5 text-sm rounded-lg bg-zinc-800 border border-zinc-700/60 text-zinc-100 placeholder:text-zinc-600 outline-none focus:border-green-500/50"
                        onKeyDown={(e) => {
                          if (e.key === "Enter") setPrivacyPassword();
                        }}
                      />
                      <button
                        type="button"
                        onClick={setPrivacyPassword}
                        data-ocid="precision.save_password_button"
                        className="px-3 py-1.5 text-xs rounded-lg bg-green-500/20 border border-green-500/40 text-green-300 hover:bg-green-500/30 transition-colors"
                      >
                        Save
                      </button>
                    </div>
                  )}
                </div>
              </SectionBlock>

              {/* 5. Performance */}
              <SectionBlock
                id="performance"
                icon={<Clock className="w-4 h-4" />}
                title="Performance"
                isOpen={openSections.has("performance")}
                onToggle={() => toggleSection("performance")}
              >
                <SelectRow
                  id="maxActionHistory"
                  label="Max action history"
                  value={settings.maxActionHistory}
                  options={[
                    { value: 10, label: "10 actions" },
                    { value: 20, label: "20 actions" },
                    { value: 50, label: "50 actions" },
                  ]}
                  onChange={(v) =>
                    update("maxActionHistory", v as 10 | 20 | 50)
                  }
                />
                <Toggle
                  id="backgroundTasks"
                  checked={settings.backgroundTasks}
                  onChange={(v) => update("backgroundTasks", v)}
                  label="Background tasks"
                  desc="Allow sync and cleanup to run when idle"
                />
                <SelectRow
                  id="idleThresholdMins"
                  label="Idle detection"
                  value={settings.idleThresholdMins}
                  options={[
                    { value: 1, label: "1 minute" },
                    { value: 2, label: "2 minutes" },
                    { value: 5, label: "5 minutes" },
                  ]}
                  onChange={(v) => update("idleThresholdMins", v as 1 | 2 | 5)}
                />
              </SectionBlock>

              {/* 6. Navigation */}
              <SectionBlock
                id="navigation"
                icon={<Navigation className="w-4 h-4" />}
                title="Navigation"
                isOpen={openSections.has("navigation")}
                onToggle={() => toggleSection("navigation")}
              >
                <Toggle
                  id="multiLayerNav"
                  checked={settings.multiLayerNav}
                  onChange={(v) => update("multiLayerNav", v)}
                  label="Multi-layer navigation"
                  desc="Stack-based nav with clean multi-step back"
                />
                <SelectRow
                  id="navStackDepth"
                  label="Nav stack depth"
                  value={settings.navStackDepth}
                  options={[
                    { value: 5, label: "5 levels" },
                    { value: 10, label: "10 levels" },
                    { value: 20, label: "20 levels" },
                  ]}
                  onChange={(v) => update("navStackDepth", v as 5 | 10 | 20)}
                />
                <Toggle
                  id="contextAwareHeader"
                  checked={settings.contextAwareHeader}
                  onChange={(v) => update("contextAwareHeader", v)}
                  label="Context-aware header"
                  desc="Header adapts to time of day and usage pattern"
                />
              </SectionBlock>
            </div>

            {/* Footer */}
            <div className="px-5 py-3 border-t border-zinc-700/40 shrink-0 flex items-center justify-between">
              <button
                type="button"
                onClick={resetDefaults}
                data-ocid="precision.reset_all_button"
                className="flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset all defaults
              </button>
              <div className="flex items-center gap-2 text-xs text-zinc-600">
                <Eye className="w-3.5 h-3.5" />
                <span>Changes auto-save</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export function PrecisionControlPanel(props: PrecisionControlPanelProps) {
  return (
    <PrecisionErrorBoundary>
      <PrecisionControlPanelInner {...props} />
    </PrecisionErrorBoundary>
  );
}
