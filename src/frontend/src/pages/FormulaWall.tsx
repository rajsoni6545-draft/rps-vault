import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ChevronDown, Edit2, Plus, Trash2, X } from "lucide-react";
import { useCallback, useEffect, useReducer, useRef, useState } from "react";

// ── Types ─────────────────────────────────────────────────────────────────────

interface Preset {
  id: string;
  title: string;
  formula: string;
  icon: string;
}

interface Chapter {
  id: string;
  label: string;
  presets: Preset[];
}

interface Subject {
  id: "math" | "physics";
  label: string;
  emoji: string;
  defaultIcon: string;
  chapters: Chapter[];
}

interface CustomFormula {
  id: string;
  subject: "math" | "physics";
  chapter: string; // chapter id
  title: string;
  formula: string;
  icon: string;
}

interface FormState {
  open: boolean;
  editId: string | null;
  subject: "math" | "physics";
  chapter: string;
  title: string;
  formula: string;
  icon: string;
  error: string;
}

type FormAction =
  | { type: "open"; defaults?: Partial<FormState> }
  | { type: "edit"; formula: CustomFormula }
  | { type: "close" }
  | { type: "set"; field: keyof FormState; value: string }
  | { type: "error"; msg: string };

const STORAGE_KEY = "rps_formulas";

// ── Preset data ───────────────────────────────────────────────────────────────

