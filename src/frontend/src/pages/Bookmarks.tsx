import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Bookmark, BookmarkX, FileText, FolderOpen } from "lucide-react";
import { Component, type ReactNode } from "react";
import type { Bookmark as BookmarkType } from "../backend.d";
import { useBookmarks, useRemoveBookmark } from "../hooks/useStudy";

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

function BookmarkCard({ bm, index }: { bm: BookmarkType; index: number }) {
  const remove = useRemoveBookmark();
  const isNote = bm.targetType === "note";

  return (
    <Card
      data-ocid={`bookmarks.item.${index}`}
      className="transition-smooth hover:border-primary/30"
    >
      <CardContent className="py-3 px-4 flex items-start gap-3">
        <div className="w-8 h-8 rounded-lg shrink-0 flex items-center justify-center bg-muted">
          {isNote ? (
            <FileText className="w-4 h-4 text-primary" />
          ) : (
            <FolderOpen className="w-4 h-4 text-accent" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium line-clamp-1 text-foreground">
            {bm.bookmarkLabel ||
              `${isNote ? "Note" : "File"} #${bm.targetId.toString()}`}
          </p>
          <div className="flex items-center gap-2 mt-1">
            <Badge variant="outline" className="text-[10px] py-0 px-1.5">
              {isNote ? "Note" : "File"}
            </Badge>
            <span className="text-[10px] text-muted-foreground">
              {formatDate(bm.createdAt)}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => remove.mutate(bm.id)}
          disabled={remove.isPending}
          data-ocid={`bookmarks.delete_button.${index}`}
          className="shrink-0 text-muted-foreground/50 hover:text-destructive transition-colors"
          aria-label="Remove bookmark"
        >
          <BookmarkX className="w-4 h-4" />
        </button>
      </CardContent>
    </Card>
  );
}

function BookmarksList({
  items,
  type,
}: { items: BookmarkType[]; type: "note" | "file" }) {
  const filtered = items.filter((b) => b.targetType === type);
  if (filtered.length === 0) {
    return (
      <div
        data-ocid="bookmarks.empty_state"
        className="text-center py-12 text-muted-foreground text-sm border border-dashed border-border rounded-lg"
      >
        <Bookmark className="w-8 h-8 mx-auto mb-3 opacity-30" />
        <p>No {type} bookmarks yet.</p>
        <p className="text-xs mt-1 opacity-70">
          Add bookmarks from your {type === "note" ? "Notes" : "Files"} page.
        </p>
      </div>
    );
  }
  return (
    <div className="space-y-2">
      {filtered.map((bm, i) => (
        <BookmarkCard key={bm.id.toString()} bm={bm} index={i + 1} />
      ))}
    </div>
  );
}

function BookmarksContent() {
  const { data: bookmarks = [], isLoading } = useBookmarks();

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-16 w-full rounded-lg" />
        ))}
      </div>
    );
  }

  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl font-display font-bold text-foreground">
          Bookmarks
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Saved items for quick access — {bookmarks.length} total
        </p>
      </div>

      {bookmarks.length === 0 ? (
        <div
          data-ocid="bookmarks.empty_state"
          className="text-center py-16 text-muted-foreground"
        >
          <Bookmark className="w-12 h-12 mx-auto mb-4 opacity-20" />
          <p className="font-medium text-foreground/60">No bookmarks yet</p>
          <p className="text-sm mt-1 opacity-60">
            Add bookmarks from your Files or Notes.
          </p>
        </div>
      ) : (
        <Tabs defaultValue="notes">
          <TabsList className="mb-4">
            <TabsTrigger value="notes" data-ocid="bookmarks.tab.notes">
              Bookmarked Notes (
              {bookmarks.filter((b) => b.targetType === "note").length})
            </TabsTrigger>
            <TabsTrigger value="files" data-ocid="bookmarks.tab.files">
              Bookmarked Files (
              {bookmarks.filter((b) => b.targetType === "file").length})
            </TabsTrigger>
          </TabsList>
          <TabsContent value="notes">
            <BookmarksList items={bookmarks} type="note" />
          </TabsContent>
          <TabsContent value="files">
            <BookmarksList items={bookmarks} type="file" />
          </TabsContent>
        </Tabs>
      )}
    </>
  );
}

export default function BookmarksPage() {
  return (
    <ErrorBoundary>
      <div className="p-6 max-w-3xl mx-auto">
        <BookmarksContent />
      </div>
    </ErrorBoundary>
  );
}
