/**
 * GestureTutorial — First-time onboarding walkthrough for the gesture system.
 * 7 steps with animated demos, skip option, and localStorage completion flag.
 * ISOLATED: any error shows a safe fallback, never crashes the vault.
 */

import {
  ArrowRight,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Hand,
  SkipForward,
  Sparkles,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  Component,
  type ReactNode,
  useCallback,
  useEffect,
  useState,
} from "react";

// ── Constants ─────────────────────────────────────────────────────────────────

export const GESTURE_TUTORIAL_DONE_KEY = "rps-vault-gesture-tutorial-done";

export function markGestureTutorialDone() {
  try {
    localStorage.setItem(GESTURE_TUTORIAL_DONE_KEY, "1");
  } catch {
    /* isolate */
  }
}

export function isGestureTutorialDone(): boolean {
  try {
    return !!localStorage.getItem(GESTURE_TUTORIAL_DONE_KEY);
  } catch {
    return false;
  }
}

// ── Error boundary ────────────────────────────────────────────────────────────

class TutorialErrorBoundary extends Component<
  { children: ReactNode; onClose: () => void },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; onClose: () => void }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-700/50 rounded-2xl p-6 text-center max-w-sm w-full">
            <Zap className="w-8 h-8 text-zinc-600 mx-auto mb-3" />
            <p className="text-sm text-zinc-400 mb-4">
              Feature temporarily unavailable
            </p>
            <button
              type="button"
              onClick={this.props.onClose}
              className="px-4 py-2 text-sm rounded-lg bg-zinc-800 text-zinc-300 hover:bg-zinc-700 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// ── Animated gesture demos ────────────────────────────────────────────────────

function RGestureAnim() {
  const INF = Number.POSITIVE_INFINITY;
  return (
    <svg
      width="80"
      height="100"
      viewBox="0 0 80 100"
      aria-hidden="true"
      role="img"
      className="drop-shadow-[0_0_8px_rgb(74_222_128_/_0.5)]"
    >
      <title>R gesture animation</title>
      <motion.path
        d="M20 10 L20 90"
        stroke="rgb(74 222 128)"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{
          duration: 0.4,
          delay: 0.1,
          ease: "easeOut",
          repeat: INF,
          repeatDelay: 1.5,
        }}
      />
      <motion.path
        d="M20 10 Q60 10 60 30 Q60 50 20 50"
        stroke="rgb(74 222 128)"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{
          duration: 0.4,
          delay: 0.5,
          ease: "easeOut",
          repeat: INF,
          repeatDelay: 1.5,
        }}
      />
      <motion.path
        d="M20 50 L60 90"
        stroke="rgb(74 222 128)"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{
          duration: 0.3,
          delay: 0.9,
          ease: "easeOut",
          repeat: INF,
          repeatDelay: 1.5,
        }}
      />
      {/* Moving dot */}
      <motion.circle
        r="5"
        fill="rgb(134 239 172)"
        initial={{ offsetDistance: "0%" }}
        animate={{ offsetDistance: "100%" }}
        style={
          {
            offsetPath:
              "path('M20 10 L20 90 M20 10 Q60 10 60 30 Q60 50 20 50 L60 90')",
          } as React.CSSProperties
        }
        transition={{
          duration: 1.2,
          delay: 0.1,
          ease: "easeInOut",
          repeat: INF,
          repeatDelay: 1.0,
        }}
      />
    </svg>
  );
}

function QGestureAnim() {
  const INF = Number.POSITIVE_INFINITY;
  return (
    <svg
      width="90"
      height="100"
      viewBox="0 0 90 100"
      aria-hidden="true"
      role="img"
      className="drop-shadow-[0_0_8px_rgb(74_222_128_/_0.5)]"
    >
      <title>Q gesture animation</title>
      <motion.ellipse
        cx="40"
        cy="42"
        rx="26"
        ry="30"
        stroke="rgb(74 222 128)"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{
          duration: 0.7,
          delay: 0.1,
          ease: "easeOut",
          repeat: INF,
          repeatDelay: 1.3,
        }}
      />
      <motion.path
        d="M55 62 L72 85"
        stroke="rgb(74 222 128)"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{
          duration: 0.25,
          delay: 0.8,
          ease: "easeOut",
          repeat: INF,
          repeatDelay: 1.3,
        }}
      />
    </svg>
  );
}

