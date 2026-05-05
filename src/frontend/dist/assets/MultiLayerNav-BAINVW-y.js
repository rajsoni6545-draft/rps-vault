import { j as jsxRuntimeExports, r as reactExports, aR as useRouter, aw as ChevronLeft, H as ChevronDown, A as AnimatePresence, m as motion } from "./index-DejwtqRQ.js";
const ROUTE_LABELS = {
  "/vault": "Dashboard",
  "/vault/notes": "Notes",
  "/vault/files": "Files",
  "/vault/search": "Search",
  "/vault/activity": "Activity",
  "/vault/share": "Shared Links",
  "/vault/tools": "Tools",
  "/vault/study/planner": "Study Planner",
  "/vault/study/tasks": "Tasks",
  "/vault/study/organizer": "Notes Organizer",
  "/vault/study/bookmarks": "Bookmarks",
  "/vault/study/revision": "Quick Revision",
  "/vault/study/quiz": "Quiz",
  "/vault/study/analytics": "Analytics",
  "/vault/leaderboard": "Leaderboard"
};
function getLabel(path) {
  return ROUTE_LABELS[path] ?? path.split("/").pop() ?? path;
}
let _stackListeners = [];
let _navStack = [];
function notifyStackListeners() {
  for (const l of _stackListeners) l([..._navStack]);
}
function useNavStack() {
  const [stack, setStack] = reactExports.useState([..._navStack]);
  const router = useRouter();
  const lastPath = reactExports.useRef("");
  reactExports.useEffect(() => {
    var _a;
    const listener = (s) => setStack(s);
    _stackListeners.push(listener);
    const currentPath = window.location.pathname;
    if (currentPath && currentPath !== lastPath.current) {
      lastPath.current = currentPath;
      const entry = {
        path: currentPath,
        label: getLabel(currentPath)
      };
      if (((_a = _navStack[_navStack.length - 1]) == null ? void 0 : _a.path) !== currentPath) {
        _navStack = [..._navStack.slice(-9), entry];
        notifyStackListeners();
      }
    }
    const trackPath = () => {
      var _a2;
      const newPath = window.location.pathname;
      if (newPath !== lastPath.current) {
        lastPath.current = newPath;
        const entry = {
          path: newPath,
          label: getLabel(newPath)
        };
        if (((_a2 = _navStack[_navStack.length - 1]) == null ? void 0 : _a2.path) !== newPath) {
          _navStack = [..._navStack.slice(-9), entry];
          notifyStackListeners();
        }
      }
    };
    window.addEventListener("popstate", trackPath);
    const interval = setInterval(trackPath, 500);
    return () => {
      window.removeEventListener("popstate", trackPath);
      clearInterval(interval);
      _stackListeners = _stackListeners.filter((l) => l !== listener);
    };
  }, []);
  const navigateTo = reactExports.useCallback(
    (path) => {
      try {
        router.history.push(path);
        const idx = _navStack.findIndex((e) => e.path === path);
        if (idx >= 0) {
          _navStack = _navStack.slice(0, idx + 1);
          notifyStackListeners();
        }
      } catch {
        window.location.pathname = path;
      }
    },
    [router]
  );
  return { stack, navigateTo };
}
function MultiLayerNavInner() {
  const { stack, navigateTo } = useNavStack();
  const [dropdownOpen, setDropdownOpen] = reactExports.useState(false);
  const dropdownRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!dropdownOpen) return;
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [dropdownOpen]);
  if (stack.length < 2) return null;
  const current = stack[stack.length - 1];
  const previous = stack[stack.length - 2];
  const stepsBack = stack.length - 1;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "multi_layer_nav.panel",
      className: "w-full flex items-center gap-2 px-3 h-10 bg-zinc-800/40 backdrop-blur border-b border-zinc-700/30 text-sm select-none relative z-30",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: dropdownRef, className: "relative flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              "aria-label": "Navigate back",
              onClick: () => navigateTo(previous.path),
              "data-ocid": "multi_layer_nav.back_button",
              className: "flex items-center gap-1 text-zinc-400 hover:text-green-400 transition-colors px-1.5 py-0.5 rounded",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 14 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "max-w-[120px] truncate", children: previous.label })
              ]
            }
          ),
          stepsBack > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              "aria-label": "Show navigation history",
              onClick: () => setDropdownOpen((o) => !o),
              "data-ocid": "multi_layer_nav.history_toggle",
              className: "flex items-center gap-0.5 text-zinc-500 hover:text-zinc-300 transition-colors px-1 py-0.5 rounded text-xs",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  "(",
                  stepsBack,
                  " back)"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ChevronDown,
                  {
                    size: 12,
                    className: `transition-transform ${dropdownOpen ? "rotate-180" : ""}`
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: dropdownOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: -6 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: -6 },
              transition: { duration: 0.15 },
              "data-ocid": "multi_layer_nav.dropdown",
              className: "absolute top-full left-0 mt-1 min-w-[180px] rounded-xl border border-zinc-700/60 bg-zinc-800/95 backdrop-blur-xl shadow-xl py-1 z-50",
              children: stack.map((entry, idx) => {
                const isCurrent = idx === stack.length - 1;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      if (!isCurrent) navigateTo(entry.path);
                      setDropdownOpen(false);
                    },
                    "data-ocid": `multi_layer_nav.history_item.${idx + 1}`,
                    disabled: isCurrent,
                    className: `w-full text-left px-3 py-1.5 text-sm transition-colors flex items-center gap-2 ${isCurrent ? "text-green-400 font-medium cursor-default" : "text-zinc-300 hover:bg-zinc-700/50"}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-zinc-500 w-4 text-center", children: idx + 1 }),
                      entry.label,
                      isCurrent && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto text-[10px] text-zinc-500", children: "current" })
                    ]
                  },
                  `${entry.path}-${idx}`
                );
              })
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-zinc-600", children: "/" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "text-zinc-200 font-medium truncate max-w-[160px]",
            "data-ocid": "multi_layer_nav.current_page",
            children: current.label
          }
        )
      ]
    }
  );
}
function MultiLayerNav() {
  try {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(MultiLayerNavInner, {});
  } catch {
    return null;
  }
}
export {
  MultiLayerNav,
  useNavStack
};