const SUBJECTS: Subject[] = [
  {
    id: "math",
    label: "📘 Mathematics (Class 9)",
    emoji: "📘",
    defaultIcon: "📐",
    chapters: [
      {
        id: "number-systems",
        label: "Number Systems",
        presets: [
          {
            id: "ns1",
            title: "Difference of Squares",
            formula: "a² − b² = (a+b)(a−b)",
            icon: "📐",
          },
          {
            id: "ns2",
            title: "Product of Square Roots",
            formula: "√a × √b = √(ab)",
            icon: "📐",
          },
        ],
      },
      {
        id: "polynomials",
        label: "Polynomials",
        presets: [
          {
            id: "poly1",
            title: "Remainder Theorem",
            formula: "Remainder = p(a) when divided by (x−a)",
            icon: "📐",
          },
          {
            id: "poly2",
            title: "Factor Theorem",
            formula: "(x−a) is a factor ⟺ p(a) = 0",
            icon: "📐",
          },
        ],
      },
      {
        id: "coordinate-geometry",
        label: "Coordinate Geometry",
        presets: [
          {
            id: "cg1",
            title: "Distance Formula",
            formula: "d = √((x₂−x₁)² + (y₂−y₁)²)",
            icon: "📐",
          },
        ],
      },
      {
        id: "linear-equations",
        label: "Linear Equations",
        presets: [
          {
            id: "le1",
            title: "Standard Form",
            formula: "ax + b = 0",
            icon: "📐",
          },
          { id: "le2", title: "Solution", formula: "x = −b/a", icon: "📐" },
        ],
      },
      {
        id: "lines-angles",
        label: "Lines and Angles",
        presets: [
          {
            id: "la1",
            title: "Angle Sum of Triangle",
            formula: "∠A + ∠B + ∠C = 180°",
            icon: "📐",
          },
        ],
      },
      {
        id: "triangles",
        label: "Triangles",
        presets: [
          {
            id: "tri1",
            title: "Pythagoras Theorem",
            formula: "a² + b² = c²",
            icon: "📐",
          },
        ],
      },
      {
        id: "quadrilaterals",
        label: "Quadrilaterals",
        presets: [
          {
            id: "quad1",
            title: "Sum of Angles",
            formula: "Sum of interior angles = 360°",
            icon: "📐",
          },
        ],
      },
      {
        id: "circles",
        label: "Circles",
        presets: [
          {
            id: "circ1",
            title: "Area of Circle",
            formula: "Area = πr²",
            icon: "📐",
          },
          {
            id: "circ2",
            title: "Circumference",
            formula: "C = 2πr",
            icon: "📐",
          },
        ],
      },
      {
        id: "areas",
        label: "Areas",
        presets: [
          {
            id: "ar1",
            title: "Area of Trapezium",
            formula: "A = ½(a+b)h",
            icon: "📐",
          },
        ],
      },
      {
        id: "surface-volumes",
        label: "Surface Areas & Volumes",
        presets: [
          {
            id: "sv1",
            title: "Surface Area of Cube",
            formula: "SA = 6a²",
            icon: "📐",
          },
          {
            id: "sv2",
            title: "Surface Area of Cuboid",
            formula: "SA = 2(lb + bh + hl)",
            icon: "📐",
          },
        ],
      },
      {
        id: "statistics",
        label: "Statistics",
        presets: [
          { id: "stat1", title: "Mean", formula: "Mean = ΣX / n", icon: "📐" },
          {
            id: "stat2",
            title: "Median & Mode",
            formula: "Middle value (Median), Most frequent (Mode)",
            icon: "📐",
          },
        ],
      },
      {
        id: "probability",
        label: "Probability",
        presets: [
          {
            id: "prob1",
            title: "Probability of Event",
            formula: "P(E) = n(E) / n(S)",
            icon: "📐",
          },
        ],
      },
    ],
  },
  {
    id: "physics",
    label: "⚛️ Physics (Class 9)",
    emoji: "⚛️",
    defaultIcon: "⚡",
    chapters: [
      {
        id: "motion",
        label: "Motion",
        presets: [
          {
            id: "mot1",
            title: "First Equation of Motion",
            formula: "v = u + at",
            icon: "⚡",
          },
          {
            id: "mot2",
            title: "Second Equation of Motion",
            formula: "s = ut + ½at²",
            icon: "⚡",
          },
          {
            id: "mot3",
            title: "Third Equation of Motion",
            formula: "v² = u² + 2as",
            icon: "⚡",
          },
        ],
      },
      {
        id: "force-laws",
        label: "Force & Laws of Motion",
        presets: [
          {
            id: "fl1",
            title: "Newton's Second Law",
            formula: "F = ma",
            icon: "⚡",
          },
          {
            id: "fl2",
            title: "Impulse Form",
            formula: "F = m(v−u)/t",
            icon: "⚡",
          },
        ],
      },
      {
        id: "gravitation",
        label: "Gravitation",
        presets: [
          {
            id: "grav1",
            title: "Law of Gravitation",
            formula: "F = Gm₁m₂/r²",
            icon: "⚡",
          },
          {
            id: "grav2",
            title: "Acceleration due to Gravity",
            formula: "g = GM/R²",
            icon: "⚡",
          },
        ],
      },
      {
        id: "work-energy",
        label: "Work & Energy",
        presets: [
          { id: "we1", title: "Work Done", formula: "W = Fs·cosθ", icon: "⚡" },
          {
            id: "we2",
            title: "Kinetic Energy",
            formula: "KE = ½mv²",
            icon: "⚡",
          },
          {
            id: "we3",
            title: "Potential Energy",
            formula: "PE = mgh",
            icon: "⚡",
          },
        ],
      },
      {
        id: "sound",
        label: "Sound",
        presets: [
          { id: "snd1", title: "Wave Equation", formula: "v = fλ", icon: "⚡" },
          {
            id: "snd2",
            title: "Speed of Sound",
            formula: "v ≈ 343 m/s (in air)",
            icon: "⚡",
          },
        ],
      },
      {
        id: "pressure",
        label: "Pressure",
        presets: [
          {
            id: "prs1",
            title: "Pressure Formula",
            formula: "P = F/A",
            icon: "⚡",
          },
        ],
      },
      {
        id: "archimedes",
        label: "Archimedes Principle",
        presets: [
          {
            id: "arc1",
            title: "Buoyant Force",
            formula: "F_b = ρVg",
            icon: "⚡",
          },
        ],
      },
      {
        id: "floatation",
        label: "Floatation",
        presets: [
          {
            id: "flt1",
            title: "Condition for Floating",
            formula: "ρ_object ≤ ρ_fluid",
            icon: "⚡",
          },
        ],
      },
      {
        id: "temperature",
        label: "Temperature",
        presets: [
          {
            id: "tmp1",
            title: "Celsius to Fahrenheit",
            formula: "°C = (°F − 32) × 5/9",
            icon: "⚡",
          },
        ],
      },
      {
        id: "heat",
        label: "Heat",
        presets: [
          { id: "ht1", title: "Heat Energy", formula: "Q = mcΔT", icon: "⚡" },
        ],
      },
      {
        id: "light",
        label: "Light",
        presets: [
          {
            id: "lgt1",
            title: "Mirror/Lens Formula",
            formula: "1/f = 1/v + 1/u",
            icon: "⚡",
          },
        ],
      },
      {
        id: "electricity",
        label: "Electricity",
        presets: [
          { id: "elc1", title: "Ohm's Law", formula: "V = IR", icon: "⚡" },
          {
            id: "elc2",
            title: "Electric Power",
            formula: "P = VI = I²R = V²/R",
            icon: "⚡",
          },
        ],
      },
    ],
  },
];

