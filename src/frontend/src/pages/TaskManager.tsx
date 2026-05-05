import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { Plus, Trash2 } from "lucide-react";
import { Component, type ReactNode, useState } from "react";
import type { Task } from "../backend.d";
import {
  useAddTask,
  useDeleteTask,
  useTasks,
  useToggleTaskComplete,
} from "../hooks/useStudy";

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

const PRIORITY_COLORS: Record<string, string> = {
  high: "bg-destructive/15 text-destructive border-destructive/25",
  medium: "bg-yellow-500/15 text-yellow-600 border-yellow-500/25",
  low: "bg-primary/15 text-primary border-primary/25",
};

function formatDue(ts: bigint): string {
  try {
    if (ts === BigInt(0)) return "";
    return new Date(Number(ts)).toLocaleDateString(undefined, {
      dateStyle: "medium",
    });
  } catch {
    return "";
  }
}

function isOverdue(ts: bigint, isCompleted: boolean): boolean {
  if (isCompleted || ts === BigInt(0)) return false;
  return Number(ts) < Date.now();
}

function AddTaskModal({
  open,
  onClose,
}: { open: boolean; onClose: () => void }) {
  const addTask = useAddTask();
  const [form, setForm] = useState({
    title: "",
    description: "",
    dueDate: "",
    priority: "medium",
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title.trim()) return;
    const dueTs = form.dueDate ? new Date(form.dueDate).getTime() : 0;
    addTask.mutate(
      {
        title: form.title.trim(),
        description: form.description.trim(),
        dueDate: dueTs,
        priority: form.priority,
      },
      {
        onSuccess: () => {
          setForm({
            title: "",
            description: "",
            dueDate: "",
            priority: "medium",
          });
          onClose();
        },
      },
    );
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-md" data-ocid="task-manager.dialog">
        <DialogHeader>
          <DialogTitle>Add Task</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          <div className="space-y-1.5">
            <Label htmlFor="tm-title">Task</Label>
            <Input
              id="tm-title"
              data-ocid="task-manager.input"
              placeholder="What needs to be done?"
              value={form.title}
              onChange={(e) =>
                setForm((f) => ({ ...f, title: e.target.value }))
              }
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="tm-desc">Notes (optional)</Label>
            <Textarea
              id="tm-desc"
              placeholder="Additional details…"
              value={form.description}
              onChange={(e) =>
                setForm((f) => ({ ...f, description: e.target.value }))
              }
              rows={2}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="tm-due">Due Date</Label>
              <Input
                id="tm-due"
                type="date"
                value={form.dueDate}
                onChange={(e) =>
                  setForm((f) => ({ ...f, dueDate: e.target.value }))
                }
              />
            </div>
            <div className="space-y-1.5">
              <Label>Priority</Label>
              <Select
                value={form.priority}
                onValueChange={(v) => setForm((f) => ({ ...f, priority: v }))}
              >
                <SelectTrigger data-ocid="task-manager.select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex gap-2 justify-end pt-1">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              data-ocid="task-manager.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={addTask.isPending}
              data-ocid="task-manager.submit_button"
            >
              {addTask.isPending ? "Adding…" : "Add Task"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function TaskRow({ task, index }: { task: Task; index: number }) {
  const toggle = useToggleTaskComplete();
  const del = useDeleteTask();
  const overdue = isOverdue(task.dueDate, task.isCompleted);
  const due = formatDue(task.dueDate);

  return (
    <Card
      data-ocid={`task-manager.item.${index}`}
      className={cn(
        "transition-smooth",
        overdue &&
          !task.isCompleted &&
          "border-destructive/40 bg-destructive/5",
      )}
    >
      <CardContent className="py-3 px-4 flex items-start gap-3">
        <Checkbox
          data-ocid={`task-manager.checkbox.${index}`}
          checked={task.isCompleted}
          onCheckedChange={() => toggle.mutate(task.id)}
          disabled={toggle.isPending}
          className="mt-0.5 shrink-0"
          aria-label={task.isCompleted ? "Mark incomplete" : "Mark complete"}
        />
        <div className="flex-1 min-w-0">
          <p
            className={cn(
              "text-sm font-medium leading-snug",
              task.isCompleted && "line-through text-muted-foreground",
            )}
          >
            {task.title}
          </p>
          <div className="flex flex-wrap items-center gap-2 mt-1">
            <Badge
              className={cn(
                "text-[10px] px-1.5 py-0 border",
                PRIORITY_COLORS[task.priority] ?? PRIORITY_COLORS.medium,
              )}
            >
              {task.priority}
            </Badge>
            {due && (
              <span
                className={cn(
                  "text-xs",
                  overdue && !task.isCompleted
                    ? "text-destructive font-medium"
                    : "text-muted-foreground",
                )}
              >
                {overdue && !task.isCompleted ? "⚠ " : ""}
                {due}
              </span>
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={() => del.mutate(task.id)}
          disabled={del.isPending}
          data-ocid={`task-manager.delete_button.${index}`}
          className="shrink-0 text-muted-foreground/50 hover:text-destructive transition-colors"
          aria-label="Delete task"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </CardContent>
    </Card>
  );
}

function TaskManagerContent() {
  const { data: tasks = [], isLoading } = useTasks();
  const addTask = useAddTask();
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const [quickAdd, setQuickAdd] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  function handleQuickAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!quickAdd.trim()) return;
    addTask.mutate(
      {
        title: quickAdd.trim(),
        description: "",
        dueDate: 0,
        priority: "medium",
      },
      { onSuccess: () => setQuickAdd("") },
    );
  }

  const filtered = tasks.filter((t) =>
    filter === "all"
      ? true
      : filter === "active"
        ? !t.isCompleted
        : t.isCompleted,
  );

  if (isLoading)
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-14 w-full" />
        ))}
      </div>
    );

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            Task Manager
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Stay on top of your study tasks
          </p>
        </div>
        <Button
          variant="outline"
          onClick={() => setModalOpen(true)}
          data-ocid="task-manager.open_modal_button"
        >
          <Plus className="w-4 h-4 mr-2" />
          Detailed Add
        </Button>
      </div>

      {/* Quick add */}
      <form onSubmit={handleQuickAdd} className="flex gap-2 mb-5">
        <Input
          data-ocid="task-manager.search_input"
          placeholder="Quick add — type task and press Enter…"
          value={quickAdd}
          onChange={(e) => setQuickAdd(e.target.value)}
          className="flex-1"
        />
        <Button
          type="submit"
          disabled={addTask.isPending}
          data-ocid="task-manager.primary_button"
        >
          <Plus className="w-4 h-4" />
        </Button>
      </form>

      <Tabs
        value={filter}
        onValueChange={(v) => setFilter(v as typeof filter)}
        className="mb-4"
      >
        <TabsList>
          <TabsTrigger value="all" data-ocid="task-manager.tab.all">
            All ({tasks.length})
          </TabsTrigger>
          <TabsTrigger value="active" data-ocid="task-manager.tab.active">
            Active ({tasks.filter((t) => !t.isCompleted).length})
          </TabsTrigger>
          <TabsTrigger value="completed" data-ocid="task-manager.tab.completed">
            Completed ({tasks.filter((t) => t.isCompleted).length})
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {filtered.length === 0 ? (
        <div
          data-ocid="task-manager.empty_state"
          className="text-center py-10 text-muted-foreground text-sm border border-dashed border-border rounded-lg"
        >
          {filter === "completed"
            ? "No completed tasks yet."
            : "No tasks here. Add one above!"}
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((t, i) => (
            <TaskRow key={t.id.toString()} task={t} index={i + 1} />
          ))}
        </div>
      )}

      <AddTaskModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}

export default function TaskManagerPage() {
  return (
    <ErrorBoundary>
      <div className="p-6 max-w-3xl mx-auto">
        <TaskManagerContent />
      </div>
    </ErrorBoundary>
  );
}