function CircleGestureAnim() {
  const INF = Number.POSITIVE_INFINITY;
  return (
    <svg
      width="90"
      height="90"
      viewBox="0 0 90 90"
      aria-hidden="true"
      role="img"
      className="drop-shadow-[0_0_8px_rgb(74_222_128_/_0.5)]"
    >
      <title>Circle gesture animation</title>
      <motion.circle
        cx="45"
        cy="45"
        r="32"
        stroke="rgb(74 222 128)"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
        strokeDasharray="201"
        initial={{ strokeDashoffset: 201 }}
        animate={{ strokeDashoffset: 0 }}
        transition={{
          duration: 0.8,
          delay: 0.1,
          ease: "easeOut",
          repeat: INF,
          repeatDelay: 1.2,
        }}
      />
      <motion.polygon
        points="44,8 52,16 38,18"
        fill="rgb(74 222 128)"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: 0.9,
          duration: 0.2,
          repeat: INF,
          repeatDelay: 1.2,
        }}
      />
    </svg>
  );
}

function HandDrawAnim() {
  const INF = Number.POSITIVE_INFINITY;
  return (
    <div className="relative w-32 h-32">
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        initial={{ scale: 0.8, opacity: 0.4 }}
        animate={{ scale: [0.8, 1.0, 0.9, 1.0], opacity: [0.4, 1, 0.8, 1] }}
        transition={{ duration: 2, repeat: INF, ease: "easeInOut" }}
      >
        <Hand className="w-16 h-16 text-green-400" />
      </motion.div>
      {/* Trace line */}
      <svg
        className="absolute inset-0"
        width="128"
        height="128"
        viewBox="0 0 128 128"
        aria-hidden="true"
        role="img"
      >
        <title>Hand draw trace</title>
        <motion.path
          d="M30 100 Q40 40 80 30 Q100 50 70 90"
          stroke="rgb(74 222 128 / 0.4)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="4 6"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{
            duration: 1.5,
            repeat: INF,
            repeatDelay: 0.5,
            ease: "easeOut",
          }}
        />
      </svg>
    </div>
  );
}

// ── Step data ─────────────────────────────────────────────────────────────────

interface Step {
  id: number;
  title: string;
  subtitle: string;
  demo: ReactNode;
  tip?: string;
}

