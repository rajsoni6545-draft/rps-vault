import { h as createLucideIcon, r as reactExports, j as jsxRuntimeExports, A as AnimatePresence, m as motion, O as History, X, V as RotateCcw, aG as Settings, F as FileText, av as BookOpen } from "./index-DejwtqRQ.js";
import { N as Navigation } from "./navigation-DMx80aUO.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    { d: "M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3", key: "11bfej" }
  ]
];
const Command = createLucideIcon("command", __iconNode);
function relativeTime(ts) {
  const diffMs = Date.now() - ts;
  const diffSec = Math.floor(diffMs / 1e3);
  if (diffSec < 10) return "just now";
  if (diffSec < 60) return `${diffSec}s ago`;
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} min ago`;
  const diffHr = Math.floor(diffMin / 60);
  return `${diffHr}h ago`;
}
const TYPE_ICONS = {
  navigate: /* @__PURE__ */ jsxRuntimeExports.jsx(Navigation, { size: 14 }),
  gesture: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { size: 14 }),
  command: /* @__PURE__ */ jsxRuntimeExports.jsx(Command, { size: 14 }),
  undo: /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { size: 14 }),
  file: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 14 }),
  setting: /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { size: 14 })
};
const TYPE_COLORS = {
  navigate: "text-blue-400",
  gesture: "text-green-400",
  command: "text-purple-400",
  undo: "text-yellow-400",
  file: "text-cyan-400",
  setting: "text-zinc-400"
};
function ActionHistoryDrawer({
  isOpen,
  onClose,
  actions,
  onUndo,
  onClear
}) {
  const handleUndo = reactExports.useCallback(
    (id) => {
      onUndo(id);
    },
    [onUndo]
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: isOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.2 },
        className: "fixed inset-0 z-[9990] bg-black/40 backdrop-blur-sm",
        onClick: onClose
      },
      "history-backdrop"
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.aside,
      {
        initial: { x: "100%" },
        animate: { x: 0 },
        exit: { x: "100%" },
        transition: { type: "spring", damping: 28, stiffness: 280 },
        className: "fixed right-0 top-0 h-full w-80 z-[9991] bg-zinc-900 border-l border-zinc-700/50 flex flex-col shadow-2xl",
        "data-ocid": "action_history.sheet",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3 border-b border-zinc-700/50 bg-zinc-900/95", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-zinc-100", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(History, { size: 18, className: "text-green-400" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-sm", children: "Action History" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              actions.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: onClear,
                  className: "text-xs text-zinc-500 hover:text-zinc-300 transition-colors px-2 py-1 rounded border border-zinc-700/50 hover:border-zinc-600",
                  "data-ocid": "action_history.clear_button",
                  children: "Clear All"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: onClose,
                  className: "text-zinc-500 hover:text-zinc-200 transition-colors p-1 rounded",
                  "aria-label": "Close action history",
                  "data-ocid": "action_history.close_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 18 })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex-1 overflow-y-auto py-2 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-zinc-700",
              "data-ocid": "action_history.list",
              children: actions.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex flex-col items-center justify-center h-full text-center px-6",
                  "data-ocid": "action_history.empty_state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(History, { size: 36, className: "text-zinc-600 mb-3" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-zinc-500 text-sm", children: "No actions yet. Start using the vault!" })
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-0.5 px-2", children: actions.map((action, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.li,
                {
                  initial: { opacity: 0, x: 20 },
                  animate: { opacity: 1, x: 0 },
                  transition: { delay: i * 0.03 },
                  className: `group flex items-start gap-3 px-3 py-2.5 rounded-lg transition-colors ${action.undone ? "opacity-40" : "hover:bg-zinc-800/60"}`,
                  "data-ocid": `action_history.item.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: `mt-0.5 shrink-0 ${TYPE_COLORS[action.type]}`,
                        children: TYPE_ICONS[action.type]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: `text-xs font-medium truncate ${action.undone ? "line-through text-zinc-500" : "text-zinc-200"}`,
                          children: action.label
                        }
                      ),
                      action.detail && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-zinc-500 truncate mt-0.5", children: action.detail }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-zinc-600 mt-0.5", children: relativeTime(action.timestamp) })
                    ] }),
                    action.undoFn && !action.undone && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => handleUndo(action.id),
                        className: "shrink-0 opacity-0 group-hover:opacity-100 transition-opacity text-yellow-400 hover:text-yellow-300 p-1 rounded",
                        title: "Undo this action",
                        "aria-label": `Undo: ${action.label}`,
                        "data-ocid": `action_history.undo_button.${i + 1}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { size: 12 })
                      }
                    ),
                    action.undone && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 text-[10px] text-yellow-500/60 italic", children: "undone" })
                  ]
                },
                action.id
              )) })
            }
          ),
          actions.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-2 border-t border-zinc-700/50 bg-zinc-900/95", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-zinc-600 text-center", children: [
            "Showing last ",
            Math.min(actions.length, 20),
            " actions"
          ] }) })
        ]
      },
      "history-drawer"
    )
  ] }) });
}
export {
  ActionHistoryDrawer,
  ActionHistoryDrawer as default
};
