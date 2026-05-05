/**
 * useSmartNotifications — Reads per-user localStorage data and generates
 * contextual in-app notification banners. No push notifications, no API calls.
 * All logic is client-side and isolated — crashes here never affect the vault.
 */

import { useEffect, useMemo, useState } from "react";

export interface SmartNotification {
  id: string;
  type: "inactivity" | "goal" | "weak_areas";
  message: string;
  priority: "high" | "low";
  canDismiss: boolean;
}

function getUsername(): string | null {
  try {
    return localStorage.getItem("rps-vault-username");
  } catch {
    return null;
  }
}

function getUserData(username: string): Record<string, unknown> {
  try {
    const raw = localStorage.getItem(`rps-vault-user-${username}`);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return {};
  }
}

function saveReminderTimestamp(username: string, type: string) {
  try {
    const key = `rps-vault-user-${username}`;
    const raw = localStorage.getItem(key);
    const data: Record<string, unknown> = raw
      ? (JSON.parse(raw) as Record<string, unknown>)
      : {};
    const notifications = (data.notifications as Record<string, unknown>) ?? {};
    notifications[`lastReminder_${type}`] = Date.now();
    data.notifications = notifications;
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // silently ignore storage failures
  }
}

function wasRemindedToday(
  notifications: Record<string, unknown>,
  type: string,
): boolean {
  try {
    const ts = notifications[`lastReminder_${type}`] as number | undefined;
    if (!ts) return false;
    const diff = Date.now() - ts;
    return diff < 24 * 60 * 60 * 1000;
  } catch {
    return false;
  }
}

function buildNotifications(username: string): SmartNotification[] {
  try {
    const data = getUserData(username);
    const notifications = (data.notifications as Record<string, unknown>) ?? {};
    const result: SmartNotification[] = [];

    // 1. Inactivity check
    if (!wasRemindedToday(notifications, "inactivity")) {
      const lastStudyDate = data.lastStudyDate as number | undefined;
      if (lastStudyDate) {
        const daysSince = Math.floor(
          (Date.now() - lastStudyDate) / (1000 * 60 * 60 * 24),
        );
        if (daysSince >= 2) {
          result.push({
            id: "inactivity",
            type: "inactivity",
            message: `You haven't studied in ${daysSince} day${daysSince !== 1 ? "s" : ""}! Time to revise 📚`,
            priority: "high",
            canDismiss: true,
          });
        }
      }
    }

    // 2. Daily goal check — only show after 6pm if behind
    const now = new Date();
    if (now.getHours() >= 18 && !wasRemindedToday(notifications, "goal")) {
      const dailyGoalMinutes = data.dailyGoalMinutes as number | undefined;
      const todayMinutes = data.todayMinutes as number | undefined;
      if (dailyGoalMinutes && dailyGoalMinutes > 0) {
        const progress = (todayMinutes ?? 0) / dailyGoalMinutes;
        if (progress < 0.5) {
          result.push({
            id: "goal",
            type: "goal",
            message: `You're behind your daily study goal (${Math.round(progress * 100)}% done). Keep going! 🎯`,
            priority: "high",
            canDismiss: true,
          });
        }
      }
    }

    // 3. Weak areas check
    if (!wasRemindedToday(notifications, "weak_areas")) {
      const quizStats = data.quizStats as Record<string, unknown> | undefined;
      const weakAreas = quizStats?.weakAreas as string[] | undefined;
      if (weakAreas && weakAreas.length > 0) {
        result.push({
          id: "weak_areas",
          type: "weak_areas",
          message: `Your weak areas: ${weakAreas.slice(0, 3).join(", ")}. Focus on them today! 🧠`,
          priority: "low",
          canDismiss: true,
        });
      }
    }

    return result.slice(0, 2); // max 2 banners
  } catch {
    return [];
  }
}

export function useSmartNotifications(): {
  notifications: SmartNotification[];
  dismiss: (id: string) => void;
} {
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    try {
      const u = getUsername();
      setUsername(u);
    } catch {
      // silently ignore
    }
  }, []);

  const allNotifications = useMemo(() => {
    if (!username) return [];
    try {
      return buildNotifications(username);
    } catch {
      return [];
    }
  }, [username]);

  const notifications = useMemo(
    () => allNotifications.filter((n) => !dismissed.has(n.id)),
    [allNotifications, dismissed],
  );

  const dismiss = (id: string) => {
    try {
      setDismissed((prev) => new Set([...prev, id]));
      if (username) saveReminderTimestamp(username, id);
    } catch {
      // silently ignore
    }
  };

  return { notifications, dismiss };
}
