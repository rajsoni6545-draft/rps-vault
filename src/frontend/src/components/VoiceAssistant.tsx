/**
 * VoiceAssistant — Browser Web Speech API voice commands.
 * Only renders when rps-vault-voice-enabled === "true" in localStorage.
 * Fully isolated: any crash here never affects the vault.
 */

import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { SectionErrorBoundary } from "./SectionErrorBoundary";

// ─── Type declarations for Web Speech API ────────────────────────────────────

interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList;
}

interface SpeechRecognitionErrorEvent extends Event {
  error: string;
}

interface SpeechRecognitionInstance extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  onresult: ((ev: SpeechRecognitionEvent) => void) | null;
  onerror: ((ev: SpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
}

declare global {
  interface Window {
    SpeechRecognition?: new () => SpeechRecognitionInstance;
    webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
  }
}

// ─── Subjects for "open [subject]" command ────────────────────────────────────

const SUBJECTS = [
  "geography",
  "civics",
  "history",
  "economics",
  "biology",
  "chemistry",
  "physics",
  "english",
  "maths",
  "hindi",
  "sanskrit",
  "it",
  "ai",
];

// ─── Command parsing ──────────────────────────────────────────────────────────

function parseCommand(transcript: string): string {
  const text = transcript.toLowerCase().trim();

  // "open [subject]"
  const matched = SUBJECTS.find(
    (s) => text.includes(`open ${s}`) || text === s || text.startsWith(`${s} `),
  );
  if (matched) {
    window.location.assign(
      `/vault/files?subject=${encodeURIComponent(matched)}`,
    );
    return `Opening ${matched.charAt(0).toUpperCase() + matched.slice(1)} files 📂`;
  }
  if (text.includes("start revision") || text.includes("revision")) {
    window.location.assign("/vault/study/revision");
    return "Starting revision mode 📖";
  }
  if (text.includes("open analytics") || text.includes("analytics")) {
    window.location.assign("/vault/study/analytics");
    return "Opening analytics 📊";
  }
  if (text.includes("open notes") || text.includes("notes")) {
    window.location.assign("/vault/notes");
    return "Opening notes 📝";
  }
  if (text.includes("open files") || text.includes("files")) {
    window.location.assign("/vault/files");
    return "Opening files 📁";
  }
  if (text.includes("leaderboard")) {
    window.location.assign("/vault/study/leaderboard");
    return "Opening leaderboard 🏆";
  }
  const searchMatch = text.match(/search(?:\s+for)?\s+(.+)/);
  if (searchMatch?.[1]) {
    window.location.assign(
      `/vault/search?q=${encodeURIComponent(searchMatch[1])}`,
    );
    return `Searching for "${searchMatch[1]}" 🔍`;
  }
  return "";
}

// ─── Inner component ──────────────────────────────────────────────────────────

function VoiceAssistantInner() {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const feedbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Check if Speech API is supported
  const isSupported =
    typeof window !== "undefined" &&
    (!!window.SpeechRecognition || !!window.webkitSpeechRecognition);

  const showFeedback = useCallback((msg: string) => {
    setFeedback(msg);
    if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    feedbackTimerRef.current = setTimeout(() => setFeedback(null), 3500);
  }, []);

  const stopListening = useCallback(() => {
    try {
      recognitionRef.current?.stop();
    } catch {
      // ignore
    }
    setIsListening(false);
  }, []);

  const startListening = useCallback(() => {
    if (!isSupported) return;
    try {
      const SpeechRecognitionClass =
        window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRecognitionClass) return;

      const recognition = new SpeechRecognitionClass();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = "en-US";

      recognition.onresult = (ev: SpeechRecognitionEvent) => {
        try {
          const result = ev.results[0]?.[0]?.transcript ?? "";
          setTranscript(result);
          const response = parseCommand(result);
          if (response) {
            showFeedback(response);
          } else {
            showFeedback(
              `❓ Unknown: "${result}". Try: 'start revision', 'open notes'`,
            );
          }
        } catch {
          showFeedback("❌ Could not process command");
        }
        setIsListening(false);
      };

      recognition.onerror = () => {
        setIsListening(false);
        showFeedback("❌ Couldn't hear clearly. Try again.");
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
      setIsListening(true);
      setTranscript(null);
      setFeedback(null);
    } catch {
      setIsListening(false);
      showFeedback("❌ Voice recognition unavailable");
    }
  }, [isSupported, showFeedback]);

  // Stop on unmount
  useEffect(() => {
    return () => {
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }
      if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    };
  }, []);

  if (!isSupported) return null;

  return (
    <>
      {/* Floating mic button — bottom-left */}
      <motion.button
        type="button"
        onClick={isListening ? stopListening : startListening}
        aria-label={isListening ? "Stop voice command" : "Start voice command"}
        data-ocid="voice-assistant.toggle"
        className={cn(
          "fixed bottom-[5.5rem] left-4 z-40 w-11 h-11 rounded-full",
          "flex items-center justify-center",
          "border shadow-lg transition-all duration-200",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          isListening
            ? "bg-red-500/20 border-red-400/50 text-red-400"
            : "bg-card border-border text-muted-foreground hover:text-foreground hover:border-primary/40 hover:bg-card/90",
        )}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.93 }}
      >
        {isListening ? (
          <motion.span
            className="text-lg"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 0.8 }}
          >
            🎤
          </motion.span>
        ) : (
          <span className="text-base">🎤</span>
        )}
      </motion.button>

      {/* Listening indicator + transcript feedback */}
      <AnimatePresence>
        {(isListening || feedback) && (
          <motion.div
            key="voice-feedback"
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.18 }}
            className="fixed bottom-[9rem] left-4 z-40 max-w-[240px]"
            data-ocid="voice-assistant.feedback"
          >
            <div className="bg-card border border-border rounded-xl px-3 py-2.5 shadow-lg backdrop-blur-sm">
              {isListening ? (
                <div className="flex items-center gap-2">
                  <motion.div
                    className="flex items-center gap-0.5"
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{
                      repeat: Number.POSITIVE_INFINITY,
                      duration: 1.2,
                    }}
                  >
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="w-1 bg-primary rounded-full"
                        animate={{ height: ["6px", "14px", "6px"] }}
                        transition={{
                          repeat: Number.POSITIVE_INFINITY,
                          duration: 0.6,
                          delay: i * 0.15,
                        }}
                      />
                    ))}
                  </motion.div>
                  <span className="text-xs text-primary font-medium">
                    Listening…
                  </span>
                </div>
              ) : feedback ? (
                <p className="text-xs text-foreground/90 leading-snug">
                  {feedback}
                </p>
              ) : transcript ? (
                <p className="text-xs text-muted-foreground italic">
                  "{transcript}"
                </p>
              ) : null}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ─── Public export — checks localStorage before mounting ─────────────────────

export function VoiceAssistant() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("rps-vault-voice-enabled");
      setEnabled(stored === "true");
    } catch {
      setEnabled(false);
    }
  }, []);

  if (!enabled) return null;

  return (
    <SectionErrorBoundary fallback={null}>
      <VoiceAssistantInner />
    </SectionErrorBoundary>
  );
}

// ─── Settings toggle helper (exported for Settings panel) ────────────────────

export function setVoiceAssistantEnabled(enabled: boolean) {
  try {
    localStorage.setItem("rps-vault-voice-enabled", enabled ? "true" : "false");
  } catch {
    // silently ignore
  }
}
