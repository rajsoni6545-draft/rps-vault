/**
 * HelpSystem — Full-screen right-side help panel with all vault features documented.
 * Includes gesture guide, practice canvas, search, tutorial replay, and accordion sections.
 * ISOLATED: any render error falls back to a safe message, never crashes the vault.
 */

import {
  Activity,
  BookOpen,
  Bot,
  Brain,
  Calculator,
  ChevronDown,
  Cpu,
  FileText,
  FolderOpen,
  Gamepad2,
  HelpCircle,
  History,
  Home,
  Keyboard,
  Lightbulb,
  Lock,
  MessageCircle,
  Mic,
  RotateCcw,
  Search,
  Settings,
  Shield,
  Star,
  Target,
  Timer,
  Trophy,
  Upload,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  Component,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

// ── Error boundary for entire help panel ─────────────────────────────────────

class HelpErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center h-full gap-3 p-8 text-center">
          <HelpCircle className="w-8 h-8 text-zinc-600" />
          <p className="text-sm text-zinc-400">
            Feature temporarily unavailable
          </p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
            className="text-xs text-green-400 hover:underline"
          >
            Try again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// ── Types ─────────────────────────────────────────────────────────────────────

interface HelpSection {
  id: string;
  icon: ReactNode;
  title: string;
  content: ReactNode;
  keywords: string[];
}

interface HelpSystemProps {
  isOpen: boolean;
  onClose: () => void;
}

// ── Gesture visual demos ──────────────────────────────────────────────────────

function GestureVisual({ letter, desc }: { letter: string; desc: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="w-12 h-12 rounded-xl border border-green-500/40 bg-zinc-800/60 flex items-center justify-center">
        <span className="text-green-400 font-bold font-mono text-xl">
          {letter}
        </span>
      </div>
      <span className="text-[10px] text-zinc-500 text-center leading-tight">
        {desc}
      </span>
    </div>
  );
}

function CircleGestureVisual() {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="w-12 h-12 rounded-xl border border-green-500/40 bg-zinc-800/60 flex items-center justify-center">
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          aria-hidden="true"
          role="img"
        >
          <title>Circle gesture</title>
          <path
            d="M14 5 A9 9 0 1 1 13.9 5"
            fill="none"
            stroke="rgb(74 222 128)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <polygon points="13,3 17,6 12,8" fill="rgb(74 222 128)" />
        </svg>
      </div>
      <span className="text-[10px] text-zinc-500 text-center leading-tight">
        Dashboard
      </span>
    </div>
  );
}

function SwipeGestureVisual() {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="w-12 h-12 rounded-xl border border-green-500/40 bg-zinc-800/60 flex items-center justify-center">
        <svg
          width="28"
          height="16"
          viewBox="0 0 28 16"
          aria-hidden="true"
          role="img"
        >
          <title>Swipe right gesture</title>
          <line
            x1="2"
            y1="8"
            x2="22"
            y2="8"
            stroke="rgb(74 222 128)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <polygon points="20,4 26,8 20,12" fill="rgb(74 222 128)" />
        </svg>
      </div>
      <span className="text-[10px] text-zinc-500 text-center leading-tight">
        Focus Mode
      </span>
    </div>
  );
}

// ── Gesture Practice Canvas ───────────────────────────────────────────────────

function GesturePracticeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [detected, setDetected] = useState<string>("Draw to detect…");
  const [isDrawing, setIsDrawing] = useState(false);
  const pointsRef = useRef<{ x: number; y: number }[]>([]);

  const getPos = useCallback(
    (e: React.MouseEvent | React.TouchEvent, canvas: HTMLCanvasElement) => {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      if ("touches" in e) {
        const t = e.touches[0];
        return {
          x: (t.clientX - rect.left) * scaleX,
          y: (t.clientY - rect.top) * scaleY,
        };
      }
      return {
        x: (e.clientX - rect.left) * scaleX,
        y: (e.clientY - rect.top) * scaleY,
      };
    },
    [],
  );

  const startDraw = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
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
        /* isolate */
      }
    },
    [getPos],
  );

  const draw = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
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
        /* isolate */
      }
    },
    [isDrawing, getPos],
  );

  const endDraw = useCallback(() => {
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

      if (
        distEnd < totalLen * 0.3 &&
        Math.abs(w - h) < Math.max(w, h) * 0.6 &&
        totalLen > 60
      ) {
        setDetected("⭕ Circle → Dashboard");
      } else if (dx > 60 && Math.abs(dy) < Math.abs(dx) * 0.5) {
        setDetected("→ Swipe Right → Focus Mode");
      } else if (dx < -60 && Math.abs(dy) < Math.abs(dx) * 0.5) {
        setDetected("← Swipe Left → Back");
      } else if (
        h > w * 1.2 &&
        points[0].y < points[Math.floor(points.length / 2)].y
      ) {
        setDetected("↓ R shape → Revision");
      } else if (
        w > 30 &&
        h > 30 &&
        points[0].y < points[points.length - 1].y + 20
      ) {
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

  const clearCanvas = useCallback(() => {
    try {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
      setDetected("Draw to detect…");
      pointsRef.current = [];
    } catch {
      /* isolate */
    }
  }, []);

  return (
    <div className="space-y-2">
      <div className="relative rounded-xl border border-zinc-700/60 overflow-hidden bg-zinc-900/80">
        <canvas
          ref={canvasRef}
          width={300}
          height={150}
          className="w-full touch-none cursor-crosshair"
          style={{ display: "block" }}
          onMouseDown={startDraw}
          onMouseMove={draw}
          onMouseUp={endDraw}
          onMouseLeave={endDraw}
          onTouchStart={startDraw}
          onTouchMove={draw}
          onTouchEnd={endDraw}
        />
        <button
          type="button"
          onClick={clearCanvas}
          className="absolute top-2 right-2 p-1 rounded-lg bg-zinc-800/80 text-zinc-400 hover:text-zinc-200 transition-colors"
          aria-label="Clear canvas"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-800/60 border border-zinc-700/40">
        <Zap className="w-3.5 h-3.5 text-green-400 shrink-0" />
        <span className="text-xs text-zinc-300 font-mono">{detected}</span>
      </div>
    </div>
  );
}

// ── Command Badge ─────────────────────────────────────────────────────────────

function CmdBadge({ cmd, action }: { cmd: string; action: string }) {
  return (
    <div className="flex items-center gap-2 py-1.5 px-3 rounded-lg bg-zinc-800/50 border border-zinc-700/40">
      <kbd className="px-2 py-0.5 rounded bg-green-500/20 text-green-400 font-mono text-xs font-bold border border-green-500/30 shrink-0">
        {cmd}
      </kbd>
      <span className="text-zinc-300 text-xs">→</span>
      <span className="text-zinc-300 text-xs font-medium">{action}</span>
    </div>
  );
}

// ── Feature Card ──────────────────────────────────────────────────────────────

function FeatureCard({
  num,
  name,
  what,
  when,
  where,
}: {
  num: number;
  name: string;
  what: string;
  when: string;
  where: string;
}) {
  return (
    <div className="rounded-xl border border-zinc-700/40 bg-zinc-800/30 p-3 space-y-2">
      <div className="flex items-start gap-2.5">
        <span className="w-5 h-5 rounded-full bg-green-500/20 border border-green-500/30 text-green-400 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
          {num}
        </span>
        <p className="text-sm font-semibold text-zinc-100">{name}</p>
      </div>
      <div className="space-y-1 pl-7">
        <p className="text-xs text-zinc-400">
          <span className="text-zinc-300 font-medium">What it does: </span>
          {what}
        </p>
        <p className="text-xs text-zinc-400">
          <span className="text-zinc-300 font-medium">When to use: </span>
          {when}
        </p>
        <p className="text-xs text-zinc-400">
          <span className="text-zinc-300 font-medium">Where to find: </span>
          {where}
        </p>
      </div>
    </div>
  );
}

// ── Step card ─────────────────────────────────────────────────────────────────

function StepCard({
  step,
  title,
  desc,
}: {
  step: number;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-7 h-7 rounded-full bg-green-500/20 border border-green-500/40 flex items-center justify-center text-green-400 text-xs font-bold shrink-0 mt-0.5">
        {step}
      </div>
      <div className="min-w-0">
        <p className="text-sm font-medium text-zinc-100">{title}</p>
        <p className="text-xs text-zinc-500 mt-0.5">{desc}</p>
      </div>
    </div>
  );
}

// ── Accordion item ────────────────────────────────────────────────────────────

function AccordionItem({
  section,
  isOpen,
  onToggle,
}: {
  section: HelpSection;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border border-zinc-700/40 rounded-xl overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center gap-3 px-4 py-3 bg-zinc-800/40 hover:bg-zinc-800/70 transition-colors text-left"
        data-ocid={`help.section.${section.id}`}
      >
        <span className="text-green-400 shrink-0">{section.icon}</span>
        <span className="flex-1 text-sm font-medium text-zinc-100">
          {section.title}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-zinc-500 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-4 py-4 bg-zinc-900/60 text-sm text-zinc-300 space-y-3 leading-relaxed">
              {section.content}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Help sections data ────────────────────────────────────────────────────────

function buildSections(): HelpSection[] {
  return [
    // ── Beginner Guide ────────────────────────────────────────────────────────
    {
      id: "beginner-guide",
      icon: <Home className="w-4 h-4" />,
      title: "Beginner Guide — Where to Start",
      keywords: [
        "beginner",
        "start",
        "first",
        "step",
        "new user",
        "how to",
        "welcome",
        "overview",
      ],
      content: (
        <div className="space-y-4">
          <p className="text-zinc-400 text-xs">
            New to the vault? Follow these 5 steps and you'll be up and running
            in under 2 minutes.
          </p>
          <div className="space-y-3">
            <StepCard
              step={1}
              title="Enter your name"
              desc="A prompt appears on first open. Your name is saved permanently and ties your XP, streaks, and quiz data to you."
            />
            <StepCard
              step={2}
              title="Upload a file"
              desc="Go to Files in the sidebar. Drag and drop a file or tap + Upload. Pick a subject from the dropdown first."
            />
            <StepCard
              step={3}
              title="Start a Revision session"
              desc="Sidebar → Study → Revision. Tap Start, study your notes, then tap End. You earn XP for every minute studied."
            />
            <StepCard
              step={4}
              title="Take a Quiz"
              desc="Sidebar → Study → Quiz. Answer questions, check your accuracy %, and see which subjects need more work."
            />
            <StepCard
              step={5}
              title="Check your Analytics"
              desc="Sidebar → Study → Analytics. See total study time, daily breakdown, subject usage, and quiz accuracy in one place."
            />
          </div>
          <div className="rounded-xl border border-green-500/20 bg-green-500/5 p-3">
            <p className="text-xs text-green-400 font-medium">💡 Quick tip</p>
            <p className="text-xs text-zinc-400 mt-1">
              On mobile, tap the hamburger menu (☰ top-left) to open the
              sidebar. All features are reachable from there.
            </p>
          </div>
        </div>
      ),
    },

    // ── Getting Started ───────────────────────────────────────────────────────
    {
      id: "getting-started",
      icon: <Star className="w-4 h-4" />,
      title: "Getting Started",
      keywords: [
        "login",
        "setup",
        "fingerprint",
        "name",
        "vault",
        "overview",
        "first time",
      ],
      content: (
        <div className="space-y-2">
          <p>
            <strong className="text-zinc-100">1. Enter your name</strong> — On
            first open, a prompt asks for your name. This is saved permanently
            and links all your XP, streaks, and quiz data to you.
          </p>
          <p>
            <strong className="text-zinc-100">2. Set a fingerprint</strong> — Go
            to Settings → Security → Register fingerprint. Up to 20 fingerprints
            can be stored per device.
          </p>
          <p>
            <strong className="text-zinc-100">3. Vault overview</strong> — Use
            the sidebar to navigate: Dashboard, Files, Notes, Study Tools,
            Search, and more.
          </p>
          <p>
            <strong className="text-zinc-100">Where is it?</strong> Sidebar →
            any section icon. On mobile, tap the hamburger menu (top-left) to
            open the sidebar.
          </p>
        </div>
      ),
    },

    // ── Core Features ─────────────────────────────────────────────────────────
    {
      id: "core-features",
      icon: <Brain className="w-4 h-4" />,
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
        "accuracy",
      ],
      content: (
        <div className="space-y-4">
          <div className="space-y-2">
            <p className="text-zinc-100 font-semibold flex items-center gap-2">
              <Timer className="w-3.5 h-3.5 text-green-400" />
              Revision
            </p>
            <p className="text-xs text-zinc-400">
              Start a timed study session that earns XP. Controls: Start → Pause
              → Resume → End. You earn 1 XP per minute and +10 XP bonus for
              sessions over 30 minutes. Your streak counter increases for every
              consecutive day you study — miss a day and it resets.
            </p>
            <p className="text-xs text-zinc-500">
              📍 Sidebar → Study → Revision
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-zinc-100 font-semibold flex items-center gap-2">
              <Target className="w-3.5 h-3.5 text-green-400" />
              Quiz
            </p>
            <p className="text-xs text-zinc-400">
              Self-test with accuracy tracking. Every question is recorded:
              correct, wrong, total. Accuracy = (Correct ÷ Total) × 100%.
              Subjects below 60% accuracy are marked as weak areas. Your
              improvement history is shown over time.
            </p>
            <p className="text-xs text-zinc-500">📍 Sidebar → Study → Quiz</p>
          </div>

          <div className="space-y-2">
            <p className="text-zinc-100 font-semibold flex items-center gap-2">
              <Cpu className="w-3.5 h-3.5 text-green-400" />
              Analytics
            </p>
            <p className="text-xs text-zinc-400">
              Per-user study stats dashboard showing: total study time, daily
              study time breakdown chart, subject usage frequency, and quiz
              accuracy over time. All data is tied to your username.
            </p>
            <p className="text-xs text-zinc-500">
              📍 Sidebar → Study → Analytics
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-zinc-100 font-semibold flex items-center gap-2">
              <Home className="w-3.5 h-3.5 text-green-400" />
              Dashboard
            </p>
            <p className="text-xs text-zinc-400">
              Your quick overview: total XP, current streak, recent files,
              recent notes, subject cards, and quick-action buttons. Everything
              important at a glance.
            </p>
            <p className="text-xs text-zinc-500">
              📍 Sidebar → Dashboard (or home icon)
            </p>
          </div>
        </div>
      ),
    },

    // ── Command System ────────────────────────────────────────────────────────
    {
      id: "command-system",
      icon: <Keyboard className="w-4 h-4" />,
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
        "trigger",
      ],
      content: (
        <div className="space-y-4">
          <p className="text-xs text-zinc-400">
            Commands let you navigate and trigger features instantly — no
            tapping through menus.
          </p>

          <div>
            <p className="text-zinc-100 font-semibold text-xs mb-2">
              Available Commands
            </p>
            <div className="space-y-2">
              <CmdBadge cmd="rm" action="Open Revision mode" />
              <CmdBadge cmd="qz" action="Open Quiz" />
              <CmdBadge cmd="an" action="Open Analytics dashboard" />
              <CmdBadge cmd="db" action="Open Dashboard (home)" />
              <CmdBadge cmd="st" action="Open Settings panel" />
              <CmdBadge cmd="hl" action="Open Help (this panel)" />
            </div>
          </div>

          <div>
            <p className="text-zinc-100 font-semibold text-xs mb-2">
              How to Trigger a Command
            </p>
            <div className="space-y-2">
              <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40">
                <span className="text-green-400 text-sm shrink-0">／</span>
                <div>
                  <p className="text-xs text-zinc-200 font-medium">
                    Type "/" anywhere
                  </p>
                  <p className="text-[11px] text-zinc-500">
                    Type a "/" followed by a command code (e.g. /rm) and press
                    Enter.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40">
                <span className="text-green-400 text-sm shrink-0">⌨️</span>
                <div>
                  <p className="text-xs text-zinc-200 font-medium">
                    Command Palette (Ctrl+K)
                  </p>
                  <p className="text-[11px] text-zinc-500">
                    Open the palette and type any command name or code. Auto-
                    suggestions appear as you type.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40">
                <span className="text-green-400 text-sm shrink-0">👆</span>
                <div>
                  <p className="text-xs text-zinc-200 font-medium">
                    Long press (mobile)
                  </p>
                  <p className="text-[11px] text-zinc-500">
                    Long-press the Quick Action button to open the command
                    picker with tap-to-execute commands.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-zinc-700/40 bg-zinc-800/30 p-3 space-y-1">
            <p className="text-xs text-zinc-200 font-medium">
              Command Panel behaviour
            </p>
            <p className="text-xs text-zinc-400">
              When a command is triggered, a Command Panel slides in showing:
              the detected command, a preview of what will happen, and Confirm /
              Cancel / Back buttons. You can always close it with Back or
              Escape.
            </p>
          </div>
        </div>
      ),
    },

    // ── Gesture System ────────────────────────────────────────────────────────
    {
      id: "gestures",
      icon: <Zap className="w-4 h-4" />,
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
        "pad",
      ],
      content: (
        <div className="space-y-4">
          <div>
            <p className="font-medium text-zinc-100 mb-3">
              Default Gesture Mappings
            </p>
            <div className="grid grid-cols-6 gap-3">
              <GestureVisual letter="R" desc="Revision" />
              <GestureVisual letter="Q" desc="Quiz" />
              <GestureVisual letter="A" desc="Analytics" />
              <CircleGestureVisual />
              <SwipeGestureVisual />
              <GestureVisual letter="Z" desc="Undo" />
            </div>
          </div>

          <div>
            <p className="font-medium text-zinc-100 mb-2">
              How to Draw Each Gesture
            </p>
            <div className="space-y-1.5 text-xs text-zinc-400">
              <p>
                <strong className="text-zinc-300">R</strong> — Draw a vertical
                line down, then a bump to the right at the top, then a diagonal
                line down-right.
              </p>
              <p>
                <strong className="text-zinc-300">Q</strong> — Draw a full
                circle, then add a short diagonal tail at the bottom-right.
              </p>
              <p>
                <strong className="text-zinc-300">A</strong> — Draw two diagonal
                lines meeting at a peak, with a horizontal crossbar in the
                middle.
              </p>
              <p>
                <strong className="text-zinc-300">Circle (○)</strong> — Draw a
                smooth oval or circle in any direction. Close the loop.
              </p>
              <p>
                <strong className="text-zinc-300">Swipe →</strong> — A fast
                horizontal stroke left-to-right.
              </p>
              <p>
                <strong className="text-zinc-300">Z</strong> — Horizontal line
                right, diagonal down-left, horizontal line right again.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-zinc-700/40 p-3 bg-zinc-800/30 space-y-1.5">
            <p className="text-xs font-medium text-zinc-200">Drawing Tips</p>
            <ul className="text-xs text-zinc-400 space-y-1">
              <li>✦ Draw slowly and deliberately — clear shapes work best</li>
              <li>✦ Complete the full shape (don't lift halfway)</li>
              <li>
                ✦ If not recognized, increase sensitivity in Settings → Advanced
                → Gesture Sensitivity
              </li>
              <li>✦ For letters, draw in one continuous stroke</li>
            </ul>
          </div>

          <div>
            <p className="font-medium text-zinc-100 mb-2">
              Training Mode — Create a Custom Gesture
            </p>
            <ol className="text-xs text-zinc-400 space-y-1 list-decimal list-inside">
              <li>Open the Gesture Pad (floating ✍ button)</li>
              <li>
                Tap <strong className="text-zinc-300">Training Mode</strong>{" "}
                toggle (top of pad)
              </li>
              <li>Draw your chosen shape on the canvas</li>
              <li>When prompted, type the name of the action</li>
              <li>
                Tap <strong className="text-zinc-300">Save Gesture</strong>
              </li>
              <li>Your custom gesture is now live and will be detected</li>
            </ol>
          </div>

          <div>
            <p className="font-medium text-zinc-100 mb-2">
              Sensitivity Options
            </p>
            <p className="text-xs text-zinc-400">
              Go to Settings → Advanced → Gesture Sensitivity slider (10% to
              100%). Lower = more forgiving but may cause false detections.
              Higher = stricter, requires precise drawing.
            </p>
          </div>

          <div>
            <p className="font-medium text-zinc-100 mb-2">Practice Area</p>
            <p className="text-xs text-zinc-500 mb-2">
              Draw a gesture below to test recognition:
            </p>
            <GesturePracticeCanvas />
          </div>
        </div>
      ),
    },

    // ── Security Features ─────────────────────────────────────────────────────
    {
      id: "security-features",
      icon: <Shield className="w-4 h-4" />,
      title: "Security Features",
      keywords: [
        "security",
        "fake defense",
        "delete",
        "ultimate reset",
        "fingerprint",
        "password",
        "protect",
      ],
      content: (
        <div className="space-y-4">
          <div className="space-y-2">
            <p className="text-zinc-100 font-semibold flex items-center gap-2">
              🛡️ Fingerprint Login
            </p>
            <p className="text-xs text-zinc-400">
              Register your fingerprint in Settings → Security → Fingerprint
              Security. Up to 20 fingerprints can be stored per device. Each
              fingerprint is linked to a username, so the right profile loads
              automatically. Fingerprints are device-only and cannot be
              exported.
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-zinc-100 font-semibold flex items-center gap-2">
              🔴 Fake Defense Mode
            </p>
            <p className="text-xs text-zinc-400">
              After 3 wrong password attempts, a red warning screen appears with
              fake security messages like:
            </p>
            <div className="rounded-lg bg-red-900/20 border border-red-500/30 p-3 space-y-1">
              <p className="text-[11px] text-red-400 font-mono">
                🔴 Locating Device… (GPS enabled)
              </p>
              <p className="text-[11px] text-red-400 font-mono">
                📷 Capturing Photo via front camera…
              </p>
              <p className="text-[11px] text-red-400 font-mono">
                📤 Sending Data to security server…
              </p>
            </div>
            <p className="text-[11px] text-zinc-500">
              ⚠️ Visual only. No real data is captured, no photo is taken, no
              tracking occurs. It is purely a deterrent.
            </p>
            <p className="text-xs text-zinc-500">
              📍 Enable in Settings → Security → Fake Defense Mode
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-zinc-100 font-semibold flex items-center gap-2">
              🗑️ Secure Delete (Ultimate Reset)
            </p>
            <p className="text-xs text-zinc-400">
              Permanently wipes ALL vault data — files, notes, settings, user
              data, chat. This action cannot be undone.
            </p>
            <div className="rounded-lg bg-zinc-800/50 border border-zinc-700/40 p-3 space-y-1">
              <p className="text-[11px] text-zinc-300 font-medium">
                How to use:
              </p>
              <ol className="text-[11px] text-zinc-400 list-decimal list-inside space-y-0.5">
                <li>Go to Settings → Security → Danger Zone</li>
                <li>Tap "Ultimate Reset (Secure Delete)"</li>
                <li>Enter the deletion password</li>
                <li>Tap YES to confirm — this is irreversible</li>
              </ol>
            </div>
            <p className="text-[11px] text-zinc-500">
              Wrong password attempts on the delete screen also trigger Fake
              Defense Mode.
            </p>
          </div>
        </div>
      ),
    },

    // ── New Features (all 15) ─────────────────────────────────────────────────
    {
      id: "new-features",
      icon: <Activity className="w-4 h-4" />,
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
        "safe mode",
      ],
      content: (
        <div className="space-y-3">
          <p className="text-xs text-zinc-400">
            15 modular features that enhance your vault experience. Each is
            crash-safe — if one fails, only that feature is affected.
          </p>
          <FeatureCard
            num={1}
            name="Smart Trash Recovery"
            what="Deleted files and notes go to a Trash folder instead of being permanently removed. Recover anything within 7 days."
            when="When you accidentally delete a file or note."
            where="Files page → Trash tab (bottom toolbar)"
          />
          <FeatureCard
            num={2}
            name="Auto Session Snapshot"
            what="Every 5 minutes, the vault automatically saves your current state — open file, scroll position, active section. On next open, tap 'Restore' to continue exactly where you left off."
            when="When you need to continue a study session later."
            where="Automatic. Manual restore appears on vault open."
          />
          <FeatureCard
            num={3}
            name="Duplicate Detector"
            what="Scans all your files and notes for duplicates by name or file size. Shows a list and lets you remove the extras."
            when="When your files list gets cluttered with copies."
            where="Tools page → Duplicate Detector"
          />
          <FeatureCard
            num={4}
            name="Activity Timeline"
            what="A day-by-day log of everything you did: files opened, notes edited, revision sessions, quizzes taken."
            when="When you want to review your study history or check what you last worked on."
            where="Sidebar → Activity Timeline"
          />
          <FeatureCard
            num={5}
            name="Load Balancer"
            what="Queues heavy tasks (large uploads, background scans) so the vault stays fast. Heavy operations happen in the background without freezing the UI."
            when="Automatic — kicks in whenever a heavy task is running."
            where="Visible as a small indicator in the header when active."
          />
          <FeatureCard
            num={6}
            name="Integrity Checker"
            what="Scans your stored file and note data for consistency problems — corrupted entries, orphaned chunks, mismatched metadata."
            when="If files seem broken or storage numbers look wrong."
            where="Settings → Advanced → Integrity Checker"
          />
          <FeatureCard
            num={7}
            name="Cache Manager"
            what="Shows exactly what the vault has cached for speed: item count, size, and which keys are stored. Lets you clear individual cache categories."
            when="When you need to free up space or debug storage issues."
            where="Settings → Storage → Cache Manager"
          />
          <FeatureCard
            num={8}
            name="Undo Stack"
            what="Tracks your last 10 actions (commands, navigations, edits) and lets you undo any of them instantly."
            when="When you trigger the wrong action or want to reverse a change."
            where="Ctrl+Z shortcut, or Action History drawer → Undo button"
          />
          <FeatureCard
            num={9}
            name="Data Compression"
            what="Shrinks note text data before saving it to storage. Helps you fit more notes in the same space."
            when="When storage is getting full and you have many long notes."
            where="Settings → Data → Data Compression toggle"
          />
          <FeatureCard
            num={10}
            name="Priority Mode"
            what="Mark any file or note as High, Medium, or Low priority. High-priority items float to the top of all lists."
            when="Before exams — mark the most important notes as High priority for instant access."
            where="Files and Notes pages → tap ⋮ on any item → Set Priority"
          />
          <FeatureCard
            num={11}
            name="Conflict Resolver"
            what="If the same note is edited and saved twice at the same time (rare — usually on slow connections), the vault detects the conflict and shows both versions. You choose which to keep."
            when="Automatic — appears only if a conflict is detected."
            where="Automatic popup when conflict occurs."
          />
          <FeatureCard
            num={12}
            name="Task Queue"
            what="A small drawer showing all background operations currently in progress: uploads, integrity checks, snapshot saves, duplicate scans."
            when="When you want to know what the vault is doing in the background."
            where="Bottom-right corner → Task Queue drawer (small icon)"
          />
          <FeatureCard
            num={13}
            name="Audit System"
            what="Logs all important security and data actions: logins, file deletes, settings changes, failed password attempts."
            when="When you want to review who did what, or check for suspicious activity."
            where="Settings → Advanced → Audit Log"
          />
          <FeatureCard
            num={14}
            name="Resource Monitor"
            what="Shows your current session duration, localStorage key count, memory usage estimate, and cache size. Helpful for diagnosing slow performance."
            when="When the vault feels slow or you want to understand storage usage."
            where="Settings → Advanced → Resource Monitor"
          />
          <FeatureCard
            num={15}
            name="Safe Mode Boot"
            what="If the vault detects a problem on startup (corrupted data, repeated crashes), it offers to boot in Safe Mode — disabling heavy features so you can access your files and notes."
            when="Automatic prompt if startup problems are detected. Can also be enabled manually."
            where="Settings → Performance → Safe Mode toggle"
          />
        </div>
      ),
    },

    // ── Files & Upload ────────────────────────────────────────────────────────
    {
      id: "files-upload",
      icon: <Upload className="w-4 h-4" />,
      title: "Files & Upload",
      keywords: [
        "upload",
        "file",
        "drag drop",
        "subject",
        "progress",
        "large file",
        "200mb",
        "download",
      ],
      content: (
        <div className="space-y-2">
          <p>
            <strong className="text-zinc-100">How to upload</strong> — Go to{" "}
            <em>Files</em> in the sidebar. Drag and drop files anywhere on the
            page, or tap the <strong>+ Upload</strong> button.
          </p>
          <p>
            <strong className="text-zinc-100">Select a subject</strong> — Before
            uploading, choose a subject from the dropdown (e.g. Physics,
            Chemistry). The file is tagged to that subject.
          </p>
          <p>
            <strong className="text-zinc-100">Progress bar</strong> — A live bar
            shows upload progress. For large files, you'll also see "chunk X of
            Y" so you know exactly where you are.
          </p>
          <p>
            <strong className="text-zinc-100">Large files</strong> — Supported
            up to 200MB. If upload stalls, it auto-retries from the last
            successful chunk (true resumable upload).
          </p>
          <p>
            <strong className="text-zinc-100">Download</strong> — Click the ↓
            icon next to any file. Files save directly to device storage, not
            browser preview.
          </p>
        </div>
      ),
    },

    // ── Notes ─────────────────────────────────────────────────────────────────
    {
      id: "notes",
      icon: <FileText className="w-4 h-4" />,
      title: "Notes",
      keywords: [
        "notes",
        "create",
        "edit",
        "delete",
        "pin",
        "bookmark",
        "version",
        "share",
      ],
      content: (
        <div className="space-y-2">
          <p>
            <strong className="text-zinc-100">Where</strong> — Sidebar → Notes.
          </p>
          <p>
            <strong className="text-zinc-100">Create a note</strong> — Tap{" "}
            <strong>+ New Note</strong>, enter a title and body, then Save.
          </p>
          <p>
            <strong className="text-zinc-100">Pin a note</strong> — Long-press
            or tap ⋮ → Pin. Pinned notes appear at the top.
          </p>
          <p>
            <strong className="text-zinc-100">Bookmark</strong> — Tap the
            bookmark icon on a note. Bookmarked notes appear first in Quick
            Revision.
          </p>
          <p>
            <strong className="text-zinc-100">Version history</strong> — Tap ⋮ →
            Version History to view and restore older versions.
          </p>
          <p>
            <strong className="text-zinc-100">Share link</strong> — Tap ⋮ →
            Share. Generates a read-only link you can send to anyone.
          </p>
        </div>
      ),
    },

    // ── Subjects ──────────────────────────────────────────────────────────────
    {
      id: "subjects",
      icon: <FolderOpen className="w-4 h-4" />,
      title: "Subjects",
      keywords: [
        "subject",
        "category",
        "filter",
        "geography",
        "chemistry",
        "physics",
        "biology",
        "cards",
      ],
      content: (
        <div className="space-y-2">
          <p>
            <strong className="text-zinc-100">Where</strong> — Scroll to the
            bottom of the Dashboard or Files page to see the subject grid.
          </p>
          <p>
            <strong className="text-zinc-100">Subject cards</strong> — 13 cards
            with emoji icons (🌍 Geography, 🧪 Chemistry, ⚡ Physics, 🤖 AI,
            etc.). Each card shows the file count for that subject.
          </p>
          <p>
            <strong className="text-zinc-100">Filter by subject</strong> — Tap a
            card to view only files tagged to that subject.
          </p>
          <p>
            <strong className="text-zinc-100">Assign on upload</strong> — Select
            a subject before uploading to automatically tag the file.
          </p>
        </div>
      ),
    },

    // ── Chat ──────────────────────────────────────────────────────────────────
    {
      id: "chat",
      icon: <MessageCircle className="w-4 h-4" />,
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
        "realtime",
      ],
      content: (
        <div className="space-y-2">
          <p>
            <strong className="text-zinc-100">Where</strong> — Floating chat
            button (bottom-right of any vault page).
          </p>
          <p>
            <strong className="text-zinc-100">Send a message</strong> — Type and
            press Enter or the send button.
          </p>
          <p>
            <strong className="text-zinc-100">Edit/Delete</strong> — Long-press
            a message or tap ⋮ to edit (shows "edited" label) or delete (shows
            "This message was deleted").
          </p>
          <p>
            <strong className="text-zinc-100">Features</strong> — Typing
            indicator, online/offline status, read receipts, reply, forward,
            pin, search, emoji picker, and file sharing.
          </p>
          <p>
            <strong className="text-zinc-100">Abuse control</strong> — After 5–6
            violations, only the offending user is temporarily blocked. Other
            users are never affected.
          </p>
        </div>
      ),
    },

    // ── Chat Coming Soon ────────────────────────────────────────────────────
    {
      id: "chat-coming-soon",
      icon: <MessageCircle className="w-4 h-4" />,
      title: "💬 Chat (Coming Soon)",
      keywords: ["chat", "message", "coming soon", "unavailable", "messaging"],
      content: (
        <div className="space-y-3">
          <p className="text-xs text-zinc-400">
            The chat feature is currently under development. It is not available
            yet.
          </p>
          <div className="space-y-2">
            <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40">
              <span className="text-green-400 shrink-0 mt-0.5">1.</span>
              <p className="text-xs text-zinc-300">
                Chat is not available yet — we are building a powerful real-time
                messaging system.
              </p>
            </div>
            <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40">
              <span className="text-green-400 shrink-0 mt-0.5">2.</span>
              <p className="text-xs text-zinc-300">
                When you open Chat from the sidebar, you will see the Coming
                Soon screen.
              </p>
            </div>
            <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40">
              <span className="text-green-400 shrink-0 mt-0.5">3.</span>
              <p className="text-xs text-zinc-300">
                Tap <strong className="text-zinc-100">Go Back</strong> to return
                to the vault.
              </p>
            </div>
            <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40">
              <span className="text-green-400 shrink-0 mt-0.5">4.</span>
              <p className="text-xs text-zinc-300">
                Optionally tap{" "}
                <strong className="text-zinc-100">Notify Me</strong> to be
                alerted when chat launches.
              </p>
            </div>
          </div>
        </div>
      ),
    },

    // ── File View Counter ─────────────────────────────────────────────────────
    {
      id: "file-view-counter",
      icon: <BookOpen className="w-4 h-4" />,
      title: "👁 File View Counter",
      keywords: [
        "views",
        "file views",
        "view count",
        "how many times",
        "opened",
        "counter",
      ],
      content: (
        <div className="space-y-3">
          <p className="text-xs text-zinc-400">
            See how many times each file has been opened.
          </p>
          <div className="space-y-2">
            <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40">
              <span className="text-green-400 shrink-0 mt-0.5">1.</span>
              <p className="text-xs text-zinc-300">
                Each file card shows a{" "}
                <strong className="text-zinc-100">Views</strong> count (e.g.,
                Views: 3).
              </p>
            </div>
            <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40">
              <span className="text-green-400 shrink-0 mt-0.5">2.</span>
              <p className="text-xs text-zinc-300">
                The count goes up by 1 every time you open or download a file.
              </p>
            </div>
            <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40">
              <span className="text-green-400 shrink-0 mt-0.5">3.</span>
              <p className="text-xs text-zinc-300">
                It only counts once per session — opening the same file twice in
                one visit will not double the count.
              </p>
            </div>
            <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40">
              <span className="text-green-400 shrink-0 mt-0.5">4.</span>
              <p className="text-xs text-zinc-300">
                View counts are saved permanently and will still show after you
                reload the page.
              </p>
            </div>
          </div>
        </div>
      ),
    },

    // ── File Sorting ──────────────────────────────────────────────────────────
    {
      id: "file-sorting",
      icon: <FolderOpen className="w-4 h-4" />,
      title: "🔃 File Sorting",
      keywords: [
        "sort",
        "sorting",
        "order files",
        "name sort",
        "size sort",
        "date sort",
        "most viewed",
        "arrange",
      ],
      content: (
        <div className="space-y-3">
          <p className="text-xs text-zinc-400">
            Organize your files in the order that suits you.
          </p>
          <div className="space-y-2">
            <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40">
              <span className="text-green-400 shrink-0 mt-0.5">1.</span>
              <p className="text-xs text-zinc-300">
                In the Files page, look for the sort buttons above the file
                list:
                <strong className="text-zinc-100">
                  {" "}
                  Name, Size, Date, Views
                </strong>
                .
              </p>
            </div>
            <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40">
              <span className="text-green-400 shrink-0 mt-0.5">2.</span>
              <p className="text-xs text-zinc-300">
                Tap <strong className="text-zinc-100">Name</strong> to sort
                files A to Z. Tap again for Z to A.
              </p>
            </div>
            <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40">
              <span className="text-green-400 shrink-0 mt-0.5">3.</span>
              <p className="text-xs text-zinc-300">
                Tap <strong className="text-zinc-100">Size</strong> to sort
                smallest files first. Tap again for largest first.
              </p>
            </div>
            <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40">
              <span className="text-green-400 shrink-0 mt-0.5">4.</span>
              <p className="text-xs text-zinc-300">
                Tap <strong className="text-zinc-100">Date</strong> to show
                newest files at the top. Tap again for oldest first.
              </p>
            </div>
            <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40">
              <span className="text-green-400 shrink-0 mt-0.5">5.</span>
              <p className="text-xs text-zinc-300">
                Tap <strong className="text-zinc-100">Views</strong> to show the
                most-opened files first.
              </p>
            </div>
            <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40">
              <span className="text-green-400 shrink-0 mt-0.5">6.</span>
              <p className="text-xs text-zinc-300">
                An arrow (↑ or ↓) on the active button shows the current sort
                direction.
              </p>
            </div>
            <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40">
              <span className="text-green-400 shrink-0 mt-0.5">7.</span>
              <p className="text-xs text-zinc-300">
                Your chosen sorting is saved and remembered even after you close
                the vault.
              </p>
            </div>
          </div>
        </div>
      ),
    },

    // ── Formula Wall ──────────────────────────────────────────────────────────
    {
      id: "formula-wall",
      icon: <BookOpen className="w-4 h-4" />,
      title: "⚗️ Formula Wall",
      keywords: [
        "formula",
        "formulas",
        "math",
        "physics",
        "class 9",
        "equation",
        "chapter",
        "maths",
      ],
      content: (
        <div className="space-y-3">
          <p className="text-xs text-zinc-400">
            A quick-reference library of Class 9 Maths and Physics formulas.
          </p>
          <div className="space-y-2">
            {[
              "Open Formula Wall from the sidebar menu.",
              "You will see two sections: 📘 Mathematics and ⚛️ Physics — each with Class 9 chapters.",
              "Tap any chapter name to expand it and see its formulas.",
              "Each formula shows an icon, a title, and the formula itself.",
              "To add your own formula, tap the + Add Formula button.",
              "Fill in the Chapter, Title, Formula text, and an optional emoji icon, then tap Save.",
              "Custom formulas appear in the correct chapter alongside the built-in ones.",
              "To edit a custom formula, tap the pencil icon next to it.",
              "To delete a custom formula, tap the trash icon and confirm.",
            ].map((step, i) => (
              <div
                key={step.slice(0, 30)}
                className="flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40"
              >
                <span className="text-green-400 shrink-0 mt-0.5">{i + 1}.</span>
                <p className="text-xs text-zinc-300">{step}</p>
              </div>
            ))}
          </div>
          <div className="rounded-xl border border-green-500/20 bg-green-500/5 p-3">
            <p className="text-xs text-green-400 font-medium">💡 Tip</p>
            <p className="text-xs text-zinc-400 mt-1">
              Built-in formulas cannot be deleted — only custom formulas you add
              can be edited or removed.
            </p>
          </div>
        </div>
      ),
    },

    // ── Download Progress Bar ─────────────────────────────────────────────────
    {
      id: "download-bar",
      icon: <Upload className="w-4 h-4" />,
      title: "⬇️ Download Progress Bar",
      keywords: [
        "download",
        "progress",
        "downloading",
        "download bar",
        "speed",
        "time remaining",
        "pause resume",
        "progress bar",
      ],
      content: (
        <div className="space-y-3">
          <p className="text-xs text-zinc-400">
            Track your file downloads in real time.
          </p>
          <div className="space-y-2">
            {[
              "When you download a file, a progress panel appears in the bottom corner of the screen.",
              "It shows the file name, a progress bar, the current download speed (e.g., 2.3 MB/s), and the estimated time remaining.",
              "The bar fills from left to right as data downloads — it reflects real progress, not a fake animation.",
              "If you need to pause a download, tap the pause button on the item.",
              "Tap resume to continue from where it stopped — it will not restart from 0%.",
              "Once complete, the panel shows Download complete ✓ and disappears after a few seconds.",
              "If a download fails, you will see a retry option.",
              "The download panel stays out of the way — it sits in the corner with safe spacing so it never covers the AI button or other controls.",
            ].map((step, i) => (
              <div
                key={step.slice(0, 30)}
                className="flex items-start gap-2.5 p-2.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40"
              >
                <span className="text-green-400 shrink-0 mt-0.5">{i + 1}.</span>
                <p className="text-xs text-zinc-300">{step}</p>
              </div>
            ))}
          </div>
        </div>
      ),
    },

    // ── AI Assistant ──────────────────────────────────────────────────────────
    {
      id: "ai-assistant",
      icon: <Bot className="w-4 h-4" />,
      title: "AI Assistant",
      keywords: [
        "ai",
        "chatbot",
        "ask",
        "question",
        "math",
        "study",
        "assistant",
        "openrouter",
      ],
      content: (
        <div className="space-y-2">
          <p>
            <strong className="text-zinc-100">Where</strong> — Floating robot
            button (bottom-right, above chat button).
          </p>
          <p>
            <strong className="text-zinc-100">What it does</strong> — Answers
            study questions, summarizes notes, solves math step-by-step, and
            generates quiz questions.
          </p>
          <p>
            <strong className="text-zinc-100">API Key</strong> — Go to Settings
            → AI to add your OpenRouter API key. Without a key, a free fallback
            model is used.
          </p>
          <p>
            <strong className="text-zinc-100">Best for</strong> — Class 6–10
            level questions, bullet-point summaries, formula explanations.
          </p>
        </div>
      ),
    },

    // ── Calculator ────────────────────────────────────────────────────────────
    {
      id: "calculator",
      icon: <Calculator className="w-4 h-4" />,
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
        "sound",
      ],
      content: (
        <div className="space-y-3">
          <p className="text-xs text-zinc-400">
            A full-featured multi-mode calculator built into the vault. Access
            it from the Quick Action button or sidebar.
          </p>
          <div className="space-y-2">
            <p className="text-zinc-100 font-medium text-xs">Modes</p>
            <div className="grid grid-cols-2 gap-2">
              {[
                ["Basic Mode", "Standard arithmetic, percentages, memory"],
                ["Scientific Mode", "sin, cos, tan, log, ln, powers, brackets"],
              ].map(([mode, desc]) => (
                <div
                  key={mode}
                  className="rounded-lg bg-zinc-800/50 border border-zinc-700/40 p-2.5"
                >
                  <p className="text-xs font-medium text-green-400">{mode}</p>
                  <p className="text-[11px] text-zinc-500 mt-0.5">{desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-zinc-100 font-medium text-xs mb-1.5">
              All Features
            </p>
            <ul className="text-xs text-zinc-400 space-y-1 list-disc list-inside">
              <li>Multi-line calculation pad — edit old lines</li>
              <li>Live result — answer shows as you type</li>
              <li>Editable history — last 20–50 calculations</li>
              <li>Equation solver — e.g. 2x + 5 = 15 → x = 5</li>
              <li>Percentage intelligence — 20% of 500</li>
              <li>Unit converter — length, weight, speed</li>
              <li>Time calculator — 2h 30m + 1h 20m</li>
              <li>Memory system — M+, M–, MR, MC buttons</li>
              <li>Precision control — set decimal places</li>
              <li>Error detection — highlights invalid input</li>
            </ul>
          </div>
          <div>
            <p className="text-zinc-100 font-medium text-xs mb-1.5">
              Sound Settings
            </p>
            <p className="text-xs text-zinc-400">
              Toggle sounds on/off and adjust vibration in Settings → Advanced →
              Calculator. Button clicks, equals confirmation, error beep, and
              open/close sounds can all be toggled.
            </p>
          </div>
        </div>
      ),
    },

    // ── Study Tools ───────────────────────────────────────────────────────────
    {
      id: "study-tools",
      icon: <Brain className="w-4 h-4" />,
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
        "daily goals",
      ],
      content: (
        <div className="space-y-2">
          <p>
            <strong className="text-zinc-100">Where</strong> — Sidebar → Study
            (expand to see all sub-tools).
          </p>
          <ul className="list-disc list-inside space-y-1 text-zinc-400">
            <li>
              <strong className="text-zinc-200">Planner</strong> — Schedule
              subjects and set deadlines.
            </li>
            <li>
              <strong className="text-zinc-200">Task Manager</strong> — Track
              to-do items with priorities.
            </li>
            <li>
              <strong className="text-zinc-200">Organizer</strong> — Sort notes
              and files by topic.
            </li>
            <li>
              <strong className="text-zinc-200">Bookmarks</strong> — Quick
              access to starred items.
            </li>
            <li>
              <strong className="text-zinc-200">Revision</strong> — Timed
              flashcard-style review.
            </li>
            <li>
              <strong className="text-zinc-200">Quiz</strong> — Self-test with
              accuracy tracking.
            </li>
            <li>
              <strong className="text-zinc-200">Analytics</strong> — Per-user
              study stats dashboard.
            </li>
          </ul>
        </div>
      ),
    },

    // ── Leaderboard ───────────────────────────────────────────────────────────
    {
      id: "leaderboard",
      icon: <Trophy className="w-4 h-4" />,
      title: "Leaderboard",
      keywords: [
        "leaderboard",
        "rank",
        "xp",
        "points",
        "daily",
        "weekly",
        "all-time",
      ],
      content: (
        <div className="space-y-2">
          <p>
            <strong className="text-zinc-100">Where</strong> — Sidebar →
            Leaderboard.
          </p>
          <p>
            <strong className="text-zinc-100">Tabs</strong> — Daily, Weekly, and
            All-Time rankings.
          </p>
          <p>
            <strong className="text-zinc-100">Ranked by</strong> — XP earned,
            total study time, and streak length.
          </p>
          <p>
            <strong className="text-zinc-100">Real data</strong> — Ranks are
            based on real activity. No fake scores.
          </p>
        </div>
      ),
    },

    // ── Settings (overview) ───────────────────────────────────────────────────
    {
      id: "settings",
      icon: <Settings className="w-4 h-4" />,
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
        "sections",
      ],
      content: (
        <div className="space-y-2">
          <p>
            <strong className="text-zinc-100">Where</strong> — Settings gear
            icon in the header, or type /st.
          </p>
          <div className="space-y-1.5">
            {[
              [
                "General",
                "Username, theme, accent, font, text opacity, wallpaper",
              ],
              [
                "Performance",
                "Performance mode, animation speed, lazy loading, safe mode",
              ],
              [
                "Storage",
                "Usage stats, cache info, clear cache, ghost cleanup",
              ],
              ["Security", "Fingerprints, fake defense, Ultimate Reset"],
              ["Data", "Export/import JSON, compression, backup reminders"],
              [
                "Advanced",
                "Gesture sensitivity, dual mode, undo stack, resource monitor, audit log, calculator settings",
              ],
              ["AI Settings", "API provider and key"],
              ["Help", "Tutorial replay, keyboard shortcuts, about, credits"],
            ].map(([section, desc]) => (
              <div key={section} className="flex items-start gap-2 text-xs">
                <span className="text-green-400 shrink-0 font-mono text-[10px] mt-0.5 w-20">
                  {section}
                </span>
                <span className="text-zinc-400">{desc}</span>
              </div>
            ))}
          </div>
        </div>
      ),
    },

    // ── Admin ─────────────────────────────────────────────────────────────────
    {
      id: "admin",
      icon: <Shield className="w-4 h-4" />,
      title: "Admin System",
      keywords: [
        "admin",
        "moderator",
        "role",
        "dashboard",
        "password",
        "delete",
        "manage",
        "superadmin",
      ],
      content: (
        <div className="space-y-2">
          <p>
            <strong className="text-zinc-100">Access</strong> — Sidebar → Admin
            (bottom). Enter your admin password.
          </p>
          <p>
            <strong className="text-zinc-100">Roles</strong>
          </p>
          <ul className="list-disc list-inside space-y-1 text-zinc-400">
            <li>
              <strong className="text-zinc-200">Superadmin</strong> — Full
              control: delete files, manage users, set wallpaper, all settings.
            </li>
            <li>
              <strong className="text-zinc-200">Admin</strong> — Upload, rename,
              move files, control settings.
            </li>
            <li>
              <strong className="text-zinc-200">Moderator</strong> — Upload,
              rename, move files, moderate chat.
            </li>
          </ul>
          <p>
            <strong className="text-zinc-100">Safety</strong> — If admin
            crashes, only admin is affected. The vault always stays open.
          </p>
        </div>
      ),
    },

    // ── Voice Assistant ───────────────────────────────────────────────────────
    {
      id: "voice",
      icon: <Mic className="w-4 h-4" />,
      title: "Voice Assistant",
      keywords: ["voice", "speech", "command", "say", "open", "start"],
      content: (
        <div className="space-y-2">
          <p>
            <strong className="text-zinc-100">Where</strong> — Settings → Voice
            Assistant → Enable.
          </p>
          <p>
            <strong className="text-zinc-100">Available voice commands</strong>
          </p>
          <ul className="list-disc list-inside space-y-1 text-zinc-400">
            <li>"Open notes" → goes to Notes</li>
            <li>"Open files" → goes to Files</li>
            <li>"Start revision" → opens Revision timer</li>
            <li>"Open analytics" → goes to Analytics</li>
            <li>"Open quiz" → goes to Quiz</li>
            <li>"Open dashboard" → goes to Dashboard</li>
          </ul>
          <p>
            <strong className="text-zinc-100">API toggle</strong> — Basic voice
            works without any API key using browser speech recognition.
          </p>
        </div>
      ),
    },

    // ── Command Palette ───────────────────────────────────────────────────────
    {
      id: "command-palette",
      icon: <Keyboard className="w-4 h-4" />,
      title: "Command Palette",
      keywords: [
        "command",
        "palette",
        "ctrl",
        "k",
        "search",
        "shortcut",
        "keyboard",
      ],
      content: (
        <div className="space-y-2">
          <p>
            <strong className="text-zinc-100">How to open</strong> — Press{" "}
            <kbd className="px-1.5 py-0.5 rounded bg-zinc-700 text-xs font-mono">
              Ctrl
            </kbd>{" "}
            +{" "}
            <kbd className="px-1.5 py-0.5 rounded bg-zinc-700 text-xs font-mono">
              K
            </kbd>{" "}
            anywhere in the vault, or tap the search icon in the header.
          </p>
          <p>
            <strong className="text-zinc-100">Available commands</strong>
          </p>
          <ul className="list-disc list-inside space-y-1 text-zinc-400 text-xs">
            <li>Go to Dashboard / Files / Notes / Quiz / Analytics</li>
            <li>Start Revision</li>
            <li>Open Settings</li>
            <li>Open Chat</li>
            <li>Toggle Gesture Pad</li>
            <li>Clear Action History</li>
          </ul>
          <p>
            <strong className="text-zinc-100">Type to filter</strong> — Start
            typing a command name to instantly filter the list.
          </p>
        </div>
      ),
    },

    // ── Challenge Arena ───────────────────────────────────────────────────────
    {
      id: "challenge-arena",
      icon: <Gamepad2 className="w-4 h-4" />,
      title: "Challenge Arena",
      keywords: [
        "challenge",
        "daily",
        "weekly",
        "arena",
        "task",
        "xp",
        "reward",
      ],
      content: (
        <div className="space-y-2">
          <p>
            <strong className="text-zinc-100">Where</strong> — Quick Action
            button → Challenge Arena, or Sidebar → Challenges.
          </p>
          <p>
            <strong className="text-zinc-100">Daily challenges</strong> — New
            each day. Examples: "Complete 3 quiz questions", "Study for 20
            minutes", "Upload a file".
          </p>
          <p>
            <strong className="text-zinc-100">Weekly challenges</strong> —
            Harder targets with bigger XP rewards. Reset every Monday.
          </p>
          <p>
            <strong className="text-zinc-100">XP rewards</strong> — Completing a
            challenge grants bonus XP that appears instantly on your profile and
            leaderboard.
          </p>
        </div>
      ),
    },

    // ── Action History & Undo ─────────────────────────────────────────────────
    {
      id: "action-history",
      icon: <History className="w-4 h-4" />,
      title: "Action History & Undo",
      keywords: ["undo", "history", "revert", "action", "cancel", "last"],
      content: (
        <div className="space-y-2">
          <p>
            <strong className="text-zinc-100">What it tracks</strong> — Recent
            commands triggered by gesture, keyboard, or command palette.
          </p>
          <p>
            <strong className="text-zinc-100">Undo</strong> — Draw the{" "}
            <strong>Z</strong> gesture, press{" "}
            <kbd className="px-1.5 py-0.5 rounded bg-zinc-700 text-xs font-mono">
              Ctrl
            </kbd>
            +
            <kbd className="px-1.5 py-0.5 rounded bg-zinc-700 text-xs font-mono">
              Z
            </kbd>
            , or open Action History drawer and tap the ↩ icon next to an
            action.
          </p>
          <p>
            <strong className="text-zinc-100">History drawer</strong> — Open via
            Quick Action button → Action History to see the last 20 actions with
            timestamps.
          </p>
          <p>
            <strong className="text-zinc-100">Limit</strong> — Configurable in
            Precision Controls (10 / 20 / 50 actions).
          </p>
        </div>
      ),
    },

    // ── Privacy Zones ─────────────────────────────────────────────────────────
    {
      id: "privacy",
      icon: <Lock className="w-4 h-4" />,
      title: "Privacy Zones",
      keywords: [
        "privacy",
        "blur",
        "password",
        "file lock",
        "hidden",
        "protect",
      ],
      content: (
        <div className="space-y-2">
          <p>
            <strong className="text-zinc-100">File-level password</strong> — Tap
            ⋮ on any file or note → Set Password. A password is required to
            open, download, or share that item.
          </p>
          <p>
            <strong className="text-zinc-100">Privacy Mode</strong> — Enable in
            Precision Controls → Privacy. Blurs sensitive sections when someone
            looks over your shoulder.
          </p>
          <p>
            <strong className="text-zinc-100">Blur intensity</strong> — Choose
            Light, Medium, or Heavy blur in Precision Controls.
          </p>
        </div>
      ),
    },

    // ── Tips & Tricks ─────────────────────────────────────────────────────────
    {
      id: "tips",
      icon: <Lightbulb className="w-4 h-4" />,
      title: "Tips & Tricks",
      keywords: [
        "tips",
        "tricks",
        "shortcuts",
        "power user",
        "keyboard",
        "fast",
      ],
      content: (
        <div className="space-y-2">
          <p className="font-medium text-zinc-100">Keyboard Shortcuts</p>
          <div className="grid grid-cols-2 gap-1 text-xs">
            {[
              ["Ctrl+K", "Command Palette"],
              ["Ctrl+Z", "Undo last action"],
              ["Ctrl+/", "Toggle Gesture Pad"],
              ["Ctrl+H", "Open Help (this panel)"],
              ["Ctrl+Shift+R", "Start Revision"],
              ["Esc", "Close any panel"],
            ].map(([key, desc]) => (
              <div key={key} className="flex items-center gap-2 py-1">
                <kbd className="px-1.5 py-0.5 rounded bg-zinc-700 text-zinc-200 font-mono text-[10px] shrink-0">
                  {key}
                </kbd>
                <span className="text-zinc-400">{desc}</span>
              </div>
            ))}
          </div>
          <p className="font-medium text-zinc-100 pt-1">Power User Tips</p>
          <ul className="list-disc list-inside space-y-1 text-zinc-400 text-xs">
            <li>
              Use{" "}
              <strong className="text-zinc-300">Dual UI Mode → Hardcore</strong>{" "}
              in Settings → Advanced for a denser layout.
            </li>
            <li>
              Enable{" "}
              <strong className="text-zinc-300">Predictive Actions</strong> to
              get suggestions based on your usual workflow.
            </li>
            <li>
              Set a <strong className="text-zinc-300">Daily Study Goal</strong>{" "}
              in Study → Analytics to track completion each day.
            </li>
            <li>
              Bookmark notes before a revision session so the most important
              content comes up first.
            </li>
          </ul>
        </div>
      ),
    },
  ];
}

// ── Main HelpSystem component ─────────────────────────────────────────────────

function HelpSystemInner({ isOpen, onClose }: HelpSystemProps) {
  const [query, setQuery] = useState("");
  const [openIds, setOpenIds] = useState<Set<string>>(
    new Set(["beginner-guide"]),
  );
  const searchRef = useRef<HTMLInputElement>(null);

  const sections = buildSections();

  useEffect(() => {
    if (!isOpen) return;
    const handle = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        try {
          onClose();
        } catch {
          /* isolate */
        }
      }
    };
    document.addEventListener("keydown", handle);
    try {
      searchRef.current?.focus();
    } catch {
      /* isolate */
    }
    return () => document.removeEventListener("keydown", handle);
  }, [isOpen, onClose]);

  const filteredSections = query.trim()
    ? sections.filter(
        (s) =>
          s.title.toLowerCase().includes(query.toLowerCase()) ||
          s.keywords.some((k) => k.includes(query.toLowerCase())),
      )
    : sections;

  useEffect(() => {
    if (query.trim()) {
      setOpenIds(new Set(filteredSections.map((s) => s.id)));
    }
  }, [query, filteredSections]);

  const toggle = useCallback((id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const handleTutorialReplay = useCallback(() => {
    try {
      localStorage.removeItem("rps-vault-tutorial-done");
      onClose();
      window.location.reload();
    } catch {
      /* isolate */
    }
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="help-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            key="help-panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            data-ocid="help.panel"
            className="fixed inset-y-0 right-0 z-[90] w-full max-w-2xl flex flex-col"
            style={{
              background: "rgb(9 9 11 / 0.97)",
              borderLeft: "1px solid rgb(63 63 70 / 0.5)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-zinc-700/50 shrink-0">
              <div className="w-8 h-8 rounded-lg bg-green-500/15 border border-green-500/30 flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-green-400" />
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-sm font-semibold text-zinc-100">
                  Vault Help Guide
                </h2>
                <p className="text-xs text-zinc-500">
                  {sections.length} sections • All features explained
                </p>
              </div>
              {/* Tutorial replay */}
              <button
                type="button"
                onClick={handleTutorialReplay}
                data-ocid="help.tutorial_replay_button"
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs text-green-400 border border-green-500/30 bg-green-500/10 hover:bg-green-500/20 transition-colors shrink-0"
                aria-label="Replay tutorial"
              >
                <RotateCcw className="w-3 h-3" />
                <span className="hidden sm:inline">Replay Tutorial</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                data-ocid="help.close_button"
                className="w-8 h-8 flex items-center justify-center rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/60 transition-colors"
                aria-label="Close help"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Search bar */}
            <div className="px-5 py-3 border-b border-zinc-700/40 shrink-0">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-500" />
                <input
                  ref={searchRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search features, commands, gestures, new features…"
                  data-ocid="help.search_input"
                  className="w-full pl-8 pr-4 py-2 text-sm rounded-lg bg-zinc-800/60 border border-zinc-700/50 text-zinc-100 placeholder:text-zinc-600 outline-none focus:border-green-500/50 focus:ring-1 focus:ring-green-500/30 transition-all"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-zinc-500 hover:text-zinc-300"
                    aria-label="Clear search"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
              {query && (
                <p className="text-[10px] text-zinc-600 mt-1 px-1">
                  {filteredSections.length} section
                  {filteredSections.length !== 1 ? "s" : ""} match "{query}"
                </p>
              )}
            </div>

            {/* Sections list */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-2">
              {filteredSections.length === 0 ? (
                <div
                  data-ocid="help.empty_state"
                  className="flex flex-col items-center justify-center py-12 gap-3 text-center"
                >
                  <Search className="w-8 h-8 text-zinc-700" />
                  <p className="text-sm text-zinc-500">
                    No sections match "{query}"
                  </p>
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="text-xs text-green-400 hover:underline"
                  >
                    Clear search
                  </button>
                </div>
              ) : (
                filteredSections.map((section) => (
                  <AccordionItem
                    key={section.id}
                    section={section}
                    isOpen={openIds.has(section.id)}
                    onToggle={() => toggle(section.id)}
                  />
                ))
              )}
            </div>

            {/* Footer */}
            <div className="px-5 py-3 border-t border-zinc-700/40 shrink-0">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Star className="w-3.5 h-3.5 text-green-400" />
                  <p className="text-xs text-zinc-500">
                    Press{" "}
                    <kbd className="px-1 py-0.5 rounded bg-zinc-700 text-zinc-300 font-mono text-[10px]">
                      Ctrl+H
                    </kbd>{" "}
                    to toggle this panel anytime
                  </p>
                </div>
                <p className="text-[10px] text-zinc-600">
                  {sections.length} topics
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export function HelpSystem(props: HelpSystemProps) {
  return (
    <HelpErrorBoundary>
      <HelpSystemInner {...props} />
    </HelpErrorBoundary>
  );
}