// ── localStorage helpers ──────────────────────────────────────────────────────

function loadCustom(): CustomFormula[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as CustomFormula[]) : [];
  } catch {
    return [];
  }
}

function saveCustom(formulas: CustomFormula[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(formulas));
  } catch {
    /* ignore storage errors */
  }
}

// ── Form reducer ─────────────────────────────────────────────────────────────

const BLANK_FORM: FormState = {
  open: false,
  editId: null,
  subject: "math",
  chapter: "number-systems",
  title: "",
  formula: "",
  icon: "",
  error: "",
};

function formReducer(state: FormState, action: FormAction): FormState {
  switch (action.type) {
    case "open":
      return { ...BLANK_FORM, open: true, ...action.defaults, error: "" };
    case "edit":
      return {
        open: true,
        editId: action.formula.id,
        subject: action.formula.subject,
        chapter: action.formula.chapter,
        title: action.formula.title,
        formula: action.formula.formula,
        icon: action.formula.icon,
        error: "",
      };
    case "close":
      return BLANK_FORM;
    case "set":
      return { ...state, [action.field]: action.value, error: "" };
    case "error":
      return { ...state, error: action.msg };
    default:
      return state;
  }
}

// ── FormulaCard ───────────────────────────────────────────────────────────────

function FormulaCard({
  icon,
  title,
  formula,
  custom,
  onEdit,
  onDelete,
}: {
  icon: string;
  title: string;
  formula: string;
  custom?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
}) {
  return (
    <div
      data-ocid="formula.card"
      className={cn(
        "group flex items-start gap-3 px-4 py-3 rounded-lg border transition-colors duration-200",
        custom
          ? "border-primary/25 bg-primary/5 hover:bg-primary/8"
          : "border-border bg-card hover:bg-muted/40",
      )}
    >
      <span className="text-xl shrink-0 select-none mt-0.5">
        {icon || "📐"}
      </span>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-0.5">
          {title}
        </p>
        <p className="text-sm font-mono text-foreground break-words leading-relaxed">
          {formula}
        </p>
        {custom && (
          <span className="inline-block mt-1 text-[10px] text-primary/60 font-medium uppercase tracking-wider">
            Custom
          </span>
        )}
      </div>
      {custom && (
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150 shrink-0">
          <button
            type="button"
            aria-label="Edit formula"
            data-ocid="formula.edit_button"
            onClick={onEdit}
            className="w-7 h-7 flex items-center justify-center rounded hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors"
          >
            <Edit2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            aria-label="Delete formula"
            data-ocid="formula.delete_button"
            onClick={onDelete}
            className="w-7 h-7 flex items-center justify-center rounded hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}

// ── ChapterAccordion ──────────────────────────────────────────────────────────

function ChapterAccordion({
  chapter,
  customFormulas,
  defaultIcon,
  subjectId,
  onEdit,
  onDelete,
  onAddToChapter,
}: {
  chapter: Chapter;
  customFormulas: CustomFormula[];
  defaultIcon: string;
  subjectId: "math" | "physics";
  onEdit: (f: CustomFormula) => void;
  onDelete: (id: string) => void;
  onAddToChapter: (subject: "math" | "physics", chapterId: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const customs = customFormulas.filter(
    (f) => f.chapter === chapter.id && f.subject === subjectId,
  );
  const totalCount = chapter.presets.length + customs.length;

  return (
    <div className="border border-border rounded-xl overflow-hidden">
      {/* Chapter header */}
      <button
        type="button"
        data-ocid={`formula.chapter.${chapter.id}`}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className={cn(
          "w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors duration-200",
          open ? "bg-muted/60" : "bg-card hover:bg-muted/30",
        )}
      >
        <span className="text-base select-none">{defaultIcon}</span>
        <span className="flex-1 text-left text-foreground">
          {chapter.label}
        </span>
        <span className="text-[10px] font-mono text-muted-foreground/60 tabular-nums">
          {totalCount} formula{totalCount !== 1 ? "s" : ""}
        </span>
        <ChevronDown
          className={cn(
            "w-4 h-4 text-muted-foreground transition-transform duration-200",
            open && "rotate-180",
          )}
        />
      </button>

      {/* Collapsed content */}
      {open && (
        <div className="border-t border-border bg-background/50 divide-y divide-border/40">
          <div className="p-3 space-y-2">
            {chapter.presets.map((p) => (
              <FormulaCard
                key={p.id}
                icon={p.icon}
                title={p.title}
                formula={p.formula}
              />
            ))}
            {customs.map((c) => (
              <FormulaCard
                key={c.id}
                icon={c.icon || defaultIcon}
                title={c.title}
                formula={c.formula}
                custom
                onEdit={() => onEdit(c)}
                onDelete={() => onDelete(c.id)}
              />
            ))}
          </div>
          {/* Add formula shortcut inside chapter */}
          <div className="px-3 pb-3">
            <button
              type="button"
              data-ocid={`formula.chapter-add.${chapter.id}`}
              onClick={() => onAddToChapter(subjectId, chapter.id)}
              className="w-full flex items-center justify-center gap-2 py-2 rounded-lg border border-dashed border-primary/30 text-xs text-primary/70 hover:bg-primary/5 hover:border-primary/50 transition-colors duration-200"
            >
              <Plus className="w-3.5 h-3.5" />
              Add formula to this chapter
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Subject Section ───────────────────────────────────────────────────────────

function SubjectSection({
  subject,
  customFormulas,
  onEdit,
  onDelete,
  onAddToChapter,
}: {
  subject: Subject;
  customFormulas: CustomFormula[];
  onEdit: (f: CustomFormula) => void;
  onDelete: (id: string) => void;
  onAddToChapter: (subject: "math" | "physics", chapterId: string) => void;
}) {
  const [open, setOpen] = useState(true);

  const subjectCustoms = customFormulas.filter((f) => f.subject === subject.id);
  const totalFormulas =
    subject.chapters.reduce((s, c) => s + c.presets.length, 0) +
    subjectCustoms.length;

  return (
    <div className="rounded-2xl border border-border overflow-hidden">
      {/* Subject header */}
      <button
        type="button"
        data-ocid={`formula.subject.${subject.id}`}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="w-full flex items-center gap-3 px-5 py-4 bg-card hover:bg-muted/30 transition-colors duration-200"
      >
        <span className="text-2xl select-none">{subject.emoji}</span>
        <div className="flex-1 text-left">
          <p className="text-base font-semibold text-foreground">
            {subject.label}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            {subject.chapters.length} chapters · {totalFormulas} formulas
          </p>
        </div>
        <ChevronDown
          className={cn(
            "w-5 h-5 text-muted-foreground transition-transform duration-200",
            open && "rotate-180",
          )}
        />
      </button>

      {/* Chapter list */}
      {open && (
        <div className="border-t border-border bg-background/30 p-3 space-y-2">
          {subject.chapters.map((ch) => (
            <ChapterAccordion
              key={ch.id}
              chapter={ch}
              customFormulas={customFormulas}
              defaultIcon={subject.defaultIcon}
              subjectId={subject.id}
              onEdit={onEdit}
              onDelete={onDelete}
              onAddToChapter={onAddToChapter}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ── AddFormulaModal ───────────────────────────────────────────────────────────

function AddFormulaModal({
  form,
  dispatch,
  onSave,
}: {
  form: FormState;
  dispatch: React.Dispatch<FormAction>;
  onSave: () => void;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);

  // Close on Escape
  useEffect(() => {
    const handle = (e: KeyboardEvent) => {
      if (e.key === "Escape") dispatch({ type: "close" });
    };
    document.addEventListener("keydown", handle);
    return () => document.removeEventListener("keydown", handle);
  }, [dispatch]);

  const selectedSubject = SUBJECTS.find((s) => s.id === form.subject)!;
  const chapterOptions = selectedSubject.chapters;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.72)", backdropFilter: "blur(6px)" }}
      onClick={(e) => {
        if (e.target === overlayRef.current) dispatch({ type: "close" });
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") dispatch({ type: "close" });
      }}
      data-ocid="formula.dialog"
    >
      <div
        className="w-full max-w-md rounded-2xl border border-border bg-card shadow-2xl flex flex-col"
        style={{ maxHeight: "calc(100vh - 4rem)" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h2 className="text-base font-semibold text-foreground">
            {form.editId ? "Edit Formula" : "Add New Formula"}
          </h2>
          <button
            type="button"
            aria-label="Close dialog"
            data-ocid="formula.close_button"
            onClick={() => dispatch({ type: "close" })}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <div className="overflow-y-auto flex-1 p-5 space-y-4">
          {/* Subject */}
          <div>
            <label
              htmlFor="fw-subject-group"
              className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5"
            >
              Subject
            </label>
            <div id="fw-subject-group" className="flex gap-2">
              {SUBJECTS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  data-ocid={`formula.subject-select.${s.id}`}
                  onClick={() =>
                    dispatch({ type: "set", field: "subject", value: s.id })
                  }
                  className={cn(
                    "flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border text-sm font-medium transition-colors duration-200",
                    form.subject === s.id
                      ? "bg-primary/15 border-primary/40 text-primary"
                      : "bg-muted/40 border-border text-muted-foreground hover:bg-muted",
                  )}
                >
                  <span>{s.emoji}</span>
                  <span className="hidden sm:inline">
                    {s.id === "math" ? "Math" : "Physics"}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Chapter */}
          <div>
            <label
              htmlFor="fw-chapter"
              className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5"
            >
              Chapter
            </label>
            <select
              id="fw-chapter"
              data-ocid="formula.chapter-select"
              value={form.chapter}
              onChange={(e) =>
                dispatch({
                  type: "set",
                  field: "chapter",
                  value: e.target.value,
                })
              }
              className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-colors"
            >
              {chapterOptions.map((ch) => (
                <option key={ch.id} value={ch.id}>
                  {ch.label}
                </option>
              ))}
            </select>
          </div>

          {/* Title */}
          <div>
            <label
              htmlFor="fw-title"
              className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5"
            >
              Title
            </label>
            <input
              id="fw-title"
              data-ocid="formula.title-input"
              type="text"
              placeholder="e.g. Quadratic Formula"
              value={form.title}
              onChange={(e) =>
                dispatch({ type: "set", field: "title", value: e.target.value })
              }
              className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring transition-colors"
            />
          </div>

          {/* Formula */}
          <div>
            <label
              htmlFor="fw-formula"
              className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5"
            >
              Formula
            </label>
            <textarea
              id="fw-formula"
              data-ocid="formula.formula-textarea"
              rows={2}
              placeholder="e.g. x = (−b ± √(b²−4ac)) / 2a"
              value={form.formula}
              onChange={(e) =>
                dispatch({
                  type: "set",
                  field: "formula",
                  value: e.target.value,
                })
              }
              className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring transition-colors resize-none font-mono"
            />
          </div>

          {/* Icon */}
          <div>
            <label
              htmlFor="fw-icon"
              className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5"
            >
              Icon Emoji{" "}
              <span className="normal-case font-normal text-muted-foreground/60">
                (optional)
              </span>
            </label>
            <input
              id="fw-icon"
              data-ocid="formula.icon-input"
              type="text"
              maxLength={4}
              placeholder="📐"
              value={form.icon}
              onChange={(e) =>
                dispatch({ type: "set", field: "icon", value: e.target.value })
              }
              className="w-20 rounded-lg border border-input bg-background px-3 py-2 text-lg text-center focus:outline-none focus:ring-2 focus:ring-ring transition-colors"
            />
          </div>

          {/* Error */}
          {form.error && (
            <p
              data-ocid="formula.error_state"
              className="text-xs text-destructive bg-destructive/10 rounded-lg px-3 py-2"
            >
              {form.error}
            </p>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-5 py-4 border-t border-border bg-muted/20">
          <Button
            type="button"
            variant="outline"
            size="sm"
            data-ocid="formula.cancel_button"
            onClick={() => dispatch({ type: "close" })}
          >
            Cancel
          </Button>
          <Button
            type="button"
            size="sm"
            data-ocid="formula.submit_button"
            onClick={onSave}
          >
            {form.editId ? "Save Changes" : "Add Formula"}
          </Button>
        </div>
      </div>
    </div>
  );
}

// ── DeleteConfirmModal ────────────────────────────────────────────────────────

function DeleteConfirmModal({
  onConfirm,
  onCancel,
}: {
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.72)", backdropFilter: "blur(6px)" }}
      data-ocid="formula.delete-confirm.dialog"
    >
      <div className="w-full max-w-sm rounded-2xl border border-border bg-card shadow-2xl p-6">
        <p className="text-base font-semibold text-foreground mb-1">
          Delete Formula?
        </p>
        <p className="text-sm text-muted-foreground mb-5">
          This action cannot be undone.
        </p>
        <div className="flex items-center justify-end gap-3">
          <Button
            type="button"
            variant="outline"
            size="sm"
            data-ocid="formula.delete-confirm.cancel_button"
            onClick={onCancel}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            size="sm"
            data-ocid="formula.delete-confirm.confirm_button"
            onClick={onConfirm}
          >
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
}

// ── Main FormulaWall page ─────────────────────────────────────────────────────

export default function FormulaWall() {
  const [customs, setCustoms] = useState<CustomFormula[]>(loadCustom);
  const [form, dispatch] = useReducer(formReducer, BLANK_FORM);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  // Persist on every change
  useEffect(() => {
    saveCustom(customs);
  }, [customs]);

  const handleSave = useCallback(() => {
    if (!form.title.trim()) {
      dispatch({ type: "error", msg: "Title is required." });
      return;
    }
    if (!form.formula.trim()) {
      dispatch({ type: "error", msg: "Formula is required." });
      return;
    }
    if (form.editId) {
      setCustoms((prev) =>
        prev.map((f) =>
          f.id === form.editId
            ? {
                ...f,
                subject: form.subject,
                chapter: form.chapter,
                title: form.title.trim(),
                formula: form.formula.trim(),
                icon: form.icon.trim(),
              }
            : f,
        ),
      );
    } else {
      const newFormula: CustomFormula = {
        id: `custom_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        subject: form.subject,
        chapter: form.chapter,
        title: form.title.trim(),
        formula: form.formula.trim(),
        icon: form.icon.trim(),
      };
      setCustoms((prev) => [...prev, newFormula]);
    }
    dispatch({ type: "close" });
  }, [form]);

  const handleEdit = useCallback((f: CustomFormula) => {
    dispatch({ type: "edit", formula: f });
  }, []);

  const handleDeleteRequest = useCallback((id: string) => {
    setDeleteId(id);
  }, []);

  const handleDeleteConfirm = useCallback(() => {
    if (deleteId) {
      setCustoms((prev) => prev.filter((f) => f.id !== deleteId));
      setDeleteId(null);
    }
  }, [deleteId]);

  const handleAddToChapter = useCallback(
    (subject: "math" | "physics", chapterId: string) => {
      dispatch({ type: "open", defaults: { subject, chapter: chapterId } });
    },
    [],
  );

  return (
    <div
      className="max-w-2xl mx-auto px-4 py-6 space-y-5"
      data-ocid="formula-wall.page"
    >
      {/* Page header */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-foreground flex items-center gap-2">
            <span>⚗️</span> Formula Wall
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Class 9 Maths & Physics — click a chapter to view formulas
          </p>
        </div>
        <Button
          type="button"
          size="sm"
          data-ocid="formula.add_button"
          onClick={() => dispatch({ type: "open" })}
          className="shrink-0 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Formula
        </Button>
      </div>

      {/* Subject sections */}
      {SUBJECTS.map((subject) => (
        <SubjectSection
          key={subject.id}
          subject={subject}
          customFormulas={customs}
          onEdit={handleEdit}
          onDelete={handleDeleteRequest}
          onAddToChapter={handleAddToChapter}
        />
      ))}

      {/* Custom formulas without a matching chapter (edge case) */}
      {customs.filter(
        (f) =>
          !SUBJECTS.find((s) => s.id === f.subject)?.chapters.find(
            (c) => c.id === f.chapter,
          ),
      ).length > 0 && (
        <div className="rounded-2xl border border-border overflow-hidden">
          <div className="px-5 py-4 bg-card border-b border-border">
            <p className="text-sm font-semibold text-foreground">
              📋 Other Custom Formulas
            </p>
          </div>
          <div className="p-3 space-y-2">
            {customs
              .filter(
                (f) =>
                  !SUBJECTS.find((s) => s.id === f.subject)?.chapters.find(
                    (c) => c.id === f.chapter,
                  ),
              )
              .map((c) => (
                <FormulaCard
                  key={c.id}
                  icon={c.icon || "📐"}
                  title={c.title}
                  formula={c.formula}
                  custom
                  onEdit={() => handleEdit(c)}
                  onDelete={() => handleDeleteRequest(c.id)}
                />
              ))}
          </div>
        </div>
      )}

      {/* Add Formula Modal */}
      {form.open && (
        <AddFormulaModal form={form} dispatch={dispatch} onSave={handleSave} />
      )}

      {/* Delete Confirm Modal */}
      {deleteId && (
        <DeleteConfirmModal
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeleteId(null)}
        />
      )}
    </div>
  );
}
