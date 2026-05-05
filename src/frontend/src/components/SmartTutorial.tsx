/**
 * SmartTutorial — Full-screen onboarding flow on first visit.
 * Shows ONLY on first login (tutorialCompleted flag not set).
 * Each step explains ONE feature. User can Skip or go Next.
 * ISOLATED: any error is caught, vault unaffected.
 */

import { RotateCcw } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  Component,
  type ReactNode,
  useCallback,
  useEffect,
  useState,
} from "react";

// ── Constants ──────────────────────────────────────────────────────────────────

const TUTORIAL_DONE_KEY = "rps-vault-tutorial-done";

export function markTutorialDone() {
  try {
    localStorage.setItem(TUTORIAL_DONE_KEY, "1");
  } catch {
    /* isolate */
  }
}

export function isTutorialDone(): boolean {
  try {
    return !!localStorage.getItem(TUTORIAL_DONE_KEY);
  } catch {
    return false;
  }
}

export function resetTutorial() {
  try {
    localStorage.removeItem(TUTORIAL_DONE_KEY);
  } catch {
    /* isolate */
  }
}

// ── Onboarding Steps ───────────────────────────────────────────────────────────

interface OnboardingStep {
  id: number;
  emoji: string;
  title: string;
  description: string;
  tip: string;
}

const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    id: 1,
    emoji: "🔐",
    title: "Welcome to RPS Vault",
    description:
      "Your secure, personal student drive — files, notes, and study tools all in one place.",
    tip: "Your data is safe and always available across devices.",
  },
  {
    id: 2,
    emoji: "📁",
    title: "Navigation & Command Panel",
    description:
      "Use the sidebar to switch between Dashboard, Notes, Files, Study tools, and more.",
    tip: "Press Ctrl+K or long-press on mobile to open the instant command palette.",
  },
  {
    id: 3,
    emoji: "✍️",
    title: "Gesture Pad",
    description:
      "Draw letters or shapes to trigger actions — R for Revision, Q for Quiz, A for Analytics.",
    tip: "Open the Gesture Pad from the header. You can create custom gestures too!",
  },
  {
    id: 4,
    emoji: "📚",
    title: "Revision Mode",
    description:
      "Track your study sessions, earn XP, and build daily streaks to stay consistent.",
    tip: "Go to Study → Quick Revision to start a timed session and earn XP.",
  },
  {
    id: 5,
    emoji: "📊",
    title: "Analytics & Leaderboard",
    description:
      "See your study time, quiz accuracy, and how you rank on the leaderboard.",
    tip: "Check Study → Analytics to track your progress over time.",
  },
  {
    id: 6,
    emoji: "⚙️",
    title: "Settings & Security",
    description:
      "Set your AI provider, manage themes, configure fingerprint security, and more.",
    tip: "Tap the gear icon in the top-right corner to open Settings.",
  },
];

// ── Error boundary ──────────────────────────────────────────────────────────────

class SmartTutorialBoundary extends Component<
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
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

// ── Inner component ─────────────────────────────────────────────────────────────

