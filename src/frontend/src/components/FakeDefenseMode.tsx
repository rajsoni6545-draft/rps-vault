/**
 * FakeDefenseMode — Full-screen red warning overlay triggered by 3 consecutive
 * wrong password attempts. VISUAL ONLY — no real tracking, no real data sent.
 *
 * Props:
 *   active     — show/hide the overlay
 *   onDismiss  — called when the overlay auto-dismisses (after ~8 s)
 */

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SectionErrorBoundary } from "./SectionErrorBoundary";

const FAKE_MESSAGES = [
  "Locating Device…",
  "Capturing Photo…",
  "Sending Data…",
  "Activating Defense Protocol…",
  "Uploading Security Report…",
];

const TOTAL_DURATION_MS = 8000;
const MESSAGE_INTERVAL_MS = 1500;

interface Props {
  active: boolean;
  onDismiss: () => void;
}

function DefenseOverlay({ active, onDismiss }: Props) {
  const [msgIndex, setMsgIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [showDenied, setShowDenied] = useState(false);
  const dismissTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cycleTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const typeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Typewriter effect for current message
  useEffect(() => {
    if (!active) return;
    const target = FAKE_MESSAGES[msgIndex] ?? "";
    setTyped("");
    let i = 0;
    const tick = () => {
      i += 1;
      setTyped(target.slice(0, i));
      if (i < target.length) {
        typeTimer.current = setTimeout(tick, 38);
      }
    };
    typeTimer.current = setTimeout(tick, 40);
    return () => {
      if (typeTimer.current) clearTimeout(typeTimer.current);
    };
  }, [active, msgIndex]);

  // Cycle messages
  useEffect(() => {
    if (!active) return;
    setMsgIndex(0);
    setTyped("");
    setShowDenied(false);

    cycleTimer.current = setInterval(() => {
      setMsgIndex((prev) => {
        const next = prev + 1;
        return next < FAKE_MESSAGES.length ? next : prev;
      });
    }, MESSAGE_INTERVAL_MS);

    dismissTimer.current = setTimeout(() => {
      if (cycleTimer.current) clearInterval(cycleTimer.current);
      setShowDenied(true);
      setTimeout(() => {
        onDismiss();
      }, 1200);
    }, TOTAL_DURATION_MS);

    return () => {
      if (cycleTimer.current) clearInterval(cycleTimer.current);
      if (dismissTimer.current) clearTimeout(dismissTimer.current);
    };
  }, [active, onDismiss]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key="fake-defense-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center select-none"
          style={{ background: "oklch(0.10 0.04 25 / 0.97)" }}
          data-ocid="fake-defense-overlay"
        >
          {/* Pulsing red border around edges */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{
              duration: 0.9,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            style={{
              boxShadow:
                "inset 0 0 0 4px oklch(0.60 0.28 25), inset 0 0 80px oklch(0.55 0.28 25 / 0.55)",
            }}
          />

          {/* Scanlines */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.06]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, oklch(0.60 0.28 25) 0px, oklch(0.60 0.28 25) 1px, transparent 1px, transparent 4px)",
            }}
          />

          {/* Center content */}
          {!showDenied ? (
            <motion.div
              className="flex flex-col items-center gap-6 px-8 text-center"
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 240, damping: 18 }}
            >
              {/* Warning icon */}
              <motion.div
                animate={{ scale: [1, 1.08, 1] }}
                transition={{
                  duration: 0.9,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
                className="w-28 h-28 rounded-[32px] flex items-center justify-center border-2"
                style={{
                  background: "oklch(0.55 0.28 25 / 0.18)",
                  borderColor: "oklch(0.65 0.28 25)",
                  boxShadow:
                    "0 0 60px oklch(0.55 0.28 25 / 0.6), 0 0 120px oklch(0.55 0.28 25 / 0.25)",
                }}
              >
                <span className="text-5xl">⚠️</span>
              </motion.div>

              {/* Title */}
              <div className="space-y-1">
                <motion.h1
                  className="font-mono text-2xl font-bold tracking-widest uppercase"
                  style={{
                    color: "oklch(0.75 0.28 25)",
                    textShadow: "0 0 28px oklch(0.60 0.28 25 / 0.8)",
                  }}
                  animate={{ opacity: [1, 0.75, 1] }}
                  transition={{
                    duration: 0.8,
                    repeat: Number.POSITIVE_INFINITY,
                  }}
                >
                  SECURITY BREACH DETECTED
                </motion.h1>
                <p
                  className="text-xs font-mono tracking-widest uppercase"
                  style={{ color: "oklch(0.55 0.18 25)" }}
                >
                  RPS Digital Vault — Defense Protocol Active
                </p>
              </div>

              {/* Status log */}
              <div
                className="w-full max-w-xs rounded-xl border px-5 py-4 text-left space-y-2"
                style={{
                  background: "oklch(0.14 0.04 25 / 0.9)",
                  borderColor: "oklch(0.45 0.22 25 / 0.5)",
                }}
              >
                {FAKE_MESSAGES.slice(0, msgIndex + 1).map((msg, i) => (
                  <div
                    key={msg}
                    className="flex items-center gap-2 font-mono text-sm"
                  >
                    <span
                      style={{
                        color:
                          i < msgIndex
                            ? "oklch(0.60 0.22 25)"
                            : "oklch(0.75 0.28 25)",
                      }}
                    >
                      {i < msgIndex ? "✓" : "›"}
                    </span>
                    <span
                      style={{
                        color:
                          i < msgIndex
                            ? "oklch(0.48 0.16 25)"
                            : "oklch(0.82 0.22 25)",
                        textShadow:
                          i === msgIndex
                            ? "0 0 12px oklch(0.60 0.28 25 / 0.7)"
                            : "none",
                      }}
                    >
                      {i === msgIndex ? typed : msg}
                      {i === msgIndex && typed.length < msg.length && (
                        <motion.span
                          animate={{ opacity: [1, 0, 1] }}
                          transition={{
                            duration: 0.5,
                            repeat: Number.POSITIVE_INFINITY,
                          }}
                          className="inline-block w-1.5 h-4 align-text-bottom ml-0.5"
                          style={{ background: "oklch(0.75 0.28 25)" }}
                        />
                      )}
                    </span>
                  </div>
                ))}
              </div>

              {/* Progress bar */}
              <div className="w-full max-w-xs">
                <motion.div
                  className="h-1 rounded-full"
                  style={{ background: "oklch(0.55 0.25 25 / 0.25)" }}
                >
                  <motion.div
                    className="h-full rounded-full"
                    style={{
                      background: "oklch(0.65 0.28 25)",
                      boxShadow: "0 0 8px oklch(0.60 0.28 25)",
                    }}
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{
                      duration: TOTAL_DURATION_MS / 1000,
                      ease: "linear",
                    }}
                  />
                </motion.div>
              </div>

              <p
                className="text-[10px] font-mono tracking-widest uppercase"
                style={{ color: "oklch(0.38 0.12 25)" }}
              >
                ⚠ Visual simulation only — no real data is transmitted
              </p>
            </motion.div>
          ) : (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 280, damping: 20 }}
              className="flex flex-col items-center gap-4 text-center"
            >
              <div
                className="w-20 h-20 rounded-[22px] flex items-center justify-center border-2"
                style={{
                  background: "oklch(0.45 0.22 25 / 0.18)",
                  borderColor: "oklch(0.60 0.26 25)",
                  boxShadow: "0 0 40px oklch(0.55 0.25 25 / 0.5)",
                }}
              >
                <span className="text-4xl">🔒</span>
              </div>
              <p
                className="font-mono text-2xl font-bold tracking-widest uppercase"
                style={{
                  color: "oklch(0.72 0.26 25)",
                  textShadow: "0 0 24px oklch(0.55 0.25 25 / 0.7)",
                }}
              >
                Access Denied
              </p>
              <p
                className="text-xs font-mono"
                style={{ color: "oklch(0.50 0.14 25)" }}
              >
                Too many failed attempts
              </p>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function FakeDefenseMode({ active, onDismiss }: Props) {
  return (
    <SectionErrorBoundary fallback={null}>
      <DefenseOverlay active={active} onDismiss={onDismiss} />
    </SectionErrorBoundary>
  );
}
