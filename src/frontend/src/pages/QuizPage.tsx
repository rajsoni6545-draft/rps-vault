/**
 * QuizPage — Memory booster quiz with per-user tracking.
 * All data stored in localStorage under rps-vault-user-{username}.quizStats
 * No backend calls. Fully isolated with error boundaries.
 */

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  Brain,
  CheckCircle2,
  ChevronRight,
  Clock,
  RotateCcw,
  TrendingUp,
  User,
  XCircle,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { SectionErrorBoundary } from "../components/SectionErrorBoundary";

// ──────────────────────────── Types ───────────────────────────────

interface QuizSession {
  date: string;
  score: number;
  total: number;
  accuracy: number;
  weakSubjects: string[];
}

interface QuizStats {
  totalAttempted: number;
  correct: number;
  wrong: number;
  history: QuizSession[];
  weakAreas: string[];
}

type Answer = "yes" | "partially" | "no" | null;

interface Question {
  id: number;
  subject: string;
  category: string;
  text: string;
}

// ──────────────────────────── Quiz Data ───────────────────────────

const SUBJECTS = [
  "Physics",
  "Chemistry",
  "Biology",
  "Maths",
  "History",
  "Geography",
  "English",
  "Economics",
];

const CATEGORIES = [
  "Formulas",
  "Dates/Events",
  "Definitions",
  "Concepts",
  "Processes",
];

const QUESTION_TEMPLATES: Record<string, string[]> = {
  Formulas: [
    "Can you recall the key formula for this topic?",
    "Do you remember all variables in this formula?",
    "Could you derive this formula from first principles?",
  ],
  "Dates/Events": [
    "Do you remember the exact date/year of this event?",
    "Can you place this event in correct historical order?",
    "Could you describe what led to this event?",
  ],
  Definitions: [
    "Can you define this term in your own words?",
    "Do you understand the full scope of this definition?",
    "Could you give a real-world example of this concept?",
  ],
  Concepts: [
    "Do you fully understand this concept?",
    "Can you explain this concept to someone else?",
    "Could you apply this concept to a new problem?",
  ],
  Processes: [
    "Can you list all steps of this process in order?",
    "Do you understand why each step is necessary?",
    "Could you predict the outcome if a step was skipped?",
  ],
};

function generateQuestions(): Question[] {
  const questions: Question[] = [];
  const usedSubjects = [...SUBJECTS]
    .sort(() => Math.random() - 0.5)
    .slice(0, 5);
  let id = 0;
  for (const subject of usedSubjects) {
    for (let i = 0; i < 2; i++) {
      const cat = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
      const templates = QUESTION_TEMPLATES[cat];
      const text = templates[Math.floor(Math.random() * templates.length)];
      questions.push({ id: id++, subject, category: cat, text });
    }
  }
  return questions.slice(0, 10);
}

// ──────────────────────────── localStorage helpers ───────────────

function getUserKey(username: string) {
  return `rps-vault-user-${username}`;
}

function loadQuizStats(username: string): QuizStats {
  try {
    const raw = localStorage.getItem(getUserKey(username));
    if (!raw)
      return {
        totalAttempted: 0,
        correct: 0,
        wrong: 0,
        history: [],
        weakAreas: [],
      };
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const qs = parsed.quizStats as QuizStats | undefined;
    return (
      qs ?? {
        totalAttempted: 0,
        correct: 0,
        wrong: 0,
        history: [],
        weakAreas: [],
      }
    );
  } catch {
    return {
      totalAttempted: 0,
      correct: 0,
      wrong: 0,
      history: [],
      weakAreas: [],
    };
  }
}

function saveQuizStats(username: string, stats: QuizStats): void {
  try {
    const key = getUserKey(username);
    const existing = localStorage.getItem(key);
    const parsed: Record<string, unknown> = existing
      ? JSON.parse(existing)
      : {};
    parsed.quizStats = stats;
    localStorage.setItem(key, JSON.stringify(parsed));
  } catch {
    // silently ignore storage errors
  }
}

