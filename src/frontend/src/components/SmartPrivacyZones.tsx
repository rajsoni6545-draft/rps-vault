/**
 * SmartPrivacyZones — Privacy mode that blurs privacy-sensitive content.
 * CSS injection + PIN modal. Toggle button has been moved to the Header.
 * Fully isolated — never affects vault on error.
 */

import { cn } from "@/lib/utils";
import { Lock } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  Component,
  type ErrorInfo,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

// ── Error boundary ──────────────────────────────────────────────────────────

class PrivacyBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }
  componentDidCatch(err: unknown, info: ErrorInfo) {
    if (import.meta.env.DEV)
      console.warn("[SmartPrivacyZones] error (vault unaffected):", err, info);
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

// ── Constants ───────────────────────────────────────────────────────────────

const STORAGE_KEY = "rps-vault-privacy-mode";
const STYLE_ID = "rps-privacy-style";

const PRIVACY_CSS = `
  .privacy-sensitive {
    filter: blur(12px);
    transition: filter 0.3s ease;
    user-select: none;
    cursor: pointer;
  }
  .privacy-sensitive:hover {
    filter: blur(6px);
  }
  .privacy-sensitive.privacy-revealed {
    filter: blur(0px) !important;
  }
`;

const CLEAR_CSS = `
  .privacy-sensitive {
    filter: none !important;
  }
`;

// ── Types ───────────────────────────────────────────────────────────────────

interface PrivacyStorage {
  enabled: boolean;
  pinHash: string | null;
}

// ── Helpers ─────────────────────────────────────────────────────────────────

function simpleHash(str: string): string {
  let hash = 5381;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 33) ^ str.charCodeAt(i);
  }
  return (hash >>> 0).toString(16);
}

function loadPrivacyStorage(): PrivacyStorage {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw
      ? (JSON.parse(raw) as PrivacyStorage)
      : { enabled: false, pinHash: null };
  } catch {
    return { enabled: false, pinHash: null };
  }
}

function savePrivacyStorage(data: PrivacyStorage) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore
  }
}

function injectPrivacyStyle(enabled: boolean) {
  try {
    let el = document.getElementById(STYLE_ID) as HTMLStyleElement | null;
    if (!el) {
      el = document.createElement("style");
      el.id = STYLE_ID;
      document.head.appendChild(el);
    }
    el.textContent = enabled ? PRIVACY_CSS : CLEAR_CSS;
  } catch {
    // ignore
  }
}

// ── Hook ────────────────────────────────────────────────────────────────────

export function usePrivacyMode() {
  const [storage, setStorage] = useState<PrivacyStorage>(loadPrivacyStorage);

  useEffect(() => {
    injectPrivacyStyle(storage.enabled);
  }, [storage.enabled]);

  const toggle = useCallback(() => {
    setStorage((prev) => {
      const next = { ...prev, enabled: !prev.enabled };
      savePrivacyStorage(next);
      return next;
    });
  }, []);

  const setPin = useCallback((pin: string) => {
    setStorage((prev) => {
      const next = { ...prev, pinHash: simpleHash(pin) };
      savePrivacyStorage(next);
      return next;
    });
  }, []);

  const checkPin = useCallback(
    (pin: string): boolean => {
      if (!storage.pinHash) return true;
      return simpleHash(pin) === storage.pinHash;
    },
    [storage.pinHash],
  );

  return {
    isEnabled: storage.enabled,
    hasPin: !!storage.pinHash,
    toggle,
    setPin,
    checkPin,
  };
}

const PIN_POSITIONS = ["first", "second", "third", "fourth"] as const;

