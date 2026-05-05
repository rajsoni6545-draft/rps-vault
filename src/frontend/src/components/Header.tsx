import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useNavigate } from "@tanstack/react-router";
import {
  Bell,
  BookOpen,
  Eye,
  EyeOff,
  History,
  Menu,
  Search,
  Settings,
  WifiOff,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useOfflineCache } from "../hooks/useOfflineCache";
import { readCurrentUserSync } from "../hooks/useUserIdentity";
import { SettingsPanel } from "./SettingsPanel";
import { usePrivacyMode } from "./SmartPrivacyZones";

// ── Notification store (module-level singleton) ───────────────────────────────

export type NotificationType = "success" | "error" | "info" | "warning";

export interface Notification {
  id: string;
  message: string;
  type: NotificationType;
  createdAt: number;
}

type Listener = (notifications: Notification[]) => void;

let _notifications: Notification[] = [];
const _listeners = new Set<Listener>();
const AUTO_DISMISS_MS = 4000;
const MAX_VISIBLE = 3;

function notify(listeners: Set<Listener>, next: Notification[]) {
  _notifications = next;
  for (const l of listeners) l(next);
}

export function addNotification(
  message: string,
  type: NotificationType = "info",
): void {
  const id = `notif-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const next = [
    { id, message, type, createdAt: Date.now() },
    ..._notifications,
  ].slice(0, MAX_VISIBLE);
  notify(_listeners, next);

  setTimeout(() => {
    const trimmed = _notifications.filter((n) => n.id !== id);
    notify(_listeners, trimmed);
  }, AUTO_DISMISS_MS);
}

export function dismissNotification(id: string): void {
  notify(
    _listeners,
    _notifications.filter((n) => n.id !== id),
  );
}

function useNotifications(): Notification[] {
  const [items, setItems] = useState<Notification[]>(_notifications);
  useEffect(() => {
    const handler: Listener = (next) => setItems([...next]);
    _listeners.add(handler);
    return () => {
      _listeners.delete(handler);
    };
  }, []);
  return items;
}

// ── Type styles ───────────────────────────────────────────────────────────────

const TYPE_STYLES: Record<
  NotificationType,
  { bar: string; icon: string; label: string }
> = {
  success: {
    bar: "bg-primary",
    icon: "✅",
    label: "text-primary",
  },
  error: {
    bar: "bg-destructive",
    icon: "❌",
    label: "text-destructive",
  },
  warning: {
    bar: "bg-yellow-500",
    icon: "⚠️",
    label: "text-yellow-500",
  },
  info: {
    bar: "bg-blue-500",
    icon: "ℹ️",
    label: "text-blue-400",
  },
};

// ── Toast stack component ─────────────────────────────────────────────────────

function NotificationStack() {
  const items = useNotifications();

  return (
    <div
      className="fixed top-16 right-3 z-[200] flex flex-col gap-2 pointer-events-none"
      aria-live="polite"
      aria-label="Notifications"
    >
      <AnimatePresence mode="popLayout">
        {items.map((n) => {
          const style = TYPE_STYLES[n.type];
          return (
            <motion.div
              key={n.id}
              layout
              initial={{ opacity: 0, x: 80, scale: 0.92 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 60, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 340, damping: 28 }}
              className="toast-pill pointer-events-auto flex items-start gap-2.5 rounded-xl px-3.5 py-2.5 min-w-[220px] max-w-[300px]"
              data-ocid="notifications.toast"
            >
              {/* Left accent bar */}
              <span
                className={cn(
                  "w-0.5 self-stretch rounded-full shrink-0",
                  style.bar,
                )}
              />

              {/* Icon + message */}
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-foreground leading-snug break-words">
                  <span className="mr-1">{style.icon}</span>
                  {n.message}
                </p>
              </div>

              {/* Dismiss */}
              <button
                type="button"
                onClick={() => dismissNotification(n.id)}
                aria-label="Dismiss notification"
                data-ocid="notifications.close_button"
                className="shrink-0 text-muted-foreground hover:text-foreground transition-smooth mt-0.5"
              >
                <X className="w-3 h-3" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

// ── Header ────────────────────────────────────────────────────────────────────

interface HeaderProps {
  onMenuToggle: () => void;
  title?: string;
  onWallpaperChange?: (url: string | null) => void;
  onCommandPaletteOpen?: () => void;
}

export function Header({
  onMenuToggle,
  title,
  onWallpaperChange,
  onCommandPaletteOpen,
}: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const notifications = useNotifications();
  const navigate = useNavigate();
  const { isOnline } = useOfflineCache();
  const bellRef = useRef<HTMLButtonElement>(null);

  // Read username synchronously — no flicker, persists after refresh.
  // Falls back to "User" so the badge is never blank.
  const [currentUser] = useState<string>(() => readCurrentUserSync() ?? "User");

  // Privacy mode toggle — same hook as SmartPrivacyZones
  const { isEnabled: privacyIsEnabled, toggle: privacyToggle } =
    usePrivacyMode();

  const hasUnread = notifications.length > 0;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate({ to: "/vault/search", search: { q: searchQuery.trim() } });
    }
  };

  // "/" key opens command palette when not in a text field
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key !== "/") return;
      const tag = (e.target as HTMLElement).tagName;
      if (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        (e.target as HTMLElement).isContentEditable
      )
        return;
      e.preventDefault();
      onCommandPaletteOpen?.();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onCommandPaletteOpen]);

  return (
    <>
      <NotificationStack />

      <header className="h-14 flex items-center gap-3 px-4 bg-card/80 backdrop-blur-md border-b border-border shrink-0 relative">
        {/* Subtle bottom glow line */}
        <div
          className="absolute bottom-0 left-0 right-0 h-px pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, transparent, oklch(var(--primary)/0.2) 40%, oklch(var(--primary)/0.2) 60%, transparent)",
          }}
        />

        {/* Mobile menu button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onMenuToggle}
          className="lg:hidden w-8 h-8 text-muted-foreground hover:text-primary hover:bg-primary/10 transition-smooth"
          aria-label="Toggle menu"
          data-ocid="header-menu-toggle"
        >
          <Menu className="w-5 h-5" />
        </Button>

        {/* Page title — desktop */}
        {title && (
          <h1 className="hidden lg:block font-display font-semibold text-base text-foreground tracking-tight min-w-[80px]">
            {title}
          </h1>
        )}

        {/* Separator — desktop only */}
        {title && (
          <div className="hidden lg:block w-px h-5 bg-border shrink-0" />
        )}

        {/* Search bar */}
        <form
          onSubmit={handleSearch}
          className="flex-1 max-w-md mx-auto lg:mx-0"
        >
          <div className="relative">
            <Search
              className={cn(
                "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none transition-smooth",
                searchFocused ? "text-primary" : "text-muted-foreground",
              )}
            />
            <Input
              type="search"
              placeholder="Search vault…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              data-ocid="header-search-input"
              className={cn(
                "pl-9 h-8 text-sm transition-smooth input-glow",
                "bg-muted/40 border-border",
                searchFocused && "bg-card",
              )}
            />
          </div>
        </form>

        {/* Right side */}
        <div className="flex items-center gap-1.5 ml-auto">
          {/* Username badge — shows actual name, never blank */}
          <div
            className="hidden sm:flex items-center gap-1.5 px-2 py-1 rounded-md bg-muted/50 border border-border"
            title={`Logged in as ${currentUser}`}
          >
            <span className="text-[11px] font-medium text-muted-foreground truncate max-w-[100px]">
              {currentUser}
            </span>
          </div>

          {/* Privacy mode toggle — always visible in header */}
          <button
            type="button"
            onClick={() => {
              try {
                privacyToggle();
              } catch {
                // isolated — never crashes header
              }
            }}
            aria-label={`Privacy Mode: ${privacyIsEnabled ? "ON" : "OFF"}`}
            title={`Privacy Mode: ${privacyIsEnabled ? "ON — click to disable" : "OFF — click to enable"}`}
            data-ocid="header-privacy-toggle"
            className={cn(
              "p-2 rounded-lg transition-colors min-h-[32px] min-w-[32px] flex items-center justify-center",
              privacyIsEnabled
                ? "bg-red-500/15 text-red-400 hover:bg-red-500/25 border border-red-500/30"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/60",
            )}
          >
            {privacyIsEnabled ? (
              <EyeOff className="w-4 h-4" />
            ) : (
              <Eye className="w-4 h-4" />
            )}
          </button>

          {/* Offline indicator */}
          {!isOnline && (
            <div
              className={cn(
                "flex items-center gap-1.5 px-2 py-1 rounded-md",
                "bg-destructive/10 text-destructive text-xs font-medium border border-destructive/20",
              )}
              title="You're offline — showing cached data"
            >
              <WifiOff className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Offline</span>
            </div>
          )}

          {/* Mobile command trigger — visible only on mobile */}
          {onCommandPaletteOpen && (
            <button
              type="button"
              onClick={onCommandPaletteOpen}
              className="lg:hidden p-2 rounded-lg hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors"
              title="Commands (or press /)"
              aria-label="Open command palette"
              data-ocid="header-command-trigger"
            >
              <Zap className="w-4 h-4" />
            </button>
          )}

          {/* Notifications bell */}
          <Button
            ref={bellRef}
            variant="ghost"
            size="icon"
            className="w-8 h-8 text-muted-foreground hover:text-primary hover:bg-primary/10 relative transition-smooth"
            aria-label={
              hasUnread
                ? `${notifications.length} notifications`
                : "No notifications"
            }
            data-ocid="header-notifications"
          >
            <Bell className="w-4 h-4" />
            <AnimatePresence>
              {hasUnread && (
                <motion.span
                  key="notif-dot"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full flex items-center justify-center"
                  style={{ boxShadow: "0 0 6px oklch(var(--primary)/0.8)" }}
                >
                  {notifications.length > 1 && (
                    <span className="text-[7px] font-bold text-primary-foreground leading-none">
                      {notifications.length}
                    </span>
                  )}
                </motion.span>
              )}
            </AnimatePresence>
          </Button>

          {/* Help button */}
          <button
            type="button"
            onClick={() =>
              document.dispatchEvent(new CustomEvent("vault:toggle-help"))
            }
            className="p-2 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-green-400 transition-colors"
            title="Help Guide"
            aria-label="Open help guide"
            data-ocid="header-help"
          >
            <BookOpen className="w-4 h-4" />
          </button>

          {/* Action History button — hidden on mobile to reduce clutter */}
          <button
            type="button"
            onClick={() =>
              document.dispatchEvent(new CustomEvent("vault:toggle-history"))
            }
            className="hidden sm:block p-2 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 transition-colors"
            title="Action History"
            aria-label="Open action history"
            data-ocid="header-history"
          >
            <History className="w-4 h-4" />
          </button>

          {/* Settings button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSettingsOpen(true)}
            className="w-8 h-8 text-muted-foreground hover:text-primary hover:bg-primary/10 transition-smooth"
            aria-label="Open settings"
            data-ocid="header-settings"
          >
            <Settings className="w-4 h-4" />
          </Button>

          {/* Vault status badge — pulsing online indicator */}
          <div
            className={cn(
              "hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full",
              "bg-primary/10 border border-primary/25 transition-smooth",
            )}
            style={{
              boxShadow: isOnline
                ? "0 0 10px oklch(var(--primary)/0.15)"
                : "none",
            }}
          >
            <span
              className="w-1.5 h-1.5 bg-primary rounded-full"
              style={{
                animation: isOnline
                  ? "badge-pulse 2s ease-in-out infinite"
                  : "none",
                boxShadow: isOnline
                  ? "0 0 4px oklch(var(--primary)/0.8)"
                  : "none",
              }}
            />
            <span className="text-[11px] font-semibold text-primary tracking-wide">
              {isOnline ? "SECURED" : "OFFLINE"}
            </span>
          </div>
        </div>
      </header>

      <SettingsPanel
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onWallpaperChange={onWallpaperChange}
      />
    </>
  );
}