// ──────────────────────────── Sub-components ──────────────────────

function UserBanner({ username }: { username: string }) {
  return (
    <div
      className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-primary/10 border border-primary/20 mb-4"
      data-ocid="quiz.user-banner"
    >
      <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center">
        <User className="w-3.5 h-3.5 text-primary" />
      </div>
      <span className="text-sm font-medium text-foreground">
        Tracking as{" "}
        <span className="text-primary font-semibold">{username}</span>
      </span>
    </div>
  );
}

function NoUserBanner() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-12 text-center"
      data-ocid="quiz.no-user-state"
    >
      <div className="w-16 h-16 rounded-2xl bg-destructive/10 border border-destructive/20 flex items-center justify-center mb-4">
        <AlertTriangle className="w-8 h-8 text-destructive" />
      </div>
      <h2 className="font-display text-lg font-bold text-foreground mb-2">
        Profile Not Set Up
      </h2>
      <p className="text-sm text-muted-foreground mb-6 max-w-xs">
        Set up your user profile first to track quiz results and XP.
      </p>
      <Link to="/vault">
        <Button data-ocid="quiz.setup-profile-btn" className="gap-2">
          <User className="w-4 h-4" /> Set Up Profile
        </Button>
      </Link>
    </motion.div>
  );
}

function AnswerButton({
  label,
  value,
  selected,
  colorClass,
  onClick,
}: {
  label: string;
  value: Answer;
  selected: boolean;
  colorClass: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-ocid={`quiz.answer-${value}`}
      className={cn(
        "flex-1 py-3 px-4 rounded-xl border-2 font-semibold text-sm transition-smooth",
        selected
          ? cn(colorClass, "scale-105 shadow-md")
          : "border-border/60 bg-card/50 text-muted-foreground hover:border-primary/40 hover:text-foreground",
      )}
    >
      {label}
    </button>
  );
}