function SmartTutorialInner({
  visible,
  onDone,
}: { visible: boolean; onDone: () => void }) {
  const [stepIdx, setStepIdx] = useState(0);

  // Reset to first step each time tutorial becomes visible
  useEffect(() => {
    if (visible) setStepIdx(0);
  }, [visible]);

  const isLast = stepIdx >= ONBOARDING_STEPS.length - 1;
  const step = ONBOARDING_STEPS[stepIdx];

  const handleNext = useCallback(() => {
    if (isLast) {
      markTutorialDone();
      onDone();
    } else {
      setStepIdx((i) => i + 1);
    }
  }, [isLast, onDone]);

  const handleSkip = useCallback(() => {
    try {
      markTutorialDone();
      onDone();
    } catch {
      /* isolate */
    }
  }, [onDone]);

  if (!visible || !step) return null;

  return (
    <motion.div
      key="onboarding-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: "easeInOut" }}
      className="fixed inset-0 z-[9980] flex flex-col items-center justify-center p-6"
      style={{
        background: "oklch(var(--background) / 0.97)",
        backdropFilter: "blur(8px)",
      }}
      data-ocid="onboarding.screen"
    >
      {/* Card */}
      <motion.div
        key={step.id}
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -16, scale: 0.97 }}
        transition={{ type: "spring", damping: 26, stiffness: 300 }}
        className="w-full max-w-sm flex flex-col items-center text-center gap-5"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        {/* Step dots */}
        <div
          className="flex items-center gap-2"
          aria-label={`Step ${stepIdx + 1} of ${ONBOARDING_STEPS.length}`}
        >
          {ONBOARDING_STEPS.map((s, i) => (
            <div
              key={s.id}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === stepIdx ? 20 : 8,
                height: 8,
                background:
                  i === stepIdx
                    ? "oklch(var(--primary))"
                    : "oklch(var(--muted-foreground) / 0.3)",
              }}
            />
          ))}
        </div>

        {/* Emoji icon */}
        <div
          className="w-20 h-20 rounded-3xl flex items-center justify-center text-4xl"
          style={{
            background: "oklch(var(--primary) / 0.12)",
            border: "1px solid oklch(var(--primary) / 0.3)",
            boxShadow: "0 0 32px oklch(var(--primary) / 0.15)",
          }}
          aria-hidden="true"
        >
          {step.emoji}
        </div>

        {/* Text */}
        <div className="space-y-2">
          <h1 className="font-display font-bold text-2xl text-foreground leading-tight">
            {step.title}
          </h1>
          <p className="text-base text-muted-foreground leading-relaxed">
            {step.description}
          </p>
        </div>

        {/* Tip pill */}
        <div
          className="w-full rounded-xl px-4 py-3 text-sm text-left"
          style={{
            background: "oklch(var(--primary) / 0.08)",
            border: "1px solid oklch(var(--primary) / 0.2)",
            color: "oklch(var(--primary))",
          }}
        >
          💡 {step.tip}
        </div>

        {/* Navigation buttons */}
        <div className="flex items-center justify-between w-full gap-3 mt-2">
          <button
            type="button"
            onClick={handleSkip}
            data-ocid="onboarding.skip_button"
            className="px-5 py-3 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground transition-colors min-h-[48px]"
            style={{ minWidth: 80 }}
          >
            Skip
          </button>

          <button
            type="button"
            onClick={handleNext}
            data-ocid={
              isLast ? "onboarding.start_button" : "onboarding.next_button"
            }
            className="flex-1 py-3 rounded-xl text-sm font-bold transition-all min-h-[48px]"
            style={{
              background: "oklch(var(--primary))",
              color: "oklch(var(--primary-foreground))",
              boxShadow: "0 0 20px oklch(var(--primary) / 0.3)",
            }}
          >
            {isLast ? "Start Using Vault 🚀" : "Next →"}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ── Replay button (used in Settings) ─────────────────────────────────────────

export function TutorialReplayButton({ onReplay }: { onReplay: () => void }) {
  return (
    <button
      type="button"
      onClick={() => {
        try {
          resetTutorial();
          onReplay();
        } catch {
          /* isolate */
        }
      }}
      data-ocid="smart_tutorial.replay_button"
      className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-zinc-100 transition-colors border border-zinc-700/50"
    >
      <RotateCcw className="w-3.5 h-3.5" />
      Replay Tutorial
    </button>
  );
}

// ── Public component ──────────────────────────────────────────────────────────

interface SmartTutorialProps {
  visible: boolean;
  onDone: () => void;
}

export function SmartTutorial({ visible, onDone }: SmartTutorialProps) {
  return (
    <SmartTutorialBoundary>
      <AnimatePresence>
        {visible && <SmartTutorialInner visible={visible} onDone={onDone} />}
      </AnimatePresence>
    </SmartTutorialBoundary>
  );
}

export default SmartTutorial;
