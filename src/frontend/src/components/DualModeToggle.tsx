/**
 * DualModeToggle — Casual vs Hardcore UI mode switcher.
 * Injects CSS via a <style> tag. Persists in localStorage.
 * Fully isolated — never affects vault on error.
 */

import { cn } from "@/lib/utils";
import { Layers, Smile } from "lucide-react";
import { motion } from "motion/react";
import {
  Component,
  type ErrorInfo,
  type ReactNode,
  useCallback,
  useEffect,
  useState,
} from "react";

// ── Error boundary ──────────────────────────────────────────────────────────

class DualModeBoundary extends Component<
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
      console.warn("[DualModeToggle] error (vault unaffected):", err, info);
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

// ── Types & constants ───────────────────────────────────────────────────────

export type UiMode = "casual" | "hardcore";
const STORAGE_KEY = "rps-vault-ui-mode";
const STYLE_ID = "rps-dual-mode-style";

const CASUAL_CSS = `
  body.vault-casual-mode {
    --vault-text-scale: 1.06;
    --vault-spacing-scale: 1.1;
  }
  body.vault-casual-mode *:not(svg):not(path):not(circle):not(g) {
    font-size: calc(1em * var(--vault-text-scale, 1));
  }
  body.vault-casual-mode [data-casual-hide="true"] {
    display: none !important;
  }
  body.vault-casual-mode button, body.vault-casual-mode a {
    min-height: 44px;
    padding-top: 0.5rem;
    padding-bottom: 0.5rem;
  }
  body.vault-casual-mode .text-xs { font-size: 0.8rem !important; }
  body.vault-casual-mode .text-sm { font-size: 0.925rem !important; }
`;

const HARDCORE_CSS = `
  body.vault-hardcore-mode {
    --vault-text-scale: 1;
  }
  body.vault-hardcore-mode [data-casual-hide="true"] {
    display: revert !important;
  }
`;

function injectStyle(mode: UiMode) {
  try {
    let el = document.getElementById(STYLE_ID) as HTMLStyleElement | null;
    if (!el) {
      el = document.createElement("style");
      el.id = STYLE_ID;
      document.head.appendChild(el);
    }
    el.textContent = mode === "casual" ? CASUAL_CSS : HARDCORE_CSS;

    document.body.classList.remove("vault-casual-mode", "vault-hardcore-mode");
    document.body.classList.add(
      mode === "casual" ? "vault-casual-mode" : "vault-hardcore-mode",
    );
  } catch {
    // ignore
  }
}

// ── Hook ────────────────────────────────────────────────────────────────────

export function useDualMode(): { mode: UiMode; toggleMode: () => void } {
  const [mode, setMode] = useState<UiMode>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return (stored as UiMode) ?? "casual";
    } catch {
      return "casual";
    }
  });

  useEffect(() => {
    injectStyle(mode);
  }, [mode]);

  const toggleMode = useCallback(() => {
    setMode((prev) => {
      const next: UiMode = prev === "casual" ? "hardcore" : "casual";
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  // Listen for external event
  useEffect(() => {
    const handler = () => toggleMode();
    window.addEventListener("vault:toggle-dual-mode", handler);
    return () => window.removeEventListener("vault:toggle-dual-mode", handler);
  }, [toggleMode]);

  return { mode, toggleMode };
}

// ── Inner component ─────────────────────────────────────────────────────────

function DualModeToggleInner() {
  const { mode, toggleMode } = useDualMode();

  return (
    <motion.button
      type="button"
      onClick={toggleMode}
      data-ocid="dual-mode.toggle"
      aria-label={`Switch to ${mode === "casual" ? "Hardcore" : "Casual"} mode`}
      title={`${mode === "casual" ? "Casual" : "Pro"} Mode — click to switch`}
      className={cn(
        "fixed top-[4.75rem] right-4 z-[42] flex items-center gap-1.5 px-2.5 py-1.5 rounded-full",
        "border text-xs font-bold transition-all duration-200 shadow-lg",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500/50",
        mode === "casual"
          ? "bg-zinc-800/90 border-zinc-600/60 text-zinc-300 hover:bg-zinc-700/90"
          : "bg-green-500/15 border-green-500/40 text-green-400 hover:bg-green-500/20",
      )}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {mode === "casual" ? (
        <>
          <Smile className="w-3 h-3" />
          <span>CS</span>
        </>
      ) : (
        <>
          <Layers className="w-3 h-3" />
          <span>HC</span>
        </>
      )}
    </motion.button>
  );
}

// ── Public export ───────────────────────────────────────────────────────────

export function DualModeToggle() {
  return (
    <DualModeBoundary>
      <DualModeToggleInner />
    </DualModeBoundary>
  );
}
