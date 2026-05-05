/**
 * MultiLayerNav — Stack-based navigation breadcrumb bar.
 * Tracks last 10 routes and allows jumping back multiple levels.
 * Fully isolated: errors fall back to null.
 */

import { useRouter } from "@tanstack/react-router";
import { ChevronDown, ChevronLeft } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

// ── Route labels ───────────────────────────────────────────────────────────────

const ROUTE_LABELS: Record<string, string> = {
  "/vault": "Dashboard",
  "/vault/notes": "Notes",
  "/vault/files": "Files",
  "/vault/search": "Search",
  "/vault/activity": "Activity",
  "/vault/share": "Shared Links",
  "/vault/tools": "Tools",
  "/vault/study/planner": "Study Planner",
  "/vault/study/tasks": "Tasks",
  "/vault/study/organizer": "Notes Organizer",
  "/vault/study/bookmarks": "Bookmarks",
  "/vault/study/revision": "Quick Revision",
  "/vault/study/quiz": "Quiz",
  "/vault/study/analytics": "Analytics",
  "/vault/leaderboard": "Leaderboard",
};

function getLabel(path: string): string {
  return ROUTE_LABELS[path] ?? path.split("/").pop() ?? path;
}

// ── Types ─────────────────────────────────────────────────────────────────────

export interface NavStackEntry {
  path: string;
  label: string;
}

const MAX_STACK = 10;

// ── Hook ──────────────────────────────────────────────────────────────────────

let _stackListeners: Array<(stack: NavStackEntry[]) => void> = [];
let _navStack: NavStackEntry[] = [];

function notifyStackListeners() {
  for (const l of _stackListeners) l([..._navStack]);
}

/**
 * useNavStack — manages the shared navigation stack.
 * Call this once; it wires up the router history listener automatically.
 */
export function useNavStack() {
  const [stack, setStack] = useState<NavStackEntry[]>([..._navStack]);
  const router = useRouter();
  const lastPath = useRef<string>("");

  useEffect(() => {
    // Subscribe to stack updates
    const listener = (s: NavStackEntry[]) => setStack(s);
    _stackListeners.push(listener);

    // Push current route on mount
    const currentPath = window.location.pathname;
    if (currentPath && currentPath !== lastPath.current) {
      lastPath.current = currentPath;
      const entry: NavStackEntry = {
        path: currentPath,
        label: getLabel(currentPath),
      };
      if (_navStack[_navStack.length - 1]?.path !== currentPath) {
        _navStack = [..._navStack.slice(-(MAX_STACK - 1)), entry];
        notifyStackListeners();
      }
    }

    // Listen to router location changes via popstate + a small polling fallback
    const trackPath = () => {
      const newPath = window.location.pathname;
      if (newPath !== lastPath.current) {
        lastPath.current = newPath;
        const entry: NavStackEntry = {
          path: newPath,
          label: getLabel(newPath),
        };
        if (_navStack[_navStack.length - 1]?.path !== newPath) {
          _navStack = [..._navStack.slice(-(MAX_STACK - 1)), entry];
          notifyStackListeners();
        }
      }
    };

    window.addEventListener("popstate", trackPath);
    // Also poll at low frequency to catch programmatic pushState navigations
    const interval = setInterval(trackPath, 500);

    return () => {
      window.removeEventListener("popstate", trackPath);
      clearInterval(interval);
      _stackListeners = _stackListeners.filter((l) => l !== listener);
    };
  }, []);

  const navigateTo = useCallback(
    (path: string) => {
      try {
        router.history.push(path);
        // Trim stack to that entry
        const idx = _navStack.findIndex((e) => e.path === path);
        if (idx >= 0) {
          _navStack = _navStack.slice(0, idx + 1);
          notifyStackListeners();
        }
      } catch {
        window.location.pathname = path;
      }
    },
    [router],
  );

  return { stack, navigateTo };
}

// ── Component ─────────────────────────────────────────────────────────────────

function MultiLayerNavInner() {
  const { stack, navigateTo } = useNavStack();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    if (!dropdownOpen) return;
    const handler = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [dropdownOpen]);

  // Only show when stack has 2+ entries
  if (stack.length < 2) return null;

  const current = stack[stack.length - 1];
  const previous = stack[stack.length - 2];
  const stepsBack = stack.length - 1;

  return (
    <div
      data-ocid="multi_layer_nav.panel"
      className="w-full flex items-center gap-2 px-3 h-10 bg-zinc-800/40 backdrop-blur border-b border-zinc-700/30 text-sm select-none relative z-30"
    >
      {/* Back button + dropdown trigger */}
      <div ref={dropdownRef} className="relative flex items-center gap-1">
        <button
          type="button"
          aria-label="Navigate back"
          onClick={() => navigateTo(previous.path)}
          data-ocid="multi_layer_nav.back_button"
          className="flex items-center gap-1 text-zinc-400 hover:text-green-400 transition-colors px-1.5 py-0.5 rounded"
        >
          <ChevronLeft size={14} />
          <span className="max-w-[120px] truncate">{previous.label}</span>
        </button>

        {stepsBack > 1 && (
          <button
            type="button"
            aria-label="Show navigation history"
            onClick={() => setDropdownOpen((o) => !o)}
            data-ocid="multi_layer_nav.history_toggle"
            className="flex items-center gap-0.5 text-zinc-500 hover:text-zinc-300 transition-colors px-1 py-0.5 rounded text-xs"
          >
            <span>({stepsBack} back)</span>
            <ChevronDown
              size={12}
              className={`transition-transform ${dropdownOpen ? "rotate-180" : ""}`}
            />
          </button>
        )}

        {/* Dropdown history */}
        <AnimatePresence>
          {dropdownOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.15 }}
              data-ocid="multi_layer_nav.dropdown"
              className="absolute top-full left-0 mt-1 min-w-[180px] rounded-xl border border-zinc-700/60 bg-zinc-800/95 backdrop-blur-xl shadow-xl py-1 z-50"
            >
              {stack.map((entry, idx) => {
                const isCurrent = idx === stack.length - 1;
                return (
                  <button
                    type="button"
                    key={`${entry.path}-${idx}`}
                    onClick={() => {
                      if (!isCurrent) navigateTo(entry.path);
                      setDropdownOpen(false);
                    }}
                    data-ocid={`multi_layer_nav.history_item.${idx + 1}`}
                    disabled={isCurrent}
                    className={`w-full text-left px-3 py-1.5 text-sm transition-colors flex items-center gap-2 ${
                      isCurrent
                        ? "text-green-400 font-medium cursor-default"
                        : "text-zinc-300 hover:bg-zinc-700/50"
                    }`}
                  >
                    <span className="text-[10px] text-zinc-500 w-4 text-center">
                      {idx + 1}
                    </span>
                    {entry.label}
                    {isCurrent && (
                      <span className="ml-auto text-[10px] text-zinc-500">
                        current
                      </span>
                    )}
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Separator */}
      <span className="text-zinc-600">/</span>

      {/* Current page */}
      <span
        className="text-zinc-200 font-medium truncate max-w-[160px]"
        data-ocid="multi_layer_nav.current_page"
      >
        {current.label}
      </span>
    </div>
  );
}

export function MultiLayerNav() {
  try {
    return <MultiLayerNavInner />;
  } catch {
    return null;
  }
}
