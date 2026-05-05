import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ArrowUpFromLine,
  Clock,
  FileText,
  Pencil,
  Pin,
  RefreshCw,
  Share2,
  Star,
  Trash2,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useActivity } from "../hooks/useBackend";
import type { ActivityEntry } from "../types";

const PAGE_SIZE = 10;

// ─── Action metadata ──────────────────────────────────────────────────────────

interface ActionMeta {
  label: string;
  color: string;
  bgColor: string;
  Icon: React.ElementType;
}

function getActionMeta(action: string): ActionMeta {
  switch (action) {
    case "uploaded":
      return {
        label: "Uploaded",
        color: "text-primary",
        bgColor: "bg-primary/10 border-primary/20",
        Icon: ArrowUpFromLine,
      };
    case "created":
      return {
        label: "Created",
        color: "text-blue-400",
        bgColor: "bg-blue-400/10 border-blue-400/20",
        Icon: FileText,
      };
    case "edited":
      return {
        label: "Edited",
        color: "text-yellow-400",
        bgColor: "bg-yellow-400/10 border-yellow-400/20",
        Icon: Pencil,
      };
    case "deleted":
      return {
        label: "Deleted",
        color: "text-destructive",
        bgColor: "bg-destructive/10 border-destructive/20",
        Icon: Trash2,
      };
    case "pinned":
      return {
        label: "Pinned",
        color: "text-orange-400",
        bgColor: "bg-orange-400/10 border-orange-400/20",
        Icon: Pin,
      };
    case "favorited":
      return {
        label: "Favorited",
        color: "text-amber-400",
        bgColor: "bg-amber-400/10 border-amber-400/20",
        Icon: Star,
      };
    case "shared":
      return {
        label: "Shared",
        color: "text-blue-400",
        bgColor: "bg-blue-400/10 border-blue-400/20",
        Icon: Share2,
      };
    case "restored":
      return {
        label: "Restored",
        color: "text-purple-400",
        bgColor: "bg-purple-400/10 border-purple-400/20",
        Icon: RefreshCw,
      };
    default:
      return {
        label: action.charAt(0).toUpperCase() + action.slice(1),
        color: "text-muted-foreground",
        bgColor: "bg-muted border-border",
        Icon: Clock,
      };
  }
}

function formatRelativeTime(ts: bigint): string {
  const diff = Date.now() - Number(ts / 1_000_000n);
  const secs = Math.floor(diff / 1000);
  if (secs < 60) return "Just now";
  const mins = Math.floor(secs / 60);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days}d ago`;
  return new Date(Number(ts / 1_000_000n)).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

function formatFullDate(ts: bigint): string {
  return new Date(Number(ts / 1_000_000n)).toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// ─── Single activity row ──────────────────────────────────────────────────────

function ActivityRow({
  entry,
  index,
}: { entry: ActivityEntry; index: number }) {
  const meta = getActionMeta(entry.action);
  const { Icon } = meta;

  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.2, delay: index * 0.04 }}
      className="flex items-start gap-4 py-4 border-b border-border last:border-0 group"
      data-ocid="activity-row"
    >
      {/* Icon bubble */}
      <div
        className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${meta.bgColor}`}
      >
        <Icon className={`w-4 h-4 ${meta.color}`} />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge
            variant="outline"
            className={`text-[10px] px-1.5 py-0 h-4 border font-medium ${meta.bgColor} ${meta.color}`}
          >
            {meta.label}
          </Badge>
        </div>
        <p className="text-sm text-foreground mt-1 leading-snug break-words">
          {entry.targetName}
        </p>
      </div>

      {/* Time */}
      <div className="shrink-0 text-right">
        <span
          className="text-xs text-muted-foreground"
          title={formatFullDate(entry.timestamp)}
        >
          {formatRelativeTime(entry.timestamp)}
        </span>
      </div>
    </motion.div>
  );
}

// ─── Skeleton rows ────────────────────────────────────────────────────────────

const SKELETON_KEYS = ["sk1", "sk2", "sk3", "sk4", "sk5", "sk6"] as const;

function ActivitySkeleton() {
  return (
    <div className="space-y-0">
      {SKELETON_KEYS.map((key) => (
        <div
          key={key}
          className="flex items-start gap-4 py-4 border-b border-border last:border-0"
        >
          <Skeleton className="w-9 h-9 rounded-xl shrink-0" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-3 w-16 rounded" />
            <Skeleton className="h-4 w-48 rounded" />
          </div>
          <Skeleton className="h-3 w-12 rounded shrink-0" />
        </div>
      ))}
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────

const ACTION_FILTERS = [
  { key: "all", label: "All" },
  { key: "uploaded", label: "Uploads" },
  { key: "created", label: "Created" },
  { key: "edited", label: "Edits" },
  { key: "deleted", label: "Deleted" },
] as const;

type ActionFilter = (typeof ACTION_FILTERS)[number]["key"];

export default function ActivityPage() {
  const { data: entries = [], isLoading, refetch, isFetching } = useActivity();
  const [filter, setFilter] = useState<ActionFilter>("all");
  const [page, setPage] = useState(1);

  const filtered =
    filter === "all" ? entries : entries.filter((e) => e.action === filter);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleFilterChange = (f: ActionFilter) => {
    setFilter(f);
    setPage(1);
  };

  return (
    <div className="flex flex-col gap-0 min-h-full">
      {/* Page header */}
      <div className="sticky top-0 z-10 bg-card border-b border-border px-6 py-4">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">
              Activity
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              {isLoading
                ? "Loading…"
                : `${filtered.length} event${filtered.length !== 1 ? "s" : ""}`}
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => refetch()}
            disabled={isFetching}
            className="gap-1.5 text-muted-foreground hover:text-foreground"
            data-ocid="activity-refresh-btn"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${isFetching ? "animate-spin" : ""}`}
            />
            Refresh
          </Button>
        </div>

        {/* Filters */}
        <div
          className="flex items-center gap-1.5 mt-4 flex-wrap"
          data-ocid="activity-filter-tabs"
        >
          {ACTION_FILTERS.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              onClick={() => handleFilterChange(key)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-smooth ${
                filter === key
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/70 hover:text-foreground"
              }`}
              data-ocid={`activity-filter-${key}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-6 py-5 max-w-2xl w-full mx-auto">
        {isLoading ? (
          <ActivitySkeleton />
        ) : paginated.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center gap-4 py-24 text-center"
            data-ocid="activity-empty-state"
          >
            <div className="w-14 h-14 rounded-2xl bg-muted/50 border border-border flex items-center justify-center">
              <Clock className="w-6 h-6 text-muted-foreground" />
            </div>
            <div>
              <p className="font-semibold text-foreground text-sm">
                No activity yet
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {filter !== "all"
                  ? "Try clearing the filter to see all events"
                  : "Actions on notes and files will appear here"}
              </p>
            </div>
          </motion.div>
        ) : (
          <AnimatePresence mode="popLayout">
            <div className="bg-card rounded-xl border border-border divide-y divide-transparent px-4">
              {paginated.map((entry, i) => (
                <ActivityRow key={entry.id} entry={entry} index={i} />
              ))}
            </div>
          </AnimatePresence>
        )}

        {/* Pagination */}
        {totalPages > 1 && !isLoading && (
          <div
            className="flex items-center justify-between mt-6 pt-4 border-t border-border"
            data-ocid="activity-pagination"
          >
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              data-ocid="activity-prev-btn"
            >
              Previous
            </Button>
            <span className="text-xs text-muted-foreground">
              Page {page} of {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              data-ocid="activity-next-btn"
            >
              Next
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
