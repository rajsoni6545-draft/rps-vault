/**
 * NotificationBanner — Shows dismissible in-app notification banners at the
 * top of the vault content area (below header). Max 2 banners at once.
 * Fully isolated: if this crashes, the vault continues working normally.
 */

import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";
import type { SmartNotification } from "../hooks/useSmartNotifications";
import { SectionErrorBoundary } from "./SectionErrorBoundary";

// ─── Single Banner ─────────────────────────────────────────────────────────────

interface BannerItemProps {
  notification: SmartNotification;
  onDismiss: (id: string) => void;
}

function BannerItem({ notification, onDismiss }: BannerItemProps) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Auto-dismiss low priority after 8 seconds
  useEffect(() => {
    if (notification.priority === "low") {
      timerRef.current = setTimeout(() => {
        try {
          onDismiss(notification.id);
        } catch {
          // silently ignore
        }
      }, 8000);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [notification.id, notification.priority, onDismiss]);

  const isHigh = notification.priority === "high";

  return (
    <motion.div
      initial={{ opacity: 0, y: -12, height: 0 }}
      animate={{ opacity: 1, y: 0, height: "auto" }}
      exit={{ opacity: 0, y: -12, height: 0 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className={`flex items-center gap-3 px-4 py-2.5 border-b ${
        isHigh
          ? "bg-orange-950/40 border-orange-400/30"
          : "bg-primary/8 border-primary/20"
      }`}
      data-ocid={`notification-banner.${notification.type}`}
    >
      <span className="text-base shrink-0" aria-hidden>
        {notification.type === "inactivity"
          ? "📚"
          : notification.type === "goal"
            ? "🎯"
            : "🧠"}
      </span>
      <p
        className={`flex-1 text-xs font-medium min-w-0 ${
          isHigh ? "text-orange-200" : "text-foreground/90"
        }`}
      >
        {notification.message}
      </p>
      {notification.canDismiss && (
        <button
          type="button"
          onClick={() => {
            try {
              onDismiss(notification.id);
            } catch {
              // silently ignore
            }
          }}
          className={`shrink-0 w-5 h-5 flex items-center justify-center rounded transition-colors ${
            isHigh
              ? "text-orange-300 hover:text-orange-100 hover:bg-orange-400/20"
              : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
          }`}
          aria-label={`Dismiss ${notification.type} notification`}
          data-ocid={`notification-banner.${notification.type}.close_button`}
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </motion.div>
  );
}

// ─── Banner List ───────────────────────────────────────────────────────────────

interface NotificationBannerProps {
  notifications: SmartNotification[];
  onDismiss: (id: string) => void;
}

function NotificationBannerInner({
  notifications,
  onDismiss,
}: NotificationBannerProps) {
  if (notifications.length === 0) return null;

  // Sort: high priority first
  const sorted = [...notifications].sort((a, b) => {
    if (a.priority === "high" && b.priority !== "high") return -1;
    if (a.priority !== "high" && b.priority === "high") return 1;
    return 0;
  });

  return (
    <div
      className="w-full overflow-hidden"
      data-ocid="notification-banner.list"
    >
      <AnimatePresence initial={false}>
        {sorted.map((n) => (
          <BannerItem key={n.id} notification={n} onDismiss={onDismiss} />
        ))}
      </AnimatePresence>
    </div>
  );
}

export function NotificationBanner(props: NotificationBannerProps) {
  return (
    <SectionErrorBoundary fallback={null}>
      <NotificationBannerInner {...props} />
    </SectionErrorBoundary>
  );
}
