import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  Bot,
  Clock,
  File,
  FileText,
  FileType2,
  Files,
  MessageSquare,
  Pin,
  Plus,
  Presentation,
  Shield,
  Star,
  TrendingUp,
  Upload,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { DailyGoalWidget } from "../components/DailyGoalWidget";
import { RecentActivityWidget } from "../components/RecentActivityWidget";
import { SectionErrorBoundary } from "../components/SectionErrorBoundary";
import {
  useActivity,
  useFiles,
  useNotes,
  useStorageStats,
} from "../hooks/useBackend";
import type { ActivityEntry, FilePublic, NotePublic } from "../types";

// ──────────────────────────── Helpers ────────────────────────────

function formatBytes(bytes: bigint): string {
  const n = Number(bytes);
  if (n >= 1073741824) return `${(n / 1073741824).toFixed(1)} GB`;
  if (n >= 1048576) return `${(n / 1048576).toFixed(1)} MB`;
  if (n >= 1024) return `${(n / 1024).toFixed(0)} KB`;
  return `${n} B`;
}

function relativeTime(ts: bigint): string {
  const diff = Date.now() - Number(ts / 1_000_000n);
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(Number(ts / 1_000_000n)).toLocaleDateString();
}

function fileIcon(type: string) {
  if (type === "pdf") return <FileType2 className="w-4 h-4 text-destructive" />;
  if (type === "pptx") return <Presentation className="w-4 h-4 text-accent" />;
  return <File className="w-4 h-4 text-muted-foreground" />;
}

function activityIcon(action: string) {
  const base = "w-3.5 h-3.5";
  switch (action) {
    case "uploaded":
      return <Upload className={`${base} text-accent`} />;
    case "created":
      return <Plus className={`${base} text-primary`} />;
    case "edited":
      return <FileText className={`${base} text-chart-2`} />;
    case "deleted":
      return <Activity className={`${base} text-destructive`} />;
    case "pinned":
      return <Pin className={`${base} text-chart-3`} />;
    default:
      return <Zap className={`${base} text-muted-foreground`} />;
  }
}

// ──────────────────────────── Sub-components ─────────────────────

function StatCard({
  icon,
  label,
  value,
  delay,
  accentColor = "accent",
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  delay: number;
  accentColor?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: "easeOut" }}
      className="card-glass rounded-xl p-4 flex items-center gap-4 stat-card-hover group cursor-default"
      data-ocid="dashboard-stat-card"
    >
      <div
        className={cn(
          "w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-smooth group-hover:scale-110",
          `bg-${accentColor}/10 border border-${accentColor}/20`,
        )}
      >
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-2xl font-display font-bold text-foreground leading-none">
          {value}
        </p>
        <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
      </div>
    </motion.div>
  );
}

function StorageBar({ used, total }: { used: bigint; total: bigint }) {
  const pct = Math.min((Number(used) / Number(total)) * 100, 100);
  const danger = pct > 80;
  const mid = pct > 60;

  const barClass = danger
    ? "storage-bar-danger"
    : mid
      ? "storage-bar-high"
      : "storage-bar-low";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05, duration: 0.4, ease: "easeOut" }}
      className="card-glass rounded-xl p-5 col-span-full"
      data-ocid="dashboard-storage-bar"
    >
      <div className="flex items-center justify-between mb-3 gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center"
            style={{ boxShadow: "0 0 8px oklch(var(--accent)/0.15)" }}
          >
            <Shield className="w-3.5 h-3.5 text-accent" />
          </div>
          <span className="font-display font-semibold text-foreground text-sm">
            Vault Storage
          </span>
        </div>
        <span className="text-xs text-muted-foreground font-mono">
          {formatBytes(used)} / {formatBytes(total)}
        </span>
      </div>

      <div className="h-3 bg-muted rounded-full overflow-hidden relative">
        <motion.div
          className={cn("h-full rounded-full progress-shimmer", barClass)}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
          style={{
            boxShadow:
              pct > 0
                ? `0 0 8px oklch(${danger ? "0.55 0.22 25" : "0.72 0.18 142"}/0.5)`
                : "none",
          }}
        />
      </div>

      <p className="text-xs text-muted-foreground mt-2 font-mono">
        {pct.toFixed(1)}% used ·{" "}
        <span className={danger ? "text-destructive/70" : "text-primary/70"}>
          {formatBytes(total - used)} available
        </span>
      </p>
    </motion.div>
  );
}

