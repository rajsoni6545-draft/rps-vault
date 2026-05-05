// ─── User Identity System ─────────────────────────────────────────────────────
// All data stored in localStorage keyed by username.
// No backend calls — purely local, persistent across sessions.

export interface UserData {
  username: string;
  createdAt: string;
  xp: number;
  streak: number;
  lastStudyDate: string | null;
  totalStudyMinutes: number;
  dailyStudyMinutes: Record<string, number>;
  subjectUsage: Record<string, number>;
  quizStats: {
    totalAttempted: number;
    correct: number;
    wrong: number;
    history: Array<{
      date: string;
      correct: number;
      wrong: number;
      accuracy: number;
    }>;
    weakAreas: string[];
  };
  dailyGoalMinutes: number;
  notifications: { lastReminder: string; count: number };
  revisionSessions: Array<{
    date: string;
    durationMinutes: number;
    xpEarned: number;
  }>;
  pinnedItems: string[];
  fileLevelPasswords: Record<string, string>;
}

const CURRENT_USER_KEY = "rps-vault-current-user";
const USERS_LIST_KEY = "rps-vault-users";
const USER_DATA_PREFIX = "rps-vault-user-";

function defaultUserData(username: string): UserData {
  return {
    username,
    createdAt: new Date().toISOString(),
    xp: 0,
    streak: 0,
    lastStudyDate: null,
    totalStudyMinutes: 0,
    dailyStudyMinutes: {},
    subjectUsage: {},
    quizStats: {
      totalAttempted: 0,
      correct: 0,
      wrong: 0,
      history: [],
      weakAreas: [],
    },
    dailyGoalMinutes: 60,
    notifications: { lastReminder: "", count: 0 },
    revisionSessions: [],
    pinnedItems: [],
    fileLevelPasswords: {},
  };
}

function safeGet<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeSet(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Quota exceeded or unavailable — silently ignore
  }
}

/**
 * Reads the current user name synchronously from localStorage — no async,
 * no undefined flash. Safe to call at module load time.
 */
export function readCurrentUserSync(): string | null {
  try {
    const val = localStorage.getItem(CURRENT_USER_KEY);
    return val?.trim() ? val.trim() : null;
  } catch {
    return null;
  }
}

export function useUserIdentity() {
  /** Returns the active username or null */
  function getCurrentUser(): string | null {
    return readCurrentUserSync();
  }

  /** Persists the active username */
  function setCurrentUser(username: string): void {
    try {
      localStorage.setItem(CURRENT_USER_KEY, username);
    } catch {
      // silently ignore
    }
  }

  /** Returns all registered users */
  function getAllUsers(): Array<{ username: string; createdAt: string }> {
    return safeGet<Array<{ username: string; createdAt: string }>>(
      USERS_LIST_KEY,
      [],
    );
  }

  /** Registers a new user (or silently ignores duplicates) and sets as current */
  function registerUser(username: string): void {
    const trimmed = username.trim();
    if (!trimmed) return;

    const users = getAllUsers();
    const exists = users.some((u) => u.username === trimmed);
    if (!exists) {
      safeSet(USERS_LIST_KEY, [
        ...users,
        { username: trimmed, createdAt: new Date().toISOString() },
      ]);
      // Create default data if not already there
      const key = `${USER_DATA_PREFIX}${trimmed}`;
      const existing = safeGet<UserData | null>(key, null);
      if (!existing) {
        safeSet(key, defaultUserData(trimmed));
      }
    }
    setCurrentUser(trimmed);
  }

  /** Returns full user data for a given username */
  function getUserData(username: string): UserData {
    const key = `${USER_DATA_PREFIX}${username}`;
    const data = safeGet<UserData | null>(key, null);
    if (!data) {
      const fresh = defaultUserData(username);
      safeSet(key, fresh);
      return fresh;
    }
    // Merge with defaults to fill any missing fields from older schema
    return { ...defaultUserData(username), ...data };
  }

  /** Merges a patch into the user's stored data */
  function updateUserData(username: string, patch: Partial<UserData>): void {
    const current = getUserData(username);
    const updated = { ...current, ...patch };
    safeSet(`${USER_DATA_PREFIX}${username}`, updated);
  }

  return {
    getCurrentUser,
    setCurrentUser,
    getAllUsers,
    registerUser,
    getUserData,
    updateUserData,
  };
}
