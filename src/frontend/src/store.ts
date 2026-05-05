import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { FilePublic, NotePublic } from "./types";

interface AuthState {
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
}

interface CacheState {
  cachedNotes: NotePublic[];
  cachedFiles: FilePublic[];
  setCachedNotes: (notes: NotePublic[]) => void;
  setCachedFiles: (files: FilePublic[]) => void;
}

interface RecentState {
  recentItems: Array<{
    id: string;
    name: string;
    type: "note" | "file";
    at: number;
  }>;
  addRecent: (item: {
    id: string;
    name: string;
    type: "note" | "file";
  }) => void;
}

interface FavoritesState {
  favoriteIds: string[];
  toggleFavoriteLocal: (id: string) => void;
}

interface PerformanceState {
  performanceMode: boolean;
  togglePerformanceMode: () => void;
  idleState: "active" | "idle";
  setIdleState: (state: "active" | "idle") => void;
  // loadedModules is NOT persisted — reset each session
  loadedModules: Set<string>;
  markModuleLoaded: (name: string) => void;
  isModuleLoaded: (name: string) => boolean;
}

interface GhostModeState {
  ghostModeEnabled: boolean; // user toggle in settings
  setGhostModeEnabled: (v: boolean) => void;
}

export type VaultStore = AuthState &
  CacheState &
  RecentState &
  FavoritesState &
  PerformanceState &
  GhostModeState;

export const useVaultStore = create<VaultStore>()(
  persist(
    (set, get) => ({
      // Auth
      isAuthenticated: false,
      login: () => set({ isAuthenticated: true }),
      logout: () => set({ isAuthenticated: false }),

      // Offline cache
      cachedNotes: [],
      cachedFiles: [],
      setCachedNotes: (notes) => set({ cachedNotes: notes }),
      setCachedFiles: (files) => set({ cachedFiles: files }),

      // Recents — keep last 10
      recentItems: [],
      addRecent: (item) => {
        const existing = get().recentItems.filter((r) => r.id !== item.id);
        const updated = [{ ...item, at: Date.now() }, ...existing].slice(0, 10);
        set({ recentItems: updated });
      },

      // Local favorites mirror (sync with server state)
      favoriteIds: [],
      toggleFavoriteLocal: (id) => {
        const current = get().favoriteIds;
        const updated = current.includes(id)
          ? current.filter((fid) => fid !== id)
          : [...current, id];
        set({ favoriteIds: updated });
      },

      // Performance Mode
      performanceMode: false,
      togglePerformanceMode: () =>
        set((state) => ({ performanceMode: !state.performanceMode })),
      idleState: "active",
      setIdleState: (state) => set({ idleState: state }),
      // loadedModules: not persisted, always starts empty
      loadedModules: new Set<string>(),
      markModuleLoaded: (name) => {
        try {
          const next = new Set(get().loadedModules);
          next.add(name);
          set({ loadedModules: next });
        } catch (e) {
          console.warn("[PerformanceMode] markModuleLoaded failed:", e);
        }
      },
      isModuleLoaded: (name) => {
        try {
          if (!get().performanceMode) return true;
          return get().loadedModules.has(name);
        } catch {
          return true; // safe fallback
        }
      },
      // Ghost mode setting
      ghostModeEnabled: true, // on by default
      setGhostModeEnabled: (v) => set({ ghostModeEnabled: v }),
    }),
    {
      name: "rps-vault-store",
      partialize: (state: VaultStore) => ({
        isAuthenticated: state.isAuthenticated,
        cachedNotes: state.cachedNotes,
        cachedFiles: state.cachedFiles,
        recentItems: state.recentItems,
        favoriteIds: state.favoriteIds,
        // performanceMode IS persisted — user preference survives sessions
        performanceMode: state.performanceMode,
        ghostModeEnabled: state.ghostModeEnabled,
        // loadedModules is NOT included — always resets on page load
      }),
    },
  ),
);

// Alias for convenience — components that only need performance/app state
// can import useAppStore instead of the full vault store
export const useAppStore = useVaultStore;