type RecentItem =
  | { kind: "note"; note: NotePublic }
  | { kind: "file"; file: FilePublic };

function RecentCard({ item, delay }: { item: RecentItem; delay: number }) {
  const isNote = item.kind === "note";
  const title = isNote ? item.note.title : item.file.name;
  const meta = isNote
    ? relativeTime(item.note.updatedAt)
    : `${formatBytes(item.file.size)} · ${relativeTime(item.file.uploadedAt)}`;

  const inner = (
    <div
      className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 border border-border/60 hover:border-primary/35 hover:bg-primary/5 transition-smooth group cursor-pointer"
      data-ocid="dashboard-recent-item"
    >
      <div
        className="w-9 h-9 rounded-lg bg-card border border-border flex items-center justify-center shrink-0 group-hover:border-primary/30 transition-smooth"
        style={{
          boxShadow: "inset 0 1px 0 oklch(var(--foreground)/0.03)",
        }}
      >
        {isNote ? (
          <FileText className="w-4 h-4 text-primary" />
        ) : (
          fileIcon(item.file.fileType)
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate group-hover:text-primary transition-smooth">
          {title}
        </p>
        <p className="text-xs text-muted-foreground">{meta}</p>
      </div>
      {isNote ? (
        <Badge
          variant="outline"
          className="text-[10px] shrink-0 border-primary/20 text-primary/70"
        >
          note
        </Badge>
      ) : (
        <Badge
          variant="outline"
          className="text-[10px] shrink-0 font-mono border-accent/20 text-accent/70"
        >
          {item.file.fileType}
        </Badge>
      )}
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.35, ease: "easeOut" }}
    >
      {isNote ? (
        <Link to="/vault/notes" search={{ filter: "", noteId: item.note.id }}>
          {inner}
        </Link>
      ) : (
        <Link to="/vault/files">{inner}</Link>
      )}
    </motion.div>
  );
}

function ActivityRow({
  entry,
  delay,
}: { entry: ActivityEntry; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.35, ease: "easeOut" }}
      className="flex items-start gap-3 py-2.5 border-b border-border/40 last:border-0 activity-accent"
      data-ocid="dashboard-activity-row"
    >
      <div
        className="w-6 h-6 rounded-full bg-card border border-border flex items-center justify-center shrink-0 mt-0.5"
        style={{ boxShadow: "0 0 4px oklch(var(--accent)/0.12)" }}
      >
        {activityIcon(entry.action)}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-foreground leading-snug">
          <span className="font-medium capitalize">{entry.action}</span>{" "}
          <span className="text-muted-foreground truncate inline-block max-w-[180px] align-bottom">
            {entry.targetName}
          </span>
        </p>
        <p className="text-[10px] text-muted-foreground/60 mt-0.5 font-mono">
          {relativeTime(entry.timestamp)}
        </p>
      </div>
    </motion.div>
  );
}

function FavoriteChip({
  item,
  delay,
}: {
  item: { kind: "note"; data: NotePublic } | { kind: "file"; data: FilePublic };
  delay: number;
}) {
  const isNote = item.kind === "note";
  const title = isNote ? item.data.title : (item.data as FilePublic).name;
  const chipClass =
    "flex items-center gap-2 px-3 py-2 rounded-lg bg-accent/8 border border-accent/20 hover:bg-accent/15 hover:border-accent/45 transition-smooth group";
  const chipContent = (
    <>
      <Star className="w-3.5 h-3.5 text-accent shrink-0 fill-accent" />
      <span className="text-xs font-medium text-foreground truncate max-w-[140px] group-hover:text-accent transition-smooth">
        {title}
      </span>
      {!isNote && (
        <Badge
          variant="secondary"
          className="text-[9px] shrink-0 ml-auto font-mono"
        >
          {(item.data as FilePublic).fileType}
        </Badge>
      )}
    </>
  );
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.3, ease: "easeOut" }}
      data-ocid="dashboard-favorite-chip"
    >
      {isNote ? (
        <Link
          to="/vault/notes"
          search={{ filter: "", noteId: (item.data as NotePublic).id }}
          className={chipClass}
        >
          {chipContent}
        </Link>
      ) : (
        <Link to="/vault/files" className={chipClass}>
          {chipContent}
        </Link>
      )}
    </motion.div>
  );
}

