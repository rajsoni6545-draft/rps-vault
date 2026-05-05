import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate, useSearch } from "@tanstack/react-router";
import {
  Clock,
  File,
  FileText,
  Pin,
  Search,
  SlidersHorizontal,
  Star,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useFiles, useNotes } from "../hooks/useBackend";
import type { FilePublic, NotePublic } from "../types";
import { FilePreviewModal } from "./Search/FilePreviewModal";
import { NoteModal } from "./Search/NoteModal";

// ─── Types ────────────────────────────────────────────────────────────────────
type FilterType = "all" | "notes" | "files" | "favorites" | "pinned";

interface NoteResult {
  kind: "note";
  item: NotePublic;
  snippet: string;
}
interface FileResult {
  kind: "file";
  item: FilePublic;
}
type SearchResult = NoteResult | FileResult;

// ─── Constants ────────────────────────────────────────────────────────────────
const RECENT_KEY = "vault_recent_searches";
const MAX_RECENT = 5;

const FILTER_LABELS: {
  value: FilterType;
  label: string;
  icon: React.ReactNode;
}[] = [
  { value: "all", label: "All", icon: <Search className="w-3.5 h-3.5" /> },
  {
    value: "notes",
    label: "Notes",
    icon: <FileText className="w-3.5 h-3.5" />,
  },
  { value: "files", label: "Files", icon: <File className="w-3.5 h-3.5" /> },
  {
    value: "favorites",
    label: "Favorites",
    icon: <Star className="w-3.5 h-3.5" />,
  },
  { value: "pinned", label: "Pinned", icon: <Pin className="w-3.5 h-3.5" /> },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
function loadRecentSearches(): string[] {
  try {
    return JSON.parse(localStorage.getItem(RECENT_KEY) ?? "[]");
  } catch {
    return [];
  }
}

function saveRecentSearch(query: string) {
  if (!query.trim()) return;
  const existing = loadRecentSearches().filter((q) => q !== query);
  const updated = [query, ...existing].slice(0, MAX_RECENT);
  localStorage.setItem(RECENT_KEY, JSON.stringify(updated));
}

function removeRecentSearch(query: string) {
  const updated = loadRecentSearches().filter((q) => q !== query);
  localStorage.setItem(RECENT_KEY, JSON.stringify(updated));
}

function getSnippet(content: string, query: string): string {
  if (!query) return content.slice(0, 120);
  const idx = content.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return content.slice(0, 120);
  const start = Math.max(0, idx - 40);
  const end = Math.min(content.length, idx + query.length + 80);
  return (
    (start > 0 ? "…" : "") +
    content.slice(start, end) +
    (end < content.length ? "…" : "")
  );
}

function formatFileSize(bytes: bigint): string {
  const n = Number(bytes);
  if (n < 1024) return `${n} B`;
  if (n < 1048576) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1048576).toFixed(1)} MB`;
}

function timeAgo(ts: bigint): string {
  const diff = Date.now() - Number(ts);
  const m = Math.floor(diff / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  return `${d}d ago`;
}

// ─── Highlight Component ──────────────────────────────────────────────────────
function Highlight({ text, query }: { text: string; query: string }) {
  if (!query.trim()) return <span>{text}</span>;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`(${escaped})`, "gi");
  const parts = text.split(regex);
  let cursor = 0;
  return (
    <span>
      {parts.map((part) => {
        const key = `${cursor}-${part.length}`;
        cursor += part.length;
        const isMatch = part.toLowerCase() === query.toLowerCase();
        return isMatch ? (
          <mark
            key={key}
            className="bg-primary/30 text-primary rounded-sm px-0.5 not-italic"
          >
            {part}
          </mark>
        ) : (
          <span key={key}>{part}</span>
        );
      })}
    </span>
  );
}

// ─── Result Cards ─────────────────────────────────────────────────────────────
function NoteResultCard({
  result,
  query,
  index,
  onClick,
}: {
  result: NoteResult;
  query: string;
  index: number;
  onClick: () => void;
}) {
  const { item, snippet } = result;
  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: index * 0.04 }}
      onClick={onClick}
      data-ocid="search-note-result"
      className="w-full text-left group flex items-start gap-3 p-4 rounded-xl border border-border bg-card hover:border-primary/40 hover:bg-primary/5 transition-smooth cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div className="mt-0.5 w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
        <FileText className="w-4 h-4 text-primary" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-display font-semibold text-foreground text-sm group-hover:text-primary transition-smooth truncate">
            <Highlight text={item.title} query={query} />
          </span>
          <Badge
            variant="outline"
            className="text-[10px] px-1.5 py-0 border-primary/30 text-primary bg-primary/5 flex-shrink-0"
          >
            Note
          </Badge>
          {item.isPinned && (
            <Pin
              className="w-3 h-3 text-amber-400 flex-shrink-0"
              aria-label="Pinned"
            />
          )}
          {item.isFavorite && (
            <Star
              className="w-3 h-3 text-amber-400 fill-amber-400 flex-shrink-0"
              aria-label="Favorite"
            />
          )}
        </div>
        {snippet && (
          <p className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
            <Highlight text={snippet} query={query} />
          </p>
        )}
        <div className="flex items-center gap-3 mt-2 flex-wrap">
          {item.tags.map((tag) => (
            <span key={tag} className="text-[10px] badge-accent">
              #{tag}
            </span>
          ))}
          <span className="text-[10px] text-muted-foreground ml-auto">
            {timeAgo(item.updatedAt)}
          </span>
        </div>
      </div>
    </motion.button>
  );
}

function FileResultCard({
  result,
  query,
  index,
  onClick,
}: {
  result: FileResult;
  query: string;
  index: number;
  onClick: () => void;
}) {
  const { item } = result;
  const ext = item.fileType.toUpperCase();
  const extColors: Record<string, string> = {
    pdf: "text-red-400 bg-red-400/10 border-red-400/20",
    docx: "text-blue-400 bg-blue-400/10 border-blue-400/20",
    doc: "text-blue-400 bg-blue-400/10 border-blue-400/20",
    pptx: "text-orange-400 bg-orange-400/10 border-orange-400/20",
    ppt: "text-orange-400 bg-orange-400/10 border-orange-400/20",
    xlsx: "text-teal-400 bg-teal-400/10 border-teal-400/20",
    xls: "text-teal-400 bg-teal-400/10 border-teal-400/20",
  };
  const colorClass =
    extColors[item.fileType] ?? "text-muted-foreground bg-muted border-border";

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: index * 0.04 }}
      onClick={onClick}
      data-ocid="search-file-result"
      className="w-full text-left group flex items-center gap-3 p-4 rounded-xl border border-border bg-card hover:border-primary/40 hover:bg-primary/5 transition-smooth cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div
        className={`w-9 h-9 rounded-lg border flex items-center justify-center flex-shrink-0 font-mono text-[10px] font-bold ${colorClass}`}
      >
        {ext.slice(0, 4)}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-display font-semibold text-foreground text-sm group-hover:text-primary transition-smooth truncate">
            <Highlight text={item.name} query={query} />
          </span>
          <Badge
            variant="outline"
            className="text-[10px] px-1.5 py-0 border-border text-muted-foreground flex-shrink-0"
          >
            File
          </Badge>
          {item.isFavorite && (
            <Star
              className="w-3 h-3 text-amber-400 fill-amber-400 flex-shrink-0"
              aria-label="Favorite"
            />
          )}
          {item.isCompressed && (
            <Badge
              variant="outline"
              className="text-[10px] px-1.5 py-0 border-primary/20 text-primary/70 flex-shrink-0"
            >
              Compressed
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-3 mt-1.5 flex-wrap">
          <span className="text-[10px] text-muted-foreground">
            {formatFileSize(item.size)}
          </span>
          <span className="text-[10px] text-muted-foreground">·</span>
          <span className="text-[10px] text-muted-foreground">
            {timeAgo(item.uploadedAt)}
          </span>
        </div>
      </div>
    </motion.button>
  );
}

// ─── Section Header ───────────────────────────────────────────────────────────
function SectionHeader({
  icon,
  label,
  count,
}: { icon: React.ReactNode; label: string; count: number }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <span className="text-primary">{icon}</span>
      <h3 className="font-display font-semibold text-sm text-foreground">
        {label}
      </h3>
      <span className="text-xs text-muted-foreground bg-muted rounded-full px-2 py-0.5">
        {count}
      </span>
    </div>
  );
}

// ─── Empty State ──────────────────────────────────────────────────────────────
function EmptyState({ query }: { query: string }) {
  const suggestions = [
    "physics",
    "chemistry",
    "math",
    "report",
    "presentation",
  ];
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.25 }}
      className="flex flex-col items-center justify-center py-16 text-center"
      data-ocid="search-empty-state"
    >
      <div className="w-16 h-16 rounded-2xl bg-muted border border-border flex items-center justify-center mb-4">
        <Search className="w-7 h-7 text-muted-foreground" />
      </div>
      <h3 className="font-display font-semibold text-foreground text-lg mb-1">
        No results for &ldquo;{query}&rdquo;
      </h3>
      <p className="text-sm text-muted-foreground mb-6 max-w-xs">
        Try a different spelling, fewer keywords, or explore these suggestions:
      </p>
      <div className="flex flex-wrap gap-2 justify-center">
        {suggestions.map((s) => (
          <span key={s} className="text-xs badge-accent cursor-default">
            {s}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

// ─── Loading Skeletons ────────────────────────────────────────────────────────
function ResultSkeleton() {
  return (
    <div className="space-y-3">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="flex items-start gap-3 p-4 rounded-xl border border-border bg-card"
        >
          <Skeleton className="w-9 h-9 rounded-lg flex-shrink-0" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-1/3" />
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function SearchPage() {
  const routeSearch = useSearch({ from: "/vault/search" });
  const navigate = useNavigate();

  const [query, setQuery] = useState((routeSearch as { q?: string }).q ?? "");
  const [debouncedQuery, setDebouncedQuery] = useState(query);
  const [filter, setFilter] = useState<FilterType>("all");
  const [recentSearches, setRecentSearches] =
    useState<string[]>(loadRecentSearches);
  const [selectedNote, setSelectedNote] = useState<NotePublic | null>(null);
  const [selectedFile, setSelectedFile] = useState<FilePublic | null>(null);
  const [subjectFilter, setSubjectFilter] = useState<string>("");
  const [tagFilter, setTagFilter] = useState<string>("");
  const inputRef = useRef<HTMLInputElement>(null);

  const { data: notes = [], isLoading: notesLoading } = useNotes();
  const { data: files = [], isLoading: filesLoading } = useFiles();
  const isLoading = notesLoading || filesLoading;

  // Debounce
  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedQuery(query);
      if (query.trim()) {
        navigate({ to: "/vault/search", search: { q: query } });
      }
    }, 300);
    return () => clearTimeout(t);
  }, [query, navigate]);

  // Sync from URL on mount — intentionally runs once
  // biome-ignore lint/correctness/useExhaustiveDependencies: mount-only sync
  useEffect(() => {
    const urlQ = (routeSearch as { q?: string }).q ?? "";
    if (urlQ && !query) setQuery(urlQ);
  }, []);

  // Auto-focus
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSearch = useCallback(
    (q: string) => {
      setQuery(q);
      if (!q.trim()) {
        navigate({ to: "/vault/search", search: { q: "" } });
      }
    },
    [navigate],
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      saveRecentSearch(query.trim());
      setRecentSearches(loadRecentSearches());
    }
  };

  const handleRecentClick = (q: string) => {
    setQuery(q);
    setDebouncedQuery(q);
    inputRef.current?.focus();
  };

  const handleRemoveRecent = (q: string, e: React.MouseEvent) => {
    e.stopPropagation();
    removeRecentSearch(q);
    setRecentSearches(loadRecentSearches());
  };

  const clearQuery = () => {
    setQuery("");
    setDebouncedQuery("");
    navigate({ to: "/vault/search", search: { q: "" } });
    inputRef.current?.focus();
  };

  // Search logic — includes subject + tag filters
  const results = useMemo((): SearchResult[] => {
    const q = debouncedQuery.toLowerCase().trim();
    const subj = subjectFilter.trim().toLowerCase();
    const tagF = tagFilter.trim().toLowerCase();
    const out: SearchResult[] = [];

    if (filter !== "files") {
      for (const note of notes) {
        if (filter === "favorites" && !note.isFavorite) continue;
        if (filter === "pinned" && !note.isPinned) continue;
        // Tag filter
        if (tagF && !note.tags.some((t) => t.toLowerCase().includes(tagF)))
          continue;
        if (!q) {
          out.push({
            kind: "note",
            item: note,
            snippet: getSnippet(note.content, ""),
          });
          continue;
        }
        const inTitle = note.title.toLowerCase().includes(q);
        const inContent = note.content.toLowerCase().includes(q);
        const inTags = note.tags.some((t) => t.toLowerCase().includes(q));
        if (inTitle || inContent || inTags) {
          out.push({
            kind: "note",
            item: note,
            snippet: getSnippet(note.content, debouncedQuery),
          });
        }
      }
    }

    if (filter !== "notes" && filter !== "pinned") {
      for (const file of files) {
        if (filter === "favorites" && !file.isFavorite) continue;
        // Subject filter
        if (subj && !(file.subject ?? "general").toLowerCase().includes(subj))
          continue;
        if (!q) {
          out.push({ kind: "file", item: file });
          continue;
        }
        const inName = file.name.toLowerCase().includes(q);
        const inType = file.fileType.toLowerCase().includes(q);
        const inSubject = (file.subject ?? "").toLowerCase().includes(q);
        if (inName || inType || inSubject) {
          out.push({ kind: "file", item: file });
        }
      }
    }

    return out;
  }, [debouncedQuery, filter, notes, files, subjectFilter, tagFilter]);

  const noteResults = results.filter((r): r is NoteResult => r.kind === "note");
  const fileResults = results.filter((r): r is FileResult => r.kind === "file");

  const showEmpty = debouncedQuery.trim() && !isLoading && results.length === 0;
  const showResults = !isLoading && (debouncedQuery.trim() || filter !== "all");
  const showRecents = !debouncedQuery.trim() && recentSearches.length > 0;

  return (
    <>
      <div className="flex flex-col h-full">
        {/* Top bar */}
        <div className="border-b border-border bg-card px-4 sm:px-6 py-4 space-y-3">
          {/* Search input */}
          <form onSubmit={handleSubmit} className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <Input
              ref={inputRef}
              value={query}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search notes, files, tags…"
              className="pl-10 pr-10 h-11 bg-background border-input focus-visible:ring-primary/50 font-body text-sm"
              aria-label="Search vault"
              data-ocid="search-input"
            />
            {query && (
              <button
                type="button"
                onClick={clearQuery}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </form>

          {/* Filter chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-0.5 scrollbar-none">
            <SlidersHorizontal
              className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0"
              aria-hidden="true"
            />
            <fieldset className="flex items-center gap-2 border-0 p-0 m-0">
              <legend className="sr-only">Filter search results</legend>
              {FILTER_LABELS.map(({ value, label, icon }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setFilter(value)}
                  data-ocid={`search-filter-${value}`}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border flex-shrink-0 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    filter === value
                      ? "bg-primary/15 border-primary/40 text-primary"
                      : "bg-background border-border text-muted-foreground hover:border-primary/30 hover:text-foreground"
                  }`}
                >
                  {icon}
                  {label}
                </button>
              ))}
            </fieldset>
          </div>

          {/* Advanced filter row — subject + tag */}
          <div className="flex items-center gap-2 flex-wrap pt-1">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <label
                htmlFor="search-subject-filter"
                className="text-xs text-muted-foreground whitespace-nowrap flex-shrink-0"
              >
                Subject:
              </label>
              <select
                id="search-subject-filter"
                value={subjectFilter}
                onChange={(e) => setSubjectFilter(e.target.value)}
                data-ocid="search-subject-filter"
                className="h-7 rounded-lg border border-border bg-background text-xs text-foreground px-2 focus:outline-none focus:border-primary transition-smooth flex-1 min-w-0 max-w-[140px]"
              >
                <option value="">All Subjects</option>
                {[
                  "Geography",
                  "Civics",
                  "History",
                  "Economics",
                  "Biology",
                  "Chemistry",
                  "Physics",
                  "English",
                  "Maths",
                  "Hindi",
                  "Sanskrit",
                  "IT",
                  "AI",
                  "General",
                ].map((s) => (
                  <option key={s} value={s.toLowerCase()}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <label
                htmlFor="search-tag-filter"
                className="text-xs text-muted-foreground whitespace-nowrap flex-shrink-0"
              >
                Tag:
              </label>
              <input
                id="search-tag-filter"
                type="text"
                value={tagFilter}
                onChange={(e) => setTagFilter(e.target.value)}
                placeholder="e.g. formula"
                data-ocid="search-tag-filter"
                className="h-7 rounded-lg border border-border bg-background text-xs text-foreground px-2 focus:outline-none focus:border-primary transition-smooth flex-1 min-w-0 max-w-[140px]"
              />
            </div>
            {(subjectFilter || tagFilter) && (
              <button
                type="button"
                onClick={() => {
                  setSubjectFilter("");
                  setTagFilter("");
                }}
                className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 transition-smooth flex-shrink-0"
                data-ocid="search-clear-filters"
              >
                <X className="w-3 h-3" /> Clear filters
              </button>
            )}
          </div>
        </div>

        {/* Results area */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5">
          {/* Loading */}
          {isLoading && (
            <div className="space-y-6">
              <ResultSkeleton />
            </div>
          )}

          {/* Recent searches */}
          {!isLoading && showRecents && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="mb-6"
            >
              <div className="flex items-center gap-2 mb-3">
                <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                <h3 className="font-display font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                  Recent Searches
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => handleRecentClick(q)}
                    data-ocid="search-recent-item"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs border border-border bg-card text-foreground hover:border-primary/40 hover:bg-primary/5 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring group"
                  >
                    <Clock className="w-3 h-3 text-muted-foreground" />
                    {q}
                    <X
                      className="w-3 h-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-smooth"
                      onClick={(e) => handleRemoveRecent(q, e)}
                      aria-label={`Remove ${q} from recent searches`}
                    />
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* No query + no filter: show all hint */}
          {!isLoading &&
            !debouncedQuery.trim() &&
            filter === "all" &&
            recentSearches.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-20 text-center"
                data-ocid="search-idle-state"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
                  <Search className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-foreground text-lg mb-1">
                  Search the Vault
                </h3>
                <p className="text-sm text-muted-foreground max-w-xs">
                  Find notes by title, content or tags. Find files by name or
                  type. Results appear as you type.
                </p>
              </motion.div>
            )}

          {/* Empty state */}
          {showEmpty && <EmptyState query={debouncedQuery} />}

          {/* Results */}
          {showResults && !showEmpty && results.length > 0 && (
            <AnimatePresence mode="wait">
              <motion.div
                key={debouncedQuery + filter}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="space-y-8"
              >
                {/* Notes section */}
                {noteResults.length > 0 && (
                  <section>
                    <SectionHeader
                      icon={<FileText className="w-4 h-4" />}
                      label="Notes"
                      count={noteResults.length}
                    />
                    <div className="space-y-2">
                      {noteResults.map((r, i) => (
                        <NoteResultCard
                          key={r.item.id}
                          result={r}
                          query={debouncedQuery}
                          index={i}
                          onClick={() => {
                            if (debouncedQuery.trim()) {
                              saveRecentSearch(debouncedQuery.trim());
                              setRecentSearches(loadRecentSearches());
                            }
                            setSelectedNote(r.item);
                          }}
                        />
                      ))}
                    </div>
                  </section>
                )}

                {/* Files section */}
                {fileResults.length > 0 && (
                  <section>
                    <SectionHeader
                      icon={<File className="w-4 h-4" />}
                      label="Files"
                      count={fileResults.length}
                    />
                    <div className="space-y-2">
                      {fileResults.map((r, i) => (
                        <FileResultCard
                          key={r.item.id}
                          result={r}
                          query={debouncedQuery}
                          index={i + noteResults.length}
                          onClick={() => {
                            if (debouncedQuery.trim()) {
                              saveRecentSearch(debouncedQuery.trim());
                              setRecentSearches(loadRecentSearches());
                            }
                            setSelectedFile(r.item);
                          }}
                        />
                      ))}
                    </div>
                  </section>
                )}

                {/* Summary */}
                <p className="text-xs text-muted-foreground text-center pb-2">
                  {results.length} result{results.length !== 1 ? "s" : ""}
                  {debouncedQuery.trim() ? ` for "${debouncedQuery}"` : ""}
                </p>
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>

      {/* Modals */}
      {selectedNote && (
        <NoteModal note={selectedNote} onClose={() => setSelectedNote(null)} />
      )}
      {selectedFile && (
        <FilePreviewModal
          file={selectedFile}
          onClose={() => setSelectedFile(null)}
        />
      )}
    </>
  );
}