const STEPS: Step[] = [
  {
    id: 1,
    title: "Welcome to Gesture Control!",
    subtitle:
      "Draw letters and shapes on the gesture pad to trigger vault actions — fast, intuitive, and hands-free.",
    demo: (
      <motion.div
        className="flex flex-col items-center gap-3"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
      >
        <div className="w-20 h-20 rounded-2xl bg-green-500/15 border border-green-500/30 flex items-center justify-center">
          <Sparkles className="w-10 h-10 text-green-400" />
        </div>
        <motion.div
          className="flex gap-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {["R", "Q", "A"].map((l, i) => (
            <motion.div
              key={l}
              className="w-9 h-9 rounded-lg bg-zinc-800 border border-green-500/30 flex items-center justify-center"
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 + i * 0.15 }}
            >
              <span className="text-green-400 font-bold font-mono">{l}</span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    ),
  },
  {
    id: 2,
    title: "How It Works",
    subtitle:
      "Tap the ✍ floating button to open the gesture pad. Draw a shape with your finger or mouse. The system recognizes your gesture and shows a command panel.",
    tip: "Draw slowly and complete the full shape for best recognition.",
    demo: <HandDrawAnim />,
  },
  {
    id: 3,
    title: "Draw R → Open Revision",
    subtitle:
      "Draw the letter R in one stroke. The pad will detect it and show a Command Panel confirming the action before you trigger it.",
    tip: "Start at the top, draw the vertical line down, then the bump, then the leg.",
    demo: (
      <div className="flex flex-col items-center gap-3">
        <RGestureAnim />
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-800/60 border border-zinc-700/40">
          <ArrowRight className="w-3.5 h-3.5 text-green-400" />
          <span className="text-xs text-zinc-300">Quick Revision</span>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    title: "Draw Q → Open Quiz",
    subtitle:
      "Draw the letter Q (a circle with a short tail at the bottom-right). The gesture pad will recognize it and offer to launch the quiz.",
    tip: "Draw the circle first, then add a short diagonal tail.",
    demo: (
      <div className="flex flex-col items-center gap-3">
        <QGestureAnim />
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-800/60 border border-zinc-700/40">
          <ArrowRight className="w-3.5 h-3.5 text-green-400" />
          <span className="text-xs text-zinc-300">Quiz Mode</span>
        </div>
      </div>
    ),
  },
  {
    id: 5,
    title: "Draw a Circle → Dashboard",
    subtitle:
      "Draw a complete circle (start and end at approximately the same point). This takes you back to the main Dashboard.",
    tip: "Make a smooth, continuous loop — don't lift halfway.",
    demo: (
      <div className="flex flex-col items-center gap-3">
        <CircleGestureAnim />
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-800/60 border border-zinc-700/40">
          <ArrowRight className="w-3.5 h-3.5 text-green-400" />
          <span className="text-xs text-zinc-300">Dashboard</span>
        </div>
      </div>
    ),
  },
  {
    id: 6,
    title: "All Default Gestures",
    subtitle: "Here's a quick reference of everything you can draw:",
    demo: (
      <div className="w-full grid grid-cols-3 gap-3">
        {[
          { letter: "R", label: "Revision", color: "text-green-400" },
          { letter: "Q", label: "Quiz", color: "text-blue-400" },
          { letter: "A", label: "Analytics", color: "text-purple-400" },
          { letter: "⭕", label: "Dashboard", color: "text-yellow-400" },
          { letter: "→", label: "Focus", color: "text-orange-400" },
          { letter: "Z", label: "Undo", color: "text-red-400" },
        ].map((g) => (
          <div
            key={g.letter}
            className="flex flex-col items-center gap-1.5 p-2 rounded-xl bg-zinc-800/60 border border-zinc-700/40"
          >
            <span className={`text-xl font-bold font-mono ${g.color}`}>
              {g.letter}
            </span>
            <span className="text-[10px] text-zinc-500 text-center">
              {g.label}
            </span>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: 7,
    title: "You're Ready!",
    subtitle:
      "Gesture control is now enabled. You can customize gestures, adjust sensitivity, and train new ones in Precision Controls.",
    demo: (
      <motion.div
        className="flex flex-col items-center gap-4"
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 18 }}
      >
        <div className="w-20 h-20 rounded-full bg-green-500/15 border-2 border-green-500/50 flex items-center justify-center">
          <CheckCircle className="w-10 h-10 text-green-400" />
        </div>
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full bg-green-400"
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.2, 1] }}
              transition={{ delay: 0.3 + i * 0.15, duration: 0.4 }}
            />
          ))}
        </div>
      </motion.div>
    ),
  },
];

// ── Tutorial component ────────────────────────────────────────────────────────

export interface GestureTutorialProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
}