// ──────────────────────────── Welcome Screen ─────────────────────

interface WelcomeScreenProps {
  onOpenAI?: () => void;
}

function WelcomeScreen({ onOpenAI }: WelcomeScreenProps) {
  const actions = [
    {
      icon: <Upload className="w-6 h-6 text-primary" />,
      label: "Upload a file",
      description: "PDFs, slides, images and more",
      to: "/vault/files" as const,
      isNote: false,
      ocid: "welcome-upload-btn",
    },
    {
      icon: <FileText className="w-6 h-6 text-accent" />,
      label: "Create a note",
      description: "Capture ideas and study notes",
      to: "/vault/notes" as const,
      isNote: true,
      ocid: "welcome-note-btn",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4"
      data-ocid="welcome-screen"
    >
      {/* Glow orb */}
      <div
        className="w-24 h-24 rounded-3xl bg-primary/10 border-2 border-primary/25 flex items-center justify-center mb-6"
        style={{ boxShadow: "0 0 48px oklch(var(--primary)/0.18)" }}
      >
        <Shield className="w-10 h-10 text-primary" />
      </div>

      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12, duration: 0.4 }}
        className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3"
      >
        Welcome to{" "}
        <span
          className="text-primary"
          style={{ textShadow: "0 0 28px oklch(var(--primary)/0.35)" }}
        >
          RPS Digital Vault
        </span>{" "}
        🚀
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.4 }}
        className="text-muted-foreground text-base max-w-md mb-10"
      >
        Your digital space for notes, files, and AI-powered learning. Get
        started by choosing an action below.
      </motion.p>

      {/* Action cards */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.28, duration: 0.4 }}
        className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl mb-6"
      >
        {actions.map((action, i) => (
          <motion.div
            key={action.ocid}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.32 + i * 0.08, duration: 0.3 }}
          >
            <Link
              to={action.to}
              search={action.isNote ? { filter: "", noteId: "" } : {}}
            >
              <div
                className="card-glass rounded-xl p-5 flex flex-col items-center gap-3 hover:border-primary/40 hover:bg-primary/5 transition-smooth cursor-pointer group"
                data-ocid={action.ocid}
              >
                <div className="w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center group-hover:border-primary/30 group-hover:scale-110 transition-smooth">
                  {action.icon}
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm group-hover:text-primary transition-smooth">
                    {action.label}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {action.description}
                  </p>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}

        {/* Ask AI action — triggers AI chatbot */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.48, duration: 0.3 }}
        >
          <button
            type="button"
            onClick={onOpenAI}
            className="w-full card-glass rounded-xl p-5 flex flex-col items-center gap-3 hover:border-primary/40 hover:bg-primary/5 transition-smooth cursor-pointer group"
            data-ocid="welcome-ai-btn"
          >
            <div className="w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center group-hover:border-primary/30 group-hover:scale-110 transition-smooth">
              <Bot className="w-6 h-6 text-chart-3" />
            </div>
            <div>
              <p className="font-semibold text-foreground text-sm group-hover:text-primary transition-smooth">
                Ask AI
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Get AI-powered help instantly
              </p>
            </div>
          </button>
        </motion.div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.4 }}
        className="text-xs text-muted-foreground/50 flex items-center gap-1.5"
      >
        <MessageSquare className="w-3 h-3" />
        Your vault is secure and ready to use
      </motion.p>
    </motion.div>
  );
}

function EmptyState({
  icon,
  title,
  hint,
  toNotes,
  toLabel,
}: {
  icon: React.ReactNode;
  title: string;
  hint: string;
  toNotes: boolean;
  toLabel: string;
}) {
  return (
    <div
      className="flex flex-col items-center justify-center py-8 text-center gap-2"
      data-ocid="dashboard-empty-state"
    >
      <div
        className="w-11 h-11 rounded-full bg-muted border border-border flex items-center justify-center mb-1"
        style={{ boxShadow: "0 0 12px oklch(var(--muted-foreground)/0.1)" }}
      >
        {icon}
      </div>
      <p className="text-sm font-medium text-foreground">{title}</p>
      <p className="text-xs text-muted-foreground max-w-[200px]">{hint}</p>
      {toNotes ? (
        <Link to="/vault/notes" search={{ filter: "", noteId: "" }}>
          <Button
            variant="outline"
            size="sm"
            className="mt-2 text-xs hover:border-primary/40 hover:text-primary transition-smooth"
          >
            {toLabel} <ArrowRight className="w-3 h-3 ml-1" />
          </Button>
        </Link>
      ) : (
        <Link to="/vault/files">
          <Button
            variant="outline"
            size="sm"
            className="mt-2 text-xs hover:border-primary/40 hover:text-primary transition-smooth"
          >
            {toLabel} <ArrowRight className="w-3 h-3 ml-1" />
          </Button>
        </Link>
      )}
    </div>
  );
}

