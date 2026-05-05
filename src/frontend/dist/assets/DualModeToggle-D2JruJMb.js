import { h as createLucideIcon, j as jsxRuntimeExports, r as reactExports, m as motion, aN as Layers, d as cn } from "./index-DejwtqRQ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M8 14s1.5 2 4 2 4-2 4-2", key: "1y1vjs" }],
  ["line", { x1: "9", x2: "9.01", y1: "9", y2: "9", key: "yxxnd0" }],
  ["line", { x1: "15", x2: "15.01", y1: "9", y2: "9", key: "1p4y9e" }]
];
const Smile = createLucideIcon("smile", __iconNode);
class DualModeBoundary extends reactExports.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(err, info) {
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}
const STORAGE_KEY = "rps-vault-ui-mode";
const STYLE_ID = "rps-dual-mode-style";
const CASUAL_CSS = `
  body.vault-casual-mode {
    --vault-text-scale: 1.06;
    --vault-spacing-scale: 1.1;
  }
  body.vault-casual-mode *:not(svg):not(path):not(circle):not(g) {
    font-size: calc(1em * var(--vault-text-scale, 1));
  }
  body.vault-casual-mode [data-casual-hide="true"] {
    display: none !important;
  }
  body.vault-casual-mode button, body.vault-casual-mode a {
    min-height: 44px;
    padding-top: 0.5rem;
    padding-bottom: 0.5rem;
  }
  body.vault-casual-mode .text-xs { font-size: 0.8rem !important; }
  body.vault-casual-mode .text-sm { font-size: 0.925rem !important; }
`;
const HARDCORE_CSS = `
  body.vault-hardcore-mode {
    --vault-text-scale: 1;
  }
  body.vault-hardcore-mode [data-casual-hide="true"] {
    display: revert !important;
  }
`;
function injectStyle(mode) {
  try {
    let el = document.getElementById(STYLE_ID);
    if (!el) {
      el = document.createElement("style");
      el.id = STYLE_ID;
      document.head.appendChild(el);
    }
    el.textContent = mode === "casual" ? CASUAL_CSS : HARDCORE_CSS;
    document.body.classList.remove("vault-casual-mode", "vault-hardcore-mode");
    document.body.classList.add(
      mode === "casual" ? "vault-casual-mode" : "vault-hardcore-mode"
    );
  } catch {
  }
}
function useDualMode() {
  const [mode, setMode] = reactExports.useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ?? "casual";
    } catch {
      return "casual";
    }
  });
  reactExports.useEffect(() => {
    injectStyle(mode);
  }, [mode]);
  const toggleMode = reactExports.useCallback(() => {
    setMode((prev) => {
      const next = prev === "casual" ? "hardcore" : "casual";
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
      }
      return next;
    });
  }, []);
  reactExports.useEffect(() => {
    const handler = () => toggleMode();
    window.addEventListener("vault:toggle-dual-mode", handler);
    return () => window.removeEventListener("vault:toggle-dual-mode", handler);
  }, [toggleMode]);
  return { mode, toggleMode };
}
function DualModeToggleInner() {
  const { mode, toggleMode } = useDualMode();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.button,
    {
      type: "button",
      onClick: toggleMode,
      "data-ocid": "dual-mode.toggle",
      "aria-label": `Switch to ${mode === "casual" ? "Hardcore" : "Casual"} mode`,
      title: `${mode === "casual" ? "Casual" : "Pro"} Mode — click to switch`,
      className: cn(
        "fixed top-[4.75rem] right-4 z-[42] flex items-center gap-1.5 px-2.5 py-1.5 rounded-full",
        "border text-xs font-bold transition-all duration-200 shadow-lg",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500/50",
        mode === "casual" ? "bg-zinc-800/90 border-zinc-600/60 text-zinc-300 hover:bg-zinc-700/90" : "bg-green-500/15 border-green-500/40 text-green-400 hover:bg-green-500/20"
      ),
      whileHover: { scale: 1.05 },
      whileTap: { scale: 0.95 },
      children: mode === "casual" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Smile, { className: "w-3 h-3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "CS" })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Layers, { className: "w-3 h-3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "HC" })
      ] })
    }
  );
}
function DualModeToggle() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(DualModeBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DualModeToggleInner, {}) });
}
export {
  DualModeToggle,
  useDualMode
};
