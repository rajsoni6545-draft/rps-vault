/**
 * QuickActionButton — Floating Action Button with expandable quick-action menu.
 * Positioned above the AI chatbot button (bottom-right area).
 * Fully isolated in error boundary — any crash here never affects vault.
 */

import { cn } from "@/lib/utils";
import { useNavigate } from "@tanstack/react-router";
import { BarChart2, BookOpen, Search, X, Zap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  Component,
  type ErrorInfo,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

// ── Error boundary ─────────────────────────────────────────────────────────────

class QuickActionBoundary extends Component<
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
      console.warn("[QuickActionButton] error (vault unaffected):", err, info);
  }
  render() {
    if (this.state.hasError) return null; // silently disappear — vault unaffected
    return this.props.children;
  }
}

// ── Action definitions ─────────────────────────────────────────────────────────

interface QuickAction {
  id: string;
  label: string;
  emoji: string;
  icon: ReactNode;
  to: string;
}

const ACTIONS: QuickAction[] = [
  {
    id: "revision",
    label: "Start Revision",
    emoji: "📚",
    icon: <BookOpen className="w-4 h-4" />,
    to: "/vault/study/revision",
  },
  {
    id: "analytics",
    label: "Analytics",
    emoji: "📊",
    icon: <BarChart2 className="w-4 h-4" />,
    to: "/vault/study/analytics",
  },
  {
    id: "search",
    label: "Search",
    emoji: "🔍",
    icon: <Search className="w-4 h-4" />,
    to: "/vault/search",
  },
];

// ── Inner component ────────────────────────────────────────────────────────────

function QuickActionButtonInner() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);

  // Close on click outside
  useEffect(() => {
    if (!open) return;
    const handleClick = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open]);

  const handleAction = (to: string) => {
    setOpen(false);
    try {
      navigate({ to: to as Parameters<typeof navigate>[0]["to"] });
    } catch {
      // Non-blocking — navigate failure must not crash vault
    }
  };

  return (
    <div
      ref={containerRef}
      className="fixed bottom-[10rem] right-4 z-[45] flex flex-col items-end gap-2"
      data-ocid="quick-action.button"
    >
      {/* Expanded menu items */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.92 }}
            transition={{ type: "spring", stiffness: 400, damping: 28 }}
            className="flex flex-col gap-2 items-end"
          >
            {ACTIONS.map((action, i) => (
              <motion.button
                key={action.id}
                type="button"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{
                  duration: 0.18,
                  delay: (ACTIONS.length - 1 - i) * 0.06,
                }}
                onClick={() => handleAction(action.to)}
                data-ocid={`quick-action.${action.id}`}
                aria-label={action.label}
                className={cn(
                  "flex items-center gap-2.5 px-3.5 py-2.5 rounded-full",
                  "bg-card border border-primary/30 text-foreground",
                  "shadow-lg hover:bg-primary/10 hover:border-primary/60",
                  "transition-all duration-200 min-h-[44px]",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                )}
                style={{
                  boxShadow: "0 2px 12px oklch(var(--primary)/0.15)",
                }}
              >
                <span
                  className="text-base leading-none"
                  role="img"
                  aria-hidden="true"
                >
                  {action.emoji}
                </span>
                <span className="text-sm font-medium whitespace-nowrap">
                  {action.label}
                </span>
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main FAB */}
      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close quick actions" : "Open quick actions"}
        aria-expanded={open}
        data-ocid="quick-action.toggle"
        className={cn(
          "w-12 h-12 rounded-full flex items-center justify-center",
          "bg-accent text-accent-foreground border border-accent/60",
          "shadow-lg transition-all duration-200",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50",
          open && "rotate-45",
        )}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        style={{
          boxShadow:
            "0 0 16px oklch(var(--accent)/0.3), 0 4px 12px rgba(0,0,0,0.3)",
        }}
      >
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex items-center justify-center"
        >
          {open ? <X className="w-5 h-5" /> : <Zap className="w-5 h-5" />}
        </motion.span>
      </motion.button>
    </div>
  );
}

// ── Public export (wrapped in boundary) ───────────────────────────────────────

export function QuickActionButton() {
  return (
    <QuickActionBoundary>
      <QuickActionButtonInner />
    </QuickActionBoundary>
  );
}