function PinModal({
  title,
  onConfirm,
  onCancel,
}: {
  title: string;
  onConfirm: (pin: string) => void;
  onCancel: () => void;
}) {
  const [digits, setDigits] = useState(["", "", "", ""]);
  const [error, setError] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleDigit = (idx: number, val: string) => {
    if (!/^\d*$/.test(val)) return;
    const next = [...digits];
    next[idx] = val.slice(-1);
    setDigits(next);
    setError(false);
    if (val && idx < 3) {
      inputRefs.current[idx + 1]?.focus();
    }
    if (next.every((d) => d !== "") && idx === 3) {
      onConfirm(next.join(""));
    }
  };

  const handleKeyDown = (idx: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !digits[idx] && idx > 0) {
      inputRefs.current[idx - 1]?.focus();
    }
    if (e.key === "Enter" && digits.every((d) => d)) {
      onConfirm(digits.join(""));
    }
    if (e.key === "Escape") onCancel();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/70 z-[90] flex items-center justify-center px-4"
      onClick={onCancel}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
        className="bg-zinc-900 border border-zinc-700/50 rounded-2xl p-6 w-full max-w-xs text-center shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        data-ocid="privacy-zones.dialog"
      >
        <div className="w-10 h-10 rounded-full bg-red-500/15 flex items-center justify-center mx-auto mb-3">
          <Lock className="w-5 h-5 text-red-400" />
        </div>
        <h3 className="text-sm font-semibold text-zinc-100 mb-1">{title}</h3>
        <p className="text-xs text-zinc-500 mb-5">Enter your 4-digit PIN</p>

        <div className="flex gap-3 justify-center mb-4">
          {PIN_POSITIONS.map((pos, i) => (
            <input
              key={pos}
              ref={(el) => {
                inputRefs.current[i] = el;
              }}
              type="tel"
              inputMode="numeric"
              maxLength={1}
              value={digits[i]}
              onChange={(e) => handleDigit(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              data-ocid={`privacy-zones.pin_input.${i + 1}`}
              className={cn(
                "w-12 h-12 text-center text-lg font-bold rounded-xl border",
                "bg-zinc-800 text-zinc-100 outline-none transition-colors",
                error
                  ? "border-red-500/60 text-red-400"
                  : "border-zinc-600/60 focus:border-green-500/60",
              )}
            />
          ))}
        </div>

        {error && <p className="text-xs text-red-400 mb-3">Incorrect PIN</p>}

        <div className="flex gap-2">
          <button
            type="button"
            onClick={onCancel}
            data-ocid="privacy-zones.cancel_button"
            className="flex-1 py-2 rounded-lg text-sm text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 transition-colors border border-zinc-700/50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onConfirm(digits.join(""))}
            data-ocid="privacy-zones.confirm_button"
            className="flex-1 py-2 rounded-lg text-sm font-semibold bg-green-500/15 text-green-400 hover:bg-green-500/25 transition-colors border border-green-500/30"
          >
            Confirm
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ── Inner component ─────────────────────────────────────────────────────────

function SmartPrivacyZonesInner() {
  const { isEnabled, hasPin, toggle, setPin, checkPin } = usePrivacyMode();
  const [showPinModal, setShowPinModal] = useState<
    "enable" | "disable" | "set" | null
  >(null);

  // Listen for external event (dispatched by CommandPalette and Header toggle)
  useEffect(() => {
    const handler = () => {
      if (isEnabled && hasPin) {
        setShowPinModal("disable");
      } else {
        toggle();
      }
    };
    window.addEventListener("vault:toggle-privacy", handler);
    return () => window.removeEventListener("vault:toggle-privacy", handler);
  }, [isEnabled, hasPin, toggle]);

  const handlePinConfirm = (pin: string) => {
    if (showPinModal === "set") {
      if (pin.length === 4) {
        setPin(pin);
        setShowPinModal(null);
      }
      return;
    }
    if (showPinModal === "disable") {
      if (checkPin(pin)) {
        toggle();
        setShowPinModal(null);
      } else {
        setShowPinModal(null);
      }
      return;
    }
    setShowPinModal(null);
  };

  return (
    <>
      {/* PIN Modal — still needed when disabling privacy with a PIN set */}
      <AnimatePresence>
        {showPinModal && (
          <PinModal
            title={
              showPinModal === "set"
                ? "Set Privacy PIN"
                : showPinModal === "disable"
                  ? "Enter PIN to disable"
                  : "Enter PIN"
            }
            onConfirm={handlePinConfirm}
            onCancel={() => setShowPinModal(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

// ── Public export ───────────────────────────────────────────────────────────

export function SmartPrivacyZones() {
  return (
    <PrivacyBoundary>
      <SmartPrivacyZonesInner />
    </PrivacyBoundary>
  );
}
