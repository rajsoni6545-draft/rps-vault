import { h as createLucideIcon, j as jsxRuntimeExports, r as reactExports, aH as CircleHelp, A as AnimatePresence, m as motion, av as BookOpen, V as RotateCcw, X, G as Search, v as Star, aI as House, aJ as Cpu, aK as Keyboard, Z as Zap, S as Shield, x as Activity, U as Upload, F as FileText, ah as FolderOpen, aL as MessageCircle, y as Bot, ai as Calculator, aM as Trophy, aG as Settings, O as History, L as Lock, H as ChevronDown } from "./index-DejwtqRQ.js";
import { T as Timer } from "./timer-BQwkFcEU.js";
import { T as Target } from "./target-CKuTued7.js";
import { B as Brain } from "./brain-ig2qfGCQ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["line", { x1: "6", x2: "10", y1: "11", y2: "11", key: "1gktln" }],
  ["line", { x1: "8", x2: "8", y1: "9", y2: "13", key: "qnk9ow" }],
  ["line", { x1: "15", x2: "15.01", y1: "12", y2: "12", key: "krot7o" }],
  ["line", { x1: "18", x2: "18.01", y1: "10", y2: "10", key: "1lcuu1" }],
  [
    "path",
    {
      d: "M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",
      key: "mfqc10"
    }
  ]
];
const Gamepad2 = createLucideIcon("gamepad-2", __iconNode$2);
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
      d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",
      key: "1gvzjb"
    }
  ],
  ["path", { d: "M9 18h6", key: "x1upvd" }],
  ["path", { d: "M10 22h4", key: "ceow96" }]
];
const Lightbulb = createLucideIcon("lightbulb", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z", key: "131961" }],
  ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2", key: "1vc78b" }],
  ["line", { x1: "12", x2: "12", y1: "19", y2: "22", key: "x3vr5v" }]
];
const Mic = createLucideIcon("mic", __iconNode);
class HelpErrorBoundary extends reactExports.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center h-full gap-3 p-8 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleHelp, { className: "w-8 h-8 text-zinc-600" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-zinc-400", children: "Feature temporarily unavailable" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => this.setState({ hasError: false }),
            className: "text-xs text-green-400 hover:underline",
            children: "Try again"
          }
        )
      ] });
    }
    return this.props.children;
  }
}
function GestureVisual({ letter, desc }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl border border-green-500/40 bg-zinc-800/60 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-400 font-bold font-mono text-xl", children: letter }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-zinc-500 text-center leading-tight", children: desc })
  ] });
}
function CircleGestureVisual() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl border border-green-500/40 bg-zinc-800/60 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "svg",
      {
        width: "28",
        height: "28",
        viewBox: "0 0 28 28",
        "aria-hidden": "true",
        role: "img",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: "Circle gesture" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "path",
            {
              d: "M14 5 A9 9 0 1 1 13.9 5",
              fill: "none",
              stroke: "rgb(74 222 128)",
              strokeWidth: "2.5",
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("polygon", { points: "13,3 17,6 12,8", fill: "rgb(74 222 128)" })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-zinc-500 text-center leading-tight", children: "Dashboard" })
  ] });
}
function SwipeGestureVisual() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl border border-green-500/40 bg-zinc-800/60 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "svg",
      {
        width: "28",
        height: "16",
        viewBox: "0 0 28 16",
        "aria-hidden": "true",
        role: "img",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: "Swipe right gesture" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "line",
            {
              x1: "2",
              y1: "8",
              x2: "22",
              y2: "8",
              stroke: "rgb(74 222 128)",
              strokeWidth: "2.5",
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("polygon", { points: "20,4 26,8 20,12", fill: "rgb(74 222 128)" })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-zinc-500 text-center leading-tight", children: "Focus Mode" })
  ] });
}
function GesturePracticeCanvas() {
  const canvasRef = reactExports.useRef(null);
  const [detected, setDetected] = reactExports.useState("Draw to detect…");
  const [isDrawing, setIsDrawing] = reactExports.useState(false);
  const pointsRef = reactExports.useRef([]);
  const getPos = reactExports.useCallback(
    (e, canvas) => {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      if ("touches" in e) {
        const t = e.touches[0];
        return {
          x: (t.clientX - rect.left) * scaleX,
          y: (t.clientY - rect.top) * scaleY
        };
      }
      return {
        x: (e.clientX - rect.left) * scaleX,
        y: (e.clientY - rect.top) * scaleY
      };
    },
    []
  );
  const startDraw = reactExports.useCallback(
    (e) => {
      try {
        const canvas = canvasRef.current;
        if (!canvas) return;
        e.preventDefault();
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        pointsRef.current = [];
        const pos = getPos(e, canvas);
        pointsRef.current.push(pos);
        ctx.beginPath();
        ctx.moveTo(pos.x, pos.y);
        ctx.strokeStyle = "rgb(74 222 128)";
        ctx.lineWidth = 3;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        setIsDrawing(true);
        setDetected("Drawing…");
      } catch {
      }
    },
    [getPos]
  );
  const draw = reactExports.useCallback(
    (e) => {
      try {
        if (!isDrawing) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        e.preventDefault();
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        const pos = getPos(e, canvas);
        pointsRef.current.push(pos);
        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();
      } catch {
      }
    },
    [isDrawing, getPos]
  );
  const endDraw = reactExports.useCallback(() => {
    try {
      if (!isDrawing) return;
      setIsDrawing(false);
      const points = pointsRef.current;
      if (points.length < 4) {
        setDetected("Too short — try again");
        return;
      }
      const xs = points.map((p) => p.x);
      const ys = points.map((p) => p.y);
      const minX = Math.min(...xs);
      const maxX = Math.max(...xs);
      const minY = Math.min(...ys);
      const maxY = Math.max(...ys);
      const w = maxX - minX;
      const h = maxY - minY;
      const dx = points[points.length - 1].x - points[0].x;
      const dy = points[points.length - 1].y - points[0].y;
      const distEnd = Math.sqrt(dx * dx + dy * dy);
      const totalLen = points.reduce((acc, p, i) => {
        if (i === 0) return 0;
        const prev = points[i - 1];
        return acc + Math.sqrt((p.x - prev.x) ** 2 + (p.y - prev.y) ** 2);
      }, 0);
      if (distEnd < totalLen * 0.3 && Math.abs(w - h) < Math.max(w, h) * 0.6 && totalLen > 60) {
        setDetected("⭕ Circle → Dashboard");
      } else if (dx > 60 && Math.abs(dy) < Math.abs(dx) * 0.5) {
        setDetected("→ Swipe Right → Focus Mode");
      } else if (dx < -60 && Math.abs(dy) < Math.abs(dx) * 0.5) {
        setDetected("← Swipe Left → Back");
      } else if (h > w * 1.2 && points[0].y < points[Math.floor(points.length / 2)].y) {
        setDetected("↓ R shape → Revision");
      } else if (w > 30 && h > 30 && points[0].y < points[points.length - 1].y + 20) {
        setDetected("Q shape → Quiz");
      } else {
        const midIdx = Math.floor(points.length / 2);
        const topY = Math.min(...ys.slice(midIdx - 5, midIdx + 5));
        if (topY < minY + h * 0.3) {
          setDetected("∧ A shape → Analytics");
        } else {
          setDetected("? Unknown gesture");
        }
      }
    } catch {
      setDetected("? Try again");
    }
  }, [isDrawing]);
  const clearCanvas = reactExports.useCallback(() => {
    try {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      ctx == null ? void 0 : ctx.clearRect(0, 0, canvas.width, canvas.height);
      setDetected("Draw to detect…");
      pointsRef.current = [];
    } catch {
    }
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative rounded-xl border border-zinc-700/60 overflow-hidden bg-zinc-900/80", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "canvas",
        {
          ref: canvasRef,
          width: 300,
          height: 150,
          className: "w-full touch-none cursor-crosshair",
          style: { display: "block" },
          onMouseDown: startDraw,
          onMouseMove: draw,
          onMouseUp: endDraw,
          onMouseLeave: endDraw,
          onTouchStart: startDraw,
          onTouchMove: draw,
          onTouchEnd: endDraw
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: clearCanvas,
          className: "absolute top-2 right-2 p-1 rounded-lg bg-zinc-800/80 text-zinc-400 hover:text-zinc-200 transition-colors",
          "aria-label": "Clear canvas",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "w-3.5 h-3.5" })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-800/60 border border-zinc-700/40", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-3.5 h-3.5 text-green-400 shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-zinc-300 font-mono", children: detected })
    ] })
  ] });
}
function CmdBadge({ cmd, action }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 py-1.5 px-3 rounded-lg bg-zinc-800/50 border border-zinc-700/40", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("kbd", { className: "px-2 py-0.5 rounded bg-green-500/20 text-green-400 font-mono text-xs font-bold border border-green-500/30 shrink-0", children: cmd }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-zinc-300 text-xs", children: "→" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-zinc-300 text-xs font-medium", children: action })
  ] });
}
function FeatureCard({
  num,
  name,
  what,
  when,
  where
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-zinc-700/40 bg-zinc-800/30 p-3 space-y-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5 h-5 rounded-full bg-green-500/20 border border-green-500/30 text-green-400 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5", children: num }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-zinc-100", children: name })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 pl-7", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-zinc-400", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-zinc-300 font-medium", children: "What it does: " }),
        what
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-zinc-400", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-zinc-300 font-medium", children: "When to use: " }),
        when
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-zinc-400", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-zinc-300 font-medium", children: "Where to find: " }),
        where
      ] })
    ] })
  ] });
}
function StepCard({
  step,
  title,
  desc
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-full bg-green-500/20 border border-green-500/40 flex items-center justify-center text-green-400 text-xs font-bold shrink-0 mt-0.5", children: step }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-zinc-100", children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-500 mt-0.5", children: desc })
    ] })
  ] });
}
function AccordionItem({
  section,
  isOpen,
  onToggle
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-zinc-700/40 rounded-xl overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: onToggle,
        className: "w-full flex items-center gap-3 px-4 py-3 bg-zinc-800/40 hover:bg-zinc-800/70 transition-colors text-left",
        "data-ocid": `help.section.${section.id}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-400 shrink-0", children: section.icon }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 text-sm font-medium text-zinc-100", children: section.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ChevronDown,
            {
              className: `w-4 h-4 text-zinc-500 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { initial: false, children: isOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { height: 0, opacity: 0 },
        animate: { height: "auto", opacity: 1 },
        exit: { height: 0, opacity: 0 },
        transition: { duration: 0.2, ease: "easeInOut" },
        className: "overflow-hidden",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-4 bg-zinc-900/60 text-sm text-zinc-300 space-y-3 leading-relaxed", children: section.content })
      },
      "content"
    ) })
  ] });
}
function buildSections() {
  return [
    // ── Beginner Guide ────────────────────────────────────────────────────────
    {
      id: "beginner-guide",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(House, { className: "w-4 h-4" }),
      title: "Beginner Guide — Where to Start",
      keywords: [
        "beginner",
        "start",
        "first",
        "step",
        "new user",
        "how to",
        "welcome",
        "overview"
      ],
      content: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-zinc-400 text-xs", children: "New to the vault? Follow these 5 steps and you'll be up and running in under 2 minutes." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StepCard,
            {
              step: 1,
              title: "Enter your name",
              desc: "A prompt appears on first open. Your name is saved permanently and ties your XP, streaks, and quiz data to you."
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StepCard,
            {
              step: 2,
              title: "Upload a file",
              desc: "Go to Files in the sidebar. Drag and drop a file or tap + Upload. Pick a subject from the dropdown first."
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StepCard,
            {
              step: 3,
              title: "Start a Revision session",
              desc: "Sidebar → Study → Revision. Tap Start, study your notes, then tap End. You earn XP for every minute studied."
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StepCard,
            {
              step: 4,
              title: "Take a Quiz",
              desc: "Sidebar → Study → Quiz. Answer questions, check your accuracy %, and see which subjects need more work."
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StepCard,
            {
              step: 5,
              title: "Check your Analytics",
              desc: "Sidebar → Study → Analytics. See total study time, daily breakdown, subject usage, and quiz accuracy in one place."
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-green-500/20 bg-green-500/5 p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-green-400 font-medium", children: "💡 Quick tip" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-400 mt-1", children: "On mobile, tap the hamburger menu (☰ top-left) to open the sidebar. All features are reachable from there." })
        ] })
      ] })
    },
    // ── Getting Started ───────────────────────────────────────────────────────
    {
      id: "getting-started",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-4 h-4" }),
      title: "Getting Started",
      keywords: [
        "login",
        "setup",
        "fingerprint",
        "name",
        "vault",
        "overview",
        "first time"
      ],
      content: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "1. Enter your name" }),
          " — On first open, a prompt asks for your name. This is saved permanently and links all your XP, streaks, and quiz data to you."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "2. Set a fingerprint" }),
          " — Go to Settings → Security → Register fingerprint. Up to 20 fingerprints can be stored per device."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "3. Vault overview" }),
          " — Use the sidebar to navigate: Dashboard, Files, Notes, Study Tools, Search, and more."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Where is it?" }),
          " Sidebar → any section icon. On mobile, tap the hamburger menu (top-left) to open the sidebar."
        ] })
      ] })
    },
    // ── Core Features ─────────────────────────────────────────────────────────
    {
      id: "core-features",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Brain, { className: "w-4 h-4" }),
      title: "Core Features",
      keywords: [
        "core",
        "revision",
        "quiz",
        "analytics",
        "dashboard",
        "study",
        "xp",
        "streak",
        "accuracy"
      ],
      content: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-zinc-100 font-semibold flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Timer, { className: "w-3.5 h-3.5 text-green-400" }),
            "Revision"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-400", children: "Start a timed study session that earns XP. Controls: Start → Pause → Resume → End. You earn 1 XP per minute and +10 XP bonus for sessions over 30 minutes. Your streak counter increases for every consecutive day you study — miss a day and it resets." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-500", children: "📍 Sidebar → Study → Revision" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-zinc-100 font-semibold flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Target, { className: "w-3.5 h-3.5 text-green-400" }),
            "Quiz"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-400", children: "Self-test with accuracy tracking. Every question is recorded: correct, wrong, total. Accuracy = (Correct ÷ Total) × 100%. Subjects below 60% accuracy are marked as weak areas. Your improvement history is shown over time." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-500", children: "📍 Sidebar → Study → Quiz" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-zinc-100 font-semibold flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Cpu, { className: "w-3.5 h-3.5 text-green-400" }),
            "Analytics"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-400", children: "Per-user study stats dashboard showing: total study time, daily study time breakdown chart, subject usage frequency, and quiz accuracy over time. All data is tied to your username." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-500", children: "📍 Sidebar → Study → Analytics" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-zinc-100 font-semibold flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(House, { className: "w-3.5 h-3.5 text-green-400" }),
            "Dashboard"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-400", children: "Your quick overview: total XP, current streak, recent files, recent notes, subject cards, and quick-action buttons. Everything important at a glance." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-500", children: "📍 Sidebar → Dashboard (or home icon)" })
        ] })
      ] })
    },
    // ── Command System ────────────────────────────────────────────────────────
    {
      id: "command-system",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Keyboard, { className: "w-4 h-4" }),
      title: "Command System",
      keywords: [
        "command",
        "rm",
        "qz",
        "an",
        "db",
        "st",
        "hl",
        "slash",
        "shortcut",
        "mobile",
        "trigger"
      ],
      content: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-400", children: "Commands let you navigate and trigger features instantly — no tapping through menus." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-zinc-100 font-semibold text-xs mb-2", children: "Available Commands" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CmdBadge, { cmd: "rm", action: "Open Revision mode" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CmdBadge, { cmd: "qz", action: "Open Quiz" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CmdBadge, { cmd: "an", action: "Open Analytics dashboard" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CmdBadge, { cmd: "db", action: "Open Dashboard (home)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CmdBadge, { cmd: "st", action: "Open Settings panel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CmdBadge, { cmd: "hl", action: "Open Help (this panel)" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-zinc-100 font-semibold text-xs mb-2", children: "How to Trigger a Command" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-400 text-sm shrink-0", children: "／" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-200 font-medium", children: 'Type "/" anywhere' }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-zinc-500", children: 'Type a "/" followed by a command code (e.g. /rm) and press Enter.' })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-400 text-sm shrink-0", children: "⌨️" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-200 font-medium", children: "Command Palette (Ctrl+K)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-zinc-500", children: "Open the palette and type any command name or code. Auto- suggestions appear as you type." })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-400 text-sm shrink-0", children: "👆" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-200 font-medium", children: "Long press (mobile)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-zinc-500", children: "Long-press the Quick Action button to open the command picker with tap-to-execute commands." })
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-zinc-700/40 bg-zinc-800/30 p-3 space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-200 font-medium", children: "Command Panel behaviour" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-400", children: "When a command is triggered, a Command Panel slides in showing: the detected command, a preview of what will happen, and Confirm / Cancel / Back buttons. You can always close it with Back or Escape." })
        ] })
      ] })
    },
    // ── Gesture System ────────────────────────────────────────────────────────
    {
      id: "gestures",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4" }),
      title: "Gesture System",
      keywords: [
        "gesture",
        "draw",
        "r",
        "q",
        "a",
        "circle",
        "swipe",
        "training",
        "custom",
        "sensitivity",
        "pad"
      ],
      content: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-zinc-100 mb-3", children: "Default Gesture Mappings" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-6 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(GestureVisual, { letter: "R", desc: "Revision" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(GestureVisual, { letter: "Q", desc: "Quiz" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(GestureVisual, { letter: "A", desc: "Analytics" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleGestureVisual, {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SwipeGestureVisual, {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx(GestureVisual, { letter: "Z", desc: "Undo" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-zinc-100 mb-2", children: "How to Draw Each Gesture" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 text-xs text-zinc-400", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-300", children: "R" }),
              " — Draw a vertical line down, then a bump to the right at the top, then a diagonal line down-right."
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-300", children: "Q" }),
              " — Draw a full circle, then add a short diagonal tail at the bottom-right."
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-300", children: "A" }),
              " — Draw two diagonal lines meeting at a peak, with a horizontal crossbar in the middle."
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-300", children: "Circle (○)" }),
              " — Draw a smooth oval or circle in any direction. Close the loop."
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-300", children: "Swipe →" }),
              " — A fast horizontal stroke left-to-right."
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-300", children: "Z" }),
              " — Horizontal line right, diagonal down-left, horizontal line right again."
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-zinc-700/40 p-3 bg-zinc-800/30 space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-zinc-200", children: "Drawing Tips" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "text-xs text-zinc-400 space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "✦ Draw slowly and deliberately — clear shapes work best" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "✦ Complete the full shape (don't lift halfway)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "✦ If not recognized, increase sensitivity in Settings → Advanced → Gesture Sensitivity" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "✦ For letters, draw in one continuous stroke" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-zinc-100 mb-2", children: "Training Mode — Create a Custom Gesture" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ol", { className: "text-xs text-zinc-400 space-y-1 list-decimal list-inside", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Open the Gesture Pad (floating ✍ button)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
              "Tap ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-300", children: "Training Mode" }),
              " ",
              "toggle (top of pad)"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Draw your chosen shape on the canvas" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "When prompted, type the name of the action" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
              "Tap ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-300", children: "Save Gesture" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Your custom gesture is now live and will be detected" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-zinc-100 mb-2", children: "Sensitivity Options" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-400", children: "Go to Settings → Advanced → Gesture Sensitivity slider (10% to 100%). Lower = more forgiving but may cause false detections. Higher = stricter, requires precise drawing." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-zinc-100 mb-2", children: "Practice Area" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-500 mb-2", children: "Draw a gesture below to test recognition:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(GesturePracticeCanvas, {})
        ] })
      ] })
    },
    // ── Security Features ─────────────────────────────────────────────────────
    {
      id: "security-features",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-4 h-4" }),
      title: "Security Features",
      keywords: [
        "security",
        "fake defense",
        "delete",
        "ultimate reset",
        "fingerprint",
        "password",
        "protect"
      ],
      content: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-zinc-100 font-semibold flex items-center gap-2", children: "🛡️ Fingerprint Login" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-400", children: "Register your fingerprint in Settings → Security → Fingerprint Security. Up to 20 fingerprints can be stored per device. Each fingerprint is linked to a username, so the right profile loads automatically. Fingerprints are device-only and cannot be exported." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-zinc-100 font-semibold flex items-center gap-2", children: "🔴 Fake Defense Mode" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-400", children: "After 3 wrong password attempts, a red warning screen appears with fake security messages like:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-red-900/20 border border-red-500/30 p-3 space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-red-400 font-mono", children: "🔴 Locating Device… (GPS enabled)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-red-400 font-mono", children: "📷 Capturing Photo via front camera…" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-red-400 font-mono", children: "📤 Sending Data to security server…" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-zinc-500", children: "⚠️ Visual only. No real data is captured, no photo is taken, no tracking occurs. It is purely a deterrent." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-500", children: "📍 Enable in Settings → Security → Fake Defense Mode" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-zinc-100 font-semibold flex items-center gap-2", children: "🗑️ Secure Delete (Ultimate Reset)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-400", children: "Permanently wipes ALL vault data — files, notes, settings, user data, chat. This action cannot be undone." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-zinc-800/50 border border-zinc-700/40 p-3 space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-zinc-300 font-medium", children: "How to use:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("ol", { className: "text-[11px] text-zinc-400 list-decimal list-inside space-y-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Go to Settings → Security → Danger Zone" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: 'Tap "Ultimate Reset (Secure Delete)"' }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Enter the deletion password" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Tap YES to confirm — this is irreversible" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-zinc-500", children: "Wrong password attempts on the delete screen also trigger Fake Defense Mode." })
        ] })
      ] })
    },
    // ── New Features (all 15) ─────────────────────────────────────────────────
    {
      id: "new-features",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-4 h-4" }),
      title: "New Features (All 15)",
      keywords: [
        "new",
        "features",
        "trash",
        "snapshot",
        "duplicate",
        "timeline",
        "load balancer",
        "integrity",
        "cache",
        "undo",
        "compression",
        "priority",
        "conflict",
        "queue",
        "audit",
        "resource",
        "safe mode"
      ],
      content: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-400", children: "15 modular features that enhance your vault experience. Each is crash-safe — if one fails, only that feature is affected." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FeatureCard,
          {
            num: 1,
            name: "Smart Trash Recovery",
            what: "Deleted files and notes go to a Trash folder instead of being permanently removed. Recover anything within 7 days.",
            when: "When you accidentally delete a file or note.",
            where: "Files page → Trash tab (bottom toolbar)"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FeatureCard,
          {
            num: 2,
            name: "Auto Session Snapshot",
            what: "Every 5 minutes, the vault automatically saves your current state — open file, scroll position, active section. On next open, tap 'Restore' to continue exactly where you left off.",
            when: "When you need to continue a study session later.",
            where: "Automatic. Manual restore appears on vault open."
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FeatureCard,
          {
            num: 3,
            name: "Duplicate Detector",
            what: "Scans all your files and notes for duplicates by name or file size. Shows a list and lets you remove the extras.",
            when: "When your files list gets cluttered with copies.",
            where: "Tools page → Duplicate Detector"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FeatureCard,
          {
            num: 4,
            name: "Activity Timeline",
            what: "A day-by-day log of everything you did: files opened, notes edited, revision sessions, quizzes taken.",
            when: "When you want to review your study history or check what you last worked on.",
            where: "Sidebar → Activity Timeline"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FeatureCard,
          {
            num: 5,
            name: "Load Balancer",
            what: "Queues heavy tasks (large uploads, background scans) so the vault stays fast. Heavy operations happen in the background without freezing the UI.",
            when: "Automatic — kicks in whenever a heavy task is running.",
            where: "Visible as a small indicator in the header when active."
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FeatureCard,
          {
            num: 6,
            name: "Integrity Checker",
            what: "Scans your stored file and note data for consistency problems — corrupted entries, orphaned chunks, mismatched metadata.",
            when: "If files seem broken or storage numbers look wrong.",
            where: "Settings → Advanced → Integrity Checker"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FeatureCard,
          {
            num: 7,
            name: "Cache Manager",
            what: "Shows exactly what the vault has cached for speed: item count, size, and which keys are stored. Lets you clear individual cache categories.",
            when: "When you need to free up space or debug storage issues.",
            where: "Settings → Storage → Cache Manager"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FeatureCard,
          {
            num: 8,
            name: "Undo Stack",
            what: "Tracks your last 10 actions (commands, navigations, edits) and lets you undo any of them instantly.",
            when: "When you trigger the wrong action or want to reverse a change.",
            where: "Ctrl+Z shortcut, or Action History drawer → Undo button"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FeatureCard,
          {
            num: 9,
            name: "Data Compression",
            what: "Shrinks note text data before saving it to storage. Helps you fit more notes in the same space.",
            when: "When storage is getting full and you have many long notes.",
            where: "Settings → Data → Data Compression toggle"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FeatureCard,
          {
            num: 10,
            name: "Priority Mode",
            what: "Mark any file or note as High, Medium, or Low priority. High-priority items float to the top of all lists.",
            when: "Before exams — mark the most important notes as High priority for instant access.",
            where: "Files and Notes pages → tap ⋮ on any item → Set Priority"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FeatureCard,
          {
            num: 11,
            name: "Conflict Resolver",
            what: "If the same note is edited and saved twice at the same time (rare — usually on slow connections), the vault detects the conflict and shows both versions. You choose which to keep.",
            when: "Automatic — appears only if a conflict is detected.",
            where: "Automatic popup when conflict occurs."
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FeatureCard,
          {
            num: 12,
            name: "Task Queue",
            what: "A small drawer showing all background operations currently in progress: uploads, integrity checks, snapshot saves, duplicate scans.",
            when: "When you want to know what the vault is doing in the background.",
            where: "Bottom-right corner → Task Queue drawer (small icon)"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FeatureCard,
          {
            num: 13,
            name: "Audit System",
            what: "Logs all important security and data actions: logins, file deletes, settings changes, failed password attempts.",
            when: "When you want to review who did what, or check for suspicious activity.",
            where: "Settings → Advanced → Audit Log"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FeatureCard,
          {
            num: 14,
            name: "Resource Monitor",
            what: "Shows your current session duration, localStorage key count, memory usage estimate, and cache size. Helpful for diagnosing slow performance.",
            when: "When the vault feels slow or you want to understand storage usage.",
            where: "Settings → Advanced → Resource Monitor"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FeatureCard,
          {
            num: 15,
            name: "Safe Mode Boot",
            what: "If the vault detects a problem on startup (corrupted data, repeated crashes), it offers to boot in Safe Mode — disabling heavy features so you can access your files and notes.",
            when: "Automatic prompt if startup problems are detected. Can also be enabled manually.",
            where: "Settings → Performance → Safe Mode toggle"
          }
        )
      ] })
    },
    // ── Files & Upload ────────────────────────────────────────────────────────
    {
      id: "files-upload",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4" }),
      title: "Files & Upload",
      keywords: [
        "upload",
        "file",
        "drag drop",
        "subject",
        "progress",
        "large file",
        "200mb",
        "download"
      ],
      content: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "How to upload" }),
          " — Go to",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: "Files" }),
          " in the sidebar. Drag and drop files anywhere on the page, or tap the ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "+ Upload" }),
          " button."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Select a subject" }),
          " — Before uploading, choose a subject from the dropdown (e.g. Physics, Chemistry). The file is tagged to that subject."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Progress bar" }),
          ` — A live bar shows upload progress. For large files, you'll also see "chunk X of Y" so you know exactly where you are.`
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Large files" }),
          " — Supported up to 200MB. If upload stalls, it auto-retries from the last successful chunk (true resumable upload)."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Download" }),
          " — Click the ↓ icon next to any file. Files save directly to device storage, not browser preview."
        ] })
      ] })
    },
    // ── Notes ─────────────────────────────────────────────────────────────────
    {
      id: "notes",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-4 h-4" }),
      title: "Notes",
      keywords: [
        "notes",
        "create",
        "edit",
        "delete",
        "pin",
        "bookmark",
        "version",
        "share"
      ],
      content: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Where" }),
          " — Sidebar → Notes."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Create a note" }),
          " — Tap",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "+ New Note" }),
          ", enter a title and body, then Save."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Pin a note" }),
          " — Long-press or tap ⋮ → Pin. Pinned notes appear at the top."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Bookmark" }),
          " — Tap the bookmark icon on a note. Bookmarked notes appear first in Quick Revision."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Version history" }),
          " — Tap ⋮ → Version History to view and restore older versions."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Share link" }),
          " — Tap ⋮ → Share. Generates a read-only link you can send to anyone."
        ] })
      ] })
    },
    // ── Subjects ──────────────────────────────────────────────────────────────
    {
      id: "subjects",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FolderOpen, { className: "w-4 h-4" }),
      title: "Subjects",
      keywords: [
        "subject",
        "category",
        "filter",
        "geography",
        "chemistry",
        "physics",
        "biology",
        "cards"
      ],
      content: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Where" }),
          " — Scroll to the bottom of the Dashboard or Files page to see the subject grid."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Subject cards" }),
          " — 13 cards with emoji icons (🌍 Geography, 🧪 Chemistry, ⚡ Physics, 🤖 AI, etc.). Each card shows the file count for that subject."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Filter by subject" }),
          " — Tap a card to view only files tagged to that subject."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Assign on upload" }),
          " — Select a subject before uploading to automatically tag the file."
        ] })
      ] })
    },
    // ── Chat ──────────────────────────────────────────────────────────────────
    {
      id: "chat",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4" }),
      title: "Chat",
      keywords: [
        "chat",
        "message",
        "send",
        "edit",
        "delete",
        "emoji",
        "file sharing",
        "typing",
        "realtime"
      ],
      content: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Where" }),
          " — Floating chat button (bottom-right of any vault page)."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Send a message" }),
          " — Type and press Enter or the send button."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Edit/Delete" }),
          ' — Long-press a message or tap ⋮ to edit (shows "edited" label) or delete (shows "This message was deleted").'
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Features" }),
          " — Typing indicator, online/offline status, read receipts, reply, forward, pin, search, emoji picker, and file sharing."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Abuse control" }),
          " — After 5–6 violations, only the offending user is temporarily blocked. Other users are never affected."
        ] })
      ] })
    },
    // ── Chat Coming Soon ────────────────────────────────────────────────────
    {
      id: "chat-coming-soon",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4" }),
      title: "💬 Chat (Coming Soon)",
      keywords: ["chat", "message", "coming soon", "unavailable", "messaging"],
      content: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-400", children: "The chat feature is currently under development. It is not available yet." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-400 shrink-0 mt-0.5", children: "1." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-300", children: "Chat is not available yet — we are building a powerful real-time messaging system." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-400 shrink-0 mt-0.5", children: "2." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-300", children: "When you open Chat from the sidebar, you will see the Coming Soon screen." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-400 shrink-0 mt-0.5", children: "3." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-zinc-300", children: [
              "Tap ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Go Back" }),
              " to return to the vault."
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-400 shrink-0 mt-0.5", children: "4." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-zinc-300", children: [
              "Optionally tap",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Notify Me" }),
              " to be alerted when chat launches."
            ] })
          ] })
        ] })
      ] })
    },
    // ── File View Counter ─────────────────────────────────────────────────────
    {
      id: "file-view-counter",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-4 h-4" }),
      title: "👁 File View Counter",
      keywords: [
        "views",
        "file views",
        "view count",
        "how many times",
        "opened",
        "counter"
      ],
      content: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-400", children: "See how many times each file has been opened." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-400 shrink-0 mt-0.5", children: "1." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-zinc-300", children: [
              "Each file card shows a",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Views" }),
              " count (e.g., Views: 3)."
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-400 shrink-0 mt-0.5", children: "2." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-300", children: "The count goes up by 1 every time you open or download a file." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-400 shrink-0 mt-0.5", children: "3." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-300", children: "It only counts once per session — opening the same file twice in one visit will not double the count." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-400 shrink-0 mt-0.5", children: "4." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-300", children: "View counts are saved permanently and will still show after you reload the page." })
          ] })
        ] })
      ] })
    },
    // ── File Sorting ──────────────────────────────────────────────────────────
    {
      id: "file-sorting",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FolderOpen, { className: "w-4 h-4" }),
      title: "🔃 File Sorting",
      keywords: [
        "sort",
        "sorting",
        "order files",
        "name sort",
        "size sort",
        "date sort",
        "most viewed",
        "arrange"
      ],
      content: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-400", children: "Organize your files in the order that suits you." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-400 shrink-0 mt-0.5", children: "1." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-zinc-300", children: [
              "In the Files page, look for the sort buttons above the file list:",
              /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { className: "text-zinc-100", children: [
                " ",
                "Name, Size, Date, Views"
              ] }),
              "."
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-400 shrink-0 mt-0.5", children: "2." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-zinc-300", children: [
              "Tap ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Name" }),
              " to sort files A to Z. Tap again for Z to A."
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-400 shrink-0 mt-0.5", children: "3." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-zinc-300", children: [
              "Tap ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Size" }),
              " to sort smallest files first. Tap again for largest first."
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-400 shrink-0 mt-0.5", children: "4." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-zinc-300", children: [
              "Tap ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Date" }),
              " to show newest files at the top. Tap again for oldest first."
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-400 shrink-0 mt-0.5", children: "5." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-zinc-300", children: [
              "Tap ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Views" }),
              " to show the most-opened files first."
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-400 shrink-0 mt-0.5", children: "6." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-300", children: "An arrow (↑ or ↓) on the active button shows the current sort direction." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-400 shrink-0 mt-0.5", children: "7." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-300", children: "Your chosen sorting is saved and remembered even after you close the vault." })
          ] })
        ] })
      ] })
    },
    // ── Formula Wall ──────────────────────────────────────────────────────────
    {
      id: "formula-wall",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-4 h-4" }),
      title: "⚗️ Formula Wall",
      keywords: [
        "formula",
        "formulas",
        "math",
        "physics",
        "class 9",
        "equation",
        "chapter",
        "maths"
      ],
      content: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-400", children: "A quick-reference library of Class 9 Maths and Physics formulas." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [
          "Open Formula Wall from the sidebar menu.",
          "You will see two sections: 📘 Mathematics and ⚛️ Physics — each with Class 9 chapters.",
          "Tap any chapter name to expand it and see its formulas.",
          "Each formula shows an icon, a title, and the formula itself.",
          "To add your own formula, tap the + Add Formula button.",
          "Fill in the Chapter, Title, Formula text, and an optional emoji icon, then tap Save.",
          "Custom formulas appear in the correct chapter alongside the built-in ones.",
          "To edit a custom formula, tap the pencil icon next to it.",
          "To delete a custom formula, tap the trash icon and confirm."
        ].map((step, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-green-400 shrink-0 mt-0.5", children: [
                i + 1,
                "."
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-300", children: step })
            ]
          },
          step.slice(0, 30)
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-green-500/20 bg-green-500/5 p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-green-400 font-medium", children: "💡 Tip" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-400 mt-1", children: "Built-in formulas cannot be deleted — only custom formulas you add can be edited or removed." })
        ] })
      ] })
    },
    // ── Download Progress Bar ─────────────────────────────────────────────────
    {
      id: "download-bar",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4" }),
      title: "⬇️ Download Progress Bar",
      keywords: [
        "download",
        "progress",
        "downloading",
        "download bar",
        "speed",
        "time remaining",
        "pause resume",
        "progress bar"
      ],
      content: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-400", children: "Track your file downloads in real time." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [
          "When you download a file, a progress panel appears in the bottom corner of the screen.",
          "It shows the file name, a progress bar, the current download speed (e.g., 2.3 MB/s), and the estimated time remaining.",
          "The bar fills from left to right as data downloads — it reflects real progress, not a fake animation.",
          "If you need to pause a download, tap the pause button on the item.",
          "Tap resume to continue from where it stopped — it will not restart from 0%.",
          "Once complete, the panel shows Download complete ✓ and disappears after a few seconds.",
          "If a download fails, you will see a retry option.",
          "The download panel stays out of the way — it sits in the corner with safe spacing so it never covers the AI button or other controls."
        ].map((step, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-green-400 shrink-0 mt-0.5", children: [
                i + 1,
                "."
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-300", children: step })
            ]
          },
          step.slice(0, 30)
        )) })
      ] })
    },
    // ── AI Assistant ──────────────────────────────────────────────────────────
    {
      id: "ai-assistant",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Bot, { className: "w-4 h-4" }),
      title: "AI Assistant",
      keywords: [
        "ai",
        "chatbot",
        "ask",
        "question",
        "math",
        "study",
        "assistant",
        "openrouter"
      ],
      content: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Where" }),
          " — Floating robot button (bottom-right, above chat button)."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "What it does" }),
          " — Answers study questions, summarizes notes, solves math step-by-step, and generates quiz questions."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "API Key" }),
          " — Go to Settings → AI to add your OpenRouter API key. Without a key, a free fallback model is used."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Best for" }),
          " — Class 6–10 level questions, bullet-point summaries, formula explanations."
        ] })
      ] })
    },
    // ── Calculator ────────────────────────────────────────────────────────────
    {
      id: "calculator",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Calculator, { className: "w-4 h-4" }),
      title: "Calculator",
      keywords: [
        "calculator",
        "calc",
        "math",
        "scientific",
        "equation",
        "solver",
        "percentage",
        "unit",
        "converter",
        "memory",
        "sound"
      ],
      content: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-400", children: "A full-featured multi-mode calculator built into the vault. Access it from the Quick Action button or sidebar." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-zinc-100 font-medium text-xs", children: "Modes" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2", children: [
            ["Basic Mode", "Standard arithmetic, percentages, memory"],
            ["Scientific Mode", "sin, cos, tan, log, ln, powers, brackets"]
          ].map(([mode, desc]) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-lg bg-zinc-800/50 border border-zinc-700/40 p-2.5",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-green-400", children: mode }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-zinc-500 mt-0.5", children: desc })
              ]
            },
            mode
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-zinc-100 font-medium text-xs mb-1.5", children: "All Features" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "text-xs text-zinc-400 space-y-1 list-disc list-inside", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Multi-line calculation pad — edit old lines" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Live result — answer shows as you type" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Editable history — last 20–50 calculations" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Equation solver — e.g. 2x + 5 = 15 → x = 5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Percentage intelligence — 20% of 500" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Unit converter — length, weight, speed" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Time calculator — 2h 30m + 1h 20m" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Memory system — M+, M–, MR, MC buttons" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Precision control — set decimal places" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Error detection — highlights invalid input" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-zinc-100 font-medium text-xs mb-1.5", children: "Sound Settings" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-400", children: "Toggle sounds on/off and adjust vibration in Settings → Advanced → Calculator. Button clicks, equals confirmation, error beep, and open/close sounds can all be toggled." })
        ] })
      ] })
    },
    // ── Study Tools ───────────────────────────────────────────────────────────
    {
      id: "study-tools",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Brain, { className: "w-4 h-4" }),
      title: "Study Tools",
      keywords: [
        "study",
        "planner",
        "tasks",
        "organizer",
        "bookmarks",
        "revision",
        "quiz",
        "analytics",
        "daily goals"
      ],
      content: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Where" }),
          " — Sidebar → Study (expand to see all sub-tools)."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "list-disc list-inside space-y-1 text-zinc-400", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-200", children: "Planner" }),
            " — Schedule subjects and set deadlines."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-200", children: "Task Manager" }),
            " — Track to-do items with priorities."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-200", children: "Organizer" }),
            " — Sort notes and files by topic."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-200", children: "Bookmarks" }),
            " — Quick access to starred items."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-200", children: "Revision" }),
            " — Timed flashcard-style review."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-200", children: "Quiz" }),
            " — Self-test with accuracy tracking."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-200", children: "Analytics" }),
            " — Per-user study stats dashboard."
          ] })
        ] })
      ] })
    },
    // ── Leaderboard ───────────────────────────────────────────────────────────
    {
      id: "leaderboard",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-4 h-4" }),
      title: "Leaderboard",
      keywords: [
        "leaderboard",
        "rank",
        "xp",
        "points",
        "daily",
        "weekly",
        "all-time"
      ],
      content: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Where" }),
          " — Sidebar → Leaderboard."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Tabs" }),
          " — Daily, Weekly, and All-Time rankings."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Ranked by" }),
          " — XP earned, total study time, and streak length."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Real data" }),
          " — Ranks are based on real activity. No fake scores."
        ] })
      ] })
    },
    // ── Settings (overview) ───────────────────────────────────────────────────
    {
      id: "settings",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { className: "w-4 h-4" }),
      title: "Settings Overview",
      keywords: [
        "settings",
        "theme",
        "font",
        "wallpaper",
        "api",
        "performance",
        "privacy",
        "config",
        "sections"
      ],
      content: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Where" }),
          " — Settings gear icon in the header, or type /st."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5", children: [
          [
            "General",
            "Username, theme, accent, font, text opacity, wallpaper"
          ],
          [
            "Performance",
            "Performance mode, animation speed, lazy loading, safe mode"
          ],
          [
            "Storage",
            "Usage stats, cache info, clear cache, ghost cleanup"
          ],
          ["Security", "Fingerprints, fake defense, Ultimate Reset"],
          ["Data", "Export/import JSON, compression, backup reminders"],
          [
            "Advanced",
            "Gesture sensitivity, dual mode, undo stack, resource monitor, audit log, calculator settings"
          ],
          ["AI Settings", "API provider and key"],
          ["Help", "Tutorial replay, keyboard shortcuts, about, credits"]
        ].map(([section, desc]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-400 shrink-0 font-mono text-[10px] mt-0.5 w-20", children: section }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-zinc-400", children: desc })
        ] }, section)) })
      ] })
    },
    // ── Admin ─────────────────────────────────────────────────────────────────
    {
      id: "admin",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-4 h-4" }),
      title: "Admin System",
      keywords: [
        "admin",
        "moderator",
        "role",
        "dashboard",
        "password",
        "delete",
        "manage",
        "superadmin"
      ],
      content: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Access" }),
          " — Sidebar → Admin (bottom). Enter your admin password."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Roles" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "list-disc list-inside space-y-1 text-zinc-400", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-200", children: "Superadmin" }),
            " — Full control: delete files, manage users, set wallpaper, all settings."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-200", children: "Admin" }),
            " — Upload, rename, move files, control settings."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-200", children: "Moderator" }),
            " — Upload, rename, move files, moderate chat."
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Safety" }),
          " — If admin crashes, only admin is affected. The vault always stays open."
        ] })
      ] })
    },
    // ── Voice Assistant ───────────────────────────────────────────────────────
    {
      id: "voice",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Mic, { className: "w-4 h-4" }),
      title: "Voice Assistant",
      keywords: ["voice", "speech", "command", "say", "open", "start"],
      content: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Where" }),
          " — Settings → Voice Assistant → Enable."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Available voice commands" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "list-disc list-inside space-y-1 text-zinc-400", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: '"Open notes" → goes to Notes' }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: '"Open files" → goes to Files' }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: '"Start revision" → opens Revision timer' }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: '"Open analytics" → goes to Analytics' }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: '"Open quiz" → goes to Quiz' }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: '"Open dashboard" → goes to Dashboard' })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "API toggle" }),
          " — Basic voice works without any API key using browser speech recognition."
        ] })
      ] })
    },
    // ── Command Palette ───────────────────────────────────────────────────────
    {
      id: "command-palette",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Keyboard, { className: "w-4 h-4" }),
      title: "Command Palette",
      keywords: [
        "command",
        "palette",
        "ctrl",
        "k",
        "search",
        "shortcut",
        "keyboard"
      ],
      content: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "How to open" }),
          " — Press",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("kbd", { className: "px-1.5 py-0.5 rounded bg-zinc-700 text-xs font-mono", children: "Ctrl" }),
          " ",
          "+",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("kbd", { className: "px-1.5 py-0.5 rounded bg-zinc-700 text-xs font-mono", children: "K" }),
          " ",
          "anywhere in the vault, or tap the search icon in the header."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Available commands" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "list-disc list-inside space-y-1 text-zinc-400 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Go to Dashboard / Files / Notes / Quiz / Analytics" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Start Revision" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Open Settings" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Open Chat" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Toggle Gesture Pad" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Clear Action History" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Type to filter" }),
          " — Start typing a command name to instantly filter the list."
        ] })
      ] })
    },
    // ── Challenge Arena ───────────────────────────────────────────────────────
    {
      id: "challenge-arena",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Gamepad2, { className: "w-4 h-4" }),
      title: "Challenge Arena",
      keywords: [
        "challenge",
        "daily",
        "weekly",
        "arena",
        "task",
        "xp",
        "reward"
      ],
      content: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Where" }),
          " — Quick Action button → Challenge Arena, or Sidebar → Challenges."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Daily challenges" }),
          ' — New each day. Examples: "Complete 3 quiz questions", "Study for 20 minutes", "Upload a file".'
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Weekly challenges" }),
          " — Harder targets with bigger XP rewards. Reset every Monday."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "XP rewards" }),
          " — Completing a challenge grants bonus XP that appears instantly on your profile and leaderboard."
        ] })
      ] })
    },
    // ── Action History & Undo ─────────────────────────────────────────────────
    {
      id: "action-history",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(History, { className: "w-4 h-4" }),
      title: "Action History & Undo",
      keywords: ["undo", "history", "revert", "action", "cancel", "last"],
      content: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "What it tracks" }),
          " — Recent commands triggered by gesture, keyboard, or command palette."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Undo" }),
          " — Draw the",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Z" }),
          " gesture, press",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("kbd", { className: "px-1.5 py-0.5 rounded bg-zinc-700 text-xs font-mono", children: "Ctrl" }),
          "+",
          /* @__PURE__ */ jsxRuntimeExports.jsx("kbd", { className: "px-1.5 py-0.5 rounded bg-zinc-700 text-xs font-mono", children: "Z" }),
          ", or open Action History drawer and tap the ↩ icon next to an action."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "History drawer" }),
          " — Open via Quick Action button → Action History to see the last 20 actions with timestamps."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Limit" }),
          " — Configurable in Precision Controls (10 / 20 / 50 actions)."
        ] })
      ] })
    },
    // ── Privacy Zones ─────────────────────────────────────────────────────────
    {
      id: "privacy",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-4 h-4" }),
      title: "Privacy Zones",
      keywords: [
        "privacy",
        "blur",
        "password",
        "file lock",
        "hidden",
        "protect"
      ],
      content: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "File-level password" }),
          " — Tap ⋮ on any file or note → Set Password. A password is required to open, download, or share that item."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Privacy Mode" }),
          " — Enable in Precision Controls → Privacy. Blurs sensitive sections when someone looks over your shoulder."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-100", children: "Blur intensity" }),
          " — Choose Light, Medium, or Heavy blur in Precision Controls."
        ] })
      ] })
    },
    // ── Tips & Tricks ─────────────────────────────────────────────────────────
    {
      id: "tips",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Lightbulb, { className: "w-4 h-4" }),
      title: "Tips & Tricks",
      keywords: [
        "tips",
        "tricks",
        "shortcuts",
        "power user",
        "keyboard",
        "fast"
      ],
      content: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-zinc-100", children: "Keyboard Shortcuts" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-1 text-xs", children: [
          ["Ctrl+K", "Command Palette"],
          ["Ctrl+Z", "Undo last action"],
          ["Ctrl+/", "Toggle Gesture Pad"],
          ["Ctrl+H", "Open Help (this panel)"],
          ["Ctrl+Shift+R", "Start Revision"],
          ["Esc", "Close any panel"]
        ].map(([key, desc]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 py-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("kbd", { className: "px-1.5 py-0.5 rounded bg-zinc-700 text-zinc-200 font-mono text-[10px] shrink-0", children: key }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-zinc-400", children: desc })
        ] }, key)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-zinc-100 pt-1", children: "Power User Tips" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "list-disc list-inside space-y-1 text-zinc-400 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
            "Use",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-300", children: "Dual UI Mode → Hardcore" }),
            " ",
            "in Settings → Advanced for a denser layout."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
            "Enable",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-300", children: "Predictive Actions" }),
            " to get suggestions based on your usual workflow."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
            "Set a ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-zinc-300", children: "Daily Study Goal" }),
            " ",
            "in Study → Analytics to track completion each day."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Bookmark notes before a revision session so the most important content comes up first." })
        ] })
      ] })
    }
  ];
}
function HelpSystemInner({ isOpen, onClose }) {
  const [query, setQuery] = reactExports.useState("");
  const [openIds, setOpenIds] = reactExports.useState(
    /* @__PURE__ */ new Set(["beginner-guide"])
  );
  const searchRef = reactExports.useRef(null);
  const sections = buildSections();
  reactExports.useEffect(() => {
    var _a;
    if (!isOpen) return;
    const handle = (e) => {
      if (e.key === "Escape") {
        try {
          onClose();
        } catch {
        }
      }
    };
    document.addEventListener("keydown", handle);
    try {
      (_a = searchRef.current) == null ? void 0 : _a.focus();
    } catch {
    }
    return () => document.removeEventListener("keydown", handle);
  }, [isOpen, onClose]);
  const filteredSections = query.trim() ? sections.filter(
    (s) => s.title.toLowerCase().includes(query.toLowerCase()) || s.keywords.some((k) => k.includes(query.toLowerCase()))
  ) : sections;
  reactExports.useEffect(() => {
    if (query.trim()) {
      setOpenIds(new Set(filteredSections.map((s) => s.id)));
    }
  }, [query, filteredSections]);
  const toggle = reactExports.useCallback((id) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);
  const handleTutorialReplay = reactExports.useCallback(() => {
    try {
      localStorage.removeItem("rps-vault-tutorial-done");
      onClose();
      window.location.reload();
    } catch {
    }
  }, [onClose]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: isOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.2 },
        className: "fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm",
        onClick: onClose
      },
      "help-backdrop"
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { x: "100%" },
        animate: { x: 0 },
        exit: { x: "100%" },
        transition: { type: "spring", stiffness: 300, damping: 30 },
        "data-ocid": "help.panel",
        className: "fixed inset-y-0 right-0 z-[90] w-full max-w-2xl flex flex-col",
        style: {
          background: "rgb(9 9 11 / 0.97)",
          borderLeft: "1px solid rgb(63 63 70 / 0.5)"
        },
        onClick: (e) => e.stopPropagation(),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-5 py-4 border-b border-zinc-700/50 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-green-500/15 border border-green-500/30 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-4 h-4 text-green-400" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-zinc-100", children: "Vault Help Guide" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-zinc-500", children: [
                sections.length,
                " sections • All features explained"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: handleTutorialReplay,
                "data-ocid": "help.tutorial_replay_button",
                className: "flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs text-green-400 border border-green-500/30 bg-green-500/10 hover:bg-green-500/20 transition-colors shrink-0",
                "aria-label": "Replay tutorial",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "w-3 h-3" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Replay Tutorial" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: onClose,
                "data-ocid": "help.close_button",
                className: "w-8 h-8 flex items-center justify-center rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/60 transition-colors",
                "aria-label": "Close help",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-3 border-b border-zinc-700/40 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-500" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  ref: searchRef,
                  type: "text",
                  value: query,
                  onChange: (e) => setQuery(e.target.value),
                  placeholder: "Search features, commands, gestures, new features…",
                  "data-ocid": "help.search_input",
                  className: "w-full pl-8 pr-4 py-2 text-sm rounded-lg bg-zinc-800/60 border border-zinc-700/50 text-zinc-100 placeholder:text-zinc-600 outline-none focus:border-green-500/50 focus:ring-1 focus:ring-green-500/30 transition-all"
                }
              ),
              query && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setQuery(""),
                  className: "absolute right-2 top-1/2 -translate-y-1/2 p-1 text-zinc-500 hover:text-zinc-300",
                  "aria-label": "Clear search",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" })
                }
              )
            ] }),
            query && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-zinc-600 mt-1 px-1", children: [
              filteredSections.length,
              " section",
              filteredSections.length !== 1 ? "s" : "",
              ' match "',
              query,
              '"'
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto px-5 py-4 space-y-2", children: filteredSections.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": "help.empty_state",
              className: "flex flex-col items-center justify-center py-12 gap-3 text-center",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-8 h-8 text-zinc-700" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-zinc-500", children: [
                  'No sections match "',
                  query,
                  '"'
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setQuery(""),
                    className: "text-xs text-green-400 hover:underline",
                    children: "Clear search"
                  }
                )
              ]
            }
          ) : filteredSections.map((section) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            AccordionItem,
            {
              section,
              isOpen: openIds.has(section.id),
              onToggle: () => toggle(section.id)
            },
            section.id
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 py-3 border-t border-zinc-700/40 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3.5 h-3.5 text-green-400" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-zinc-500", children: [
                "Press",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("kbd", { className: "px-1 py-0.5 rounded bg-zinc-700 text-zinc-300 font-mono text-[10px]", children: "Ctrl+H" }),
                " ",
                "to toggle this panel anytime"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-zinc-600", children: [
              sections.length,
              " topics"
            ] })
          ] }) })
        ]
      },
      "help-panel"
    )
  ] }) });
}
function HelpSystem(props) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(HelpErrorBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(HelpSystemInner, { ...props }) });
}
export {
  HelpSystem
};
