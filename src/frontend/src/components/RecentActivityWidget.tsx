/**
 * RecentActivityWidget — Compact widget showing recently opened items
 * and recently used subjects from the Zustand store.
 * Wrapped in error boundary — any crash is isolated.
 */

import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import { Clock, File, FileText } from "lucide-react";
import { Component, type ErrorInfo, type ReactNode } from "react";
import { useVaultStore } from "../store";

// ── Error boundary ─────────────────────────────────────────────────────────────

class WidgetBoundary extends Component<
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
      console.warn(
        "[RecentActivityWidget] error (vault unaffected):",
        err,
        info,
      );
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

// ── Subject emoji map ──────────────────────────────────────────────────────────

const SUBJECT_EMOJIS: Record<string, string> = {
  Geography: "🌍",
  Civics: "🏛️",
  History: "📜",
  Economics: "📈",
  Biology: "🧬",
  Chemistry: "🧪",
  Physics: "⚡",
  English: "📖",
  Maths: "📐",
  Hindi: "🇮🇳",
  Sanskrit: "🕉️",
  IT: "💻",
  AI: "🤖",
  General: "📁",
};

// ── Inner widget ───────────────────────────────────────────────────────────────

function RecentActivityWidgetInner() {
  const recentItems = useVaultStore((s) => s.recentItems);
  const cachedFiles = useVaultStore((s) => s.cachedFiles);

  if (recentItems.length === 0) return null;

  // Last 5 recent items
  const topItems = recentItems.slice(0, 5);

  // Derive recently used subjects from cached files + recent items (last 3 unique)
  const recentSubjects: string[] = [];
  for (const item of recentItems) {
    if (item.type === "file") {
      const file = cachedFiles.find((f) => f.id === item.id);
      const subj = file?.subject ?? "General";
      if (!recentSubjects.includes(subj) && recentSubjects.length < 3) {
        recentSubjects.push(subj);
      }
    }
    if (recentSubjects.length >= 3) break;
  }

  return (
    <div
      className="card-glass rounded-xl p-4"
      data-ocid="recent-activity-widget"
    >
      <div className="flex items-center gap-2 mb-3">
        <div className="w-6 h-6 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center">
          <Clock className="w-3.5 h-3.5 text-primary" />
        </div>
        <h2 className="font-display font-semibold text-foreground text-sm">
          Recently Opened
        </h2>
      </div>

      {/* Recent items — horizontal scrollable chips */}
      <div
        className="flex gap-2 overflow-x-auto pb-1 scrollbar-none"
        data-ocid="recent-items-list"
      >
        {topItems.map((item, i) => (
          <Link
            key={item.id}
            to={item.type === "note" ? "/vault/notes" : "/vault/files"}
            search={item.type === "note" ? { filter: "", noteId: item.id } : {}}
            data-ocid={`recent-item.${i + 1}`}
          >
            <div
              className={cn(
                "flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-smooth",
                "bg-muted/40 border-border/60 hover:border-primary/40 hover:bg-primary/5",
                "whitespace-nowrap shrink-0 min-h-[44px]",
              )}
            >
              {item.type === "note" ? (
                <FileText className="w-3.5 h-3.5 text-primary shrink-0" />
              ) : (
                <File className="w-3.5 h-3.5 text-accent shrink-0" />
              )}
              <span className="text-xs font-medium text-foreground max-w-[120px] truncate">
                {item.name}
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Recently used subjects */}
      {recentSubjects.length > 0 && (
        <div className="mt-3 pt-3 border-t border-border/40">
          <p className="text-[11px] text-muted-foreground mb-2 uppercase tracking-wide font-medium">
            Recent Subjects
          </p>
          <div className="flex gap-2 overflow-x-auto pb-0.5 scrollbar-none">
            {recentSubjects.map((subj) => (
              <Link
                key={subj}
                to="/vault/files"
                data-ocid={`recent-subject.${subj.toLowerCase()}`}
              >
                <div
                  className={cn(
                    "flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border transition-smooth",
                    "bg-muted/30 border-border/40 hover:border-accent/40 hover:bg-accent/5",
                    "whitespace-nowrap shrink-0 min-h-[36px]",
                  )}
                >
                  <span
                    className="text-base leading-none"
                    role="img"
                    aria-label={subj}
                  >
                    {SUBJECT_EMOJIS[subj] ?? "📁"}
                  </span>
                  <span className="text-xs font-medium text-foreground">
                    {subj}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ── Public export ──────────────────────────────────────────────────────────────

export function RecentActivityWidget() {
  return (
    <WidgetBoundary>
      <RecentActivityWidgetInner />
    </WidgetBoundary>
  );
}
