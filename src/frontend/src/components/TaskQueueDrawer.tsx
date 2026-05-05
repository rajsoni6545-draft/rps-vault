/**
 * TaskQueueDrawer — expandable drawer showing all background tasks.
 * A small icon in the bottom-right corner expands to show the full list.
 * Isolated in SectionErrorBoundary.
 */

import { SectionErrorBoundary } from "@/components/SectionErrorBoundary";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  type QueueTask,
  TaskQueueContext,
  useTaskQueueProvider,
} from "@/hooks/useTaskQueue";
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Loader2,
  RefreshCw,
  X,
} from "lucide-react";
import { useState } from "react";

/* ─── Status helpers ─────────────────────────────── */
function StatusIcon({ status }: { status: QueueTask["status"] }) {
  if (status === "pending")
    return <Clock className="w-3.5 h-3.5 text-muted-foreground shrink-0" />;
  if (status === "running")
    return (
      <Loader2 className="w-3.5 h-3.5 text-primary animate-spin shrink-0" />
    );
  if (status === "complete")
    return <CheckCircle2 className="w-3.5 h-3.5 text-green-500 shrink-0" />;
  return <AlertCircle className="w-3.5 h-3.5 text-destructive shrink-0" />;
}

function statusBadgeVariant(status: QueueTask["status"]) {
  if (status === "complete") return "default" as const;
  if (status === "failed") return "destructive" as const;
  return "secondary" as const;
}

/* ─── Task Row ─────────────────────────────────── */
function TaskRow({
  task,
  onCancel,
  onRetry,
  onRemove,
}: {
  task: QueueTask;
  onCancel: (id: string) => void;
  onRetry: (id: string) => void;
  onRemove: (id: string) => void;
}) {
  return (
    <div
      className="flex flex-col gap-1 px-3 py-2 rounded-md bg-muted/20 border border-border"
      data-ocid={`task.item.${task.id}`}
    >
      <div className="flex items-center gap-2 min-w-0">
        <StatusIcon status={task.status} />
        <span className="text-xs font-medium text-foreground truncate flex-1">
          {task.name}
        </span>
        <Badge
          variant={statusBadgeVariant(task.status)}
          className="text-[10px] shrink-0"
        >
          {task.status}
        </Badge>
        {task.cancellable && task.status === "running" && (
          <button
            type="button"
            onClick={() => onCancel(task.id)}
            className="text-muted-foreground hover:text-destructive transition-colors"
            aria-label="Cancel task"
            data-ocid={`task.cancel_button.${task.id}`}
          >
            <X className="w-3 h-3" />
          </button>
        )}
        {task.status === "failed" && (
          <button
            type="button"
            onClick={() => onRetry(task.id)}
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="Retry task"
            data-ocid={`task.retry_button.${task.id}`}
          >
            <RefreshCw className="w-3 h-3" />
          </button>
        )}
        {(task.status === "complete" || task.status === "failed") && (
          <button
            type="button"
            onClick={() => onRemove(task.id)}
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Dismiss task"
            data-ocid={`task.dismiss_button.${task.id}`}
          >
            <X className="w-3 h-3" />
          </button>
        )}
      </div>
      {(task.status === "running" || task.status === "pending") && (
        <div className="h-1 rounded-full bg-muted overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-300 rounded-full"
            style={{ width: `${task.progress}%` }}
          />
        </div>
      )}
      {task.status === "running" && (
        <span className="text-[10px] text-muted-foreground">
          {task.progress}%
        </span>
      )}
    </div>
  );
}

/* ─── Inner drawer (needs context) ────────────────── */
function TaskQueueInner() {
  const [expanded, setExpanded] = useState(false);

  // Access context directly inside provider
  const ctx = useTaskQueueProvider();
  const { tasks, cancelTask, removeTask, updateTask } = ctx;

  const runningCount = tasks.filter(
    (t) => t.status === "running" || t.status === "pending",
  ).length;
  const hasActive = runningCount > 0;

  if (tasks.length === 0) return null;

  return (
    <TaskQueueContext.Provider value={ctx}>
      <div
        className="fixed bottom-24 right-4 z-40 flex flex-col items-end gap-2"
        data-ocid="task-queue.panel"
      >
        {expanded && (
          <div className="w-72 rounded-xl border border-border bg-card shadow-lg flex flex-col">
            <div className="flex items-center justify-between px-3 py-2 border-b border-border">
              <span className="text-xs font-semibold text-foreground font-display">
                Background Tasks
              </span>
              <span className="text-xs text-muted-foreground">
                {tasks.length} total
              </span>
            </div>
            <ScrollArea className="max-h-72">
              <div className="flex flex-col gap-2 p-2">
                {tasks.map((task) => (
                  <TaskRow
                    key={task.id}
                    task={task}
                    onCancel={cancelTask}
                    onRetry={(id) =>
                      updateTask(id, { status: "running", progress: 0 })
                    }
                    onRemove={removeTask}
                  />
                ))}
              </div>
            </ScrollArea>
          </div>
        )}

        {/* Toggle button */}
        <Button
          size="sm"
          variant="outline"
          onClick={() => setExpanded((v) => !v)}
          className="rounded-full h-9 px-3 gap-1.5 border-border bg-card shadow-md"
          data-ocid="task-queue.toggle_button"
          aria-label="Toggle task queue"
        >
          {hasActive && (
            <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
          )}
          <span className="text-xs font-medium">
            {runningCount > 0
              ? `${runningCount} running`
              : `${tasks.length} tasks`}
          </span>
          {expanded ? (
            <ChevronDown className="w-3.5 h-3.5" />
          ) : (
            <ChevronUp className="w-3.5 h-3.5" />
          )}
        </Button>
      </div>
    </TaskQueueContext.Provider>
  );
}

export function TaskQueueDrawer() {
  return (
    <SectionErrorBoundary>
      <TaskQueueInner />
    </SectionErrorBoundary>
  );
}

/**
 * TaskQueueProvider — wrap your app or a section with this so all children
 * can call useTaskQueue() and have their tasks appear in TaskQueueDrawer.
 */
export function TaskQueueProvider({ children }: { children: React.ReactNode }) {
  const ctx = useTaskQueueProvider();
  return (
    <TaskQueueContext.Provider value={ctx}>
      {children}
    </TaskQueueContext.Provider>
  );
}
