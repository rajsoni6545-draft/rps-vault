const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/jszip.min-CPwIS6Tn.js","assets/index-DejwtqRQ.js","assets/index-VzmBhSRu.css","assets/jspdf.es.min-vxbwhCPB.js","assets/pptxgen.es-C0dzMPvn.js","assets/index-D3m1Rt5L.js"])))=>i.map(i=>d[i]);
import { h as createLucideIcon, r as reactExports, j as jsxRuntimeExports, s as SectionErrorBoundary, ai as Calculator, i as Badge, aj as Settings2, d as cn, A as AnimatePresence, m as motion, ae as RefreshCw, O as History, ak as ChevronUp, H as ChevronDown, Z as Zap, T as Trash2, al as Wrench, B as Button, w as ArrowRight, F as FileText, am as Package, ab as CircleAlert, an as __vitePreload, J as ue } from "./index-DejwtqRQ.js";
import { C as Clock } from "./clock-BLJTdzBc.js";
import { D as Download } from "./download-KE1ZmdTY.js";
import { P as Presentation } from "./presentation-CmMoVMQB.js";
import { L as LoaderCircle } from "./loader-circle-K4oqGKqY.js";
import { C as CircleCheck } from "./circle-check-Dn4-vAJG.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      key: "uqj9uw"
    }
  ],
  ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }],
  ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }]
];
const Volume2 = createLucideIcon("volume-2", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      key: "uqj9uw"
    }
  ],
  ["line", { x1: "22", x2: "16", y1: "9", y2: "15", key: "1ewh16" }],
  ["line", { x1: "16", x2: "22", y1: "9", y2: "15", key: "5ykzw1" }]
];
const VolumeX = createLucideIcon("volume-x", __iconNode);
const ALLOWED_CHARS = /^[0-9+\-*/^().,%\s\w]*$/;
function parseTimeExpression(expr) {
  const cleaned = expr.trim();
  const timePattern = /^(\d+(?:\.\d+)?)\s*h\s*(\d+(?:\.\d+)?)\s*m\s*([+-])\s*(\d+(?:\.\d+)?)\s*h\s*(\d+(?:\.\d+)?)\s*m$/i;
  const m = cleaned.match(timePattern);
  if (!m) return null;
  const [, h1, m1, op, h2, m2] = m;
  const totalMins1 = Number.parseFloat(h1) * 60 + Number.parseFloat(m1);
  const totalMins2 = Number.parseFloat(h2) * 60 + Number.parseFloat(m2);
  let result = op === "+" ? totalMins1 + totalMins2 : totalMins1 - totalMins2;
  if (result < 0) result = 0;
  const hours = Math.floor(result / 60);
  const mins = Math.round(result % 60);
  return `${hours}h ${mins}m`;
}
function parsePercentage(expr) {
  const cleaned = expr.trim();
  const ofMatch = cleaned.match(
    /^(\d+(?:\.\d+)?)\s*%\s*of\s*(\d+(?:\.\d+)?)$/i
  );
  if (ofMatch) {
    return String(
      Number.parseFloat(ofMatch[2]) * (Number.parseFloat(ofMatch[1]) / 100)
    );
  }
  const addMatch = cleaned.match(/^(\d+(?:\.\d+)?)\s*\+\s*(\d+(?:\.\d+)?)%$/);
  if (addMatch) {
    return String(
      Number.parseFloat(addMatch[1]) * (1 + Number.parseFloat(addMatch[2]) / 100)
    );
  }
  const subMatch = cleaned.match(/^(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)%$/);
  if (subMatch) {
    return String(
      Number.parseFloat(subMatch[1]) * (1 - Number.parseFloat(subMatch[2]) / 100)
    );
  }
  return null;
}
function solveEquation(expr) {
  const cleaned = expr.trim();
  if (!cleaned.includes("=") || !cleaned.includes("x")) return null;
  const parts = cleaned.split("=");
  if (parts.length !== 2) return null;
  const [lhsRaw, rhsRaw] = parts;
  const lhs = lhsRaw.trim();
  const rhs = rhsRaw.trim();
  const rhsNum = Number.parseFloat(rhs);
  if (Number.isNaN(rhsNum)) return null;
  if (lhs === "x") return `x = ${rhsNum}`;
  const axMatch = lhs.match(/^(-?\d*\.?\d*)x$/);
  if (axMatch) {
    const aStr = axMatch[1];
    const a = aStr === "" || aStr === "+" ? 1 : aStr === "-" ? -1 : Number.parseFloat(aStr);
    if (a === 0) return null;
    return `x = ${rhsNum / a}`;
  }
  const axbMatch = lhs.match(/^(-?\d*\.?\d*)x\s*([+-])\s*(\d+\.?\d*)$/);
  if (axbMatch) {
    const aStr = axbMatch[1];
    const a = aStr === "" || aStr === "+" ? 1 : aStr === "-" ? -1 : Number.parseFloat(aStr);
    const sign = axbMatch[2] === "+" ? 1 : -1;
    const b = Number.parseFloat(axbMatch[3]) * sign;
    if (a === 0) return null;
    return `x = ${(rhsNum - b) / a}`;
  }
  const xdivMatch = lhs.match(/^x\s*\/\s*(-?\d+\.?\d*)$/);
  if (xdivMatch) {
    const a = Number.parseFloat(xdivMatch[1]);
    if (a === 0) return null;
    return `x = ${rhsNum * a}`;
  }
  return null;
}
function safeEval(expr, precision) {
  if (!expr.trim()) return { result: "", hasError: false };
  const timeResult = parseTimeExpression(expr);
  if (timeResult !== null) return { result: timeResult, hasError: false };
  const pctResult = parsePercentage(expr);
  if (pctResult !== null) {
    const num = Number.parseFloat(pctResult);
    return {
      result: Number.isNaN(num) ? pctResult : Number.parseFloat(num.toFixed(precision)).toString(),
      hasError: false
    };
  }
  const eqResult = solveEquation(expr);
  if (eqResult !== null) return { result: eqResult, hasError: false };
  if (!ALLOWED_CHARS.test(expr)) return { result: "Error", hasError: true };
  const sanitised = expr.replace(/\bsin\b/g, "Math.sin").replace(/\bcos\b/g, "Math.cos").replace(/\btan\b/g, "Math.tan").replace(/\bln\b/g, "Math.log").replace(/\blog\b/g, "Math.log10").replace(/\bsqrt\b/g, "Math.sqrt").replace(/\babs\b/g, "Math.abs").replace(/\bπ\b/g, String(Math.PI)).replace(/\bpi\b/gi, String(Math.PI)).replace(/\be\b/g, String(Math.E)).replace(/\^/g, "**");
  try {
    const fn = new Function(`"use strict"; return (${sanitised})`);
    const raw = fn();
    if (typeof raw !== "number" || !Number.isFinite(raw)) {
      return { result: "Error", hasError: true };
    }
    return {
      result: Number.parseFloat(raw.toFixed(precision)).toString(),
      hasError: false
    };
  } catch {
    return { result: "Error", hasError: true };
  }
}
const CONVERSIONS = {
  length: {
    units: ["m", "km", "cm", "ft", "in", "mi"],
    toBase: { m: 1, km: 1e3, cm: 0.01, ft: 0.3048, in: 0.0254, mi: 1609.344 }
  },
  weight: {
    units: ["kg", "g", "lb", "oz"],
    toBase: { kg: 1, g: 1e-3, lb: 0.453592, oz: 0.0283495 }
  },
  speed: {
    units: ["m/s", "km/h", "mph"],
    toBase: { "m/s": 1, "km/h": 1 / 3.6, mph: 0.44704 }
  }
};
function convertUnit(value, from, to, category) {
  const cat = CONVERSIONS[category];
  const baseValue = value * (cat.toBase[from] ?? 1);
  return baseValue / (cat.toBase[to] ?? 1);
}
function getSoundEnabled() {
  try {
    return localStorage.getItem("rps-vault-calc-sound") !== "false";
  } catch {
    return true;
  }
}
function getVolume() {
  try {
    const v = Number.parseFloat(
      localStorage.getItem("rps-vault-calc-volume") ?? "0.7"
    );
    return Number.isNaN(v) ? 0.7 : Math.max(0, Math.min(1, v));
  } catch {
    return 0.7;
  }
}
function playTone(frequency, duration, gainValue, type = "sine", endFrequency) {
  if (!getSoundEnabled()) return;
  const volume = getVolume();
  try {
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);
    if (endFrequency !== void 0) {
      osc.frequency.linearRampToValueAtTime(
        endFrequency,
        ctx.currentTime + duration / 1e3
      );
    }
    gainNode.gain.setValueAtTime(gainValue * volume, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(
      1e-3,
      ctx.currentTime + duration / 1e3
    );
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + duration / 1e3);
    osc.onended = () => {
      ctx.close();
    };
  } catch {
  }
}
const sounds = {
  click: () => playTone(880, 50, 0.1, "square"),
  result: () => {
    playTone(440, 100, 0.12, "sine");
    setTimeout(() => playTone(880, 100, 0.12, "sine"), 110);
  },
  error: () => playTone(220, 150, 0.15, "sawtooth"),
  modeSwitch: () => playTone(440, 200, 0.1, "sine", 660),
  open: () => playTone(200, 300, 0.12, "sine", 800),
  close: () => playTone(800, 300, 0.12, "sine", 200)
};
function loadHistory() {
  try {
    const raw = localStorage.getItem("rps-vault-calc-session");
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 50) : [];
  } catch {
    return [];
  }
}
function saveHistory(entries) {
  try {
    localStorage.setItem(
      "rps-vault-calc-session",
      JSON.stringify(entries.slice(0, 50))
    );
  } catch {
  }
}
function newLine(expression = "") {
  return { id: crypto.randomUUID(), expression, result: "", hasError: false };
}
function useCalculator() {
  const [mode, setMode] = reactExports.useState("basic");
  const [activeTab, setActiveTab] = reactExports.useState("pad");
  const [lines, setLines] = reactExports.useState(() => [newLine()]);
  const [activeLineId, setActiveLineId] = reactExports.useState("");
  const [history, setHistory] = reactExports.useState(loadHistory);
  const [memory, setMemory] = reactExports.useState(0);
  const [precision, setPrecision] = reactExports.useState(4);
  const [soundEnabled, setSoundEnabled] = reactExports.useState(getSoundEnabled);
  const [volume, setVolume] = reactExports.useState(getVolume);
  const [showHistory, setShowHistory] = reactExports.useState(false);
  const [converter, setConverter] = reactExports.useState({
    category: "length",
    value: "",
    fromUnit: "m",
    toUnit: "km",
    result: ""
  });
  const debounceTimers = reactExports.useRef(
    /* @__PURE__ */ new Map()
  );
  const linesRef = reactExports.useRef(lines);
  linesRef.current = lines;
  reactExports.useEffect(() => {
    try {
      localStorage.setItem("rps-vault-calc-sound", String(soundEnabled));
    } catch {
    }
  }, [soundEnabled]);
  reactExports.useEffect(() => {
    try {
      localStorage.setItem("rps-vault-calc-volume", String(volume));
    } catch {
    }
  }, [volume]);
  const evaluateLine = reactExports.useCallback(
    (id, expression, prec) => {
      const existing = debounceTimers.current.get(id);
      if (existing) clearTimeout(existing);
      const timer = setTimeout(() => {
        debounceTimers.current.delete(id);
        if (!expression.trim()) {
          setLines(
            (prev) => prev.map(
              (l) => l.id === id ? { ...l, result: "", hasError: false } : l
            )
          );
          return;
        }
        const { result, hasError } = safeEval(expression, prec);
        setLines(
          (prev) => prev.map((l) => l.id === id ? { ...l, result, hasError } : l)
        );
      }, 100);
      debounceTimers.current.set(id, timer);
    },
    []
  );
  const updateLine = reactExports.useCallback(
    (id, expression) => {
      setLines(
        (prev) => prev.map((l) => l.id === id ? { ...l, expression } : l)
      );
      evaluateLine(id, expression, precision);
    },
    [evaluateLine, precision]
  );
  const addLine = reactExports.useCallback(() => {
    const line = newLine();
    setLines((prev) => [...prev, line]);
    setActiveLineId(line.id);
    sounds.click();
  }, []);
  const removeLine = reactExports.useCallback((id) => {
    setLines((prev) => {
      if (prev.length <= 1) return [newLine()];
      return prev.filter((l) => l.id !== id);
    });
  }, []);
  const commitLine = reactExports.useCallback((id) => {
    const line = linesRef.current.find((l) => l.id === id);
    if (!line || !line.expression.trim() || !line.result || line.hasError)
      return;
    const entry = {
      expression: line.expression,
      result: line.result,
      timestamp: Date.now()
    };
    setHistory((h) => {
      const updated = [entry, ...h].slice(0, 50);
      saveHistory(updated);
      return updated;
    });
    sounds.result();
  }, []);
  const clearPad = reactExports.useCallback(() => {
    const line = newLine();
    setLines([line]);
    setActiveLineId(line.id);
  }, []);
  const loadFromHistory = reactExports.useCallback(
    (entry) => {
      const line = newLine(entry.expression);
      const { result, hasError } = safeEval(entry.expression, precision);
      line.result = result;
      line.hasError = hasError;
      setLines((prev) => [...prev, line]);
      setActiveLineId(line.id);
      setActiveTab("pad");
      sounds.click();
    },
    [precision]
  );
  const clearHistory = reactExports.useCallback(() => {
    setHistory([]);
    saveHistory([]);
  }, []);
  const memoryAdd = reactExports.useCallback((lineId) => {
    const line = linesRef.current.find((l) => l.id === lineId);
    if (!line || !line.result || line.hasError) return;
    const num = Number.parseFloat(line.result);
    if (!Number.isNaN(num)) setMemory((m) => m + num);
    sounds.click();
  }, []);
  const memorySub = reactExports.useCallback((lineId) => {
    const line = linesRef.current.find((l) => l.id === lineId);
    if (!line || !line.result || line.hasError) return;
    const num = Number.parseFloat(line.result);
    if (!Number.isNaN(num)) setMemory((m) => m - num);
    sounds.click();
  }, []);
  const memoryRecall = reactExports.useCallback(
    (lineId) => {
      var _a;
      const memStr = String(memory);
      setLines(
        (prev) => prev.map(
          (l) => l.id === lineId ? { ...l, expression: l.expression + memStr } : l
        )
      );
      const currentExpr = (((_a = linesRef.current.find((l) => l.id === lineId)) == null ? void 0 : _a.expression) ?? "") + memStr;
      evaluateLine(lineId, currentExpr, precision);
      sounds.click();
    },
    [memory, evaluateLine, precision]
  );
  const memoryClear = reactExports.useCallback(() => {
    setMemory(0);
    sounds.click();
  }, []);
  const toggleMode = reactExports.useCallback(() => {
    sounds.modeSwitch();
    setMode((m) => m === "basic" ? "scientific" : "basic");
  }, []);
  const updateConverter = reactExports.useCallback(
    (patch) => {
      setConverter((prev) => {
        const next = { ...prev, ...patch };
        if (next.value) {
          const num = Number.parseFloat(next.value);
          if (!Number.isNaN(num)) {
            const res = convertUnit(
              num,
              next.fromUnit,
              next.toUnit,
              next.category
            );
            next.result = Number.parseFloat(res.toFixed(precision)).toString();
          } else {
            next.result = "Error";
          }
        } else {
          next.result = "";
        }
        return next;
      });
    },
    [precision]
  );
  const setCategoryUnits = reactExports.useCallback((category) => {
    const units = CONVERSIONS[category].units;
    setConverter((prev) => ({
      ...prev,
      category,
      fromUnit: units[0],
      toUnit: units[1],
      value: "",
      result: ""
    }));
  }, []);
  return {
    mode,
    toggleMode,
    activeTab,
    setActiveTab,
    lines,
    updateLine,
    addLine,
    removeLine,
    commitLine,
    clearPad,
    activeLineId,
    setActiveLineId,
    history,
    loadFromHistory,
    clearHistory,
    showHistory,
    setShowHistory,
    memory,
    memoryAdd,
    memorySub,
    memoryRecall,
    memoryClear,
    precision,
    setPrecision,
    soundEnabled,
    setSoundEnabled,
    volume,
    setVolume,
    converter,
    updateConverter,
    setCategoryUnits,
    CONVERSIONS
  };
}
const BASIC_BUTTONS = [
  [
    { label: "(", key: "lparen" },
    { label: ")", key: "rparen" },
    { label: "%", key: "pct" },
    { label: "÷", key: "div" }
  ],
  [
    { label: "7", key: "n7" },
    { label: "8", key: "n8" },
    { label: "9", key: "n9" },
    { label: "×", key: "mul" }
  ],
  [
    { label: "4", key: "n4" },
    { label: "5", key: "n5" },
    { label: "6", key: "n6" },
    { label: "−", key: "sub" }
  ],
  [
    { label: "1", key: "n1" },
    { label: "2", key: "n2" },
    { label: "3", key: "n3" },
    { label: "+", key: "add" }
  ],
  [
    { label: "0", key: "n0" },
    { label: ".", key: "dot" },
    { label: "⌫", key: "bksp" },
    { label: "=", key: "eq" }
  ]
];
const SCI_EXTRA = [
  "sin(",
  "cos(",
  "tan(",
  "ln(",
  "log(",
  "sqrt(",
  "^",
  "π",
  "e",
  "(",
  ")",
  "⌫"
];
const BTN_MAP = { "÷": "/", "×": "*", "−": "-" };
function CalcButton({
  label,
  onClick,
  variant = "default",
  wide,
  ocid
}) {
  const base = "flex items-center justify-center rounded-xl font-mono text-sm font-bold select-none cursor-pointer transition-all duration-150 active:scale-95 min-h-[44px]";
  const variants = {
    default: "bg-card border border-border text-foreground hover:border-primary/40 hover:bg-primary/5",
    operator: "bg-primary/10 border border-primary/30 text-primary hover:bg-primary/20 hover:border-primary/50",
    equals: "bg-primary border border-primary text-primary-foreground hover:opacity-90 shadow-lg shadow-primary/20",
    function: "bg-muted/50 border border-border/60 text-muted-foreground hover:text-foreground hover:border-primary/30 text-xs"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      onClick,
      "data-ocid": ocid,
      className: cn(base, variants[variant], wide && "col-span-2"),
      children: label
    }
  );
}
function CalcLinePad({
  line,
  isActive,
  onFocus,
  onChange,
  onEnter,
  onDelete,
  onCommit
}) {
  const inputRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    var _a;
    if (isActive) (_a = inputRef.current) == null ? void 0 : _a.focus();
  }, [isActive]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "calc-line-row",
      className: cn(
        "flex items-center gap-2 rounded-xl px-3 py-2 border transition-all duration-150",
        isActive ? "border-primary/50 bg-primary/5 shadow-sm shadow-primary/10" : "border-border/40 bg-card/50 hover:border-border"
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            ref: inputRef,
            type: "text",
            value: line.expression,
            onChange: (e) => onChange(e.target.value),
            onFocus,
            onKeyDown: (e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                onEnter();
              }
              if (e.key === "Backspace" && !line.expression) {
                e.preventDefault();
                onDelete();
              }
              if (e.key === "=") {
                e.preventDefault();
                onCommit();
              }
            },
            placeholder: "Enter expression…",
            className: "flex-1 bg-transparent font-mono text-sm text-foreground placeholder:text-muted-foreground/40 outline-none min-w-0",
            "data-ocid": "calc-expression-input",
            autoComplete: "off",
            autoCorrect: "off",
            spellCheck: false
          }
        ),
        line.result && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: cn(
              "shrink-0 font-mono text-sm font-bold px-2 py-0.5 rounded-lg",
              line.hasError ? "text-destructive bg-destructive/10 border border-destructive/20" : "text-primary bg-primary/10 border border-primary/20"
            ),
            "data-ocid": "calc-result-display",
            children: [
              "= ",
              line.result
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: onDelete,
            className: "shrink-0 text-muted-foreground hover:text-destructive transition-colors p-1 rounded",
            "data-ocid": "calc-delete-line-btn",
            children: "×"
          }
        )
      ]
    }
  );
}
function ConverterPanel({ calc }) {
  const { converter, updateConverter, setCategoryUnits } = calc;
  const categories = ["length", "weight", "speed"];
  const units = CONVERSIONS[converter.category].units;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "calc-converter-panel", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: categories.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => {
          setCategoryUnits(cat);
          sounds.click();
        },
        "data-ocid": `calc-converter-category-${cat}`,
        className: cn(
          "flex-1 py-2 rounded-xl text-xs font-semibold border capitalize transition-all",
          converter.category === cat ? "bg-primary/15 border-primary/50 text-primary shadow-sm shadow-primary/10" : "bg-card border-border text-muted-foreground hover:border-primary/30"
        ),
        children: cat
      },
      cat
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        type: "number",
        value: converter.value,
        onChange: (e) => updateConverter({ value: e.target.value }),
        placeholder: "Enter value…",
        className: "w-full bg-card border border-border rounded-xl px-4 py-3 font-mono text-foreground placeholder:text-muted-foreground/40 outline-none focus:border-primary/50 transition-colors",
        "data-ocid": "calc-converter-input"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "select",
        {
          value: converter.fromUnit,
          onChange: (e) => updateConverter({ fromUnit: e.target.value }),
          className: "flex-1 bg-card border border-border rounded-xl px-3 py-2.5 text-foreground text-sm outline-none focus:border-primary/50",
          "data-ocid": "calc-converter-from-unit",
          children: units.map((u) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: u, children: u }, u))
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground font-bold text-lg shrink-0", children: "→" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "select",
        {
          value: converter.toUnit,
          onChange: (e) => updateConverter({ toUnit: e.target.value }),
          className: "flex-1 bg-card border border-border rounded-xl px-3 py-2.5 text-foreground text-sm outline-none focus:border-primary/50",
          "data-ocid": "calc-converter-to-unit",
          children: units.map((u) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: u, children: u }, u))
        }
      )
    ] }),
    converter.result && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: cn(
          "rounded-xl px-4 py-3 font-mono text-lg font-bold text-center border",
          converter.result === "Error" ? "bg-destructive/10 border-destructive/30 text-destructive" : "bg-primary/10 border-primary/30 text-primary"
        ),
        "data-ocid": "calc-converter-result",
        children: [
          converter.result,
          " ",
          converter.toUnit
        ]
      }
    )
  ] });
}
function HistoryPanel({ calc }) {
  const { history, loadFromHistory, clearHistory } = calc;
  if (!history.length) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-10 text-muted-foreground text-sm",
        "data-ocid": "calc-history-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-8 h-8 mx-auto mb-2 opacity-30" }),
          "No calculations yet. Use = or Enter to save a calculation."
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "space-y-1.5 max-h-64 overflow-y-auto pr-1",
      "data-ocid": "calc-history-list",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground font-medium", children: [
            "Last ",
            history.length,
            " calculations"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => {
                clearHistory();
                sounds.click();
              },
              className: "text-xs text-muted-foreground hover:text-destructive transition-colors flex items-center gap-1",
              "data-ocid": "calc-history-clear-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3 h-3" }),
                " Clear"
              ]
            }
          )
        ] }),
        history.map((entry, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => loadFromHistory(entry),
            "data-ocid": `calc-history-item.${i + 1}`,
            className: "w-full text-left rounded-xl px-3 py-2.5 border border-border hover:border-primary/40 hover:bg-primary/5 transition-all group",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-sm text-foreground group-hover:text-foreground truncate", children: entry.expression }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-mono text-xs text-primary mt-0.5", children: [
                "= ",
                entry.result
              ] })
            ]
          },
          `${entry.timestamp}-${i}`
        ))
      ]
    }
  );
}
function CalcSettings({ calc }) {
  const {
    soundEnabled,
    setSoundEnabled,
    volume,
    setVolume,
    precision,
    setPrecision,
    mode,
    toggleMode
  } = calc;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "space-y-4 p-4 rounded-xl bg-card border border-border",
      "data-ocid": "calc-settings-panel",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "Calculator Settings" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-foreground", children: [
            soundEnabled ? /* @__PURE__ */ jsxRuntimeExports.jsx(Volume2, { className: "w-4 h-4 text-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(VolumeX, { className: "w-4 h-4 text-muted-foreground" }),
            "Sound Effects"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setSoundEnabled((v) => !v),
              "data-ocid": "calc-sound-toggle",
              className: cn(
                "relative w-10 h-5.5 rounded-full transition-colors border",
                soundEnabled ? "bg-primary border-primary" : "bg-muted border-border"
              ),
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: cn(
                    "absolute top-0.5 w-4 h-4 rounded-full bg-card shadow transition-transform",
                    soundEnabled ? "translate-x-5" : "translate-x-0.5"
                  )
                }
              )
            }
          )
        ] }),
        soundEnabled && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "label",
            {
              className: "text-xs text-muted-foreground",
              htmlFor: "calc-volume",
              children: [
                "Volume: ",
                Math.round(volume * 100),
                "%"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "calc-volume",
              type: "range",
              min: "0",
              max: "1",
              step: "0.05",
              value: volume,
              onChange: (e) => setVolume(Number.parseFloat(e.target.value)),
              className: "w-full accent-primary",
              "data-ocid": "calc-volume-slider"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "label",
            {
              className: "text-xs text-muted-foreground",
              htmlFor: "calc-precision",
              children: [
                "Decimal precision: ",
                precision
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "calc-precision",
              type: "range",
              min: "0",
              max: "10",
              step: "1",
              value: precision,
              onChange: (e) => setPrecision(Number.parseInt(e.target.value, 10)),
              className: "w-full accent-primary",
              "data-ocid": "calc-precision-slider"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground", children: "Scientific Mode" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: toggleMode,
              "data-ocid": "calc-mode-toggle",
              className: cn(
                "relative w-10 h-5.5 rounded-full transition-colors border",
                mode === "scientific" ? "bg-primary border-primary" : "bg-muted border-border"
              ),
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: cn(
                    "absolute top-0.5 w-4 h-4 rounded-full bg-card shadow transition-transform",
                    mode === "scientific" ? "translate-x-5" : "translate-x-0.5"
                  )
                }
              )
            }
          )
        ] })
      ]
    }
  );
}
function VaultCalculatorInner() {
  var _a;
  const calc = useCalculator();
  const {
    mode,
    toggleMode,
    activeTab,
    setActiveTab,
    lines,
    updateLine,
    addLine,
    removeLine,
    commitLine,
    clearPad,
    activeLineId,
    setActiveLineId,
    memory,
    memoryAdd,
    memorySub,
    memoryRecall,
    memoryClear,
    precision,
    soundEnabled
  } = calc;
  const [showSettings, setShowSettings] = reactExports.useState(false);
  const padEndRef = reactExports.useRef(null);
  const effectiveActiveId = activeLineId || ((_a = lines[lines.length - 1]) == null ? void 0 : _a.id) || "";
  reactExports.useEffect(() => {
    if (!activeLineId && lines.length > 0) {
      setActiveLineId(lines[lines.length - 1].id);
    }
  }, [lines, activeLineId, setActiveLineId]);
  const linesLengthRef = reactExports.useRef(lines.length);
  reactExports.useEffect(() => {
    var _a2;
    if (linesLengthRef.current !== lines.length) {
      linesLengthRef.current = lines.length;
      (_a2 = padEndRef.current) == null ? void 0 : _a2.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
      });
    }
  });
  const handleButtonPress = (label) => {
    sounds.click();
    const mapped = BTN_MAP[label] ?? label;
    if (label === "=") {
      commitLine(effectiveActiveId);
      return;
    }
    if (label === "⌫") {
      const line2 = lines.find((l) => l.id === effectiveActiveId);
      if (line2) updateLine(effectiveActiveId, line2.expression.slice(0, -1));
      return;
    }
    const line = lines.find((l) => l.id === effectiveActiveId);
    if (line) updateLine(effectiveActiveId, line.expression + mapped);
  };
  const TABS = [
    {
      id: "pad",
      label: "Calculator",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Calculator, { className: "w-3.5 h-3.5" })
    },
    {
      id: "converter",
      label: "Converter",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-3.5 h-3.5" })
    },
    {
      id: "history",
      label: "History",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(History, { className: "w-3.5 h-3.5" })
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-2xl border border-primary/30 bg-card overflow-hidden shadow-xl shadow-primary/5",
      style: {
        background: "linear-gradient(135deg, rgba(0,0,0,0.4) 0%, rgba(0,20,10,0.3) 100%)"
      },
      "data-ocid": "vault-calculator",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3 border-b border-border/60 bg-card/80 backdrop-blur-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Calculator, { className: "w-4 h-4 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-sm leading-tight", children: "Vault Calculator" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mt-0.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: "text-[10px] px-1.5 py-0 border-primary/30 text-primary bg-primary/10",
                    "data-ocid": "calc-mode-badge",
                    children: mode === "scientific" ? "Scientific" : "Basic"
                  }
                ),
                memory !== 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Badge,
                  {
                    variant: "outline",
                    className: "text-[10px] px-1.5 py-0 border-amber-500/30 text-amber-400 bg-amber-500/10",
                    "data-ocid": "calc-memory-indicator",
                    children: [
                      "M: ",
                      Number.parseFloat(memory.toFixed(precision))
                    ]
                  }
                ),
                !soundEnabled && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: "text-[10px] px-1.5 py-0 border-muted-foreground/30 text-muted-foreground",
                    children: "🔇"
                  }
                )
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => {
                  sounds.click();
                  setShowSettings((v) => !v);
                },
                "data-ocid": "calc-settings-toggle",
                className: "p-1.5 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Settings2, { className: "w-4 h-4" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => {
                  sounds.modeSwitch();
                  toggleMode();
                },
                "data-ocid": "calc-scientific-toggle",
                className: cn(
                  "px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all",
                  mode === "scientific" ? "bg-primary/15 border-primary/50 text-primary" : "bg-muted/50 border-border text-muted-foreground hover:border-primary/30"
                ),
                children: mode === "scientific" ? "Basic" : "Sci"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: showSettings && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { height: 0, opacity: 0 },
            animate: { height: "auto", opacity: 1 },
            exit: { height: 0, opacity: 0 },
            transition: { duration: 0.2, ease: "easeInOut" },
            className: "overflow-hidden",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 border-b border-border/60", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CalcSettings, { calc }) })
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex border-b border-border/60 px-4 pt-2 gap-0.5 bg-card/60", children: TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => {
              sounds.click();
              setActiveTab(tab.id);
            },
            "data-ocid": `calc-tab-${tab.id}`,
            className: cn(
              "flex items-center gap-1.5 px-3 py-2 rounded-t-lg text-xs font-semibold border-b-2 transition-all",
              activeTab === tab.id ? "border-primary text-primary bg-primary/5" : "border-transparent text-muted-foreground hover:text-foreground hover:bg-primary/5"
            ),
            children: [
              tab.icon,
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: tab.label })
            ]
          },
          tab.id
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
          activeTab === "pad" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 flex-wrap", children: [
              ["M+", "M−", "MR", "MC"].map((btn) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    sounds.click();
                    if (btn === "M+") memoryAdd(effectiveActiveId);
                    else if (btn === "M−") memorySub(effectiveActiveId);
                    else if (btn === "MR") memoryRecall(effectiveActiveId);
                    else memoryClear();
                  },
                  "data-ocid": `calc-memory-${btn.toLowerCase().replace("−", "sub")}`,
                  className: "px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold bg-muted/50 border border-border text-muted-foreground hover:text-primary hover:border-primary/30 transition-all",
                  children: btn
                },
                btn
              )),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ml-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    sounds.click();
                    clearPad();
                  },
                  "data-ocid": "calc-clear-pad-btn",
                  className: "flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-muted/50 border border-border text-muted-foreground hover:text-destructive hover:border-destructive/30 transition-all",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-3 h-3" }),
                    " Clear"
                  ]
                }
              ) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "space-y-1.5 max-h-44 overflow-y-auto pr-0.5",
                "data-ocid": "calc-multiline-pad",
                children: [
                  lines.map((line) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    CalcLinePad,
                    {
                      line,
                      isActive: line.id === effectiveActiveId,
                      onFocus: () => setActiveLineId(line.id),
                      onChange: (val) => updateLine(line.id, val),
                      onEnter: addLine,
                      onDelete: () => removeLine(line.id),
                      onCommit: () => commitLine(line.id)
                    },
                    line.id
                  )),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: padEndRef })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: addLine,
                "data-ocid": "calc-add-line-btn",
                className: "w-full py-1.5 rounded-xl border border-dashed border-border/60 text-xs text-muted-foreground hover:border-primary/40 hover:text-primary transition-all",
                children: "+ New line (Enter)"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: mode === "scientific" && /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, height: 0 },
                animate: { opacity: 1, height: "auto" },
                exit: { opacity: 0, height: 0 },
                transition: { duration: 0.2 },
                className: "overflow-hidden",
                "data-ocid": "calc-scientific-buttons",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-6 gap-1.5 pt-1", children: SCI_EXTRA.map((btn) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  CalcButton,
                  {
                    label: btn,
                    onClick: () => handleButtonPress(btn),
                    variant: "function",
                    ocid: `calc-sci-btn-${btn.replace(/[^a-z0-9]/gi, "")}`
                  },
                  `sci-${btn}`
                )) })
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "grid grid-cols-4 gap-1.5",
                "data-ocid": "calc-button-grid",
                children: BASIC_BUTTONS.flatMap(
                  (row) => row.map((btn) => {
                    const isOp = ["÷", "×", "−", "+", "%"].includes(btn.label);
                    const isEq = btn.label === "=";
                    return /* @__PURE__ */ jsxRuntimeExports.jsx(
                      CalcButton,
                      {
                        label: btn.label,
                        onClick: () => handleButtonPress(btn.label),
                        variant: isEq ? "equals" : isOp ? "operator" : "default",
                        ocid: `calc-btn-${btn.key}`
                      },
                      btn.key
                    );
                  })
                )
              }
            )
          ] }),
          activeTab === "converter" && /* @__PURE__ */ jsxRuntimeExports.jsx(ConverterPanel, { calc }),
          activeTab === "history" && /* @__PURE__ */ jsxRuntimeExports.jsx(HistoryPanel, { calc })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-4 py-2 border-t border-border/40 bg-card/40 text-[10px] text-muted-foreground font-mono flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { "data-ocid": "calc-precision-display", children: [
            "Precision: ",
            precision,
            "dp"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-border", children: "|" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { "data-ocid": "calc-mode-display", children: [
            "Mode: ",
            mode
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-border", children: "|" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { "data-ocid": "calc-lines-display", children: [
            "Lines: ",
            lines.length
          ] }),
          memory !== 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-border", children: "|" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-amber-400", "data-ocid": "calc-memory-status", children: [
              "Mem: ",
              Number.parseFloat(memory.toFixed(precision))
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => {
                sounds.click();
                calc.setShowHistory((v) => !v);
              },
              "data-ocid": "calc-history-toggle-btn",
              className: "ml-auto flex items-center gap-1 hover:text-primary transition-colors",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(History, { className: "w-3 h-3" }),
                "History (",
                calc.history.length,
                ")",
                calc.showHistory ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-3 h-3" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-3 h-3" })
              ]
            }
          )
        ] })
      ]
    }
  );
}
function VaultCalculator() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    SectionErrorBoundary,
    {
      fallback: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border border-border bg-card p-6 text-center space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Calculator, { className: "w-8 h-8 text-muted-foreground mx-auto" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Calculator is temporarily unavailable." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground/60", children: "Other tools are still working." })
      ] }),
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(VaultCalculatorInner, {})
    }
  );
}
function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
function initState() {
  return {
    status: "idle",
    file: null,
    resultBlob: null,
    resultName: "",
    error: "",
    progress: 0,
    resultSize: 0
  };
}
function ToolCard({ icon, title, description, ocid, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 24 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
      "data-ocid": ocid,
      className: cn(
        "flex flex-col gap-5 rounded-2xl border border-border bg-card p-6",
        "hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-smooth",
        "relative overflow-hidden group"
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-primary/3 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-smooth pointer-events-none rounded-2xl" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 group-hover:bg-primary/15 group-hover:border-primary/30 transition-smooth", children: icon }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-base leading-tight", children: title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1 leading-relaxed", children: description })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 flex flex-col gap-3", children })
      ]
    }
  );
}
function FilePicker({
  accept,
  label,
  onFile,
  ocid,
  disabled
}) {
  const ref = reactExports.useRef(null);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        ref,
        type: "file",
        accept,
        className: "hidden",
        onChange: (e) => {
          var _a;
          const f = (_a = e.target.files) == null ? void 0 : _a[0];
          if (f) onFile(f);
          e.target.value = "";
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        variant: "outline",
        className: "w-full border-dashed border-border hover:border-primary/50 hover:bg-primary/5",
        onClick: () => {
          var _a;
          return (_a = ref.current) == null ? void 0 : _a.click();
        },
        disabled,
        "data-ocid": ocid,
        children: label
      }
    )
  ] });
}
function ProgressBar({ value }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-1.5 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      className: "h-full bg-primary rounded-full",
      initial: { width: 0 },
      animate: { width: `${value}%` },
      transition: { duration: 0.3, ease: "easeOut" }
    }
  ) });
}
function StatusRow({ state }) {
  if (state.status === "idle") return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-background/50 px-4 py-3 space-y-2", children: [
    state.file && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground truncate font-medium", children: state.file.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground shrink-0", children: formatBytes(state.file.size) })
    ] }),
    state.status === "processing" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          "Processing… ",
          state.progress,
          "%"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ProgressBar, { value: state.progress })
    ] }),
    state.status === "done" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-primary", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3.5 h-3.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        "Done!",
        " ",
        state.resultSize > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
          "→ ",
          formatBytes(state.resultSize)
        ] })
      ] })
    ] }) }),
    state.status === "error" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-destructive", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-3.5 h-3.5 shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "break-words", children: state.error })
    ] })
  ] });
}
function PptToPdfTool() {
  const [state, setState] = reactExports.useState(initState());
  const handleFile = (f) => {
    setState({ ...initState(), status: "file_selected", file: f });
  };
  const handleConvert = async () => {
    if (!state.file) return;
    const file = state.file;
    setState((s) => ({ ...s, status: "processing", progress: 5 }));
    try {
      setState((s) => ({ ...s, progress: 20 }));
      const [{ default: JSZip }, { jsPDF }] = await Promise.all([
        __vitePreload(() => import("./jszip.min-CPwIS6Tn.js").then((n) => n.j), true ? __vite__mapDeps([0,1,2]) : void 0),
        __vitePreload(() => import("./jspdf.es.min-vxbwhCPB.js").then((n) => n.j), true ? __vite__mapDeps([3,1,2]) : void 0)
      ]);
      setState((s) => ({ ...s, progress: 40 }));
      const arrayBuffer = await file.arrayBuffer();
      const zip = await JSZip.loadAsync(arrayBuffer);
      setState((s) => ({ ...s, progress: 55 }));
      const slides = [];
      const slideFiles = Object.keys(zip.files).filter(
        (name) => /ppt\/slides\/slide\d+\.xml$/.test(name)
      );
      for (const slideName of slideFiles.sort()) {
        const content = await zip.files[slideName].async("string");
        const titleMatch = content.match(/<a:t[^>]*>([^<]+)<\/a:t>/);
        const num = Number.parseInt(slideName.replace(/\D/g, ""), 10) || slides.length + 1;
        slides.push({ num, title: (titleMatch == null ? void 0 : titleMatch[1]) ?? `Slide ${num}` });
      }
      setState((s) => ({ ...s, progress: 70 }));
      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a4"
      });
      const pageW = pdf.internal.pageSize.getWidth();
      const pageH = pdf.internal.pageSize.getHeight();
      const displaySlides = slides.length > 0 ? slides : [{ num: 1, title: file.name }];
      displaySlides.forEach((slide, idx) => {
        if (idx > 0) pdf.addPage();
        pdf.setFillColor(18, 18, 32);
        pdf.rect(0, 0, pageW, pageH, "F");
        pdf.setFillColor(80, 200, 120);
        pdf.rect(0, 0, 6, pageH, "F");
        pdf.setFillColor(40, 40, 60);
        pdf.roundedRect(pageW - 30, 8, 22, 10, 3, 3, "F");
        pdf.setTextColor(160, 220, 180);
        pdf.setFontSize(9);
        pdf.text(`${idx + 1} / ${displaySlides.length}`, pageW - 19, 14.5, {
          align: "center"
        });
        pdf.setTextColor(235, 235, 245);
        pdf.setFontSize(24);
        pdf.text(slide.title.slice(0, 60), pageW / 2, pageH / 2, {
          align: "center"
        });
        pdf.setTextColor(100, 100, 130);
        pdf.setFontSize(8);
        pdf.text(
          `Converted from ${file.name} · RPS Vault`,
          pageW / 2,
          pageH - 8,
          { align: "center" }
        );
      });
      setState((s) => ({ ...s, progress: 90 }));
      const pdfBlob = pdf.output("blob");
      const outName = `${file.name.replace(/\.pptx?$/i, "")}.pdf`;
      setState({
        ...state,
        status: "done",
        resultBlob: pdfBlob,
        resultName: outName,
        resultSize: pdfBlob.size,
        progress: 100,
        error: ""
      });
      triggerDownload(pdfBlob, outName);
      ue.success(`Converted to ${outName}`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Conversion failed";
      setState((s) => ({ ...s, status: "error", error: msg }));
      ue.error("PPT to PDF conversion failed");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    ToolCard,
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-0.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Presentation, { className: "w-4 h-4 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3 h-3 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-4 h-4 text-primary" })
      ] }),
      title: "PPT to PDF",
      description: "Convert PowerPoint presentations (.pptx) to PDF — processed entirely in your browser",
      ocid: "tool-ppt-to-pdf",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FilePicker,
          {
            accept: ".ppt,.pptx",
            label: "Select PPT / PPTX File",
            onFile: handleFile,
            ocid: "ppt-pdf-file-picker",
            disabled: state.status === "processing"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatusRow, { state }),
        state.status === "file_selected" && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: handleConvert,
            "data-ocid": "ppt-pdf-convert-btn",
            className: "w-full",
            children: "Convert to PDF"
          }
        ),
        state.status === "done" && state.resultBlob && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: () => triggerDownload(state.resultBlob, state.resultName),
            "data-ocid": "ppt-pdf-download-btn",
            variant: "outline",
            className: "w-full border-primary/40 text-primary hover:bg-primary/5",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4 mr-2" }),
              " Download ",
              state.resultName
            ]
          }
        ),
        (state.status === "done" || state.status === "error") && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "ghost",
            size: "sm",
            onClick: () => setState(initState()),
            "data-ocid": "ppt-pdf-reset-btn",
            className: "w-full text-muted-foreground",
            children: "Convert another file"
          }
        )
      ]
    }
  );
}
function PdfToPptTool() {
  const [state, setState] = reactExports.useState(initState());
  const handleFile = (f) => {
    setState({ ...initState(), status: "file_selected", file: f });
  };
  const handleConvert = async () => {
    if (!state.file) return;
    const file = state.file;
    setState((s) => ({ ...s, status: "processing", progress: 10 }));
    try {
      const [{ default: pptxgen }, pdfjs] = await Promise.all([
        __vitePreload(() => import("./pptxgen.es-C0dzMPvn.js"), true ? __vite__mapDeps([4,1,2,0]) : void 0),
        __vitePreload(() => import("./pdf-tOEo_aYO.js"), true ? [] : void 0)
      ]);
      setState((s) => ({ ...s, progress: 25 }));
      pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;
      setState((s) => ({ ...s, progress: 40 }));
      const prs = new pptxgen();
      prs.layout = "LAYOUT_WIDE";
      const totalPages = pdf.numPages;
      for (let i = 1; i <= totalPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 1.5 });
        const canvas = document.createElement("canvas");
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        const ctx = canvas.getContext("2d");
        await page.render({ canvasContext: ctx, canvas, viewport }).promise;
        const imgData = canvas.toDataURL("image/jpeg", 0.85);
        const slide = prs.addSlide();
        slide.addImage({
          data: imgData,
          x: 0,
          y: 0,
          w: "100%",
          h: "100%"
        });
        setState((s) => ({
          ...s,
          progress: 40 + Math.round(i / totalPages * 50)
        }));
      }
      setState((s) => ({ ...s, progress: 95 }));
      const outName = `${file.name.replace(/\.pdf$/i, "")}.pptx`;
      const pptxBlob = await prs.write({ outputType: "blob" });
      setState({
        ...state,
        status: "done",
        resultBlob: pptxBlob,
        resultName: outName,
        resultSize: pptxBlob.size,
        progress: 100,
        error: ""
      });
      triggerDownload(pptxBlob, outName);
      ue.success(`Converted to ${outName}`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Conversion failed";
      setState((s) => ({ ...s, status: "error", error: msg }));
      ue.error("PDF to PPT conversion failed");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    ToolCard,
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-0.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-4 h-4 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3 h-3 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Presentation, { className: "w-4 h-4 text-primary" })
      ] }),
      title: "PDF to PPT",
      description: "Convert PDF documents to PowerPoint format — each page becomes a slide",
      ocid: "tool-pdf-to-ppt",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FilePicker,
          {
            accept: ".pdf",
            label: "Select PDF File",
            onFile: handleFile,
            ocid: "pdf-ppt-file-picker",
            disabled: state.status === "processing"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatusRow, { state }),
        state.status === "file_selected" && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: handleConvert,
            "data-ocid": "pdf-ppt-convert-btn",
            className: "w-full",
            children: "Convert to PPT"
          }
        ),
        state.status === "done" && state.resultBlob && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: () => triggerDownload(state.resultBlob, state.resultName),
            "data-ocid": "pdf-ppt-download-btn",
            variant: "outline",
            className: "w-full border-primary/40 text-primary hover:bg-primary/5",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4 mr-2" }),
              " Download ",
              state.resultName
            ]
          }
        ),
        (state.status === "done" || state.status === "error") && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "ghost",
            size: "sm",
            onClick: () => setState(initState()),
            "data-ocid": "pdf-ppt-reset-btn",
            className: "w-full text-muted-foreground",
            children: "Convert another file"
          }
        )
      ]
    }
  );
}
function DocxToPdfTool() {
  const [state, setState] = reactExports.useState(initState());
  const handleFile = (f) => {
    setState({ ...initState(), status: "file_selected", file: f });
  };
  const handleConvert = async () => {
    if (!state.file) return;
    const file = state.file;
    setState((s) => ({ ...s, status: "processing", progress: 10 }));
    try {
      const [mammoth, { jsPDF }] = await Promise.all([
        __vitePreload(() => import("./index-D3m1Rt5L.js").then((n) => n.i), true ? __vite__mapDeps([5,1,2,0]) : void 0),
        __vitePreload(() => import("./jspdf.es.min-vxbwhCPB.js").then((n) => n.j), true ? __vite__mapDeps([3,1,2]) : void 0)
      ]);
      setState((s) => ({ ...s, progress: 30 }));
      const arrayBuffer = await file.arrayBuffer();
      const result = await mammoth.convertToHtml({ arrayBuffer });
      setState((s) => ({ ...s, progress: 55 }));
      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4"
      });
      const pageW = doc.internal.pageSize.getWidth();
      const pageH = doc.internal.pageSize.getHeight();
      const margin = 18;
      const maxW = pageW - margin * 2;
      const text = result.value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
      const lines = doc.splitTextToSize(text, maxW);
      setState((s) => ({ ...s, progress: 70 }));
      const lineHeight = 6;
      let y = margin + 8;
      doc.setFillColor(18, 18, 32);
      doc.rect(0, 0, pageW, pageH, "F");
      doc.setFillColor(80, 200, 120);
      doc.rect(0, 0, 4, pageH, "F");
      doc.setTextColor(235, 235, 245);
      doc.setFontSize(10);
      for (const line of lines) {
        if (y + lineHeight > pageH - margin) {
          doc.addPage();
          doc.setFillColor(18, 18, 32);
          doc.rect(0, 0, pageW, pageH, "F");
          doc.setFillColor(80, 200, 120);
          doc.rect(0, 0, 4, pageH, "F");
          doc.setTextColor(235, 235, 245);
          doc.setFontSize(10);
          y = margin + 8;
        }
        doc.text(line, margin + 4, y);
        y += lineHeight;
      }
      setState((s) => ({ ...s, progress: 90 }));
      const pdfBlob = doc.output("blob");
      const outName = `${file.name.replace(/\.docx?$/i, "")}.pdf`;
      setState({
        ...state,
        status: "done",
        resultBlob: pdfBlob,
        resultName: outName,
        resultSize: pdfBlob.size,
        progress: 100,
        error: ""
      });
      triggerDownload(pdfBlob, outName);
      ue.success(`Converted to ${outName}`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Conversion failed";
      setState((s) => ({ ...s, status: "error", error: msg }));
      ue.error("DOCX to PDF conversion failed");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    ToolCard,
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-0.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-4 h-4 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3 h-3 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-4 h-4 text-primary opacity-60" })
      ] }),
      title: "DOCX to PDF",
      description: "Convert Word documents to PDF — text content preserved, works completely offline",
      ocid: "tool-docx-to-pdf",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FilePicker,
          {
            accept: ".doc,.docx",
            label: "Select DOC / DOCX File",
            onFile: handleFile,
            ocid: "docx-pdf-file-picker",
            disabled: state.status === "processing"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatusRow, { state }),
        state.status === "file_selected" && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: handleConvert,
            "data-ocid": "docx-pdf-convert-btn",
            className: "w-full",
            children: "Convert to PDF"
          }
        ),
        state.status === "done" && state.resultBlob && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: () => triggerDownload(state.resultBlob, state.resultName),
            "data-ocid": "docx-pdf-download-btn",
            variant: "outline",
            className: "w-full border-primary/40 text-primary hover:bg-primary/5",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4 mr-2" }),
              " Download ",
              state.resultName
            ]
          }
        ),
        (state.status === "done" || state.status === "error") && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "ghost",
            size: "sm",
            onClick: () => setState(initState()),
            "data-ocid": "docx-pdf-reset-btn",
            className: "w-full text-muted-foreground",
            children: "Convert another file"
          }
        )
      ]
    }
  );
}
const COMPRESSION_LEVELS = [
  { key: "low", label: "Low", level: 1 },
  { key: "medium", label: "Medium", level: 6 },
  { key: "high", label: "High", level: 9 }
];
function FileCompressorTool() {
  const [state, setState] = reactExports.useState(initState());
  const [compressionLevel, setCompressionLevel] = reactExports.useState("medium");
  const handleFile = (f) => {
    setState({ ...initState(), status: "file_selected", file: f });
  };
  const handleCompress = async () => {
    var _a;
    if (!state.file) return;
    const file = state.file;
    const level = ((_a = COMPRESSION_LEVELS.find((l) => l.key === compressionLevel)) == null ? void 0 : _a.level) ?? 6;
    setState((s) => ({ ...s, status: "processing", progress: 10 }));
    try {
      const { default: JSZip } = await __vitePreload(async () => {
        const { default: JSZip2 } = await import("./jszip.min-CPwIS6Tn.js").then((n) => n.j);
        return { default: JSZip2 };
      }, true ? __vite__mapDeps([0,1,2]) : void 0);
      setState((s) => ({ ...s, progress: 30 }));
      const arrayBuffer = await file.arrayBuffer();
      setState((s) => ({ ...s, progress: 50 }));
      const zip = new JSZip();
      zip.file(file.name, arrayBuffer, {
        compression: "DEFLATE",
        compressionOptions: { level }
      });
      setState((s) => ({ ...s, progress: 70 }));
      const zipBlob = await zip.generateAsync({
        type: "blob",
        compression: "DEFLATE",
        compressionOptions: { level }
      });
      setState((s) => ({ ...s, progress: 95 }));
      const outName = `${file.name}.zip`;
      setState({
        ...state,
        status: "done",
        resultBlob: zipBlob,
        resultName: outName,
        resultSize: zipBlob.size,
        progress: 100,
        error: ""
      });
      triggerDownload(zipBlob, outName);
      const reduction2 = Math.round((1 - zipBlob.size / file.size) * 100);
      ue.success(
        `Compressed! ${reduction2 > 0 ? `Saved ${reduction2}%` : "Saved as ZIP"}`
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Compression failed";
      setState((s) => ({ ...s, status: "error", error: msg }));
      ue.error("File compression failed");
    }
  };
  const reduction = state.status === "done" && state.file && state.resultSize > 0 ? Math.max(0, Math.round((1 - state.resultSize / state.file.size) * 100)) : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    ToolCard,
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-5 h-5 text-primary" }),
      title: "File Compressor",
      description: "Compress any file into a ZIP archive to reduce its size — choose your compression level",
      ocid: "tool-file-compressor",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FilePicker,
          {
            accept: "*",
            label: "Select File to Compress",
            onFile: handleFile,
            ocid: "compress-file-picker",
            disabled: state.status === "processing"
          }
        ),
        (state.status === "file_selected" || state.status === "error") && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "Compression Level" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", "data-ocid": "compression-level-selector", children: COMPRESSION_LEVELS.map(({ key, label }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setCompressionLevel(key),
              "data-ocid": `compression-level-${key}`,
              className: cn(
                "flex-1 py-2 rounded-lg text-sm font-medium border transition-smooth",
                compressionLevel === key ? "bg-primary/15 border-primary/40 text-primary" : "bg-muted/30 border-border text-muted-foreground hover:border-border/80 hover:text-foreground"
              ),
              children: label
            },
            key
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatusRow, { state }),
        state.status === "done" && state.file && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 flex items-center justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Original" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-sm font-bold text-foreground", children: formatBytes(state.file.size) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 text-muted-foreground shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Compressed" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-sm font-bold text-primary", children: formatBytes(state.resultSize) })
          ] }),
          reduction !== null && reduction > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Saved" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-sm font-bold text-primary", children: [
              reduction,
              "%"
            ] })
          ] })
        ] }),
        state.status === "file_selected" && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: handleCompress,
            "data-ocid": "compress-btn",
            className: "w-full",
            children: "Compress File"
          }
        ),
        state.status === "done" && state.resultBlob && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: () => triggerDownload(state.resultBlob, state.resultName),
            "data-ocid": "compress-download-btn",
            variant: "outline",
            className: "w-full border-primary/40 text-primary hover:bg-primary/5",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4 mr-2" }),
              " Download ",
              state.resultName
            ]
          }
        ),
        (state.status === "done" || state.status === "error") && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "ghost",
            size: "sm",
            onClick: () => setState(initState()),
            "data-ocid": "compress-reset-btn",
            className: "w-full text-muted-foreground",
            children: "Compress another file"
          }
        )
      ]
    }
  );
}
function ToolsPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col min-h-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky top-0 z-10 bg-card/95 backdrop-blur-sm border-b border-border px-4 sm:px-6 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Wrench, { className: "w-4.5 h-4.5 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl font-bold text-foreground", children: "File Tools" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Convert and compress files directly in your browser — no uploads required" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 p-4 sm:p-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.3 },
          className: "flex items-start gap-3 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3",
          "data-ocid": "tools-info-banner",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Wrench, { className: "w-4 h-4 text-primary shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground leading-relaxed", children: [
              "All tools run",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: "100% in your browser" }),
              ". Your files never leave your device — no internet connection needed. Click a tool button, pick your file, then press Convert or Compress to process it."
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "grid grid-cols-1 lg:grid-cols-2 gap-5",
          "data-ocid": "tools-grid",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(PptToPdfTool, {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx(PdfToPptTool, {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx(DocxToPdfTool, {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx(FileCompressorTool, {})
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.35, delay: 0.15 },
          "data-ocid": "tools-calculator-section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-border/50" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2", children: "Vault Calculator" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-border/50" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(VaultCalculator, {})
          ]
        }
      )
    ] }) })
  ] });
}
export {
  ToolsPage as default
};
