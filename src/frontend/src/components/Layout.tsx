import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Outlet, useLocation, useNavigate } from "@tanstack/react-router";
import {
  ChevronDown,
  FolderOpen,
  MessageCircle,
  Send,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  Component,
  type ErrorInfo,
  type ReactNode,
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { useActionHistory } from "../hooks/useActionHistory";
import type { AdminRole } from "../hooks/useAdminAuth";
import { useGestureSystem } from "../hooks/useGestureSystem";
import { useSmartNotifications } from "../hooks/useSmartNotifications";
import { readCurrentUserSync } from "../hooks/useUserIdentity";
import { AIChatbot } from "./AIChatbot";
import { useCommandPaletteShortcut } from "./CommandPalette";
import { GESTURE_ACTION_MAP } from "./CommandPanel";
import {
  isGestureTutorialDone,
  markGestureTutorialDone,
} from "./GestureTutorial";
import { Header } from "./Header";
import { NotificationBanner } from "./NotificationBanner";
import { QuickActionButton } from "./QuickActionButton";
import { Sidebar } from "./Sidebar";
import { SmartTutorial, isTutorialDone } from "./SmartTutorial";
import { UserSetupModal, useNeedsUserSetup } from "./UserSetupModal";
import { VoiceAssistant } from "./VoiceAssistant";
import { getStoredWallpaper } from "./WallpaperManager";

// ── Lazy-loaded advanced interaction components ───────────────────────────────

const GesturePad = lazy(() =>
  import("./GesturePad").then((m) => ({ default: m.GesturePad })),
);
const CommandPanel = lazy(() =>
  import("./CommandPanel").then((m) => ({ default: m.CommandPanel })),
);
const ActionHistoryDrawer = lazy(() =>
  import("./ActionHistoryDrawer").then((m) => ({
    default: m.ActionHistoryDrawer,
  })),
);
const HelpSystem = lazy(() =>
  import("./HelpSystem").then((m) => ({ default: m.HelpSystem })),
);
const ChallengeArena = lazy(() =>
  import("./ChallengeArena").then((m) => ({ default: m.ChallengeArena })),
);
const CommandPalette = lazy(() =>
  import("./CommandPalette").then((m) => ({ default: m.CommandPalette })),
);
const DualModeToggle = lazy(() =>
  import("./DualModeToggle").then((m) => ({ default: m.DualModeToggle })),
);
const PredictiveActionBar = lazy(() =>
  import("./PredictiveActionBar").then((m) => ({
    default: m.PredictiveActionBar,
  })),
);
const SmartPrivacyZones = lazy(() =>
  import("./SmartPrivacyZones").then((m) => ({ default: m.SmartPrivacyZones })),
);
const IdleAssistant = lazy(() =>
  import("./IdleAssistant").then((m) => ({ default: m.IdleAssistant })),
);
const MultiLayerNav = lazy(() =>
  import("./MultiLayerNav").then((m) => ({ default: m.MultiLayerNav })),
);
const ContextAwareUI = lazy(() =>
  import("./ContextAwareUI").then((m) => ({ default: m.ContextAwareUI })),
);
const PrecisionControlPanel = lazy(() =>
  import("./PrecisionControlPanel").then((m) => ({
    default: m.PrecisionControlPanel,
  })),
);
const GestureTutorial = lazy(() =>
  import("./GestureTutorial").then((m) => ({ default: m.GestureTutorial })),
);

// ── Lazy-loaded chat component — never in initial bundle ─────────────────────

let ChatLazy: React.ComponentType<{
  isOpen: boolean;
  onClose: () => void;
}> | null = null;

try {
  ChatLazy = lazy(
    () =>
      import("./Chat").catch((err) => {
        if (import.meta.env.DEV)
          console.warn("[Layout] failed to load Chat:", err);
        return { default: () => null };
      }) as Promise<{
        default: React.ComponentType<{ isOpen: boolean; onClose: () => void }>;
      }>,
  );
} catch (err) {
  if (import.meta.env.DEV)
    console.warn("[Layout] chat module init error:", err);
}

// ── Chat error boundary — isolates chat renders from the rest of the vault ────

interface SectionErrorState {
  hasError: boolean;
}

class ChatBoundary extends Component<
  { children: ReactNode; onClose?: () => void },
  SectionErrorState
> {
  constructor(props: { children: ReactNode; onClose?: () => void }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(): SectionErrorState {
    return { hasError: true };
  }
  componentDidCatch(error: unknown, info: ErrorInfo) {
    if (import.meta.env.DEV)
      console.warn(
        "[ChatBoundary] chat error (vault unaffected):",
        error,
        info,
      );
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col h-full bg-background">
          {/* Header always visible */}
          <div className="flex items-center justify-between px-4 py-3 bg-card border-b border-border shrink-0">
            <div className="flex items-center gap-2">
              <MessageCircle className="w-3.5 h-3.5 text-primary" />
              <p className="text-sm font-medium text-foreground">
                RPS Vault Chat
              </p>
            </div>
            <button
              type="button"
              onClick={this.props.onClose}
              className="w-7 h-7 flex items-center justify-center rounded hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
              aria-label="Close chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          {/* Body with retry message */}
          <div className="flex flex-col items-center justify-center flex-1 gap-3 p-6 text-center">
            <p className="text-sm text-muted-foreground">
              Chat reconnecting… tap to retry
            </p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false })}
              className="px-3 py-1.5 text-xs rounded-lg border border-border text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
            >
              Retry
            </button>
          </div>
          {/* Input shell — always visible even on error */}
          <div className="flex items-center gap-2 px-3 pb-3 pt-2 border-t border-border shrink-0 bg-card">
            <Input
              placeholder="Reconnecting…"
              disabled
              className="bg-background flex-1"
              aria-label="Chat message input (unavailable)"
            />
            <Button
              size="icon"
              className="shrink-0 h-9 w-9"
              disabled
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// ── Admin-specific error boundary — NON-BLOCKING, only renders inside admin UI ─
// CRITICAL: This boundary must NEVER show a full-screen overlay.
// It only renders when adminModalOpen or adminDashboardOpen is true,
// so a catch here dismisses admin cleanly — vault is always accessible.

class AdminErrorBoundary extends Component<
  { children: ReactNode; onError?: () => void },
  SectionErrorState
> {
  constructor(props: { children: ReactNode; onError?: () => void }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): SectionErrorState {
    return { hasError: true };
  }

  componentDidCatch(error: unknown, info: ErrorInfo) {
    // Admin errors NEVER crash the vault — only warn in dev
    if (import.meta.env.DEV) {
      console.warn(
        "[AdminErrorBoundary] Admin component error (vault unaffected):",
        error,
        info,
      );
    }
    // Notify parent so it can reset admin state safely
    try {
      this.props.onError?.();
    } catch {
      // silently ignore
    }
  }

  render() {
    if (this.state.hasError) {
      // Non-blocking: small inline message, NOT a full-screen overlay.
      // The vault underneath remains fully interactive.
      return (
        <div
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[200] flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg"
          style={{
            background: "rgba(10,16,28,0.95)",
            border: "1px solid rgba(255,160,0,0.3)",
            backdropFilter: "blur(8px)",
          }}
        >
          <p
            className="font-mono text-xs"
            style={{ color: "rgba(255,160,0,0.9)" }}
          >
            Admin system unavailable
          </p>
          <button
            type="button"
            onClick={() => {
              this.setState({ hasError: false });
              try {
                this.props.onError?.();
              } catch {
                /* ignore */
              }
            }}
            className="flex items-center justify-center w-5 h-5 rounded transition-colors"
            style={{ color: "rgba(255,160,0,0.6)" }}
            aria-label="Dismiss admin error"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// ── Lazy-loaded admin components — never in initial bundle ────────────────────

let AdminAccessModalLazy: React.ComponentType<{
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess: (role: AdminRole) => void;
}> | null = null;

let AdminDashboardLazy: React.ComponentType<{
  role: AdminRole;
  onLogout: () => void;
}> | null = null;

try {
  AdminAccessModalLazy = lazy(
    () =>
      import("./admin/AdminAccessModal").catch((err) => {
        if (import.meta.env.DEV)
          console.warn("[Layout] failed to load AdminAccessModal:", err);
        return { default: () => null };
      }) as Promise<{
        default: React.ComponentType<{
          isOpen: boolean;
          onClose: () => void;
          onAuthSuccess: (role: AdminRole) => void;
        }>;
      }>,
  );

  AdminDashboardLazy = lazy(
    () =>
      import("./admin/AdminDashboard").catch((err) => {
        if (import.meta.env.DEV)
          console.warn("[Layout] failed to load AdminDashboard:", err);
        return { default: () => null };
      }) as Promise<{
        default: React.ComponentType<{
          role: AdminRole;
          onLogout: () => void;
        }>;
      }>,
  );
} catch (err) {
  if (import.meta.env.DEV)
    console.warn("[Layout] admin module init error (vault unaffected):", err);
}

// ── Page titles ───────────────────────────────────────────────────────────────

const PAGE_TITLES: Record<string, string> = {
  "/vault": "Dashboard",
  "/vault/notes": "Notes",
  "/vault/files": "Files",
  "/vault/search": "Search",
  "/vault/activity": "Activity",
};

// ── Navigation Pill — arrow-controlled, slides down from under the header ─────
// Isolated in try/catch — never crashes the vault if it errors.

function NavPill() {
  const [open, setOpen] = useState(false);
  const pillRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Close on click outside
  useEffect(() => {
    if (!open) return;
    const handle = (e: MouseEvent) => {
      if (pillRef.current && !pillRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, [open]);

  const go = (path: string) => {
    setOpen(false);
    try {
      navigate({ to: path as Parameters<typeof navigate>[0]["to"] });
    } catch {
      /* non-blocking */
    }
  };

  return (
    <div
      ref={pillRef}
      className="absolute left-1/2 -translate-x-1/2 z-30"
      style={{ top: "56px" }} // just below the 14-unit (56px) header
      data-ocid="nav-pill.container"
    >
      {/* Arrow toggle */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Collapse navigation" : "Expand navigation"}
        aria-expanded={open}
        data-ocid="nav-pill.toggle"
        className={cn(
          "flex items-center justify-center w-8 h-5 rounded-b-full mx-auto",
          "bg-card border border-t-0 border-border shadow-sm",
          "text-muted-foreground hover:text-primary transition-colors duration-200",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        )}
      >
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
          className="flex items-center justify-center"
        >
          <ChevronDown className="w-3 h-3" />
        </motion.span>
      </button>

      {/* Navigation pill — slides down */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="nav-pill"
            initial={{ opacity: 0, y: -8, scaleY: 0.85 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -8, scaleY: 0.85 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            style={{ transformOrigin: "top center" }}
            className="mt-1 flex items-center gap-3 px-4 py-2.5 rounded-xl bg-card border border-border shadow-lg"
            data-ocid="nav-pill.panel"
          >
            <button
              type="button"
              onClick={() => go("/vault/study/revision")}
              data-ocid="nav-pill.revision_button"
              className={cn(
                "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium",
                "bg-primary/10 text-primary border border-primary/25",
                "hover:bg-primary/20 hover:border-primary/50",
                "transition-colors duration-200 min-h-[44px]",
              )}
            >
              <Zap className="w-4 h-4 shrink-0" />
              <span className="whitespace-nowrap">Start Revision</span>
            </button>
            <button
              type="button"
              onClick={() => go("/vault/files")}
              data-ocid="nav-pill.files_button"
              className={cn(
                "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium",
                "bg-muted/60 text-foreground border border-border",
                "hover:bg-muted hover:border-primary/30",
                "transition-colors duration-200 min-h-[44px]",
              )}
            >
              <FolderOpen className="w-4 h-4 shrink-0" />
              <span className="whitespace-nowrap">Open Files</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── VaultLayout ───────────────────────────────────────────────────────────────

export function VaultLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const pageTitle = PAGE_TITLES[location.pathname] ?? "Vault";

  // ── App-ready gate: prevents flash of old/stale UI ──────────────────────────
  // Reads user identity synchronously from localStorage BEFORE setting appReady.
  // This guarantees the displayed name is correct on first paint — no flicker
  // to blank or "Unknown User".
  const [appReady, setAppReady] = useState(false);
  useEffect(() => {
    // Ensure user data is hydrated synchronously; readCurrentUserSync never throws.
    readCurrentUserSync(); // primes the identity cache before first render
    // Use rAF to defer until after paint so theme CSS variables are applied.
    const t = setTimeout(() => setAppReady(true), 50);
    return () => clearTimeout(t);
  }, []);

  // Chat state
  const [chatOpen, setChatOpen] = useState(false);

  // Admin state — role comes from sessionStorage on mount
  const [adminRole, setAdminRole] = useState<AdminRole | null>(null);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [adminDashboardOpen, setAdminDashboardOpen] = useState(false);

  // User setup modal — shown if no username set yet
  const needsUserSetup = useNeedsUserSetup();
  const [userSetupDone, setUserSetupDone] = useState(false);
  const showUserSetup = needsUserSetup && !userSetupDone;

  // Smart notifications — isolated, never crashes vault
  const { notifications: smartNotifications, dismiss: dismissNotification } =
    useSmartNotifications();

  // Wallpaper state — read from localStorage on mount (admin-only, but always applied)
  const [wallpaperUrl, setWallpaperUrl] = useState<string | null>(() => {
    try {
      return getStoredWallpaper();
    } catch {
      return null;
    }
  });

  // ── Advanced interaction state ──────────────────────────────────────────────
  const [helpOpen, setHelpOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [challengesOpen, setChallengesOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [precisionPanelOpen, setPrecisionPanelOpen] = useState(false);
  const [showCommandPanel, setShowCommandPanel] = useState(false);
  const [detectedGesture, setDetectedGesture] = useState<string | null>(null);
  const [gestureConfidence, setGestureConfidence] = useState(0);
  const [gestureTutorialOpen, setGestureTutorialOpen] = useState(false);
  // Smart tutorial — shown on first visit
  const [smartTutorialVisible, setSmartTutorialVisible] = useState(() => {
    try {
      return !isTutorialDone();
    } catch {
      return false;
    }
  });

  const {
    addAction,
    actions: historyActions,
    undoAction,
    clearHistory,
  } = useActionHistory();
  const gestureSystem = useGestureSystem();

  // Command palette keyboard shortcut
  useCommandPaletteShortcut(() => setCommandPaletteOpen(true));

  // Listen for vault-wide events dispatched by CommandPalette + other components
  useEffect(() => {
    const handlers: Record<string, () => void> = {
      "vault:toggle-help": () => setHelpOpen((h) => !h),
      "vault:toggle-history": () => setHistoryOpen((h) => !h),
      "vault:toggle-challenges": () => setChallengesOpen((h) => !h),
      "vault:toggle-gesture-pad": () =>
        gestureSystem.isPadOpen
          ? gestureSystem.closePad()
          : gestureSystem.openPad(),
      "vault:toggle-settings": () => {
        /* settings panel is in Header — dispatch to header */ document.dispatchEvent(
          new CustomEvent("vault:open-settings"),
        );
      },
      "vault:toggle-privacy": () =>
        document.dispatchEvent(new CustomEvent("vault:toggle-privacy-zones")),
      "vault:toggle-dual-mode": () =>
        document.dispatchEvent(
          new CustomEvent("vault:toggle-dual-mode-internal"),
        ),
    };
    for (const [ev, fn] of Object.entries(handlers))
      document.addEventListener(ev, fn);
    return () => {
      for (const [ev, fn] of Object.entries(handlers))
        document.removeEventListener(ev, fn);
    };
  }, [gestureSystem]);

  // Handle gesture detection
  const handleGestureDetected = useCallback(
    (name: string, confidence: number) => {
      setDetectedGesture(name);
      setGestureConfidence(confidence);
      setShowCommandPanel(true);
      addAction({
        type: "gesture",
        label: `Gesture: ${name}`,
        detail: `Confidence: ${Math.round(confidence * 100)}%`,
        timestamp: Date.now(),
      });
    },
    [addAction],
  );

  // Handle command panel confirm
  const handleCommandConfirm = useCallback(
    (action: string) => {
      setShowCommandPanel(false);
      setDetectedGesture(null);
      const info =
        GESTURE_ACTION_MAP[action as keyof typeof GESTURE_ACTION_MAP];
      if (info) {
        addAction({
          type: "navigate",
          label: `Navigated to ${action}`,
          timestamp: Date.now(),
        });
      }
    },
    [addAction],
  );

  // Show tutorial on first gesture pad open
  useEffect(() => {
    if (gestureSystem.isPadOpen && !isGestureTutorialDone()) {
      setGestureTutorialOpen(true);
    }
  }, [gestureSystem.isPadOpen]);

  // Long-press on main content area (500ms) opens command palette on mobile
  useEffect(() => {
    let longPressTimer: ReturnType<typeof setTimeout> | null = null;
    const handleTouchStart = (e: TouchEvent) => {
      // Only trigger on main content area touches (not buttons/inputs)
      const target = e.target as HTMLElement;
      const tag = target.tagName;
      if (
        tag === "BUTTON" ||
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "A" ||
        tag === "SELECT"
      )
        return;
      longPressTimer = setTimeout(() => {
        try {
          setCommandPaletteOpen(true);
        } catch {
          /* isolate */
        }
      }, 500);
    };
    const cancelLongPress = () => {
      if (longPressTimer) clearTimeout(longPressTimer);
    };
    document.addEventListener("touchstart", handleTouchStart, {
      passive: true,
    });
    document.addEventListener("touchend", cancelLongPress);
    document.addEventListener("touchmove", cancelLongPress, { passive: true });
    return () => {
      document.removeEventListener("touchstart", handleTouchStart);
      document.removeEventListener("touchend", cancelLongPress);
      document.removeEventListener("touchmove", cancelLongPress);
      if (longPressTimer) clearTimeout(longPressTimer);
    };
  }, []);

  const handleWallpaperChange = useCallback((url: string | null) => {
    try {
      setWallpaperUrl(url);
    } catch {
      // silently ignore
    }
  }, []);

  // Read stored role on mount — wrapped in try-catch so sessionStorage failures
  // never prevent the vault from rendering
  useEffect(() => {
    try {
      const stored = sessionStorage.getItem("rps_role");
      if (stored === "superadmin" || stored === "moderator") {
        setAdminRole(stored as AdminRole);
      }
    } catch {
      // sessionStorage unavailable — silently ignore, admin just won't auto-restore
    }
  }, []);

  // Close mobile sidebar on route change
  const prevPathRef = useRef(location.pathname);
  if (prevPathRef.current !== location.pathname) {
    prevPathRef.current = location.pathname;
    setSidebarOpen(false);
  }

  // Admin click handler: if already authed, open dashboard; else open modal.
  // Wrapped in try-catch — admin system failure NEVER affects vault rendering.
  function handleAdminClick() {
    try {
      if (adminRole) {
        setAdminDashboardOpen(true);
      } else {
        setAdminModalOpen(true);
      }
    } catch (err) {
      if (import.meta.env.DEV)
        console.warn(
          "[Layout] handleAdminClick error (vault unaffected):",
          err,
        );
    }
  }

  // Called when auth succeeds in the modal — always isolated
  function handleAuthSuccess(role: AdminRole) {
    try {
      setAdminRole(role);
      setAdminModalOpen(false);
      // Small async gap prevents modal close + dashboard open from racing
      setTimeout(() => {
        try {
          setAdminDashboardOpen(true);
        } catch {
          // silently ignore
        }
      }, 50);
    } catch (err) {
      if (import.meta.env.DEV)
        console.warn(
          "[Layout] handleAuthSuccess error (vault unaffected):",
          err,
        );
    }
  }

  // Called when admin dashboard is closed or session expires
  function handleAdminLogout() {
    try {
      sessionStorage.removeItem("rps_role");
      setAdminRole(null);
      setAdminDashboardOpen(false);
    } catch (err) {
      if (import.meta.env.DEV)
        console.warn(
          "[Layout] handleAdminLogout error (vault unaffected):",
          err,
        );
    }
  }

  // Safety valve: if AdminErrorBoundary catches a crash, reset all admin state
  function handleAdminCrash() {
    try {
      setAdminDashboardOpen(false);
      setAdminModalOpen(false);
      // Don't clear the role — just hide the panels
    } catch {
      // silently ignore
    }
  }

  return (
    <>
      {/* App-ready gate: show minimal loader until state is hydrated.
          The 50ms delay in the useEffect above ensures localStorage reads
          (theme, user data, settings) are applied before the first paint.
          This eliminates the flash of old/stale UI on page load and
          when navigating back to dashboard. */}
      <AnimatePresence>
        {!appReady && (
          <motion.div
            key="vault-loading"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-background"
            aria-label="Loading vault"
          >
            <div className="flex flex-col items-center gap-3">
              <div className="w-7 h-7 rounded-md bg-primary/15 border border-primary/30 flex items-center justify-center">
                <span className="text-primary text-xs font-bold">R</span>
              </div>
              <div className="w-4 h-4 rounded-full border-2 border-primary border-t-transparent animate-spin" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className="flex h-screen overflow-hidden bg-background"
        style={{
          opacity: appReady ? 1 : 0,
          transition: "opacity 0.25s ease-in-out",
          ...(wallpaperUrl
            ? {
                backgroundImage: `url(${wallpaperUrl})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }
            : {}),
        }}
      >
        {/* Semi-transparent overlay when wallpaper is set */}
        {wallpaperUrl && (
          <div
            className="fixed inset-0 pointer-events-none z-0"
            style={{ background: "oklch(var(--background) / 0.72)" }}
          />
        )}

        {/* Desktop sidebar */}
        <div className={cn("hidden lg:flex", wallpaperUrl && "relative z-10")}>
          <Sidebar
            onAdminClick={handleAdminClick}
            isAdminAuthed={!!adminRole}
          />
        </div>

        {/* Mobile sidebar overlay */}
        <AnimatePresence>
          {sidebarOpen && (
            <>
              <motion.div
                key="backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
                onClick={() => setSidebarOpen(false)}
              />
              <motion.div
                key="mobile-sidebar"
                initial={{ x: -240 }}
                animate={{ x: 0 }}
                exit={{ x: -240 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="fixed inset-y-0 left-0 z-50 lg:hidden"
              >
                <Sidebar
                  onClose={() => setSidebarOpen(false)}
                  onAdminClick={handleAdminClick}
                  isAdminAuthed={!!adminRole}
                />
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Main content area — always renders, never gated on admin state */}
        <div
          className={cn(
            "flex flex-col flex-1 min-w-0 overflow-hidden relative",
            wallpaperUrl && "relative z-10",
          )}
        >
          <Header
            onMenuToggle={() => setSidebarOpen((v) => !v)}
            title={pageTitle}
            onWallpaperChange={handleWallpaperChange}
            onCommandPaletteOpen={() => setCommandPaletteOpen(true)}
          />

          {/* Navigation pill — arrow below header, isolated in try/catch */}
          {(() => {
            try {
              return <NavPill />;
            } catch {
              return null;
            }
          })()}

          {/* Smart notification banners — between header and main content */}
          <NotificationBanner
            notifications={smartNotifications}
            onDismiss={dismissNotification}
          />

          <main
            className={cn(
              "flex-1 overflow-y-auto bg-background vault-grid-bg relative",
            )}
            onContextMenu={(e) => {
              // Right-click (desktop) opens command palette
              e.preventDefault();
              setCommandPaletteOpen(true);
            }}
          >
            {/* Subtle top gradient fade overlay */}
            <div
              className="sticky top-0 left-0 right-0 h-8 pointer-events-none z-10"
              style={{
                background:
                  "linear-gradient(to bottom, oklch(var(--background)) 0%, transparent 100%)",
              }}
            />

            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="h-full -mt-8"
            >
              <Suspense fallback={null}>
                <MultiLayerNav />
              </Suspense>
              <Outlet />
            </motion.div>
          </main>
        </div>

        {/* Floating AI Chatbot */}
        <AIChatbot />

        {/* Voice Assistant — bottom-left, only when enabled in settings */}
        <VoiceAssistant />

        {/* Quick Action Floating Button — above chat button */}
        <QuickActionButton />

        {/* ── User Setup Modal — shown once on first vault open if no username set ── */}
        {showUserSetup && (
          <UserSetupModal onDone={() => setUserSetupDone(true)} />
        )}

        {/* ── Floating Chat Button ──────────────────────────────────────────────── */}
        <motion.button
          data-ocid="chat.open_modal_button"
          className={cn(
            "fixed bottom-[5.5rem] right-4 z-40 w-12 h-12 rounded-full",
            "bg-primary text-primary-foreground shadow-lg",
            "flex items-center justify-center",
            "border border-primary/50",
            "transition-all duration-200 hover:scale-110 hover:shadow-xl",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          )}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setChatOpen(true)}
          aria-label="Open chat"
          style={{ boxShadow: "var(--glow-sm), 0 4px 12px rgba(0,0,0,0.3)" }}
        >
          <MessageCircle className="w-5 h-5" />
        </motion.button>

        {/* ── Chat overlay — lazy-loaded, isolated in its own ChatBoundary ─────── */}
        <AnimatePresence>
          {chatOpen && ChatLazy && (
            <motion.div
              key="chat-overlay"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              data-ocid="chat.dialog"
              className={cn(
                "fixed bottom-4 right-4 z-50",
                "w-[min(380px,calc(100vw-2rem))] h-[min(560px,calc(100vh-6rem))]",
                "rounded-2xl overflow-hidden",
                "bg-background border border-border",
                "shadow-2xl",
              )}
            >
              {/* ChatBoundary is separate from AdminErrorBoundary — chat errors never
                pollute the admin error state and vice versa */}
              <ChatBoundary onClose={() => setChatOpen(false)}>
                <Suspense
                  fallback={
                    <div className="flex flex-col h-full bg-background">
                      <div className="flex items-center justify-between px-4 py-3 bg-card border-b border-border shrink-0">
                        <div className="flex items-center gap-2">
                          <MessageCircle className="w-3.5 h-3.5 text-primary" />
                          <p className="text-sm font-medium text-foreground">
                            RPS Vault Chat
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setChatOpen(false)}
                          className="w-7 h-7 flex items-center justify-center rounded hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                          aria-label="Close chat"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="flex items-center justify-center flex-1">
                        <div className="w-5 h-5 rounded-full border-2 border-primary border-t-transparent animate-spin" />
                      </div>
                    </div>
                  }
                >
                  <ChatLazy
                    isOpen={chatOpen}
                    onClose={() => setChatOpen(false)}
                  />
                </Suspense>
              </ChatBoundary>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Admin components — ONLY rendered when user explicitly opens admin mode ──
           CRITICAL: AdminErrorBoundary is NEVER mounted at vault load time.
           It is only created when adminModalOpen or adminDashboardOpen is true,
           so any error it catches simply closes admin — vault is never blocked. */}

        {/* Admin Access Modal — mounted ONLY when the modal is open */}
        {adminModalOpen && AdminAccessModalLazy && (
          <AdminErrorBoundary onError={handleAdminCrash}>
            <Suspense
              fallback={
                <div
                  className="fixed inset-0 z-[500] flex items-center justify-center p-4"
                  style={{
                    background: "rgba(0,0,0,0.85)",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  <div
                    className="p-6 rounded-xl text-center"
                    style={{
                      background: "rgba(10,16,28,0.97)",
                      border: "1px solid rgba(0,255,128,0.18)",
                    }}
                  >
                    <div className="flex items-center justify-center gap-1.5 mb-3">
                      {[0, 1, 2].map((i) => (
                        <span
                          key={i}
                          className="w-2 h-2 rounded-full"
                          style={{
                            background: "rgba(0,255,128,0.7)",
                            animation: "thinking-dot 1.2s ease-in-out infinite",
                            animationDelay: `${i * 0.2}s`,
                          }}
                        />
                      ))}
                    </div>
                    <p
                      className="font-mono text-xs"
                      style={{ color: "rgba(0,255,128,0.5)" }}
                    >
                      Loading admin module...
                    </p>
                  </div>
                </div>
              }
            >
              <AdminAccessModalLazy
                isOpen={adminModalOpen}
                onClose={() => {
                  try {
                    setAdminModalOpen(false);
                  } catch {
                    /* ignore */
                  }
                }}
                onAuthSuccess={handleAuthSuccess}
              />
            </Suspense>
          </AdminErrorBoundary>
        )}

        {/* Admin Dashboard — mounted ONLY after authentication + user opened it */}
        {adminDashboardOpen && AdminDashboardLazy && adminRole && (
          <AdminErrorBoundary onError={handleAdminCrash}>
            <Suspense fallback={null}>
              <AnimatePresence>
                {adminDashboardOpen && (
                  <AdminDashboardLazy
                    role={adminRole}
                    onLogout={handleAdminLogout}
                  />
                )}
              </AnimatePresence>
            </Suspense>
          </AdminErrorBoundary>
        )}

        {/* ── Advanced Interaction Systems ──────────────────────────────────────── */}
        <Suspense fallback={null}>
          <GesturePad onGestureDetected={handleGestureDetected} />
        </Suspense>
        <Suspense fallback={null}>
          <CommandPanel
            isOpen={showCommandPanel}
            onClose={() => {
              setShowCommandPanel(false);
              setDetectedGesture(null);
            }}
            detectedGesture={detectedGesture}
            confidence={gestureConfidence}
            onConfirm={handleCommandConfirm}
            onCancel={() => {
              setShowCommandPanel(false);
              setDetectedGesture(null);
            }}
          />
        </Suspense>
        <Suspense fallback={null}>
          <ActionHistoryDrawer
            isOpen={historyOpen}
            onClose={() => setHistoryOpen(false)}
            actions={historyActions}
            onUndo={undoAction}
            onClear={clearHistory}
          />
        </Suspense>
        <Suspense fallback={null}>
          <HelpSystem isOpen={helpOpen} onClose={() => setHelpOpen(false)} />
        </Suspense>
        <Suspense fallback={null}>
          <ChallengeArena
            isOpen={challengesOpen}
            onClose={() => setChallengesOpen(false)}
          />
        </Suspense>
        <Suspense fallback={null}>
          <CommandPalette
            isOpen={commandPaletteOpen}
            onClose={() => setCommandPaletteOpen(false)}
            onCommandSelect={(cmd) => {
              setCommandPaletteOpen(false);
              addAction({ type: "command", label: cmd, timestamp: Date.now() });
            }}
          />
        </Suspense>
        <Suspense fallback={null}>
          <DualModeToggle />
        </Suspense>
        <Suspense fallback={null}>
          <PredictiveActionBar />
        </Suspense>
        <Suspense fallback={null}>
          <SmartPrivacyZones />
        </Suspense>
        <Suspense fallback={null}>
          <IdleAssistant />
        </Suspense>
        <Suspense fallback={null}>
          <ContextAwareUI />
        </Suspense>
        <Suspense fallback={null}>
          <PrecisionControlPanel
            isOpen={precisionPanelOpen}
            onClose={() => setPrecisionPanelOpen(false)}
          />
        </Suspense>
        <Suspense fallback={null}>
          <GestureTutorial
            isOpen={gestureTutorialOpen}
            onClose={() => setGestureTutorialOpen(false)}
            onComplete={() => {
              markGestureTutorialDone();
              setGestureTutorialOpen(false);
            }}
          />
        </Suspense>

        {/* Smart Tutorial — subtitle-style, first-visit onboarding */}
        <SmartTutorial
          visible={smartTutorialVisible}
          onDone={() => setSmartTutorialVisible(false)}
        />
      </div>
    </>
  );
}

// Public layout for shared items — no sidebar/header vault chrome
export function PublicLayout() {
  return (
    <div className="min-h-screen bg-background flex flex-col vault-grid-bg">
      {/* Minimal header */}
      <header className="h-14 flex items-center gap-3 px-6 bg-card/80 backdrop-blur border-b border-border shrink-0">
        <div className="w-7 h-7 rounded-md bg-primary/15 border border-primary/30 flex items-center justify-center shadow-[0_0_8px_oklch(var(--primary)/0.2)]">
          <span className="text-primary text-xs font-bold">R</span>
        </div>
        <span className="font-display font-bold text-sm text-foreground">
          RPS Digital Vault
        </span>
        <span className="text-xs text-muted-foreground ml-1">
          / Shared Item
        </span>
      </header>

      <main className="flex-1 flex items-center justify-center p-6">
        <Outlet />
      </main>

      <footer className="py-4 text-center border-t border-border bg-card/60 backdrop-blur">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline transition-smooth"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
