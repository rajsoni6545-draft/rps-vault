import { h as createLucideIcon, p as useActivity, r as reactExports, j as jsxRuntimeExports, B as Button, ae as RefreshCw, m as motion, A as AnimatePresence, t as Skeleton, i as Badge, v as Star, T as Trash2, F as FileText } from "./index-DejwtqRQ.js";
import { C as Clock } from "./clock-BLJTdzBc.js";
import { S as Share2 } from "./share-2-0fbLAJJj.js";
import { P as Pin } from "./pin-GP_R6JNd.js";
import { P as Pencil } from "./pencil-Bh1wFQSu.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m18 9-6-6-6 6", key: "kcunyi" }],
  ["path", { d: "M12 3v14", key: "7cf3v8" }],
  ["path", { d: "M5 21h14", key: "11awu3" }]
];
const ArrowUpFromLine = createLucideIcon("arrow-up-from-line", __iconNode);
const PAGE_SIZE = 10;
function getActionMeta(action) {
  switch (action) {
    case "uploaded":
      return {
        label: "Uploaded",
        color: "text-primary",
        bgColor: "bg-primary/10 border-primary/20",
        Icon: ArrowUpFromLine
      };
    case "created":
      return {
        label: "Created",
        color: "text-blue-400",
        bgColor: "bg-blue-400/10 border-blue-400/20",
        Icon: FileText
      };
    case "edited":
      return {
        label: "Edited",
        color: "text-yellow-400",
        bgColor: "bg-yellow-400/10 border-yellow-400/20",
        Icon: Pencil
      };
    case "deleted":
      return {
        label: "Deleted",
        color: "text-destructive",
        bgColor: "bg-destructive/10 border-destructive/20",
        Icon: Trash2
      };
    case "pinned":
      return {
        label: "Pinned",
        color: "text-orange-400",
        bgColor: "bg-orange-400/10 border-orange-400/20",
        Icon: Pin
      };
    case "favorited":
      return {
        label: "Favorited",
        color: "text-amber-400",
        bgColor: "bg-amber-400/10 border-amber-400/20",
        Icon: Star
      };
    case "shared":
      return {
        label: "Shared",
        color: "text-blue-400",
        bgColor: "bg-blue-400/10 border-blue-400/20",
        Icon: Share2
      };
    case "restored":
      return {
        label: "Restored",
        color: "text-purple-400",
        bgColor: "bg-purple-400/10 border-purple-400/20",
        Icon: RefreshCw
      };
    default:
      return {
        label: action.charAt(0).toUpperCase() + action.slice(1),
        color: "text-muted-foreground",
        bgColor: "bg-muted border-border",
        Icon: Clock
      };
  }
}
function formatRelativeTime(ts) {
  const diff = Date.now() - Number(ts / 1000000n);
  const secs = Math.floor(diff / 1e3);
  if (secs < 60) return "Just now";
  const mins = Math.floor(secs / 60);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days}d ago`;
  return new Date(Number(ts / 1000000n)).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric"
  });
}
function formatFullDate(ts) {
  return new Date(Number(ts / 1000000n)).toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}
function ActivityRow({
  entry,
  index
}) {
  const meta = getActionMeta(entry.action);
  const { Icon } = meta;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, x: -12 },
      animate: { opacity: 1, x: 0 },
      transition: { duration: 0.2, delay: index * 0.04 },
      className: "flex items-start gap-4 py-4 border-b border-border last:border-0 group",
      "data-ocid": "activity-row",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${meta.bgColor}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `w-4 h-4 ${meta.color}` })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 flex-wrap", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: `text-[10px] px-1.5 py-0 h-4 border font-medium ${meta.bgColor} ${meta.color}`,
              children: meta.label
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground mt-1 leading-snug break-words", children: entry.targetName })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "text-xs text-muted-foreground",
            title: formatFullDate(entry.timestamp),
            children: formatRelativeTime(entry.timestamp)
          }
        ) })
      ]
    }
  );
}
const SKELETON_KEYS = ["sk1", "sk2", "sk3", "sk4", "sk5", "sk6"];
function ActivitySkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-0", children: SKELETON_KEYS.map((key) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-start gap-4 py-4 border-b border-border last:border-0",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-9 h-9 rounded-xl shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-16 rounded" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-48 rounded" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-12 rounded shrink-0" })
      ]
    },
    key
  )) });
}
const ACTION_FILTERS = [
  { key: "all", label: "All" },
  { key: "uploaded", label: "Uploads" },
  { key: "created", label: "Created" },
  { key: "edited", label: "Edits" },
  { key: "deleted", label: "Deleted" }
];
function ActivityPage() {
  const { data: entries = [], isLoading, refetch, isFetching } = useActivity();
  const [filter, setFilter] = reactExports.useState("all");
  const [page, setPage] = reactExports.useState(1);
  const filtered = filter === "all" ? entries : entries.filter((e) => e.action === filter);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const handleFilterChange = (f) => {
    setFilter(f);
    setPage(1);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-0 min-h-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sticky top-0 z-10 bg-card border-b border-border px-6 py-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Activity" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: isLoading ? "Loading…" : `${filtered.length} event${filtered.length !== 1 ? "s" : ""}` })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "ghost",
            size: "sm",
            onClick: () => refetch(),
            disabled: isFetching,
            className: "gap-1.5 text-muted-foreground hover:text-foreground",
            "data-ocid": "activity-refresh-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                RefreshCw,
                {
                  className: `w-3.5 h-3.5 ${isFetching ? "animate-spin" : ""}`
                }
              ),
              "Refresh"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex items-center gap-1.5 mt-4 flex-wrap",
          "data-ocid": "activity-filter-tabs",
          children: ACTION_FILTERS.map(({ key, label }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => handleFilterChange(key),
              className: `px-3 py-1 rounded-full text-xs font-medium transition-smooth ${filter === key ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/70 hover:text-foreground"}`,
              "data-ocid": `activity-filter-${key}`,
              children: label
            },
            key
          ))
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 px-6 py-5 max-w-2xl w-full mx-auto", children: [
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(ActivitySkeleton, {}) : paginated.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          className: "flex flex-col items-center justify-center gap-4 py-24 text-center",
          "data-ocid": "activity-empty-state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-muted/50 border border-border flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-6 h-6 text-muted-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: "No activity yet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: filter !== "all" ? "Try clearing the filter to see all events" : "Actions on notes and files will appear here" })
            ] })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "popLayout", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card rounded-xl border border-border divide-y divide-transparent px-4", children: paginated.map((entry, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ActivityRow, { entry, index: i }, entry.id)) }) }),
      totalPages > 1 && !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center justify-between mt-6 pt-4 border-t border-border",
          "data-ocid": "activity-pagination",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                size: "sm",
                onClick: () => setPage((p) => Math.max(1, p - 1)),
                disabled: page === 1,
                "data-ocid": "activity-prev-btn",
                children: "Previous"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
              "Page ",
              page,
              " of ",
              totalPages
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                size: "sm",
                onClick: () => setPage((p) => Math.min(totalPages, p + 1)),
                disabled: page === totalPages,
                "data-ocid": "activity-next-btn",
                children: "Next"
              }
            )
          ]
        }
      )
    ] })
  ] });
}
export {
  ActivityPage as default
};
