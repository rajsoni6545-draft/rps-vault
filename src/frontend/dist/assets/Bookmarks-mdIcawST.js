var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { h as createLucideIcon, j as jsxRuntimeExports, r as reactExports, t as Skeleton, aq as Bookmark, F as FileText, ah as FolderOpen, i as Badge } from "./index-DejwtqRQ.js";
import { j as useBookmarks, l as useRemoveBookmark, C as Card, d as CardContent } from "./useStudy-C4MVOM3d.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, d as TabsContent } from "./tabs-KQHrHWiS.js";
import "./index-Xsrgrkm7.js";
import "./index-DFtNDvt9.js";
import "./index-CjlPIRjE.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z", key: "169p4p" }],
  ["path", { d: "m14.5 7.5-5 5", key: "3lb6iw" }],
  ["path", { d: "m9.5 7.5 5 5", key: "ko136h" }]
];
const BookmarkX = createLucideIcon("bookmark-x", __iconNode);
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
function BookmarkCard({ bm, index }) {
  const remove = useRemoveBookmark();
  const isNote = bm.targetType === "note";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Card,
    {
      "data-ocid": `bookmarks.item.${index}`,
      className: "transition-smooth hover:border-primary/30",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "py-3 px-4 flex items-start gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg shrink-0 flex items-center justify-center bg-muted", children: isNote ? /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-4 h-4 text-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(FolderOpen, { className: "w-4 h-4 text-accent" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium line-clamp-1 text-foreground", children: bm.bookmarkLabel || `${isNote ? "Note" : "File"} #${bm.targetId.toString()}` }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-[10px] py-0 px-1.5", children: isNote ? "Note" : "File" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground", children: formatDate(bm.createdAt) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => remove.mutate(bm.id),
            disabled: remove.isPending,
            "data-ocid": `bookmarks.delete_button.${index}`,
            className: "shrink-0 text-muted-foreground/50 hover:text-destructive transition-colors",
            "aria-label": "Remove bookmark",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookmarkX, { className: "w-4 h-4" })
          }
        )
      ] })
    }
  );
}
function BookmarksList({
  items,
  type
}) {
  const filtered = items.filter((b) => b.targetType === type);
  if (filtered.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "bookmarks.empty_state",
        className: "text-center py-12 text-muted-foreground text-sm border border-dashed border-border rounded-lg",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Bookmark, { className: "w-8 h-8 mx-auto mb-3 opacity-30" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
            "No ",
            type,
            " bookmarks yet."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs mt-1 opacity-70", children: [
            "Add bookmarks from your ",
            type === "note" ? "Notes" : "Files",
            " page."
          ] })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: filtered.map((bm, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(BookmarkCard, { bm, index: i + 1 }, bm.id.toString())) });
}
function BookmarksContent() {
  const { data: bookmarks = [], isLoading } = useBookmarks();
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full rounded-lg" }, i)) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Bookmarks" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
        "Saved items for quick access — ",
        bookmarks.length,
        " total"
      ] })
    ] }),
    bookmarks.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "bookmarks.empty_state",
        className: "text-center py-16 text-muted-foreground",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Bookmark, { className: "w-12 h-12 mx-auto mb-4 opacity-20" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground/60", children: "No bookmarks yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mt-1 opacity-60", children: "Add bookmarks from your Files or Notes." })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "notes", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsTrigger, { value: "notes", "data-ocid": "bookmarks.tab.notes", children: [
          "Bookmarked Notes (",
          bookmarks.filter((b) => b.targetType === "note").length,
          ")"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsTrigger, { value: "files", "data-ocid": "bookmarks.tab.files", children: [
          "Bookmarked Files (",
          bookmarks.filter((b) => b.targetType === "file").length,
          ")"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "notes", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookmarksList, { items: bookmarks, type: "note" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "files", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookmarksList, { items: bookmarks, type: "file" }) })
    ] })
  ] });
}
function BookmarksPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ErrorBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6 max-w-3xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookmarksContent, {}) }) });
}
export {
  BookmarksPage as default
};
