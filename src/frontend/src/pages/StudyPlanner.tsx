import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  CalendarDays,
  CheckCircle2,
  Circle,
  Clock,
  Plus,
  Trash2,
} from "lucide-react";
import { Component, type ReactNode, useState } from "react";
import type { StudySession } from "../backend.d";
import {
  useAddStudySession,
  useDeleteStudySession,
  useMarkSessionComplete,
  useStudySessions,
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

function formatScheduled(ts: bigint): string {
  try {
    return new Date(Number(ts)).toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    });
  } catch {
    return "—";
  }
}

interface SessionFormData {
  title: string;
  description: string;
  scheduledAt: string;
  durationMinutes: string;
}

function AddSessionModal({
  open,
  onClose,
}: { open: boolean; onClose: () => void }) {
  const addSession = useAddStudySession();
  const [form, setForm] = useState<SessionFormData>({
    title: "",
    description: "",
    scheduledAt: "",
    durationMinutes: "60",
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title.trim() || !form.scheduledAt) return;
    const ts = new Date(form.scheduledAt).getTime();
    addSession.mutate(
      {
        title: form.title.trim(),
        description: form.description.trim(),
        scheduledAt: ts,
        durationMinutes: Number(form.durationMinutes) || 60,
      },
      {
        onSuccess: () => {
          setForm({
            title: "",
            description: "",
            scheduledAt: "",
            durationMinutes: "60",
          });
          onClose();
        },
      },
    );
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-md" data-ocid="study-planner.dialog">
        <DialogHeader>
          <DialogTitle>Add Study Session</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          <div className="space-y-1.5">
            <Label htmlFor="sp-title">Title</Label>
            <Input
              id="sp-title"
              data-ocid="study-planner.input"
              placeholder="e.g. Math Chapter 5 Review"
              value={form.title}
              onChange={(e) =>
                setForm((f) => ({ ...f, title: e.target.value }))
              }
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="sp-desc">Description (optional)</Label>
            <Textarea
              id="sp-desc"
              placeholder="What will you study?"
              value={form.description}
              onChange={(e) =>
                setForm((f) => ({ ...f, description: e.target.value }))
              }
              rows={2}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="sp-date">Date & Time</Label>
              <Input
                id="sp-date"
                type="datetime-local"
                value={form.scheduledAt}
                onChange={(e) =>
                  setForm((f) => ({ ...f, scheduledAt: e.target.value }))
                }
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="sp-dur">Duration (min)</Label>
              <Input
                id="sp-dur"
                type="number"
                min={5}
                max={480}
                value={form.durationMinutes}
                onChange={(e) =>
                  setForm((f) => ({ ...f, durationMinutes: e.target.value }))
                }
              />
            </div>
          </div>
          <div className="flex gap-2 justify-end pt-1">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              data-ocid="study-planner.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={addSession.isPending}
              data-ocid="study-planner.submit_button"
            >
              {addSession.isPending ? "Adding…" : "Add Session"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function SessionCard({ session }: { session: StudySession }) {
  const markComplete = useMarkSessionComplete();
  const deleteSession = useDeleteStudySession();
  const isCompleted = session.isCompleted;

  return (
    <Card
      data-ocid={`study-planner.item.${session.id}`}
      className={`transition-smooth ${isCompleted ? "opacity-60" : ""}`}
    >
      <CardHeader className="pb-2 flex flex-row items-start gap-3">
        <button
          type="button"
          onClick={() => !isCompleted && markComplete.mutate(session.id)}
          disabled={isCompleted || markComplete.isPending}
          className="mt-0.5 shrink-0 text-muted-foreground hover:text-primary transition-colors disabled:cursor-default"
          aria-label={isCompleted ? "Completed" : "Mark complete"}
        >
          {isCompleted ? (
            <CheckCircle2 className="w-5 h-5 text-primary" />
          ) : (
            <Circle className="w-5 h-5" />
          )}
        </button>
        <div className="flex-1 min-w-0">
          <p
            className={`font-medium text-sm leading-snug ${isCompleted ? "line-through text-muted-foreground" : "text-foreground"}`}
          >
            {session.title}
          </p>
          {session.description && (
            <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
              {session.description}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={() => deleteSession.mutate(session.id)}
          disabled={deleteSession.isPending}
          data-ocid={`study-planner.delete_button.${session.id}`}
          className="shrink-0 text-muted-foreground/50 hover:text-destructive transition-colors"
          aria-label="Delete session"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </CardHeader>
      <CardContent className="pt-0 pl-11 flex flex-wrap gap-3">
        <span className="flex items-center gap-1 text-xs text-muted-foreground">
          <CalendarDays className="w-3 h-3" />
          {formatScheduled(session.scheduledAt)}
        </span>
        <span className="flex items-center gap-1 text-xs text-muted-foreground">
          <Clock className="w-3 h-3" />
          {session.durationMinutes.toString()} min
        </span>
        {isCompleted && (
          <Badge variant="secondary" className="text-[10px] py-0">
            Completed
          </Badge>
        )}
      </CardContent>
    </Card>
  );
}

function StudyPlannerContent() {
  const { data: sessions = [], isLoading } = useStudySessions();
  const [modalOpen, setModalOpen] = useState(false);

  const upcoming = sessions.filter((s) => !s.isCompleted);
  const completed = sessions.filter((s) => s.isCompleted);

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-20 w-full rounded-lg" />
        ))}
      </div>
    );
  }

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            Study Planner
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Schedule and track your study sessions
          </p>
        </div>
        <Button
          onClick={() => setModalOpen(true)}
          data-ocid="study-planner.open_modal_button"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Session
        </Button>
      </div>

      <div className="space-y-6">
        <section>
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            Upcoming ({upcoming.length})
          </h2>
          {upcoming.length === 0 ? (
            <div
              data-ocid="study-planner.empty_state"
              className="text-center py-10 text-muted-foreground text-sm border border-dashed border-border rounded-lg"
            >
              No upcoming sessions. Add one to get started!
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {upcoming.map((s) => (
                <SessionCard key={s.id.toString()} session={s} />
              ))}
            </div>
          )}
        </section>

        {completed.length > 0 && (
          <section>
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              Completed ({completed.length})
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {completed.map((s) => (
                <SessionCard key={s.id.toString()} session={s} />
              ))}
            </div>
          </section>
        )}
      </div>

      <AddSessionModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}

export default function StudyPlannerPage() {
  return (
    <ErrorBoundary>
      <div className="p-6 max-w-5xl mx-auto">
        <StudyPlannerContent />
      </div>
    </ErrorBoundary>
  );
}