function QuizQuestion({
  question,
  index,
  total,
  answer,
  onAnswer,
}: {
  question: Question;
  index: number;
  total: number;
  answer: Answer;
  onAnswer: (a: Answer) => void;
}) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={question.id}
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -30 }}
        transition={{ duration: 0.25 }}
        className="card-glass rounded-2xl p-6 space-y-5"
        data-ocid="quiz.question-card"
      >
        {/* Header row */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Badge
              variant="outline"
              className="text-[11px] font-mono border-primary/30 text-primary/80"
            >
              {index + 1} / {total}
            </Badge>
            <Badge variant="secondary" className="text-[11px]">
              {question.subject}
            </Badge>
            <Badge variant="outline" className="text-[11px] hidden sm:flex">
              {question.category}
            </Badge>
          </div>
          {/* Progress dots — fixed-length array, index key is intentional */}
          <div className="flex gap-1">
            {/* eslint-disable-next-line react/no-array-index-key */}
            {Array.from({ length: total }).map((_, dotIdx) => (
              <div
                // biome-ignore lint/suspicious/noArrayIndexKey: fixed-length visual-only dots
                key={`dot-${dotIdx}`}
                className={cn(
                  "w-1.5 h-1.5 rounded-full transition-smooth",
                  dotIdx < index
                    ? "bg-primary"
                    : dotIdx === index
                      ? "bg-primary/60 scale-125"
                      : "bg-muted-foreground/20",
                )}
              />
            ))}
          </div>
        </div>

        {/* Question subject icon */}
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 mt-0.5">
            <Brain className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1 font-mono uppercase tracking-wide">
              {question.subject} · {question.category}
            </p>
            <p className="text-base font-medium text-foreground leading-snug">
              {question.text}
            </p>
          </div>
        </div>

        {/* Answer buttons */}
        <div className="flex gap-2 pt-1">
          <AnswerButton
            label="✓ Yes"
            value="yes"
            selected={answer === "yes"}
            colorClass="border-emerald-500/60 bg-emerald-500/10 text-emerald-400"
            onClick={() => onAnswer("yes")}
          />
          <AnswerButton
            label="◑ Partially"
            value="partially"
            selected={answer === "partially"}
            colorClass="border-yellow-500/60 bg-yellow-500/10 text-yellow-400"
            onClick={() => onAnswer("partially")}
          />
          <AnswerButton
            label="✗ No"
            value="no"
            selected={answer === "no"}
            colorClass="border-destructive/60 bg-destructive/10 text-destructive"
            onClick={() => onAnswer("no")}
          />
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

function ResultsPanel({
  questions,
  answers,
  onTryAgain,
  onDone,
}: {
  questions: Question[];
  answers: Answer[];
  onTryAgain: () => void;
  onDone: () => void;
}) {
  const totalAttempted = answers.filter((a) => a !== null).length;
  const correctPoints = answers.reduce((sum, a) => {
    if (a === "yes") return sum + 1;
    if (a === "partially") return sum + 0.5;
    return sum;
  }, 0);
  const wrongCount = answers.filter((a) => a === "no").length;
  const accuracy =
    totalAttempted > 0 ? (correctPoints / totalAttempted) * 100 : 0;

  // Weak areas: subjects where accuracy < 50%
  const subjectScores: Record<string, { correct: number; total: number }> = {};
  questions.forEach((q, i) => {
    const a = answers[i];
    if (!subjectScores[q.subject])
      subjectScores[q.subject] = { correct: 0, total: 0 };
    subjectScores[q.subject].total++;
    if (a === "yes") subjectScores[q.subject].correct += 1;
    else if (a === "partially") subjectScores[q.subject].correct += 0.5;
  });
  const weakAreas = Object.entries(subjectScores)
    .filter(([, v]) => v.total > 0 && v.correct / v.total < 0.5)
    .map(([s]) => s);

  const accuracyColor =
    accuracy >= 80
      ? "text-emerald-400"
      : accuracy >= 50
        ? "text-yellow-400"
        : "text-destructive";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-5"
      data-ocid="quiz.results-panel"
    >
      {/* Big accuracy number */}
      <div className="card-glass rounded-2xl p-6 text-center">
        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
          Overall Accuracy
        </p>
        <p
          className={cn("text-6xl font-display font-bold mb-1", accuracyColor)}
        >
          {accuracy.toFixed(0)}%
        </p>
        <p className="text-sm text-muted-foreground">
          {totalAttempted} questions attempted
        </p>
      </div>

      {/* Breakdown */}
      <div className="grid grid-cols-3 gap-3">
        <div className="card-glass rounded-xl p-4 text-center">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 mx-auto mb-1.5" />
          <p className="text-xl font-bold font-display text-foreground">
            {Math.floor(correctPoints)}
          </p>
          <p className="text-xs text-muted-foreground">Correct</p>
        </div>
        <div className="card-glass rounded-xl p-4 text-center">
          <div className="w-5 h-5 mx-auto mb-1.5 rounded-full border-2 border-yellow-400/60 flex items-center justify-center">
            <span className="text-yellow-400 text-[10px] font-bold">½</span>
          </div>
          <p className="text-xl font-bold font-display text-foreground">
            {answers.filter((a) => a === "partially").length}
          </p>
          <p className="text-xs text-muted-foreground">Partial</p>
        </div>
        <div className="card-glass rounded-xl p-4 text-center">
          <XCircle className="w-5 h-5 text-destructive mx-auto mb-1.5" />
          <p className="text-xl font-bold font-display text-foreground">
            {wrongCount}
          </p>
          <p className="text-xs text-muted-foreground">Wrong</p>
        </div>
      </div>

      {/* Weak areas */}
      {weakAreas.length > 0 && (
        <div className="card-glass rounded-xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-4 h-4 text-yellow-400" />
            <p className="text-sm font-semibold text-foreground">
              Needs More Work
            </p>
          </div>
          <div className="flex flex-wrap gap-2 mb-3">
            {weakAreas.map((s) => (
              <Badge
                key={s}
                variant="outline"
                className="border-yellow-500/30 text-yellow-400 text-xs"
              >
                {s}
              </Badge>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            💡 Focus more on{" "}
            <span className="text-foreground font-medium">
              {weakAreas.join(", ")}
            </span>{" "}
            to boost your accuracy.
          </p>
        </div>
      )}

      {weakAreas.length === 0 && accuracy >= 80 && (
        <div className="card-glass rounded-xl p-4 border-emerald-500/20 bg-emerald-500/5">
          <p className="text-sm text-emerald-400 font-medium text-center">
            🎉 Excellent! You're well prepared in all areas.
          </p>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3">
        <Button
          variant="outline"
          className="flex-1 gap-2"
          onClick={onTryAgain}
          data-ocid="quiz.try-again-btn"
        >
          <RotateCcw className="w-4 h-4" /> Try Again
        </Button>
        <Button
          className="flex-1 gap-2 bg-primary hover:bg-primary/90 text-primary-foreground"
          onClick={onDone}
          data-ocid="quiz.done-btn"
        >
          Done <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
}

function HistoryTab({ stats }: { stats: QuizStats }) {
  if (stats.history.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center py-12 text-center"
        data-ocid="quiz.history-empty"
      >
        <Clock className="w-10 h-10 text-muted-foreground/30 mb-3" />
        <p className="text-sm text-muted-foreground">No quiz history yet.</p>
        <p className="text-xs text-muted-foreground/60 mt-1">
          Complete a quiz to see your history here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2" data-ocid="quiz.history-list">
      {stats.history
        .slice()
        .reverse()
        .slice(0, 30)
        .map((session, i) => {
          const accuracyColor =
            session.accuracy >= 80
              ? "text-emerald-400"
              : session.accuracy >= 50
                ? "text-yellow-400"
                : "text-destructive";
          // Use a stable key based on date+index (history entries have no uuid)
          const itemKey = `hist-${session.date}-${session.score}-${i}`;
          return (
            <motion.div
              key={itemKey}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="flex items-center justify-between gap-3 p-3 rounded-xl bg-card/60 border border-border/50 hover:border-primary/30 transition-smooth"
              data-ocid={`quiz.history-item.${i + 1}`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Brain className="w-4 h-4 text-primary/70" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground">
                    {session.score.toFixed(1)} / {session.total}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {session.date}
                  </p>
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className={cn("text-sm font-bold font-mono", accuracyColor)}>
                  {session.accuracy.toFixed(0)}%
                </p>
                {session.weakSubjects.length > 0 && (
                  <p className="text-[10px] text-muted-foreground/60 mt-0.5">
                    weak: {session.weakSubjects.slice(0, 2).join(", ")}
                  </p>
                )}
              </div>
            </motion.div>
          );
        })}
    </div>
  );
}

// ──────────────────────────── Main Quiz Component ─────────────────

type QuizTab = "quiz" | "history";
type QuizState = "idle" | "active" | "results";

function QuizContent() {
  const [username] = useState(() => {
    try {
      return localStorage.getItem("rps-vault-current-user") ?? "";
    } catch {
      return "";
    }
  });

  const [tab, setTab] = useState<QuizTab>("quiz");
  const [quizState, setQuizState] = useState<QuizState>("idle");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [stats, setStats] = useState<QuizStats>(() =>
    username
      ? loadQuizStats(username)
      : { totalAttempted: 0, correct: 0, wrong: 0, history: [], weakAreas: [] },
  );

  // Refresh stats on username change
  useEffect(() => {
    if (username) setStats(loadQuizStats(username));
  }, [username]);

  const startQuiz = useCallback(() => {
    const qs = generateQuestions();
    setQuestions(qs);
    setAnswers(new Array(qs.length).fill(null));
    setCurrentIdx(0);
    setQuizState("active");
  }, []);

  const handleAnswer = useCallback(
    (a: Answer) => {
      setAnswers((prev) => {
        const next = [...prev];
        next[currentIdx] = a;
        return next;
      });
    },
    [currentIdx],
  );

  const handleNext = useCallback(() => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((i) => i + 1);
    } else {
      setQuizState("results");
    }
  }, [currentIdx, questions.length]);

  const handlePrev = useCallback(() => {
    setCurrentIdx((i) => Math.max(0, i - 1));
  }, []);

  const handleFinish = useCallback(() => {
    if (!username) return;
    // Calculate session stats
    const totalAttempted = answers.filter((a) => a !== null).length;
    const correctPoints = answers.reduce((sum, a) => {
      if (a === "yes") return sum + 1;
      if (a === "partially") return sum + 0.5;
      return sum;
    }, 0);
    const wrongCount = answers.filter((a) => a === "no").length;
    const accuracy =
      totalAttempted > 0 ? (correctPoints / totalAttempted) * 100 : 0;

    // Weak subjects
    const subjectMap: Record<string, { c: number; t: number }> = {};
    questions.forEach((q, i) => {
      const a = answers[i];
      if (!subjectMap[q.subject]) subjectMap[q.subject] = { c: 0, t: 0 };
      subjectMap[q.subject].t++;
      if (a === "yes") subjectMap[q.subject].c += 1;
      else if (a === "partially") subjectMap[q.subject].c += 0.5;
    });
    const weakSubjects = Object.entries(subjectMap)
      .filter(([, v]) => v.t > 0 && v.c / v.t < 0.5)
      .map(([s]) => s);

    const session: QuizSession = {
      date: new Date().toLocaleString(),
      score: correctPoints,
      total: totalAttempted,
      accuracy,
      weakSubjects,
    };

    const newStats: QuizStats = {
      totalAttempted: stats.totalAttempted + totalAttempted,
      correct: stats.correct + correctPoints,
      wrong: stats.wrong + wrongCount,
      history: [...stats.history, session].slice(-100),
      weakAreas: weakSubjects,
    };

    setStats(newStats);
    saveQuizStats(username, newStats);
    setQuizState("results");
  }, [username, answers, questions, stats]);

  const handleTryAgain = useCallback(() => {
    startQuiz();
  }, [startQuiz]);

  const handleDone = useCallback(() => {
    setQuizState("idle");
  }, []);

  // Current question
  const currentQuestion = questions[currentIdx] ?? null;
  const currentAnswer = answers[currentIdx] ?? null;
  const canGoNext = currentAnswer !== null;
  const isLastQuestion = currentIdx === questions.length - 1;

  if (!username) return <NoUserBanner />;

  const overallAccuracy =
    stats.totalAttempted > 0 ? (stats.correct / stats.totalAttempted) * 100 : 0;

  return (
    <div className="space-y-4">
      <UserBanner username={username} />

      {/* Tabs */}
      <div
        className="flex gap-1 p-1 bg-muted/40 rounded-xl"
        data-ocid="quiz.tabs"
      >
        {(["quiz", "history"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            data-ocid={`quiz.tab-${t}`}
            className={cn(
              "flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-smooth capitalize",
              tab === t
                ? "bg-card text-foreground shadow-sm border border-border/60"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {t === "quiz" ? "📝 Quiz" : "🕒 History"}
          </button>
        ))}
      </div>

      {tab === "history" ? (
        <HistoryTab stats={stats} />
      ) : quizState === "idle" ? (
        /* Idle / start screen */
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          {/* Stats summary */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              {
                label: "Total Questions",
                value: stats.totalAttempted,
                icon: Brain,
              },
              {
                label: "Correct (all-time)",
                value: Math.floor(stats.correct),
                icon: CheckCircle2,
              },
              { label: "Wrong (all-time)", value: stats.wrong, icon: XCircle },
              {
                label: "Overall Accuracy",
                value: `${overallAccuracy.toFixed(0)}%`,
                icon: TrendingUp,
              },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} className="card-glass rounded-xl p-4">
                <Icon className="w-4 h-4 text-primary mb-2" />
                <p className="text-xl font-bold font-display text-foreground">
                  {value}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
              </div>
            ))}
          </div>

          {/* Weak areas */}
          {stats.weakAreas.length > 0 && (
            <div className="card-glass rounded-xl p-4">
              <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-yellow-400" />
                Recent weak areas
              </p>
              <div className="flex flex-wrap gap-2">
                {stats.weakAreas.map((a) => (
                  <Badge
                    key={a}
                    variant="outline"
                    className="border-yellow-500/30 text-yellow-400 text-xs"
                  >
                    {a}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Start button */}
          <div className="flex justify-center pt-2">
            <Button
              size="lg"
              onClick={startQuiz}
              data-ocid="quiz.start-btn"
              className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-8"
            >
              <Brain className="w-5 h-5" />
              Start Memory Booster
            </Button>
          </div>
        </motion.div>
      ) : quizState === "results" ? (
        <ResultsPanel
          questions={questions}
          answers={answers}
          onTryAgain={handleTryAgain}
          onDone={handleDone}
        />
      ) : (
        /* Active quiz */
        <div className="space-y-4">
          {currentQuestion && (
            <QuizQuestion
              question={currentQuestion}
              index={currentIdx}
              total={questions.length}
              answer={currentAnswer}
              onAnswer={handleAnswer}
            />
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={handlePrev}
              disabled={currentIdx === 0}
              data-ocid="quiz.prev-btn"
              className="w-24"
            >
              ← Back
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setQuizState("idle")}
              data-ocid="quiz.exit-btn"
              className="text-muted-foreground text-xs"
            >
              Exit
            </Button>

            <Button
              size="sm"
              onClick={isLastQuestion ? handleFinish : handleNext}
              disabled={!canGoNext}
              data-ocid={isLastQuestion ? "quiz.submit-btn" : "quiz.next-btn"}
              className="w-24 bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {isLastQuestion ? "Finish ✓" : "Next →"}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

// ──────────────────────────── Page export ─────────────────────────

export default function QuizPage() {
  const overallStats = useMemo(() => {
    try {
      const username = localStorage.getItem("rps-vault-current-user") ?? "";
      if (!username) return null;
      return loadQuizStats(username);
    } catch {
      return null;
    }
  }, []);

  return (
    <SectionErrorBoundary>
      <div className="p-4 md:p-6 max-w-2xl mx-auto space-y-2">
        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mb-2"
        >
          <div className="flex items-center gap-3 mb-1">
            <div
              className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center"
              style={{ boxShadow: "0 0 16px oklch(var(--primary)/0.18)" }}
            >
              <Brain className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-foreground">
                Memory Booster
              </h1>
              <p className="text-xs text-muted-foreground">
                Self-assessment quiz · tracks accuracy & weak areas
              </p>
            </div>
          </div>
          {overallStats && overallStats.totalAttempted > 0 && (
            <div className="flex items-center gap-2 mt-2">
              <TrendingUp className="w-3.5 h-3.5 text-primary" />
              <span className="text-xs text-muted-foreground">
                All-time: {overallStats.totalAttempted} questions ·{" "}
                {(
                  (overallStats.correct / overallStats.totalAttempted) *
                  100
                ).toFixed(0)}
                % accuracy
              </span>
            </div>
          )}
        </motion.div>

        <SectionErrorBoundary>
          <QuizContent />
        </SectionErrorBoundary>
      </div>
    </SectionErrorBoundary>
  );
}
