import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { useNavigate } from "@tanstack/react-router";
import {
  BookOpen,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Flame,
  Play,
  Square,
  Timer,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Component, type ReactNode, useMemo, useState } from "react";
import { useNotes } from "../hooks/useBackend";
import {
  type SessionSummary,
  useRevisionTimer,
} from "../hooks/useRevisionTimer";
import { useBookmarks } from "../hooks/useStudy";
import { useUserIdentity } from "../hooks/useUserIdentity";
import type { NotePublic } from "../types";

class ErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError)
      return (
        <div className="p-6 text-muted-foreground text-sm">
          Feature unavailable. Try again.
        </div>
      );
    return this.props.children;
  }
}

// ── Session Summary Card ──────────────────────────────────────────────────────
function SessionSummaryCard({
  summary,
  onDismiss,
}: {
  summary: SessionSummary;
  onDismiss: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94, y: 12 }}
      transition={{ type: "spring", stiffness: 280, damping: 24 }}
      className="max-w-md mx-auto mb-6"
    >
      <div
        className="rounded-2xl p-5 text-center"
        style={{
          background: "oklch(var(--card) / 0.9)",
          border: "1px solid oklch(var(--primary) / 0.3)",
          boxShadow: "0 0 32px oklch(var(--primary) / 0.12)",
        }}
      >
        <div
          className="w-14 h-14 rounded-xl mx-auto mb-4 flex items-center justify-center"
          style={{
            background: "oklch(var(--primary) / 0.12)",
            border: "1px solid oklch(var(--primary) / 0.25)",
          }}
        >
          <Zap className="w-7 h-7 text-primary" />
        </div>
        <h3 className="font-display font-bold text-lg text-foreground mb-1">
          Session Complete!
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          Great work — keep the streak going!
        </p>

        <div className="grid grid-cols-3 gap-3 mb-5">
          {[
            { label: "Time", value: `${summary.minutes}m`, icon: "⏱️" },
            { label: "XP Earned", value: `+${summary.xpEarned}`, icon: "⚡" },
            { label: "Streak", value: `${summary.newStreak}d`, icon: "🔥" },
          ].map(({ label, value, icon }) => (
            <div
              key={label}
              className="rounded-xl py-3 px-2"
              style={{
                background: "oklch(var(--muted) / 0.4)",
                border: "1px solid oklch(var(--border) / 0.5)",
              }}
            >
              <div className="text-lg mb-0.5">{icon}</div>
              <p className="font-bold text-foreground text-base">{value}</p>
              <p className="text-xs text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>

        <Button
          onClick={onDismiss}
          data-ocid="quick-revision.summary_dismiss"
          size="sm"
          variant="outline"
          className="w-full"
        >
          Continue Revision
        </Button>
      </div>
    </motion.div>
  );
}

// ── Revision Timer Panel ──────────────────────────────────────────────────────
function RevisionTimerPanel() {
  const navigate = useNavigate();
  const { getCurrentUser, getUserData } = useUserIdentity();
  const {
    isRunning,
    isPaused,
    elapsedSeconds,
    sessionXP,
    start,
    pause,
    resume,
    end,
    getFormattedTime,
  } = useRevisionTimer();

  const [summary, setSummary] = useState<SessionSummary | null>(null);

  const currentUser = getCurrentUser();
  const userData = currentUser ? getUserData(currentUser) : null;

  function handleStart() {
    setSummary(null);
    start();
  }

  function handlePause() {
    pause();
  }

  function handleResume() {
    resume();
  }

  function handleEnd() {
    const result = end();
    setSummary(result);
  }

  function handleDismissSummary() {
    setSummary(null);
  }

  if (!currentUser) {
    return (
      <div
        data-ocid="quick-revision.no_user_state"
        className="flex items-center justify-between px-4 py-3 rounded-xl mb-6"
        style={{
          background: "oklch(var(--muted) / 0.3)",
          border: "1px solid oklch(var(--border) / 0.5)",
        }}
      >
        <div className="flex items-center gap-2">
          <Timer className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">
            Set up your user profile to track XP and streaks.
          </span>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate({ to: "/vault" })}
          data-ocid="quick-revision.setup_profile_link"
        >
          Set Up
        </Button>
      </div>
    );
  }

  return (
    <div className="mb-6 space-y-4">
      {/* Summary card */}
      <AnimatePresence>
        {summary && (
          <SessionSummaryCard
            summary={summary}
            onDismiss={handleDismissSummary}
          />
        )}
      </AnimatePresence>

      {/* Timer card */}
      <div
        data-ocid="quick-revision.timer_panel"
        className="rounded-xl overflow-hidden"
        style={{
          background: "oklch(var(--card) / 0.7)",
          border: `1px solid ${isRunning && !isPaused ? "oklch(var(--primary) / 0.35)" : "oklch(var(--border) / 0.6)"}`,
          boxShadow:
            isRunning && !isPaused
              ? "0 0 20px oklch(var(--primary) / 0.1)"
              : undefined,
          transition: "border-color 0.3s, box-shadow 0.3s",
        }}
      >
        <div className="px-4 pt-4 pb-3 flex flex-wrap items-center gap-3">
          {/* User & streak */}
          <div className="flex items-center gap-2 min-w-0">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-sm font-bold text-primary"
              style={{
                background: "oklch(var(--primary) / 0.12)",
                border: "1px solid oklch(var(--primary) / 0.2)",
              }}
            >
              {currentUser.slice(0, 1).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-foreground truncate">
                {currentUser}
              </p>
              <p className="text-xs text-muted-foreground">
                {userData ? `${userData.xp} XP total` : "0 XP total"}
              </p>
            </div>
          </div>

          {/* Streak */}
          {userData && userData.streak > 0 && (
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-orange-500/10 border border-orange-500/20">
              <Flame className="w-3.5 h-3.5 text-orange-500" />
              <span className="text-xs font-bold text-orange-500">
                {userData.streak}d
              </span>
            </div>
          )}

          {/* Spacer */}
          <div className="flex-1" />

          {/* XP this session */}
          {isRunning && (
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-primary/10 border border-primary/20">
              <Zap className="w-3.5 h-3.5 text-primary" />
              <span className="text-xs font-bold text-primary">
                +{sessionXP} XP
              </span>
            </div>
          )}
        </div>

        {/* Timer display */}
        <div className="px-4 pb-4">
          <div className="flex items-center gap-4">
            {/* Time display */}
            <div
              className={cn(
                "font-mono text-3xl font-bold tabular-nums tracking-wider transition-colors",
                isRunning && !isPaused
                  ? "text-primary"
                  : "text-muted-foreground",
              )}
              data-ocid="quick-revision.timer_display"
              style={
                isRunning && !isPaused
                  ? { textShadow: "0 0 20px oklch(var(--primary) / 0.4)" }
                  : undefined
              }
            >
              {getFormattedTime(elapsedSeconds)}
            </div>

            {/* Running indicator */}
            {isRunning && !isPaused && (
              <motion.div
                className="w-2.5 h-2.5 rounded-full bg-primary"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.2, repeat: Number.POSITIVE_INFINITY }}
                style={{ boxShadow: "0 0 8px oklch(var(--primary) / 0.7)" }}
              />
            )}
            {isPaused && (
              <Badge
                variant="outline"
                className="text-xs text-muted-foreground"
              >
                Paused
              </Badge>
            )}

            {/* Controls */}
            <div className="flex items-center gap-2 ml-auto">
              {!isRunning ? (
                <Button
                  size="sm"
                  data-ocid="quick-revision.start_timer"
                  onClick={handleStart}
                  className="gap-1.5"
                >
                  <Play className="w-3.5 h-3.5" />
                  Start
                </Button>
              ) : isPaused ? (
                <>
                  <Button
                    size="sm"
                    variant="outline"
                    data-ocid="quick-revision.resume_timer"
                    onClick={handleResume}
                    className="gap-1.5"
                  >
                    <Play className="w-3.5 h-3.5" />
                    Resume
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    data-ocid="quick-revision.end_timer"
                    onClick={handleEnd}
                    className="gap-1.5"
                  >
                    <Square className="w-3.5 h-3.5" />
                    End
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    size="sm"
                    variant="outline"
                    data-ocid="quick-revision.pause_timer"
                    onClick={handlePause}
                    className="gap-1.5 text-muted-foreground"
                  >
                    ⏸ Pause
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    data-ocid="quick-revision.end_timer"
                    onClick={handleEnd}
                    className="gap-1.5 text-muted-foreground"
                  >
                    <Square className="w-3.5 h-3.5" />
                    End
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Existing flash-card content (unchanged) ───────────────────────────────────

function RevisionCard({
  note,
  current,
  total,
}: { note: NotePublic; current: number; total: number }) {
  const navigate = useNavigate();
  return (
    <Card className="max-w-2xl mx-auto shadow-md border-primary/20">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-display font-bold text-xl leading-snug text-foreground flex-1">
            {note.title}
          </h2>
          <Badge variant="outline" className="shrink-0 text-xs font-mono">
            {current} / {total}
          </Badge>
        </div>
        {note.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 pt-1">
            {note.tags.map((t) => (
              <Badge key={t} variant="secondary" className="text-xs">
                {t}
              </Badge>
            ))}
          </div>
        )}
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="min-h-32 max-h-72 overflow-y-auto rounded-lg bg-muted/30 p-4">
          <p className="text-sm text-foreground/80 leading-relaxed whitespace-pre-wrap">
            {note.content || (
              <span className="text-muted-foreground italic">No content.</span>
            )}
          </p>
        </div>
        <div className="flex justify-end">
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              navigate({
                to: "/vault/notes",
                search: { noteId: note.id, filter: "" },
              })
            }
            data-ocid="quick-revision.link"
          >
            <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
            Open Note
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function InactiveView({
  onStart,
  hasBookmarks,
  hasFallback,
}: { onStart: () => void; hasBookmarks: boolean; hasFallback: boolean }) {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center max-w-md mx-auto">
      <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6">
        <Zap className="w-8 h-8 text-primary" />
      </div>
      <h2 className="text-xl font-display font-bold text-foreground mb-2">
        Quick Revision Mode
      </h2>
      {hasBookmarks ? (
        <>
          <p className="text-sm text-muted-foreground mb-6">
            Flip through your bookmarked notes one by one — focused,
            distraction-free review.
          </p>
          <Button
            onClick={onStart}
            size="lg"
            data-ocid="quick-revision.primary_button"
          >
            <Zap className="w-4 h-4 mr-2" />
            Start Revision Mode
          </Button>
        </>
      ) : hasFallback ? (
        <>
          <p className="text-sm text-muted-foreground mb-2">
            No bookmarks yet — starting with your recent notes instead.
          </p>
          <p className="text-xs text-muted-foreground/60 mb-6">
            Bookmark notes in{" "}
            <button
              type="button"
              className="font-medium text-primary underline-offset-2 underline"
              onClick={() => navigate({ to: "/vault/study/organizer" })}
            >
              Notes Organizer
            </button>{" "}
            to use them here.
          </p>
          <Button
            onClick={onStart}
            size="lg"
            data-ocid="quick-revision.primary_button"
          >
            <Zap className="w-4 h-4 mr-2" />
            Start with Recent Notes
          </Button>
        </>
      ) : (
        <>
          <p className="text-sm text-muted-foreground mb-3">
            Create notes and bookmark them to use Quick Revision Mode.
          </p>
          <div className="flex gap-2 mt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                navigate({
                  to: "/vault/notes",
                  search: { filter: "", noteId: "" },
                })
              }
            >
              Create Notes
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate({ to: "/vault/study/organizer" })}
            >
              <Bookmark className="w-3.5 h-3.5 mr-1.5" />
              Bookmark Notes
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

function QuickRevisionContent() {
  const { data: notes = [], isLoading: notesLoading } = useNotes();
  const { data: bookmarks = [], isLoading: bmLoading } = useBookmarks();
  const [active, setActive] = useState(false);
  const [idx, setIdx] = useState(0);

  const bookmarkedNotes = useMemo(() => {
    const noteBookmarks = new Set(
      bookmarks
        .filter((b) => b.targetType === "note")
        .map((b) => b.targetId.toString()),
    );
    return notes.filter((n) => noteBookmarks.has(n.id));
  }, [notes, bookmarks]);

  const fallbackNotes = useMemo(() => {
    if (bookmarkedNotes.length > 0) return [];
    return [...notes]
      .sort((a, b) => Number(b.createdAt - a.createdAt))
      .slice(0, 10);
  }, [notes, bookmarkedNotes]);

  const revisionNotes =
    bookmarkedNotes.length > 0 ? bookmarkedNotes : fallbackNotes;

  const isLoading = notesLoading || bmLoading;
  const total = revisionNotes.length;
  const current = revisionNotes[idx] ?? null;
  const hasBookmarks = bookmarkedNotes.length > 0;
  const hasFallback = fallbackNotes.length > 0;

  function handleStart() {
    setIdx(0);
    setActive(true);
  }

  function handleExit() {
    setActive(false);
    setIdx(0);
  }

  if (isLoading) {
    return <Skeleton className="h-64 w-full max-w-2xl mx-auto rounded-xl" />;
  }

  return (
    <>
      {/* ── Revision Timer — always visible above flash-card area ── */}
      <RevisionTimerPanel />

      {/* ── Flash-card header ── */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            Quick Revision
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {active
              ? `Reviewing ${total} ${hasBookmarks ? "bookmarked" : "recent"} note${total !== 1 ? "s" : ""}`
              : "Flash-card style note review"}
          </p>
        </div>
        {active && (
          <Button
            variant="outline"
            onClick={handleExit}
            data-ocid="quick-revision.toggle"
          >
            Exit Revision
          </Button>
        )}
      </div>

      {!active ? (
        <InactiveView
          onStart={handleStart}
          hasBookmarks={hasBookmarks}
          hasFallback={hasFallback}
        />
      ) : total === 0 ? (
        <div
          data-ocid="quick-revision.empty_state"
          className="text-center py-16 text-muted-foreground"
        >
          <BookOpen className="w-10 h-10 mx-auto mb-4 opacity-20" />
          <p>No notes available for revision.</p>
          <p className="text-xs mt-2 text-muted-foreground/60">
            Create notes first, then come back here.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {current && (
            <RevisionCard note={current} current={idx + 1} total={total} />
          )}

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIdx((i) => Math.max(0, i - 1))}
              disabled={idx === 0}
              data-ocid="quick-revision.pagination_prev"
              className="w-28"
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Previous
            </Button>

            <div className="flex gap-1.5">
              {revisionNotes.map((note, i) => (
                <button
                  key={note.id}
                  type="button"
                  onClick={() => setIdx(i)}
                  aria-label={`Go to note ${i + 1}`}
                  className={cn(
                    "w-2 h-2 rounded-full transition-smooth",
                    i === idx
                      ? "bg-primary scale-125"
                      : "bg-muted-foreground/30 hover:bg-muted-foreground/60",
                  )}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setIdx((i) => Math.min(total - 1, i + 1))}
              disabled={idx === total - 1}
              data-ocid="quick-revision.pagination_next"
              className="w-28"
            >
              Next
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      )}
    </>
  );
}

export default function QuickRevisionPage() {
  return (
    <ErrorBoundary>
      <div className="p-6 max-w-3xl mx-auto">
        <QuickRevisionContent />
      </div>
    </ErrorBoundary>
  );
}