function GestureTutorialInner({
  isOpen,
  onClose,
  onComplete,
}: GestureTutorialProps) {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const currentStep = STEPS[step];
  const isLast = step === STEPS.length - 1;

  const handleNext = useCallback(() => {
    try {
      if (isLast) {
        markGestureTutorialDone();
        onComplete();
      } else {
        setDirection(1);
        setStep((s) => s + 1);
      }
    } catch {
      /* isolate */
    }
  }, [isLast, onComplete]);

  const handleBack = useCallback(() => {
    try {
      if (step > 0) {
        setDirection(-1);
        setStep((s) => s - 1);
      }
    } catch {
      /* isolate */
    }
  }, [step]);

  const handleSkip = useCallback(() => {
    try {
      markGestureTutorialDone();
      onClose();
    } catch {
      /* isolate */
    }
  }, [onClose]);

  // Keyboard nav
  useEffect(() => {
    if (!isOpen) return;
    const handle = (e: KeyboardEvent) => {
      try {
        if (e.key === "ArrowRight" || e.key === "Enter") handleNext();
        else if (e.key === "ArrowLeft") handleBack();
        else if (e.key === "Escape") handleSkip();
      } catch {
        /* isolate */
      }
    };
    document.addEventListener("keydown", handle);
    return () => document.removeEventListener("keydown", handle);
  }, [isOpen, handleNext, handleBack, handleSkip]);

  // Reset step when opened
  useEffect(() => {
    if (isOpen) setStep(0);
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="gt-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-md"
          />

          {/* Modal */}
          <motion.div
            key="gt-modal"
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", stiffness: 260, damping: 25 }}
            data-ocid="gesture_tutorial.dialog"
            className="fixed inset-0 z-[101] flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="w-full max-w-sm rounded-2xl overflow-hidden flex flex-col"
              style={{
                background: "rgb(9 9 11 / 0.98)",
                border: "1px solid rgb(74 222 128 / 0.3)",
                boxShadow:
                  "0 0 40px rgb(74 222 128 / 0.08), 0 24px 64px rgb(0 0 0 / 0.5)",
              }}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-700/40">
                {/* Step indicators */}
                <div className="flex gap-1.5">
                  {STEPS.map((s, i) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        try {
                          setDirection(i > step ? 1 : -1);
                          setStep(i);
                        } catch {
                          /* isolate */
                        }
                      }}
                      data-ocid={`gesture_tutorial.step_dot.${i + 1}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === step
                          ? "w-5 bg-green-400"
                          : i < step
                            ? "w-1.5 bg-green-500/40"
                            : "w-1.5 bg-zinc-700"
                      }`}
                      aria-label={`Go to step ${i + 1}`}
                    />
                  ))}
                </div>
                {/* Step count + skip */}
                <div className="flex items-center gap-3">
                  <span className="text-xs text-zinc-500">
                    {step + 1} / {STEPS.length}
                  </span>
                  <button
                    type="button"
                    onClick={handleSkip}
                    data-ocid="gesture_tutorial.skip_button"
                    className="flex items-center gap-1 text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
                  >
                    <SkipForward className="w-3.5 h-3.5" />
                    Skip
                  </button>
                </div>
              </div>

              {/* Step content */}
              <div className="flex-1 px-6 py-6 min-h-[280px] flex flex-col items-center justify-center gap-6">
                {/* Animated demo area */}
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={`demo-${step}`}
                    custom={direction}
                    variants={{
                      enter: (d: number) => ({ x: d * 40, opacity: 0 }),
                      center: { x: 0, opacity: 1 },
                      exit: (d: number) => ({ x: d * -40, opacity: 0 }),
                    }}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="flex items-center justify-center"
                  >
                    {currentStep.demo}
                  </motion.div>
                </AnimatePresence>

                {/* Text */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`text-${step}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="text-center space-y-2"
                  >
                    <h3 className="text-base font-semibold text-zinc-100">
                      {currentStep.title}
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {currentStep.subtitle}
                    </p>
                    {currentStep.tip && (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-green-500/10 border border-green-500/20">
                        <Zap className="w-3.5 h-3.5 text-green-400 shrink-0" />
                        <span className="text-xs text-green-300">
                          {currentStep.tip}
                        </span>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Footer navigation */}
              <div className="flex items-center justify-between px-5 py-4 border-t border-zinc-700/40">
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={step === 0}
                  data-ocid="gesture_tutorial.back_button"
                  className="flex items-center gap-1.5 px-3 py-2 text-sm rounded-lg text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                  aria-label="Previous step"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  data-ocid={
                    isLast
                      ? "gesture_tutorial.finish_button"
                      : "gesture_tutorial.next_button"
                  }
                  className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg bg-green-500/20 border border-green-500/40 text-green-300 hover:bg-green-500/30 transition-colors"
                  aria-label={isLast ? "Finish tutorial" : "Next step"}
                >
                  {isLast ? (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      Let's go!
                    </>
                  ) : (
                    <>
                      Next
                      <ChevronRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export function GestureTutorial(props: GestureTutorialProps) {
  return (
    <TutorialErrorBoundary onClose={props.onClose}>
      <GestureTutorialInner {...props} />
    </TutorialErrorBoundary>
  );
}
