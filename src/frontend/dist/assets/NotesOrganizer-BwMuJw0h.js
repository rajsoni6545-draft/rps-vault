var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { h as createLucideIcon, j as jsxRuntimeExports, r as reactExports, n as useNotes, a as useNavigate, t as Skeleton, B as Button, d as cn, aq as Bookmark, F as FileText, i as Badge, J as ue } from "./index-DejwtqRQ.js";
import { j as useBookmarks, C as Card, c as CardHeader, d as CardContent, k as useAddBookmark, l as useRemoveBookmark } from "./useStudy-C4MVOM3d.js";
import { d as Dialog, e as DialogContent, f as DialogHeader, g as DialogTitle } from "./dialog-CLjGWAfI.js";
import { T as Tag } from "./tag-DesYMfZ1.js";
import "./index-Xsrgrkm7.js";
import "./index-DFtNDvt9.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z", key: "169p4p" }],
  ["path", { d: "m9 10 2 2 4-4", key: "1gnqz4" }]
];
const BookmarkCheck = createLucideIcon("bookmark-check", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M8 12h8", key: "1wcyev" }],
  ["path", { d: "M12 8v8", key: "napkw2" }]
];
const CirclePlus = createLucideIcon("circle-plus", __iconNode);
class ErrorBoundary extends reactExports.Component {
  constructor() {
    super(...arguments);
    __publicField(this, "state", { hasError: false });
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError)
      return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6 text-muted-foreground text-sm", children: "Feature unavailable. Try again." });
    return this.props.children;
  }
}
function formatDate(ts) {
  try {
    return new Date(Number(ts)).toLocaleDateString(void 0, {
      dateStyle: "medium"
    });
  } catch {
    return "—";
  }
}
function NotePreviewModal({
  note,
  onClose
}) {
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: true, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "sm:max-w-lg", "data-ocid": "notes-organizer.dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "line-clamp-2", children: note.title }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 pt-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: note.tags.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: t }, t)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed line-clamp-10 whitespace-pre-wrap", children: note.content || "No content." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 justify-end pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            onClick: onClose,
            "data-ocid": "notes-organizer.close_button",
            children: "Close"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: () => {
              navigate({
                to: "/vault/notes",
                search: { noteId: note.id, filter: "" }
              });
              onClose();
            },
            "data-ocid": "notes-organizer.primary_button",
            children: "Open in Notes"
          }
        )
      ] })
    ] })
  ] }) });
}
function BookmarkToggle({
  noteId,
  bookmarkedSet,
  bookmarkIdMap
}) {
  const addBookmark = useAddBookmark();
  const removeBookmark = useRemoveBookmark();
  const isBookmarked = bookmarkedSet.has(noteId);
  const [pending, setPending] = reactExports.useState(false);
  async function handleToggle(e) {
    e.stopPropagation();
    if (pending) return;
    setPending(true);
    try {
      if (isBookmarked) {
        const bmId = bookmarkIdMap.get(noteId);
        if (bmId !== void 0) {
          await removeBookmark.mutateAsync(bmId);
          ue.success("Bookmark removed");
        }
      } else {
        await addBookmark.mutateAsync({
          targetId: BigInt(noteId),
          targetType: "note",
          bookmarkLabel: ""
        });
        ue.success("Note bookmarked for Quick Revision!");
      }
    } catch {
      ue.error("Could not update bookmark. Try again.");
    } finally {
      setPending(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      onClick: handleToggle,
      disabled: pending,
      "aria-label": isBookmarked ? "Remove bookmark" : "Bookmark this note",
      "data-ocid": `notes-organizer.bookmark_toggle.${noteId}`,
      className: cn(
        "p-1.5 rounded-md transition-colors shrink-0",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        isBookmarked ? "text-primary hover:text-primary/70" : "text-muted-foreground hover:text-primary",
        pending && "opacity-50 cursor-not-allowed"
      ),
      title: isBookmarked ? "Remove bookmark" : "Bookmark for Quick Revision",
      children: isBookmarked ? /* @__PURE__ */ jsxRuntimeExports.jsx(BookmarkCheck, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Bookmark, { className: "w-4 h-4" })
    }
  );
}
function NoteCard({
  note,
  index,
  onClick,
  bookmarkedSet,
  bookmarkIdMap
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Card,
    {
      "data-ocid": `notes-organizer.item.${index}`,
      className: "cursor-pointer hover:border-primary/40 transition-smooth group",
      onClick,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-4 h-4 shrink-0 mt-0.5 text-muted-foreground group-hover:text-primary transition-colors" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-sm line-clamp-2 leading-snug group-hover:text-primary transition-colors flex-1 min-w-0", children: note.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            BookmarkToggle,
            {
              noteId: note.id,
              bookmarkedSet,
              bookmarkIdMap
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-0 space-y-2.5", children: [
          note.content && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-3 leading-relaxed", children: note.content }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1", children: [
              note.tags.slice(0, 3).map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "outline",
                  className: "text-[10px] py-0 px-1.5",
                  children: t
                },
                t
              )),
              note.tags.length > 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", className: "text-[10px] py-0 px-1.5", children: [
                "+",
                note.tags.length - 3
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground/60 shrink-0", children: formatDate(note.createdAt) })
          ] })
        ] })
      ]
    }
  );
}
function NotesOrganizerContent() {
  const { data: notes = [], isLoading: notesLoading } = useNotes();
  const { data: bookmarks = [], isLoading: bmLoading } = useBookmarks();
  const [activeTag, setActiveTag] = reactExports.useState("all");
  const [sort, setSort] = reactExports.useState("newest");
  const [preview, setPreview] = reactExports.useState(null);
  const navigate = useNavigate();
  const { bookmarkedSet, bookmarkIdMap } = reactExports.useMemo(() => {
    const set = /* @__PURE__ */ new Set();
    const map = /* @__PURE__ */ new Map();
    for (const b of bookmarks) {
      if (b.targetType === "note") {
        const strId = b.targetId.toString();
        set.add(strId);
        map.set(strId, b.id);
      }
    }
    return { bookmarkedSet: set, bookmarkIdMap: map };
  }, [bookmarks]);
  const allTags = reactExports.useMemo(() => {
    const set = /* @__PURE__ */ new Set();
    for (const n of notes) {
      for (const t of n.tags) {
        set.add(t);
      }
    }
    return Array.from(set).sort();
  }, [notes]);
  const filtered = reactExports.useMemo(() => {
    let list = activeTag === "all" ? [...notes] : notes.filter((n) => n.tags.includes(activeTag));
    if (sort === "newest")
      list.sort((a, b) => Number(b.createdAt - a.createdAt));
    else if (sort === "oldest")
      list.sort((a, b) => Number(a.createdAt - b.createdAt));
    else list.sort((a, b) => a.title.localeCompare(b.title));
    return list;
  }, [notes, activeTag, sort]);
  const isLoading = notesLoading || bmLoading;
  if (isLoading)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-3", children: [1, 2, 3, 4, 5, 6].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32" }, i)) });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Notes Organizer" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Browse, filter, and bookmark notes for Quick Revision" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: () => navigate({ to: "/vault/notes", search: { filter: "", noteId: "" } }),
          "data-ocid": "notes-organizer.primary_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "w-4 h-4 mr-2" }),
            "New Note"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2 mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 flex-wrap flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "w-3.5 h-3.5 text-muted-foreground shrink-0" }),
        ["all", ...allTags].map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "data-ocid": `notes-organizer.toggle.${tag}`,
            onClick: () => setActiveTag(tag),
            className: cn(
              "px-2.5 py-1 rounded-full text-xs font-medium transition-smooth border",
              activeTag === tag ? "bg-primary text-primary-foreground border-primary" : "bg-background text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
            ),
            children: tag === "all" ? "All" : tag
          },
          tag
        ))
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "select",
        {
          value: sort,
          onChange: (e) => setSort(e.target.value),
          "data-ocid": "notes-organizer.select",
          className: "text-xs bg-background border border-border rounded-md px-2 py-1.5 text-foreground focus:outline-none focus:ring-1 focus:ring-primary",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "newest", children: "Newest" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "oldest", children: "Oldest" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "az", children: "A–Z" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mb-4 text-xs text-muted-foreground/70", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Bookmark, { className: "w-3 h-3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Click the bookmark icon on any note to add it to Quick Revision Mode" })
    ] }),
    filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "data-ocid": "notes-organizer.empty_state",
        className: "text-center py-10 text-muted-foreground text-sm border border-dashed border-border rounded-lg",
        children: notes.length === 0 ? "No notes yet. Create your first note!" : `No notes tagged "${activeTag}".`
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3", children: filtered.map((n, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      NoteCard,
      {
        note: n,
        index: i + 1,
        onClick: () => setPreview(n),
        bookmarkedSet,
        bookmarkIdMap
      },
      n.id
    )) }),
    preview && /* @__PURE__ */ jsxRuntimeExports.jsx(NotePreviewModal, { note: preview, onClose: () => setPreview(null) })
  ] });
}
function NotesOrganizerPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ErrorBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6 max-w-5xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(NotesOrganizerContent, {}) }) });
}
export {
  NotesOrganizerPage as default
};
