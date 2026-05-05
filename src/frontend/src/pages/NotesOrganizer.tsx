import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { useNavigate } from "@tanstack/react-router";
import {
  Bookmark,
  BookmarkCheck,
  FileText,
  PlusCircle,
  Tag,
} from "lucide-react";
import { Component, type ReactNode, useMemo, useState } from "react";
import { toast } from "sonner";
import { useNotes } from "../hooks/useBackend";
import {
  useAddBookmark,
  useBookmarks,
  useRemoveBookmark,
} from "../hooks/useStudy";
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

function formatDate(ts: bigint): string {
  try {
    return new Date(Number(ts)).toLocaleDateString(undefined, {
      dateStyle: "medium",
    });
  } catch {
    return "—";
  }
}

function NotePreviewModal({
  note,
  onClose,
}: { note: NotePublic; onClose: () => void }) {
  const navigate = useNavigate();
  return (
    <Dialog open onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-lg" data-ocid="notes-organizer.dialog">
        <DialogHeader>
          <DialogTitle className="line-clamp-2">{note.title}</DialogTitle>
        </DialogHeader>
        <div className="space-y-3 pt-1">
          <div className="flex flex-wrap gap-1.5">
            {note.tags.map((t) => (
              <Badge key={t} variant="secondary" className="text-xs">
                {t}
              </Badge>
            ))}
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-10 whitespace-pre-wrap">
            {note.content || "No content."}
          </p>
          <div className="flex gap-2 justify-end pt-2">
            <Button
              variant="outline"
              onClick={onClose}
              data-ocid="notes-organizer.close_button"
            >
              Close
            </Button>
            <Button
              onClick={() => {
                navigate({
                  to: "/vault/notes",
                  search: { noteId: note.id, filter: "" },
                });
                onClose();
              }}
              data-ocid="notes-organizer.primary_button"
            >
              Open in Notes
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ── Bookmark toggle button ────────────────────────────────────────────────────

function BookmarkToggle({
  noteId,
  bookmarkedSet,
  bookmarkIdMap,
}: {
  noteId: string;
  bookmarkedSet: Set<string>;
  bookmarkIdMap: Map<string, bigint>;
}) {
  const addBookmark = useAddBookmark();
  const removeBookmark = useRemoveBookmark();
  const isBookmarked = bookmarkedSet.has(noteId);
  const [pending, setPending] = useState(false);

  async function handleToggle(e: React.MouseEvent) {
    e.stopPropagation();
    if (pending) return;
    setPending(true);
    try {
      if (isBookmarked) {
        const bmId = bookmarkIdMap.get(noteId);
        if (bmId !== undefined) {
          await removeBookmark.mutateAsync(bmId);
          toast.success("Bookmark removed");
        }
      } else {
        await addBookmark.mutateAsync({
          targetId: BigInt(noteId),
          targetType: "note",
          bookmarkLabel: "",
        });
        toast.success("Note bookmarked for Quick Revision!");
      }
    } catch {
      toast.error("Could not update bookmark. Try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={pending}
      aria-label={isBookmarked ? "Remove bookmark" : "Bookmark this note"}
      data-ocid={`notes-organizer.bookmark_toggle.${noteId}`}
      className={cn(
        "p-1.5 rounded-md transition-colors shrink-0",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        isBookmarked
          ? "text-primary hover:text-primary/70"
          : "text-muted-foreground hover:text-primary",
        pending && "opacity-50 cursor-not-allowed",
      )}
      title={isBookmarked ? "Remove bookmark" : "Bookmark for Quick Revision"}
    >
      {isBookmarked ? (
        <BookmarkCheck className="w-4 h-4" />
      ) : (
        <Bookmark className="w-4 h-4" />
      )}
    </button>
  );
}

function NoteCard({
  note,
  index,
  onClick,
  bookmarkedSet,
  bookmarkIdMap,
}: {
  note: NotePublic;
  index: number;
  onClick: () => void;
  bookmarkedSet: Set<string>;
  bookmarkIdMap: Map<string, bigint>;
}) {
  return (
    <Card
      data-ocid={`notes-organizer.item.${index}`}
      className="cursor-pointer hover:border-primary/40 transition-smooth group"
      onClick={onClick}
    >
      <CardHeader className="pb-2">
        <div className="flex items-start gap-2">
          <FileText className="w-4 h-4 shrink-0 mt-0.5 text-muted-foreground group-hover:text-primary transition-colors" />
          <p className="font-medium text-sm line-clamp-2 leading-snug group-hover:text-primary transition-colors flex-1 min-w-0">
            {note.title}
          </p>
          {/* Bookmark toggle — stop propagation so card click isn't triggered */}
          <BookmarkToggle
            noteId={note.id}
            bookmarkedSet={bookmarkedSet}
            bookmarkIdMap={bookmarkIdMap}
          />
        </div>
      </CardHeader>
      <CardContent className="pt-0 space-y-2.5">
        {note.content && (
          <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
            {note.content}
          </p>
        )}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex flex-wrap gap-1">
            {note.tags.slice(0, 3).map((t) => (
              <Badge
                key={t}
                variant="outline"
                className="text-[10px] py-0 px-1.5"
              >
                {t}
              </Badge>
            ))}
            {note.tags.length > 3 && (
              <Badge variant="outline" className="text-[10px] py-0 px-1.5">
                +{note.tags.length - 3}
              </Badge>
            )}
          </div>
          <span className="text-[10px] text-muted-foreground/60 shrink-0">
            {formatDate(note.createdAt)}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

type SortKey = "newest" | "oldest" | "az";

function NotesOrganizerContent() {
  const { data: notes = [], isLoading: notesLoading } = useNotes();
  const { data: bookmarks = [], isLoading: bmLoading } = useBookmarks();
  const [activeTag, setActiveTag] = useState("all");
  const [sort, setSort] = useState<SortKey>("newest");
  const [preview, setPreview] = useState<NotePublic | null>(null);
  const navigate = useNavigate();

  // Build a Set of bookmarked note IDs and a Map from noteId -> bookmarkId for removal
  const { bookmarkedSet, bookmarkIdMap } = useMemo(() => {
    const set = new Set<string>();
    const map = new Map<string, bigint>();
    for (const b of bookmarks) {
      if (b.targetType === "note") {
        const strId = b.targetId.toString();
        set.add(strId);
        map.set(strId, b.id);
      }
    }
    return { bookmarkedSet: set, bookmarkIdMap: map };
  }, [bookmarks]);

  const allTags = useMemo(() => {
    const set = new Set<string>();
    for (const n of notes) {
      for (const t of n.tags) {
        set.add(t);
      }
    }
    return Array.from(set).sort();
  }, [notes]);

  const filtered = useMemo(() => {
    let list =
      activeTag === "all"
        ? [...notes]
        : notes.filter((n) => n.tags.includes(activeTag));
    if (sort === "newest")
      list.sort((a, b) => Number(b.createdAt - a.createdAt));
    else if (sort === "oldest")
      list.sort((a, b) => Number(a.createdAt - b.createdAt));
    else list.sort((a, b) => a.title.localeCompare(b.title));
    return list;
  }, [notes, activeTag, sort]);

  const isLoading = notesLoading || bmLoading;

  if (isLoading)
    return (
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <Skeleton key={i} className="h-32" />
        ))}
      </div>
    );

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            Notes Organizer
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Browse, filter, and bookmark notes for Quick Revision
          </p>
        </div>
        <Button
          onClick={() =>
            navigate({ to: "/vault/notes", search: { filter: "", noteId: "" } })
          }
          data-ocid="notes-organizer.primary_button"
        >
          <PlusCircle className="w-4 h-4 mr-2" />
          New Note
        </Button>
      </div>

      {/* Filters row */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <div className="flex items-center gap-1.5 flex-wrap flex-1">
          <Tag className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
          {["all", ...allTags].map((tag) => (
            <button
              key={tag}
              type="button"
              data-ocid={`notes-organizer.toggle.${tag}`}
              onClick={() => setActiveTag(tag)}
              className={cn(
                "px-2.5 py-1 rounded-full text-xs font-medium transition-smooth border",
                activeTag === tag
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background text-muted-foreground border-border hover:border-primary/40 hover:text-foreground",
              )}
            >
              {tag === "all" ? "All" : tag}
            </button>
          ))}
        </div>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortKey)}
          data-ocid="notes-organizer.select"
          className="text-xs bg-background border border-border rounded-md px-2 py-1.5 text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
        >
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="az">A–Z</option>
        </select>
      </div>

      {/* Bookmark hint */}
      <div className="flex items-center gap-1.5 mb-4 text-xs text-muted-foreground/70">
        <Bookmark className="w-3 h-3" />
        <span>
          Click the bookmark icon on any note to add it to Quick Revision Mode
        </span>
      </div>

      {filtered.length === 0 ? (
        <div
          data-ocid="notes-organizer.empty_state"
          className="text-center py-10 text-muted-foreground text-sm border border-dashed border-border rounded-lg"
        >
          {notes.length === 0
            ? "No notes yet. Create your first note!"
            : `No notes tagged "${activeTag}".`}
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((n, i) => (
            <NoteCard
              key={n.id}
              note={n}
              index={i + 1}
              onClick={() => setPreview(n)}
              bookmarkedSet={bookmarkedSet}
              bookmarkIdMap={bookmarkIdMap}
            />
          ))}
        </div>
      )}

      {preview && (
        <NotePreviewModal note={preview} onClose={() => setPreview(null)} />
      )}
    </>
  );
}

export default function NotesOrganizerPage() {
  return (
    <ErrorBoundary>
      <div className="p-6 max-w-5xl mx-auto">
        <NotesOrganizerContent />
      </div>
    </ErrorBoundary>
  );
}
