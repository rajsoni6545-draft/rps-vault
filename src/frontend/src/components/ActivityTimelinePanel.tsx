/**
 * ActivityTimelinePanel — Visual timeline of all vault events.
 * Groups events by day, filterable by event type, clickable items.
 * Wrapped in SectionErrorBoundary — failure does not affect vault.
 */

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Activity,
  BookOpen,
  BrainCircuit,
  Download,
  FileUp,
  NotebookPen,
  RotateCcw,
  Settings,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import {
  type TimelineEvent,
  type TimelineEventType,
  useActivityTimeline,
} from "../hooks/useActivityTimeline";
import { SectionErrorBoundary } from "./SectionErrorBoundary";

interface Props {
  onClose: () => void;
  onNavigate?: (itemId: string, eventType: TimelineEventType) => void;
}

const EVENT_ICONS: Record<TimelineEventType, React.ReactNode> = {
  file_uploaded: <FileUp className="w-3.5 h-3.5" />,
  note_created: <NotebookPen className="w-3.5 h-3.5" />,
  revision_started: <BookOpen className="w-3.5 h-3.5" />,
  quiz_taken: <BrainCircuit className="w-3.5 h-3.5" />,
  settings_changed: <Settings className="w-3.5 h-3.5" />,
  item_deleted: <Trash2 className="w-3.5 h-3.5" />,
  item_restored: <RotateCcw className="w-3.5 h-3.5" />,
  note_edited: <NotebookPen className="w-3.5 h-3.5" />,
  file_downloaded: <Download className="w-3.5 h-3.5" />,
  subject_assigned: <Tag className="w-3.5 h-3.5" />,
};

const EVENT_COLORS: Record<TimelineEventType, string> = {
  file_uploaded: "bg-blue-500/20 text-blue-400",
  note_created: "bg-green-500/20 text-green-400",
  revision_started: "bg-purple-500/20 text-purple-400",
  quiz_taken: "bg-yellow-500/20 text-yellow-400",
  settings_changed: "bg-gray-500/20 text-gray-400",
  item_deleted: "bg-red-500/20 text-red-400",
  item_restored: "bg-teal-500/20 text-teal-400",
  note_edited: "bg-emerald-500/20 text-emerald-400",
  file_downloaded: "bg-cyan-500/20 text-cyan-400",
  subject_assigned: "bg-orange-500/20 text-orange-400",
};

function formatTime(ts: number): string {
  return new Date(ts).toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getDayLabel(ts: number): string {
  const d = new Date(ts);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  if (d.toDateString() === today.toDateString()) return "Today";
  if (d.toDateString() === yesterday.toDateString()) return "Yesterday";
  return d.toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

function groupEventsByDay(
  events: TimelineEvent[],
): Array<{ day: string; ts: number; events: TimelineEvent[] }> {
  const map = new Map<string, { ts: number; events: TimelineEvent[] }>();
  for (const e of events) {
    const label = getDayLabel(e.timestamp);
    const existing = map.get(label);
    if (existing) {
      existing.events.push(e);
    } else {
      map.set(label, { ts: e.timestamp, events: [e] });
    }
  }
  return [...map.entries()].map(([day, val]) => ({ day, ...val }));
}

const ALL_TYPES: TimelineEventType[] = [
  "file_uploaded",
  "note_created",
  "revision_started",
  "quiz_taken",
  "settings_changed",
  "item_deleted",
  "item_restored",
  "note_edited",
  "file_downloaded",
  "subject_assigned",
];

const TYPE_LABELS: Record<TimelineEventType, string> = {
  file_uploaded: "File Uploaded",
  note_created: "Note Created",
  revision_started: "Revision",
  quiz_taken: "Quiz",
  settings_changed: "Settings",
  item_deleted: "Deleted",
  item_restored: "Restored",
  note_edited: "Note Edited",
  file_downloaded: "Downloaded",
  subject_assigned: "Subject",
};

function ActivityTimelineContent({ onClose, onNavigate }: Props) {
  const { events, allEvents, filterByType, currentFilter, clearTimeline } =
    useActivityTimeline();

  const grouped = groupEventsByDay(events);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      data-ocid="timeline.dialog"
    >
      <div className="w-full max-w-lg bg-card border border-border rounded-xl shadow-2xl flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-primary" />
            <h2 className="font-semibold text-foreground">Activity Timeline</h2>
            <Badge variant="secondary">{allEvents.length}</Badge>
          </div>
          <div className="flex gap-2">
            {allEvents.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                className="text-xs text-muted-foreground"
                onClick={clearTimeline}
                data-ocid="timeline.clear_button"
              >
                Clear
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              data-ocid="timeline.close_button"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Filter */}
        <div className="px-4 py-2.5 border-b border-border/50">
          <Select
            value={currentFilter}
            onValueChange={(v) => filterByType(v as TimelineEventType | "all")}
          >
            <SelectTrigger
              className="h-8 text-xs"
              data-ocid="timeline.filter.select"
            >
              <SelectValue placeholder="Filter by type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All events</SelectItem>
              {ALL_TYPES.map((t) => (
                <SelectItem key={t} value={t}>
                  {TYPE_LABELS[t]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Timeline */}
        <ScrollArea className="flex-1 px-4 py-3">
          {events.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-12 gap-3 text-center"
              data-ocid="timeline.empty_state"
            >
              <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                <Activity className="w-5 h-5 text-muted-foreground" />
              </div>
              <p className="text-sm font-medium text-foreground">
                No activity yet
              </p>
              <p className="text-xs text-muted-foreground max-w-xs">
                Your vault activity will appear here as you upload files, create
                notes, and take quizzes.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {grouped.map((group) => (
                <div key={group.day}>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                    {group.day}
                  </p>
                  <div className="space-y-1.5 relative">
                    {/* vertical line */}
                    <div className="absolute left-3.5 top-0 bottom-0 w-px bg-border/50" />
                    {group.events.map((event, idx) => (
                      <button
                        key={event.id}
                        type="button"
                        className="w-full flex items-start gap-3 text-left pl-0 rounded-md hover:bg-muted/40 transition-colors p-1.5"
                        onClick={() =>
                          event.itemId && onNavigate?.(event.itemId, event.type)
                        }
                        data-ocid={`timeline.item.${idx + 1}`}
                      >
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${EVENT_COLORS[event.type]}`}
                        >
                          {EVENT_ICONS[event.type]}
                        </div>
                        <div className="flex-1 min-w-0 pt-0.5">
                          <p className="text-xs text-foreground leading-snug">
                            {event.label}
                          </p>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {formatTime(event.timestamp)}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </div>
    </div>
  );
}

export function ActivityTimelinePanel(props: Props) {
  return (
    <SectionErrorBoundary>
      <ActivityTimelineContent {...props} />
    </SectionErrorBoundary>
  );
}
