import { h as createLucideIcon, r as reactExports, j as jsxRuntimeExports, s as SectionErrorBoundary, m as motion, d as cn, aD as TriangleAlert, i as Badge, B as Button, l as Link, aE as User, V as RotateCcw, ax as ChevronRight, A as AnimatePresence } from "./index-DejwtqRQ.js";
import { B as Brain } from "./brain-ig2qfGCQ.js";
import { T as TrendingUp } from "./trending-up-jCIlnun7.js";
import { C as CircleCheck } from "./circle-check-Dn4-vAJG.js";
import { C as Clock } from "./clock-BLJTdzBc.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
];
const CircleX = createLucideIcon("circle-x", __iconNode);
const SUBJECTS = [
  "Physics",
  "Chemistry",
  "Biology",
  "Maths",
  "History",
  "Geography",
  "English",
  "Economics"
];
const CATEGORIES = [
  "Formulas",
  "Dates/Events",
  "Definitions",
  "Concepts",
  "Processes"
];
const QUESTION_TEMPLATES = {
  Formulas: [
    "Can you recall the key formula for this topic?",
    "Do you remember all variables in this formula?",
    "Could you derive this formula from first principles?"
  ],
  "Dates/Events": [
    "Do you remember the exact date/year of this event?",
    "Can you place this event in correct historical order?",
    "Could you describe what led to this event?"
  ],
  Definitions: [
    "Can you define this term in your own words?",
    "Do you understand the full scope of this definition?",
    "Could you give a real-world example of this concept?"
  ],
  Concepts: [
    "Do you fully understand this concept?",
    "Can you explain this concept to someone else?",
    "Could you apply this concept to a new problem?"
  ],
  Processes: [
    "Can you list all steps of this process in order?",
    "Do you understand why each step is necessary?",
    "Could you predict the outcome if a step was skipped?"
  ]
};
function generateQuestions() {
  const questions = [];
  const usedSubjects = [...SUBJECTS].sort(() => Math.random() - 0.5).slice(0, 5);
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
function getUserKey(username) {
  return `rps-vault-user-${username}`;
}
function loadQuizStats(username) {
  try {
    const raw = localStorage.getItem(getUserKey(username));
    if (!raw)
      return {
        totalAttempted: 0,
        correct: 0,
        wrong: 0,
        history: [],
        weakAreas: []
      };
    const parsed = JSON.parse(raw);
    const qs = parsed.quizStats;
    return qs ?? {
      totalAttempted: 0,
      correct: 0,
      wrong: 0,
      history: [],
      weakAreas: []
    };
  } catch {
    return {
      totalAttempted: 0,
      correct: 0,
      wrong: 0,
      history: [],
      weakAreas: []
    };
  }
}
function saveQuizStats(username, stats) {
  try {
    const key = getUserKey(username);
    const existing = localStorage.getItem(key);
    const parsed = existing ? JSON.parse(existing) : {};
    parsed.quizStats = stats;
    localStorage.setItem(key, JSON.stringify(parsed));
  } catch {
  }
}
function UserBanner({ username }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-3 px-4 py-2.5 rounded-xl bg-primary/10 border border-primary/20 mb-4",
      "data-ocid": "quiz.user-banner",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-3.5 h-3.5 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-medium text-foreground", children: [
          "Tracking as",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-semibold", children: username })
        ] })
      ]
    }
  );
}
function NoUserBanner() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: -8 },
      animate: { opacity: 1, y: 0 },
      className: "flex flex-col items-center justify-center py-12 text-center",
      "data-ocid": "quiz.no-user-state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-destructive/10 border border-destructive/20 flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-8 h-8 text-destructive" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-bold text-foreground mb-2", children: "Profile Not Set Up" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-6 max-w-xs", children: "Set up your user profile first to track quiz results and XP." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/vault", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { "data-ocid": "quiz.setup-profile-btn", className: "gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-4 h-4" }),
          " Set Up Profile"
        ] }) })
      ]
    }
  );
}
function AnswerButton({
  label,
  value,
  selected,
  colorClass,
  onClick
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      onClick,
      "data-ocid": `quiz.answer-${value}`,
      className: cn(
        "flex-1 py-3 px-4 rounded-xl border-2 font-semibold text-sm transition-smooth",
        selected ? cn(colorClass, "scale-105 shadow-md") : "border-border/60 bg-card/50 text-muted-foreground hover:border-primary/40 hover:text-foreground"
      ),
      children: label
    }
  );
}
function QuizQuestion({
  question,
  index,
  total,
  answer,
  onAnswer
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, x: 30 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: -30 },
      transition: { duration: 0.25 },
      className: "card-glass rounded-2xl p-6 space-y-5",
      "data-ocid": "quiz.question-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "outline",
                className: "text-[11px] font-mono border-primary/30 text-primary/80",
                children: [
                  index + 1,
                  " / ",
                  total
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-[11px]", children: question.subject }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-[11px] hidden sm:flex", children: question.category })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1", children: Array.from({ length: total }).map((_, dotIdx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: cn(
                "w-1.5 h-1.5 rounded-full transition-smooth",
                dotIdx < index ? "bg-primary" : dotIdx === index ? "bg-primary/60 scale-125" : "bg-muted-foreground/20"
              )
            },
            `dot-${dotIdx}`
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Brain, { className: "w-5 h-5 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mb-1 font-mono uppercase tracking-wide", children: [
              question.subject,
              " · ",
              question.category
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-medium text-foreground leading-snug", children: question.text })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            AnswerButton,
            {
              label: "✓ Yes",
              value: "yes",
              selected: answer === "yes",
              colorClass: "border-emerald-500/60 bg-emerald-500/10 text-emerald-400",
              onClick: () => onAnswer("yes")
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            AnswerButton,
            {
              label: "◑ Partially",
              value: "partially",
              selected: answer === "partially",
              colorClass: "border-yellow-500/60 bg-yellow-500/10 text-yellow-400",
              onClick: () => onAnswer("partially")
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            AnswerButton,
            {
              label: "✗ No",
              value: "no",
              selected: answer === "no",
              colorClass: "border-destructive/60 bg-destructive/10 text-destructive",
              onClick: () => onAnswer("no")
            }
          )
        ] })
      ]
    },
    question.id
  ) });
}
function ResultsPanel({
  questions,
  answers,
  onTryAgain,
  onDone
}) {
  const totalAttempted = answers.filter((a) => a !== null).length;
  const correctPoints = answers.reduce((sum, a) => {
    if (a === "yes") return sum + 1;
    if (a === "partially") return sum + 0.5;
    return sum;
  }, 0);
  const wrongCount = answers.filter((a) => a === "no").length;
  const accuracy = totalAttempted > 0 ? correctPoints / totalAttempted * 100 : 0;
  const subjectScores = {};
  questions.forEach((q, i) => {
    const a = answers[i];
    if (!subjectScores[q.subject])
      subjectScores[q.subject] = { correct: 0, total: 0 };
    subjectScores[q.subject].total++;
    if (a === "yes") subjectScores[q.subject].correct += 1;
    else if (a === "partially") subjectScores[q.subject].correct += 0.5;
  });
  const weakAreas = Object.entries(subjectScores).filter(([, v]) => v.total > 0 && v.correct / v.total < 0.5).map(([s]) => s);
  const accuracyColor = accuracy >= 80 ? "text-emerald-400" : accuracy >= 50 ? "text-yellow-400" : "text-destructive";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.95 },
      animate: { opacity: 1, scale: 1 },
      transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
      className: "space-y-5",
      "data-ocid": "quiz.results-panel",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-glass rounded-2xl p-6 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wider mb-1", children: "Overall Accuracy" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "p",
            {
              className: cn("text-6xl font-display font-bold mb-1", accuracyColor),
              children: [
                accuracy.toFixed(0),
                "%"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
            totalAttempted,
            " questions attempted"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-glass rounded-xl p-4 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-5 h-5 text-emerald-400 mx-auto mb-1.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold font-display text-foreground", children: Math.floor(correctPoints) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Correct" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-glass rounded-xl p-4 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-5 h-5 mx-auto mb-1.5 rounded-full border-2 border-yellow-400/60 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-yellow-400 text-[10px] font-bold", children: "½" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold font-display text-foreground", children: answers.filter((a) => a === "partially").length }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Partial" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-glass rounded-xl p-4 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-5 h-5 text-destructive mx-auto mb-1.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold font-display text-foreground", children: wrongCount }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Wrong" })
          ] })
        ] }),
        weakAreas.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-glass rounded-xl p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-4 h-4 text-yellow-400" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Needs More Work" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2 mb-3", children: weakAreas.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: "border-yellow-500/30 text-yellow-400 text-xs",
              children: s
            },
            s
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            "💡 Focus more on",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: weakAreas.join(", ") }),
            " ",
            "to boost your accuracy."
          ] })
        ] }),
        weakAreas.length === 0 && accuracy >= 80 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card-glass rounded-xl p-4 border-emerald-500/20 bg-emerald-500/5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-emerald-400 font-medium text-center", children: "🎉 Excellent! You're well prepared in all areas." }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              className: "flex-1 gap-2",
              onClick: onTryAgain,
              "data-ocid": "quiz.try-again-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "w-4 h-4" }),
                " Try Again"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              className: "flex-1 gap-2 bg-primary hover:bg-primary/90 text-primary-foreground",
              onClick: onDone,
              "data-ocid": "quiz.done-btn",
              children: [
                "Done ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
              ]
            }
          )
        ] })
      ]
    }
  );
}
function HistoryTab({ stats }) {
  if (stats.history.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-12 text-center",
        "data-ocid": "quiz.history-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-10 h-10 text-muted-foreground/30 mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No quiz history yet." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground/60 mt-1", children: "Complete a quiz to see your history here." })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", "data-ocid": "quiz.history-list", children: stats.history.slice().reverse().slice(0, 30).map((session, i) => {
    const accuracyColor = session.accuracy >= 80 ? "text-emerald-400" : session.accuracy >= 50 ? "text-yellow-400" : "text-destructive";
    const itemKey = `hist-${session.date}-${session.score}-${i}`;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: i * 0.04 },
        className: "flex items-center justify-between gap-3 p-3 rounded-xl bg-card/60 border border-border/50 hover:border-primary/30 transition-smooth",
        "data-ocid": `quiz.history-item.${i + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Brain, { className: "w-4 h-4 text-primary/70" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-foreground", children: [
                session.score.toFixed(1),
                " / ",
                session.total
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: session.date })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: cn("text-sm font-bold font-mono", accuracyColor), children: [
              session.accuracy.toFixed(0),
              "%"
            ] }),
            session.weakSubjects.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground/60 mt-0.5", children: [
              "weak: ",
              session.weakSubjects.slice(0, 2).join(", ")
            ] })
          ] })
        ]
      },
      itemKey
    );
  }) });
}
function QuizContent() {
  const [username] = reactExports.useState(() => {
    try {
      return localStorage.getItem("rps-vault-current-user") ?? "";
    } catch {
      return "";
    }
  });
  const [tab, setTab] = reactExports.useState("quiz");
  const [quizState, setQuizState] = reactExports.useState("idle");
  const [questions, setQuestions] = reactExports.useState([]);
  const [currentIdx, setCurrentIdx] = reactExports.useState(0);
  const [answers, setAnswers] = reactExports.useState([]);
  const [stats, setStats] = reactExports.useState(
    () => username ? loadQuizStats(username) : { totalAttempted: 0, correct: 0, wrong: 0, history: [], weakAreas: [] }
  );
  reactExports.useEffect(() => {
    if (username) setStats(loadQuizStats(username));
  }, [username]);
  const startQuiz = reactExports.useCallback(() => {
    const qs = generateQuestions();
    setQuestions(qs);
    setAnswers(new Array(qs.length).fill(null));
    setCurrentIdx(0);
    setQuizState("active");
  }, []);
  const handleAnswer = reactExports.useCallback(
    (a) => {
      setAnswers((prev) => {
        const next = [...prev];
        next[currentIdx] = a;
        return next;
      });
    },
    [currentIdx]
  );
  const handleNext = reactExports.useCallback(() => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((i) => i + 1);
    } else {
      setQuizState("results");
    }
  }, [currentIdx, questions.length]);
  const handlePrev = reactExports.useCallback(() => {
    setCurrentIdx((i) => Math.max(0, i - 1));
  }, []);
  const handleFinish = reactExports.useCallback(() => {
    if (!username) return;
    const totalAttempted = answers.filter((a) => a !== null).length;
    const correctPoints = answers.reduce((sum, a) => {
      if (a === "yes") return sum + 1;
      if (a === "partially") return sum + 0.5;
      return sum;
    }, 0);
    const wrongCount = answers.filter((a) => a === "no").length;
    const accuracy = totalAttempted > 0 ? correctPoints / totalAttempted * 100 : 0;
    const subjectMap = {};
    questions.forEach((q, i) => {
      const a = answers[i];
      if (!subjectMap[q.subject]) subjectMap[q.subject] = { c: 0, t: 0 };
      subjectMap[q.subject].t++;
      if (a === "yes") subjectMap[q.subject].c += 1;
      else if (a === "partially") subjectMap[q.subject].c += 0.5;
    });
    const weakSubjects = Object.entries(subjectMap).filter(([, v]) => v.t > 0 && v.c / v.t < 0.5).map(([s]) => s);
    const session = {
      date: (/* @__PURE__ */ new Date()).toLocaleString(),
      score: correctPoints,
      total: totalAttempted,
      accuracy,
      weakSubjects
    };
    const newStats = {
      totalAttempted: stats.totalAttempted + totalAttempted,
      correct: stats.correct + correctPoints,
      wrong: stats.wrong + wrongCount,
      history: [...stats.history, session].slice(-100),
      weakAreas: weakSubjects
    };
    setStats(newStats);
    saveQuizStats(username, newStats);
    setQuizState("results");
  }, [username, answers, questions, stats]);
  const handleTryAgain = reactExports.useCallback(() => {
    startQuiz();
  }, [startQuiz]);
  const handleDone = reactExports.useCallback(() => {
    setQuizState("idle");
  }, []);
  const currentQuestion = questions[currentIdx] ?? null;
  const currentAnswer = answers[currentIdx] ?? null;
  const canGoNext = currentAnswer !== null;
  const isLastQuestion = currentIdx === questions.length - 1;
  if (!username) return /* @__PURE__ */ jsxRuntimeExports.jsx(NoUserBanner, {});
  const overallAccuracy = stats.totalAttempted > 0 ? stats.correct / stats.totalAttempted * 100 : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(UserBanner, { username }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex gap-1 p-1 bg-muted/40 rounded-xl",
        "data-ocid": "quiz.tabs",
        children: ["quiz", "history"].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setTab(t),
            "data-ocid": `quiz.tab-${t}`,
            className: cn(
              "flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-smooth capitalize",
              tab === t ? "bg-card text-foreground shadow-sm border border-border/60" : "text-muted-foreground hover:text-foreground"
            ),
            children: t === "quiz" ? "📝 Quiz" : "🕒 History"
          },
          t
        ))
      }
    ),
    tab === "history" ? /* @__PURE__ */ jsxRuntimeExports.jsx(HistoryTab, { stats }) : quizState === "idle" ? (
      /* Idle / start screen */
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          className: "space-y-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: [
              {
                label: "Total Questions",
                value: stats.totalAttempted,
                icon: Brain
              },
              {
                label: "Correct (all-time)",
                value: Math.floor(stats.correct),
                icon: CircleCheck
              },
              { label: "Wrong (all-time)", value: stats.wrong, icon: CircleX },
              {
                label: "Overall Accuracy",
                value: `${overallAccuracy.toFixed(0)}%`,
                icon: TrendingUp
              }
            ].map(({ label, value, icon: Icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-glass rounded-xl p-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 text-primary mb-2" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold font-display text-foreground", children: value }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: label })
            ] }, label)) }),
            stats.weakAreas.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-glass rounded-xl p-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mb-2 flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-3.5 h-3.5 text-yellow-400" }),
                "Recent weak areas"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: stats.weakAreas.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "outline",
                  className: "border-yellow-500/30 text-yellow-400 text-xs",
                  children: a
                },
                a
              )) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center pt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "lg",
                onClick: startQuiz,
                "data-ocid": "quiz.start-btn",
                className: "gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-8",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Brain, { className: "w-5 h-5" }),
                  "Start Memory Booster"
                ]
              }
            ) })
          ]
        }
      )
    ) : quizState === "results" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      ResultsPanel,
      {
        questions,
        answers,
        onTryAgain: handleTryAgain,
        onDone: handleDone
      }
    ) : (
      /* Active quiz */
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        currentQuestion && /* @__PURE__ */ jsxRuntimeExports.jsx(
          QuizQuestion,
          {
            question: currentQuestion,
            index: currentIdx,
            total: questions.length,
            answer: currentAnswer,
            onAnswer: handleAnswer
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: handlePrev,
              disabled: currentIdx === 0,
              "data-ocid": "quiz.prev-btn",
              className: "w-24",
              children: "← Back"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: () => setQuizState("idle"),
              "data-ocid": "quiz.exit-btn",
              className: "text-muted-foreground text-xs",
              children: "Exit"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "sm",
              onClick: isLastQuestion ? handleFinish : handleNext,
              disabled: !canGoNext,
              "data-ocid": isLastQuestion ? "quiz.submit-btn" : "quiz.next-btn",
              className: "w-24 bg-primary hover:bg-primary/90 text-primary-foreground",
              children: isLastQuestion ? "Finish ✓" : "Next →"
            }
          )
        ] })
      ] })
    )
  ] });
}
function QuizPage() {
  const overallStats = reactExports.useMemo(() => {
    try {
      const username = localStorage.getItem("rps-vault-current-user") ?? "";
      if (!username) return null;
      return loadQuizStats(username);
    } catch {
      return null;
    }
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(SectionErrorBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 md:p-6 max-w-2xl mx-auto space-y-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -10 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.35 },
        className: "mb-2",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-9 h-9 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center",
                style: { boxShadow: "0 0 16px oklch(var(--primary)/0.18)" },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Brain, { className: "w-5 h-5 text-primary" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl font-bold text-foreground", children: "Memory Booster" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Self-assessment quiz · tracks accuracy & weak areas" })
            ] })
          ] }),
          overallStats && overallStats.totalAttempted > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-3.5 h-3.5 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
              "All-time: ",
              overallStats.totalAttempted,
              " questions ·",
              " ",
              (overallStats.correct / overallStats.totalAttempted * 100).toFixed(0),
              "% accuracy"
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionErrorBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(QuizContent, {}) })
  ] }) });
}
export {
  QuizPage as default
};
