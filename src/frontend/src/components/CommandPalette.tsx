/**
 * CommandPalette — Ctrl+K / "/" command palette with 6 quick commands, fuzzy search, keyboard nav.
 * Fully isolated in error boundary — never affects vault on error.
 */

import { cn } from "@/lib/utils";
import { useNavigate } from "@tanstack/react-router";
import {
  BarChart2,
  BookOpen,
  Bookmark,
  BrainCircuit,
  Eye,
  FileText,
  Gauge,
  History,
  LayoutDashboard,
  MessageSquare,
  Search,
  Settings,
  Shield,
  Sparkles,
  Terminal,
  Trophy,
  Wrench,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  Component,
  type ErrorInfo,
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

// ── Error boundary ──────────────────────────────────────────────────────────

class CommandPaletteBoundary extends Component<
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
      console.warn("[CommandPalette] error (vault unaffected):", err, info);
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

// ── Types ───────────────────────────────────────────────────────────────────

interface Command {
  id: string;
  label: string;
  group: string;
  icon: ReactNode;
  shortcut?: string;
  mobileShortcut?: string;
  action: "navigate" | "event";
  target: string;
}

// ── 6 Quick commands — always shown first ────────────────────────────────────

const QUICK_COMMANDS: Command[] = [
  {
    id: "quick-revision",
    label: "Revision",
    group: "Quick",
    icon: <BookOpen className="w-4 h-4" />,
    shortcut: "rm",
    mobileShortcut: "rm",
    action: "navigate",
    target: "/vault/study/revision",
  },
  {
    id: "quick-quiz",
    label: "Quiz",
    group: "Quick",
    icon: <BrainCircuit className="w-4 h-4" />,
    shortcut: "qz",
    mobileShortcut: "qz",
    action: "navigate",
    target: "/vault/study/quiz",
  },
  {
    id: "quick-analytics",
    label: "Analytics",
    group: "Quick",
    icon: <BarChart2 className="w-4 h-4" />,
    shortcut: "an",
    mobileShortcut: "an",
    action: "navigate",
    target: "/vault/study/analytics",
  },
  {
    id: "quick-dashboard",
    label: "Dashboard",
    group: "Quick",
    icon: <LayoutDashboard className="w-4 h-4" />,
    shortcut: "db",
    mobileShortcut: "db",
    action: "navigate",
    target: "/vault",
  },
  {
    id: "quick-settings",
    label: "Settings",
    group: "Quick",
    icon: <Settings className="w-4 h-4" />,
    shortcut: "st",
    mobileShortcut: "st",
    action: "event",
    target: "vault:toggle-settings",
  },
  {
    id: "quick-help",
    label: "Help",
    group: "Quick",
    icon: <BookOpen className="w-4 h-4" />,
    shortcut: "hl",
    mobileShortcut: "hl",
    action: "event",
    target: "vault:toggle-help",
  },
];

// ── All commands ────────────────────────────────────────────────────────────

const ALL_COMMANDS: Command[] = [
  // Navigation
  {
    id: "nav-dashboard",
    label: "Open Dashboard",
    group: "Navigation",
    icon: <LayoutDashboard className="w-4 h-4" />,
    action: "navigate",
    target: "/vault",
  },
  {
    id: "nav-notes",
    label: "Open Notes",
    group: "Navigation",
    icon: <FileText className="w-4 h-4" />,
    action: "navigate",
    target: "/vault/notes",
  },
  {
    id: "nav-files",
    label: "Open Files",
    group: "Navigation",
    icon: <BookOpen className="w-4 h-4" />,
    action: "navigate",
    target: "/vault/files",
  },
  {
    id: "nav-search",
    label: "Open Search",
    group: "Navigation",
    icon: <Search className="w-4 h-4" />,
    action: "navigate",
    target: "/vault/search",
  },
  {
    id: "nav-analytics",
    label: "Open Analytics",
    group: "Navigation",
    icon: <BarChart2 className="w-4 h-4" />,
    action: "navigate",
    target: "/vault/study/analytics",
  },
  {
    id: "nav-leaderboard",
    label: "Open Leaderboard",
    group: "Navigation",
    icon: <Trophy className="w-4 h-4" />,
    action: "navigate",
    target: "/vault/leaderboard",
  },
  {
    id: "nav-tools",
    label: "Open Tools",
    group: "Navigation",
    icon: <Wrench className="w-4 h-4" />,
    action: "navigate",
    target: "/vault/tools",
  },
  // Study
  {
    id: "study-revision",
    label: "Start Revision",
    group: "Study",
    icon: <BookOpen className="w-4 h-4" />,
    shortcut: "R",
    action: "navigate",
    target: "/vault/study/revision",
  },
  {
    id: "study-quiz",
    label: "Start Quiz",
    group: "Study",
    icon: <BrainCircuit className="w-4 h-4" />,
    shortcut: "Q",
    action: "navigate",
    target: "/vault/study/quiz",
  },
  {
    id: "study-planner",
    label: "Open Study Planner",
    group: "Study",
    icon: <Gauge className="w-4 h-4" />,
    action: "navigate",
    target: "/vault/study/planner",
  },
  {
    id: "study-bookmarks",
    label: "Open Bookmarks",
    group: "Study",
    icon: <Bookmark className="w-4 h-4" />,
    action: "navigate",
    target: "/vault/study/bookmarks",
  },
  // Actions
  {
    id: "action-ai",
    label: "Open AI Assistant",
    group: "Actions",
    icon: <Sparkles className="w-4 h-4" />,
    action: "event",
    target: "vault:toggle-ai",
  },
  {
    id: "action-chat",
    label: "Open Chat",
    group: "Actions",
    icon: <MessageSquare className="w-4 h-4" />,
    action: "event",
    target: "vault:toggle-chat",
  },
  {
    id: "action-settings",
    label: "Open Settings",
    group: "Actions",
    icon: <Settings className="w-4 h-4" />,
    action: "event",
    target: "vault:toggle-settings",
  },
  {
    id: "action-gesture",
    label: "Open Gesture Pad",
    group: "Actions",
    icon: <Eye className="w-4 h-4" />,
    action: "event",
    target: "vault:toggle-gesture-pad",
  },
  {
    id: "action-help",
    label: "Open Help",
    group: "Actions",
    icon: <BookOpen className="w-4 h-4" />,
    action: "event",
    target: "vault:toggle-help",
  },
  {
    id: "action-challenges",
    label: "Open Challenges",
    group: "Actions",
    icon: <Trophy className="w-4 h-4" />,
    action: "event",
    target: "vault:toggle-challenges",
  },
  {
    id: "action-history",
    label: "View Action History",
    group: "Actions",
    icon: <History className="w-4 h-4" />,
    action: "event",
    target: "vault:toggle-history",
  },
  {
    id: "action-privacy",
    label: "Toggle Privacy Mode",
    group: "Actions",
    icon: <Shield className="w-4 h-4" />,
    action: "event",
    target: "vault:toggle-privacy",
  },
  {
    id: "action-dual",
    label: "Toggle Dual UI Mode",
    group: "Actions",
    icon: <Terminal className="w-4 h-4" />,
    action: "event",
    target: "vault:toggle-dual-mode",
  },
];

// ── Helpers ─────────────────────────────────────────────────────────────────

const HISTORY_KEY = "rps-vault-cmd-history";

function loadRecentTargets(): string[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

function saveRecentTarget(target: string) {
  try {
    const prev = loadRecentTargets();
    const updated = [target, ...prev.filter((t) => t !== target)].slice(0, 3);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
  } catch {
    // ignore
  }
}

function fuzzyMatch(query: string, text: string): boolean {
  if (!query) return true;
  const q = query.toLowerCase();
  const t = text.toLowerCase();
  if (t.includes(q)) return true;
  let qi = 0;
  for (let i = 0; i < t.length && qi < q.length; i++) {
    if (t[i] === q[qi]) qi++;
  }
  return qi === q.length;
}

// ── Quick command tile ───────────────────────────────────────────────────────

function QuickTile({
  cmd,
  isSelected,
  onSelect,
  onHover,
}: {
  cmd: Command;
  isSelected: boolean;
  onSelect: () => void;
  onHover: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      onMouseEnter={onHover}
      data-ocid={`command-palette.quick.${cmd.id}`}
      aria-current={isSelected ? "true" : undefined}
      className={cn(
        "flex flex-col items-center justify-center gap-1.5 py-3 px-2 rounded-xl text-xs transition-colors border",
        isSelected
          ? "bg-green-500/15 border-green-500/30 text-green-300"
          : "bg-zinc-800/60 border-zinc-700/40 text-zinc-400 hover:bg-zinc-700/60 hover:text-zinc-200",
      )}
    >
      <span
        className={cn(
          "shrink-0",
          isSelected ? "text-green-400" : "text-zinc-500",
        )}
      >
        {cmd.icon}
      </span>
      <span className="font-medium leading-tight text-center line-clamp-1">
        {cmd.label}
      </span>
      {cmd.mobileShortcut && (
        <kbd className="text-[9px] text-zinc-600 bg-zinc-900/80 border border-zinc-700 rounded px-1.5 py-0.5 font-mono">
          {cmd.mobileShortcut}
        </kbd>
      )}
    </button>
  );
}

// ── Inner component ─────────────────────────────────────────────────────────

function CommandPaletteInner({
  isOpen,
  onClose,
  onCommandSelect,
}: {
  isOpen: boolean;
  onClose: () => void;
  onCommandSelect: (command: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Focus on open
  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelected(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [isOpen, onClose]);

  // Build ordered list: quick commands first (always), then recents, then rest
  const filteredCommands = useMemo(() => {
    if (!query) {
      // No query: Quick section + Recent + rest
      const recents = loadRecentTargets();
      const recentCmds = recents
        .map((t) => ALL_COMMANDS.find((c) => c.target === t))
        .filter(Boolean) as Command[];

      const recentIds = new Set(recentCmds.map((c) => c.id));
      const quickIds = new Set(QUICK_COMMANDS.map((c) => c.id));
      const rest = ALL_COMMANDS.filter(
        (c) => !recentIds.has(c.id) && !quickIds.has(c.id),
      );

      return [
        ...QUICK_COMMANDS,
        ...recentCmds.map((c) => ({ ...c, group: "Recent" })),
        ...rest,
      ];
    }

    // With query: quick commands that match first, then all that match
    const q = query.toLowerCase();
    const matchedQuick = QUICK_COMMANDS.filter(
      (c) =>
        fuzzyMatch(q, c.label) ||
        c.mobileShortcut?.toLowerCase().startsWith(q) === true,
    );
    const matchedRest = ALL_COMMANDS.filter(
      (c) =>
        !QUICK_COMMANDS.some((qc) => qc.id === c.id) && fuzzyMatch(q, c.label),
    );

    return [
      ...matchedQuick.map((c) => ({ ...c, group: "Quick" })),
      ...matchedRest,
    ];
  }, [query]);

  // Group by group name
  const grouped = useMemo(() => {
    const map = new Map<string, Command[]>();
    for (const cmd of filteredCommands) {
      const g = map.get(cmd.group) ?? [];
      g.push(cmd);
      map.set(cmd.group, g);
    }
    return map;
  }, [filteredCommands]);

  const flatList = useMemo(() => filteredCommands, [filteredCommands]);

  const executeCommand = useCallback(
    (cmd: Command) => {
      try {
        saveRecentTarget(cmd.target);
        onCommandSelect(cmd.label);
        onClose();
        if (cmd.action === "navigate") {
          navigate({ to: cmd.target as Parameters<typeof navigate>[0]["to"] });
        } else {
          window.dispatchEvent(new CustomEvent(cmd.target));
        }
      } catch {
        // ignore
      }
    },
    [navigate, onClose, onCommandSelect],
  );

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelected((s) => Math.min(s + 1, flatList.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelected((s) => Math.max(s - 1, 0));
      } else if (e.key === "Enter") {
        e.preventDefault();
        const cmd = flatList[selected];
        if (cmd) executeCommand(cmd);
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [isOpen, flatList, selected, executeCommand]);

  // Scroll selected item into view
  useEffect(() => {
    const el = listRef.current?.querySelector(`[data-idx="${selected}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [selected]);

  // Quick commands are always the first 6 items when no query
  const quickCmds = grouped.get("Quick") ?? [];
  const nonQuickGroups = Array.from(grouped.entries()).filter(
    ([g]) => g !== "Quick",
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 z-[80] flex items-start justify-center pt-[12vh] px-4"
          onClick={onClose}
          data-ocid="command-palette.modal"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: -8 }}
            transition={{ type: "spring", stiffness: 400, damping: 32 }}
            className="w-full max-w-lg bg-zinc-900/98 border border-zinc-700/50 rounded-2xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-zinc-700/50">
              <Search className="w-4 h-4 text-zinc-500 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelected(0);
                }}
                placeholder="Type a command, shortcut (rm, qz, an…) or search…"
                data-ocid="command-palette.search_input"
                className="flex-1 bg-transparent text-sm text-zinc-100 placeholder-zinc-500 outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="text-zinc-600 hover:text-zinc-300 transition-colors p-1"
                aria-label="Close command palette"
                data-ocid="command-palette.close_button"
              >
                <Zap className="w-4 h-4" />
              </button>
              <kbd className="hidden sm:flex text-xs text-zinc-600 bg-zinc-800 border border-zinc-700 rounded px-1.5 py-0.5">
                Esc
              </kbd>
            </div>

            {/* Quick commands grid — always visible */}
            {quickCmds.length > 0 && (
              <div className="px-4 pt-3 pb-2 border-b border-zinc-800/60">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-600 mb-2">
                  Quick Commands
                </p>
                <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-6">
                  {quickCmds.map((cmd) => {
                    const idx = flatList.findIndex((c) => c.id === cmd.id);
                    return (
                      <QuickTile
                        key={cmd.id}
                        cmd={cmd}
                        isSelected={selected === idx}
                        onSelect={() => executeCommand(cmd)}
                        onHover={() => setSelected(idx)}
                      />
                    );
                  })}
                </div>
              </div>
            )}

            {/* Command list */}
            <div
              ref={listRef}
              className="max-h-[40vh] overflow-y-auto py-2"
              aria-label="Commands"
            >
              {nonQuickGroups.length === 0 && quickCmds.length === 0 ? (
                <p className="text-center text-sm text-zinc-600 py-8">
                  No commands found
                </p>
              ) : (
                (() => {
                  // Flat index starts after quick commands
                  let flatIdx = quickCmds.length;
                  const sections: ReactNode[] = [];
                  for (const [group, cmds] of nonQuickGroups) {
                    sections.push(
                      <div key={group}>
                        <p className="px-4 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-600">
                          {group}
                        </p>
                        {cmds.map((cmd) => {
                          const currentIdx = flatIdx++;
                          return (
                            <button
                              key={`${cmd.id}-${group}`}
                              type="button"
                              data-idx={currentIdx}
                              data-ocid={`command-palette.cmd.${cmd.id}`}
                              aria-current={
                                selected === currentIdx ? "true" : undefined
                              }
                              onClick={() => executeCommand(cmd)}
                              onMouseEnter={() => setSelected(currentIdx)}
                              className={cn(
                                "w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors text-left",
                                selected === currentIdx
                                  ? "bg-zinc-700/60 text-zinc-100"
                                  : "text-zinc-300 hover:bg-zinc-800/60",
                              )}
                            >
                              <span
                                className={cn(
                                  "shrink-0",
                                  selected === currentIdx
                                    ? "text-green-400"
                                    : "text-zinc-500",
                                )}
                              >
                                {cmd.icon}
                              </span>
                              <span className="flex-1">{cmd.label}</span>
                              {cmd.shortcut && (
                                <kbd className="text-[10px] text-zinc-600 bg-zinc-800 border border-zinc-700 rounded px-1.5 py-0.5 shrink-0">
                                  {cmd.shortcut}
                                </kbd>
                              )}
                            </button>
                          );
                        })}
                      </div>,
                    );
                  }
                  return sections;
                })()
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-4 py-2 border-t border-zinc-800 bg-zinc-900/60">
              <span className="text-[10px] text-zinc-600">
                {flatList.length} command{flatList.length !== 1 ? "s" : ""}
              </span>
              <div className="flex items-center gap-3 text-[10px] text-zinc-600">
                <span className="hidden sm:inline">↑↓ navigate</span>
                <span>↵ select</span>
                <span>Esc close</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ── Public export ───────────────────────────────────────────────────────────

export function CommandPalette({
  isOpen,
  onClose,
  onCommandSelect,
}: {
  isOpen: boolean;
  onClose: () => void;
  onCommandSelect: (command: string) => void;
}) {
  return (
    <CommandPaletteBoundary>
      <CommandPaletteInner
        isOpen={isOpen}
        onClose={onClose}
        onCommandSelect={onCommandSelect}
      />
    </CommandPaletteBoundary>
  );
}

// ── Global Ctrl+K listener hook ─────────────────────────────────────────────

export function useCommandPaletteShortcut(onOpen: () => void) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        onOpen();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onOpen]);
}