// ──────────────────────────── Main Dashboard ─────────────────────

export default function DashboardPage() {
  const {
    data: notes = [],
    isLoading: notesLoading,
    fetchStatus: notesFetchStatus,
  } = useNotes();
  const {
    data: files = [],
    isLoading: filesLoading,
    fetchStatus: filesFetchStatus,
  } = useFiles();
  const { data: activity = [], isLoading: activityLoading } = useActivity();
  const { data: storage, isLoading: storageLoading } = useStorageStats();

  // fetchStatus === "idle" means the query is disabled (no actor yet).
  // In that case, treat it as "not loading" so the vault renders immediately.
  const notesActuallyLoading = notesLoading && notesFetchStatus !== "idle";
  const filesActuallyLoading = filesLoading && filesFetchStatus !== "idle";
  const loading = notesActuallyLoading || filesActuallyLoading;

  // Show welcome screen when:
  // 1. Vault is empty (no notes or files) and data has loaded, OR
  // 2. Backend is unavailable (queries are idle/disabled — actor never initialized)
  const backendUnavailable =
    notesFetchStatus === "idle" && filesFetchStatus === "idle";
  const isFirstVisit =
    (!loading && notes.length === 0 && files.length === 0) ||
    backendUnavailable;

  const openAIChat = () => {
    // Trigger the floating AI button if it exists in the DOM
    const aiBtn = document.querySelector<HTMLButtonElement>(
      "[data-ocid='ai-chat-open-btn']",
    );
    aiBtn?.click();
  };

  // Recent: merge notes + files by date, take top 5
  const recentItems: RecentItem[] = [
    ...notes.map((n): RecentItem => ({ kind: "note", note: n })),
    ...files.map((f): RecentItem => ({ kind: "file", file: f })),
  ]
    .sort((a, b) => {
      const ta = a.kind === "note" ? a.note.updatedAt : a.file.uploadedAt;
      const tb = b.kind === "note" ? b.note.updatedAt : b.file.uploadedAt;
      return Number(tb - ta);
    })
    .slice(0, 5);

  // Favorites
  const favoriteNotes = notes.filter((n) => n.isFavorite);
  const favoriteFiles = files.filter((f) => f.isFavorite);
  const allFavorites: Array<
    { kind: "note"; data: NotePublic } | { kind: "file"; data: FilePublic }
  > = [
    ...favoriteNotes.map((n) => ({ kind: "note" as const, data: n })),
    ...favoriteFiles.map((f) => ({ kind: "file" as const, data: f })),
  ];

  const recentActivityCount = activity.filter(
    (a) => Date.now() - Number(a.timestamp / 1_000_000n) < 86400000,
  ).length;

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <SectionErrorBoundary
      fallback={
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
          <div
            className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4"
            style={{ boxShadow: "0 0 32px oklch(var(--primary)/0.15)" }}
          >
            <Shield className="w-8 h-8 text-primary" />
          </div>
          <h2 className="font-display text-xl font-bold text-foreground mb-2">
            RPS Digital Vault
          </h2>
          <p className="text-muted-foreground text-sm max-w-sm mb-6">
            Your vault is ready. The backend is warming up — notes and files
            will appear shortly.
          </p>
          <WelcomeScreen
            onOpenAI={() => {
              const aiBtn = document.querySelector<HTMLButtonElement>(
                "[data-ocid='ai-chat-open-btn']",
              );
              aiBtn?.click();
            }}
          />
        </div>
      }
    >
      <div className="p-4 md:p-6 space-y-6 max-w-7xl mx-auto">
        {/* First-visit welcome screen */}
        {isFirstVisit && <WelcomeScreen onOpenAI={openAIChat} />}

        {/* Main dashboard — hidden on first visit */}
        {!isFirstVisit && (
          <>
            {/* Welcome header */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="flex items-start justify-between gap-4 flex-wrap"
            >
              <div>
                <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground tracking-tight">
                  {greeting},{" "}
                  <span
                    className="text-primary"
                    style={{
                      textShadow: "0 0 24px oklch(var(--primary)/0.35)",
                    }}
                  >
                    Scholar
                  </span>
                </h1>
                <p className="text-muted-foreground text-sm mt-1">
                  Your vault is secure and ready. Here's what's happening.
                </p>
              </div>
              <div className="flex gap-2">
                <Link to="/vault/notes" search={{ filter: "", noteId: "" }}>
                  <Button
                    size="sm"
                    variant="outline"
                    className="gap-1.5 text-xs hover:border-primary/40 hover:text-primary hover:bg-primary/5 transition-smooth"
                    data-ocid="dashboard-add-note-btn"
                  >
                    <Plus className="w-3.5 h-3.5" /> New Note
                  </Button>
                </Link>
                <Link to="/vault/files" search={{}}>
                  <Button
                    size="sm"
                    className="gap-1.5 text-xs bg-accent hover:bg-accent/90 text-accent-foreground btn-glow"
                    data-ocid="dashboard-upload-btn"
                  >
                    <Upload className="w-3.5 h-3.5" /> Upload
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Recent Activity Widget — compact horizontal scrollable chips */}
            <SectionErrorBoundary>
              <RecentActivityWidget />
            </SectionErrorBoundary>

            {/* Storage bar + stat cards */}
            <SectionErrorBoundary>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {storageLoading ? (
                  <div className="col-span-full h-20">
                    <Skeleton className="h-full w-full rounded-xl" />
                  </div>
                ) : (
                  <StorageBar
                    used={storage?.used ?? BigInt(0)}
                    total={storage?.total ?? BigInt(1073741824)}
                  />
                )}

                {loading ? (
                  (["s1", "s2", "s3", "s4"] as const).map((k) => (
                    <Skeleton key={k} className="h-20 rounded-xl" />
                  ))
                ) : (
                  <>
                    <StatCard
                      icon={<FileText className="w-5 h-5 text-accent" />}
                      label="Total Notes"
                      value={notes.length}
                      delay={0.1}
                      accentColor="accent"
                    />
                    <StatCard
                      icon={<Files className="w-5 h-5 text-primary" />}
                      label="Total Files"
                      value={files.length}
                      delay={0.15}
                      accentColor="primary"
                    />
                    <StatCard
                      icon={<TrendingUp className="w-5 h-5 text-chart-3" />}
                      label="Active Today"
                      value={recentActivityCount}
                      delay={0.2}
                      accentColor="chart-3"
                    />
                    <StatCard
                      icon={<Star className="w-5 h-5 text-chart-5" />}
                      label="Favorites"
                      value={allFavorites.length}
                      delay={0.25}
                      accentColor="chart-5"
                    />
                  </>
                )}
              </div>
            </SectionErrorBoundary>

            {/* Main grid: recent + activity */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* Recently Added */}
              <SectionErrorBoundary>
                <motion.section
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.4, ease: "easeOut" }}
                  className="lg:col-span-2 card-glass rounded-xl p-5"
                  data-ocid="dashboard-recent-section"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-md bg-accent/10 border border-accent/20 flex items-center justify-center">
                        <Clock className="w-3.5 h-3.5 text-accent" />
                      </div>
                      <h2 className="font-display font-semibold text-foreground text-sm">
                        Recently Added
                      </h2>
                    </div>
                    <Link to="/vault/search" search={{ q: "" }}>
                      <span className="text-xs text-accent hover:text-primary transition-smooth flex items-center gap-1">
                        View all <ArrowRight className="w-3 h-3" />
                      </span>
                    </Link>
                  </div>

                  {loading ? (
                    <div className="space-y-2">
                      {(["r1", "r2", "r3", "r4"] as const).map((k) => (
                        <Skeleton key={k} className="h-14 w-full rounded-lg" />
                      ))}
                    </div>
                  ) : recentItems.length === 0 ? (
                    <EmptyState
                      icon={<Clock className="w-5 h-5 text-muted-foreground" />}
                      title="Nothing yet"
                      hint="Upload a file or create a note to see recent activity here."
                      toNotes={false}
                      toLabel="Upload file"
                    />
                  ) : (
                    <div className="space-y-2">
                      {recentItems.map((item, i) => (
                        <RecentCard
                          key={
                            item.kind === "note" ? item.note.id : item.file.id
                          }
                          item={item}
                          delay={0.25 + i * 0.07}
                        />
                      ))}
                    </div>
                  )}
                </motion.section>
              </SectionErrorBoundary>

              {/* Activity Feed */}
              <SectionErrorBoundary>
                <motion.section
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.4, ease: "easeOut" }}
                  className="card-glass rounded-xl p-5 flex flex-col"
                  data-ocid="dashboard-activity-section"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center">
                        <Activity className="w-3.5 h-3.5 text-primary" />
                      </div>
                      <h2 className="font-display font-semibold text-foreground text-sm">
                        Activity
                      </h2>
                    </div>
                    <Link to="/vault/activity" search={{}}>
                      <span className="text-xs text-accent hover:text-primary transition-smooth flex items-center gap-1">
                        Full log <ArrowRight className="w-3 h-3" />
                      </span>
                    </Link>
                  </div>

                  {activityLoading ? (
                    <div className="space-y-3 flex-1">
                      {(["ac1", "ac2", "ac3", "ac4", "ac5"] as const).map(
                        (k) => (
                          <Skeleton
                            key={k}
                            className="h-10 w-full rounded-lg"
                          />
                        ),
                      )}
                    </div>
                  ) : activity.length === 0 ? (
                    <EmptyState
                      icon={
                        <Activity className="w-5 h-5 text-muted-foreground" />
                      }
                      title="No activity yet"
                      hint="Your actions will appear here as you use the vault."
                      toNotes={true}
                      toLabel="Create a note"
                    />
                  ) : (
                    <div className="flex-1 overflow-y-auto max-h-72 pr-1">
                      {activity.slice(0, 10).map((entry, i) => (
                        <ActivityRow
                          key={entry.id}
                          entry={entry}
                          delay={0.35 + i * 0.05}
                        />
                      ))}
                    </div>
                  )}
                </motion.section>
              </SectionErrorBoundary>
            </div>

            {/* Favorites */}
            <SectionErrorBoundary>
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.4, ease: "easeOut" }}
                className="card-glass rounded-xl p-5"
                data-ocid="dashboard-favorites-section"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-md bg-accent/10 border border-accent/20 flex items-center justify-center">
                      <Star className="w-3.5 h-3.5 text-accent fill-accent" />
                    </div>
                    <h2 className="font-display font-semibold text-foreground text-sm">
                      Favorites
                    </h2>
                    {allFavorites.length > 0 && (
                      <Badge
                        variant="secondary"
                        className="text-[10px] ml-1 badge-glow"
                      >
                        {allFavorites.length}
                      </Badge>
                    )}
                  </div>
                </div>

                {loading ? (
                  <div className="flex flex-wrap gap-2">
                    {(["f1", "f2", "f3"] as const).map((k) => (
                      <Skeleton key={k} className="h-9 w-40 rounded-lg" />
                    ))}
                  </div>
                ) : allFavorites.length === 0 ? (
                  <div
                    className="flex items-center gap-3 py-4 text-muted-foreground"
                    data-ocid="dashboard-favorites-empty"
                  >
                    <Star className="w-4 h-4 shrink-0 opacity-40" />
                    <span className="text-xs">
                      Star a note or file to pin it here for quick access.
                    </span>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {allFavorites.map((item, i) => (
                      <FavoriteChip
                        key={
                          item.kind === "note"
                            ? item.data.id
                            : (item.data as FilePublic).id
                        }
                        item={item}
                        delay={0.45 + i * 0.06}
                      />
                    ))}
                  </div>
                )}
              </motion.section>
            </SectionErrorBoundary>

            {/* Daily Goal Widget */}
            <SectionErrorBoundary>
              <DailyGoalWidget />
            </SectionErrorBoundary>

            {/* Subtle bottom padding */}
            <div className="h-4" />
          </>
        )}
      </div>
    </SectionErrorBoundary>
  );
}
