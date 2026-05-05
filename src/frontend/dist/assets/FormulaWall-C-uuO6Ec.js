import { h as createLucideIcon, r as reactExports, j as jsxRuntimeExports, B as Button, H as ChevronDown, d as cn, T as Trash2, X } from "./index-DejwtqRQ.js";
import { P as Plus } from "./plus-DyG5mP0Z.js";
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
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ]
];
const Pen = createLucideIcon("pen", __iconNode);
const STORAGE_KEY = "rps_formulas";
const SUBJECTS = [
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
            icon: "📐"
          },
          {
            id: "ns2",
            title: "Product of Square Roots",
            formula: "√a × √b = √(ab)",
            icon: "📐"
          }
        ]
      },
      {
        id: "polynomials",
        label: "Polynomials",
        presets: [
          {
            id: "poly1",
            title: "Remainder Theorem",
            formula: "Remainder = p(a) when divided by (x−a)",
            icon: "📐"
          },
          {
            id: "poly2",
            title: "Factor Theorem",
            formula: "(x−a) is a factor ⟺ p(a) = 0",
            icon: "📐"
          }
        ]
      },
      {
        id: "coordinate-geometry",
        label: "Coordinate Geometry",
        presets: [
          {
            id: "cg1",
            title: "Distance Formula",
            formula: "d = √((x₂−x₁)² + (y₂−y₁)²)",
            icon: "📐"
          }
        ]
      },
      {
        id: "linear-equations",
        label: "Linear Equations",
        presets: [
          {
            id: "le1",
            title: "Standard Form",
            formula: "ax + b = 0",
            icon: "📐"
          },
          { id: "le2", title: "Solution", formula: "x = −b/a", icon: "📐" }
        ]
      },
      {
        id: "lines-angles",
        label: "Lines and Angles",
        presets: [
          {
            id: "la1",
            title: "Angle Sum of Triangle",
            formula: "∠A + ∠B + ∠C = 180°",
            icon: "📐"
          }
        ]
      },
      {
        id: "triangles",
        label: "Triangles",
        presets: [
          {
            id: "tri1",
            title: "Pythagoras Theorem",
            formula: "a² + b² = c²",
            icon: "📐"
          }
        ]
      },
      {
        id: "quadrilaterals",
        label: "Quadrilaterals",
        presets: [
          {
            id: "quad1",
            title: "Sum of Angles",
            formula: "Sum of interior angles = 360°",
            icon: "📐"
          }
        ]
      },
      {
        id: "circles",
        label: "Circles",
        presets: [
          {
            id: "circ1",
            title: "Area of Circle",
            formula: "Area = πr²",
            icon: "📐"
          },
          {
            id: "circ2",
            title: "Circumference",
            formula: "C = 2πr",
            icon: "📐"
          }
        ]
      },
      {
        id: "areas",
        label: "Areas",
        presets: [
          {
            id: "ar1",
            title: "Area of Trapezium",
            formula: "A = ½(a+b)h",
            icon: "📐"
          }
        ]
      },
      {
        id: "surface-volumes",
        label: "Surface Areas & Volumes",
        presets: [
          {
            id: "sv1",
            title: "Surface Area of Cube",
            formula: "SA = 6a²",
            icon: "📐"
          },
          {
            id: "sv2",
            title: "Surface Area of Cuboid",
            formula: "SA = 2(lb + bh + hl)",
            icon: "📐"
          }
        ]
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
            icon: "📐"
          }
        ]
      },
      {
        id: "probability",
        label: "Probability",
        presets: [
          {
            id: "prob1",
            title: "Probability of Event",
            formula: "P(E) = n(E) / n(S)",
            icon: "📐"
          }
        ]
      }
    ]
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
            icon: "⚡"
          },
          {
            id: "mot2",
            title: "Second Equation of Motion",
            formula: "s = ut + ½at²",
            icon: "⚡"
          },
          {
            id: "mot3",
            title: "Third Equation of Motion",
            formula: "v² = u² + 2as",
            icon: "⚡"
          }
        ]
      },
      {
        id: "force-laws",
        label: "Force & Laws of Motion",
        presets: [
          {
            id: "fl1",
            title: "Newton's Second Law",
            formula: "F = ma",
            icon: "⚡"
          },
          {
            id: "fl2",
            title: "Impulse Form",
            formula: "F = m(v−u)/t",
            icon: "⚡"
          }
        ]
      },
      {
        id: "gravitation",
        label: "Gravitation",
        presets: [
          {
            id: "grav1",
            title: "Law of Gravitation",
            formula: "F = Gm₁m₂/r²",
            icon: "⚡"
          },
          {
            id: "grav2",
            title: "Acceleration due to Gravity",
            formula: "g = GM/R²",
            icon: "⚡"
          }
        ]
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
            icon: "⚡"
          },
          {
            id: "we3",
            title: "Potential Energy",
            formula: "PE = mgh",
            icon: "⚡"
          }
        ]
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
            icon: "⚡"
          }
        ]
      },
      {
        id: "pressure",
        label: "Pressure",
        presets: [
          {
            id: "prs1",
            title: "Pressure Formula",
            formula: "P = F/A",
            icon: "⚡"
          }
        ]
      },
      {
        id: "archimedes",
        label: "Archimedes Principle",
        presets: [
          {
            id: "arc1",
            title: "Buoyant Force",
            formula: "F_b = ρVg",
            icon: "⚡"
          }
        ]
      },
      {
        id: "floatation",
        label: "Floatation",
        presets: [
          {
            id: "flt1",
            title: "Condition for Floating",
            formula: "ρ_object ≤ ρ_fluid",
            icon: "⚡"
          }
        ]
      },
      {
        id: "temperature",
        label: "Temperature",
        presets: [
          {
            id: "tmp1",
            title: "Celsius to Fahrenheit",
            formula: "°C = (°F − 32) × 5/9",
            icon: "⚡"
          }
        ]
      },
      {
        id: "heat",
        label: "Heat",
        presets: [
          { id: "ht1", title: "Heat Energy", formula: "Q = mcΔT", icon: "⚡" }
        ]
      },
      {
        id: "light",
        label: "Light",
        presets: [
          {
            id: "lgt1",
            title: "Mirror/Lens Formula",
            formula: "1/f = 1/v + 1/u",
            icon: "⚡"
          }
        ]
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
            icon: "⚡"
          }
        ]
      }
    ]
  }
];
function loadCustom() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
function saveCustom(formulas) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(formulas));
  } catch {
  }
}
const BLANK_FORM = {
  open: false,
  editId: null,
  subject: "math",
  chapter: "number-systems",
  title: "",
  formula: "",
  icon: "",
  error: ""
};
function formReducer(state, action) {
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
        error: ""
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
function FormulaCard({
  icon,
  title,
  formula,
  custom,
  onEdit,
  onDelete
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "formula.card",
      className: cn(
        "group flex items-start gap-3 px-4 py-3 rounded-lg border transition-colors duration-200",
        custom ? "border-primary/25 bg-primary/5 hover:bg-primary/8" : "border-border bg-card hover:bg-muted/40"
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl shrink-0 select-none mt-0.5", children: icon || "📐" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-0.5", children: title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-mono text-foreground break-words leading-relaxed", children: formula }),
          custom && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block mt-1 text-[10px] text-primary/60 font-medium uppercase tracking-wider", children: "Custom" })
        ] }),
        custom && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150 shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "aria-label": "Edit formula",
              "data-ocid": "formula.edit_button",
              onClick: onEdit,
              className: "w-7 h-7 flex items-center justify-center rounded hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "w-3.5 h-3.5" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "aria-label": "Delete formula",
              "data-ocid": "formula.delete_button",
              onClick: onDelete,
              className: "w-7 h-7 flex items-center justify-center rounded hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
            }
          )
        ] })
      ]
    }
  );
}
function ChapterAccordion({
  chapter,
  customFormulas,
  defaultIcon,
  subjectId,
  onEdit,
  onDelete,
  onAddToChapter
}) {
  const [open, setOpen] = reactExports.useState(false);
  const customs = customFormulas.filter(
    (f) => f.chapter === chapter.id && f.subject === subjectId
  );
  const totalCount = chapter.presets.length + customs.length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border rounded-xl overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        "data-ocid": `formula.chapter.${chapter.id}`,
        onClick: () => setOpen((v) => !v),
        "aria-expanded": open,
        className: cn(
          "w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors duration-200",
          open ? "bg-muted/60" : "bg-card hover:bg-muted/30"
        ),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base select-none", children: defaultIcon }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 text-left text-foreground", children: chapter.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] font-mono text-muted-foreground/60 tabular-nums", children: [
            totalCount,
            " formula",
            totalCount !== 1 ? "s" : ""
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ChevronDown,
            {
              className: cn(
                "w-4 h-4 text-muted-foreground transition-transform duration-200",
                open && "rotate-180"
              )
            }
          )
        ]
      }
    ),
    open && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border bg-background/50 divide-y divide-border/40", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 space-y-2", children: [
        chapter.presets.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          FormulaCard,
          {
            icon: p.icon,
            title: p.title,
            formula: p.formula
          },
          p.id
        )),
        customs.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          FormulaCard,
          {
            icon: c.icon || defaultIcon,
            title: c.title,
            formula: c.formula,
            custom: true,
            onEdit: () => onEdit(c),
            onDelete: () => onDelete(c.id)
          },
          c.id
        ))
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          "data-ocid": `formula.chapter-add.${chapter.id}`,
          onClick: () => onAddToChapter(subjectId, chapter.id),
          className: "w-full flex items-center justify-center gap-2 py-2 rounded-lg border border-dashed border-primary/30 text-xs text-primary/70 hover:bg-primary/5 hover:border-primary/50 transition-colors duration-200",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5" }),
            "Add formula to this chapter"
          ]
        }
      ) })
    ] })
  ] });
}
function SubjectSection({
  subject,
  customFormulas,
  onEdit,
  onDelete,
  onAddToChapter
}) {
  const [open, setOpen] = reactExports.useState(true);
  const subjectCustoms = customFormulas.filter((f) => f.subject === subject.id);
  const totalFormulas = subject.chapters.reduce((s, c) => s + c.presets.length, 0) + subjectCustoms.length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border border-border overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        "data-ocid": `formula.subject.${subject.id}`,
        onClick: () => setOpen((v) => !v),
        "aria-expanded": open,
        className: "w-full flex items-center gap-3 px-5 py-4 bg-card hover:bg-muted/30 transition-colors duration-200",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl select-none", children: subject.emoji }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 text-left", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-semibold text-foreground", children: subject.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
              subject.chapters.length,
              " chapters · ",
              totalFormulas,
              " formulas"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ChevronDown,
            {
              className: cn(
                "w-5 h-5 text-muted-foreground transition-transform duration-200",
                open && "rotate-180"
              )
            }
          )
        ]
      }
    ),
    open && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border bg-background/30 p-3 space-y-2", children: subject.chapters.map((ch) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      ChapterAccordion,
      {
        chapter: ch,
        customFormulas,
        defaultIcon: subject.defaultIcon,
        subjectId: subject.id,
        onEdit,
        onDelete,
        onAddToChapter
      },
      ch.id
    )) })
  ] });
}
function AddFormulaModal({
  form,
  dispatch,
  onSave
}) {
  const overlayRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const handle = (e) => {
      if (e.key === "Escape") dispatch({ type: "close" });
    };
    document.addEventListener("keydown", handle);
    return () => document.removeEventListener("keydown", handle);
  }, [dispatch]);
  const selectedSubject = SUBJECTS.find((s) => s.id === form.subject);
  const chapterOptions = selectedSubject.chapters;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      ref: overlayRef,
      className: "fixed inset-0 z-50 flex items-center justify-center p-4",
      style: { background: "rgba(0,0,0,0.72)", backdropFilter: "blur(6px)" },
      onClick: (e) => {
        if (e.target === overlayRef.current) dispatch({ type: "close" });
      },
      onKeyDown: (e) => {
        if (e.key === "Escape") dispatch({ type: "close" });
      },
      "data-ocid": "formula.dialog",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "w-full max-w-md rounded-2xl border border-border bg-card shadow-2xl flex flex-col",
          style: { maxHeight: "calc(100vh - 4rem)" },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-5 py-4 border-b border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-semibold text-foreground", children: form.editId ? "Edit Formula" : "Add New Formula" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "aria-label": "Close dialog",
                  "data-ocid": "formula.close_button",
                  onClick: () => dispatch({ type: "close" }),
                  className: "w-8 h-8 flex items-center justify-center rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "overflow-y-auto flex-1 p-5 space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "fw-subject-group",
                    className: "block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5",
                    children: "Subject"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { id: "fw-subject-group", className: "flex gap-2", children: SUBJECTS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    "data-ocid": `formula.subject-select.${s.id}`,
                    onClick: () => dispatch({ type: "set", field: "subject", value: s.id }),
                    className: cn(
                      "flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border text-sm font-medium transition-colors duration-200",
                      form.subject === s.id ? "bg-primary/15 border-primary/40 text-primary" : "bg-muted/40 border-border text-muted-foreground hover:bg-muted"
                    ),
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: s.emoji }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: s.id === "math" ? "Math" : "Physics" })
                    ]
                  },
                  s.id
                )) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "fw-chapter",
                    className: "block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5",
                    children: "Chapter"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "select",
                  {
                    id: "fw-chapter",
                    "data-ocid": "formula.chapter-select",
                    value: form.chapter,
                    onChange: (e) => dispatch({
                      type: "set",
                      field: "chapter",
                      value: e.target.value
                    }),
                    className: "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-colors",
                    children: chapterOptions.map((ch) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: ch.id, children: ch.label }, ch.id))
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "fw-title",
                    className: "block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5",
                    children: "Title"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "fw-title",
                    "data-ocid": "formula.title-input",
                    type: "text",
                    placeholder: "e.g. Quadratic Formula",
                    value: form.title,
                    onChange: (e) => dispatch({ type: "set", field: "title", value: e.target.value }),
                    className: "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring transition-colors"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "fw-formula",
                    className: "block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5",
                    children: "Formula"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "textarea",
                  {
                    id: "fw-formula",
                    "data-ocid": "formula.formula-textarea",
                    rows: 2,
                    placeholder: "e.g. x = (−b ± √(b²−4ac)) / 2a",
                    value: form.formula,
                    onChange: (e) => dispatch({
                      type: "set",
                      field: "formula",
                      value: e.target.value
                    }),
                    className: "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring transition-colors resize-none font-mono"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "label",
                  {
                    htmlFor: "fw-icon",
                    className: "block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5",
                    children: [
                      "Icon Emoji",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "normal-case font-normal text-muted-foreground/60", children: "(optional)" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "fw-icon",
                    "data-ocid": "formula.icon-input",
                    type: "text",
                    maxLength: 4,
                    placeholder: "📐",
                    value: form.icon,
                    onChange: (e) => dispatch({ type: "set", field: "icon", value: e.target.value }),
                    className: "w-20 rounded-lg border border-input bg-background px-3 py-2 text-lg text-center focus:outline-none focus:ring-2 focus:ring-ring transition-colors"
                  }
                )
              ] }),
              form.error && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  "data-ocid": "formula.error_state",
                  className: "text-xs text-destructive bg-destructive/10 rounded-lg px-3 py-2",
                  children: form.error
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-3 px-5 py-4 border-t border-border bg-muted/20", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  size: "sm",
                  "data-ocid": "formula.cancel_button",
                  onClick: () => dispatch({ type: "close" }),
                  children: "Cancel"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  size: "sm",
                  "data-ocid": "formula.submit_button",
                  onClick: onSave,
                  children: form.editId ? "Save Changes" : "Add Formula"
                }
              )
            ] })
          ]
        }
      )
    }
  );
}
function DeleteConfirmModal({
  onConfirm,
  onCancel
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "fixed inset-0 z-50 flex items-center justify-center p-4",
      style: { background: "rgba(0,0,0,0.72)", backdropFilter: "blur(6px)" },
      "data-ocid": "formula.delete-confirm.dialog",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-sm rounded-2xl border border-border bg-card shadow-2xl p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-semibold text-foreground mb-1", children: "Delete Formula?" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-5", children: "This action cannot be undone." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              size: "sm",
              "data-ocid": "formula.delete-confirm.cancel_button",
              onClick: onCancel,
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "destructive",
              size: "sm",
              "data-ocid": "formula.delete-confirm.confirm_button",
              onClick: onConfirm,
              children: "Delete"
            }
          )
        ] })
      ] })
    }
  );
}
function FormulaWall() {
  const [customs, setCustoms] = reactExports.useState(loadCustom);
  const [form, dispatch] = reactExports.useReducer(formReducer, BLANK_FORM);
  const [deleteId, setDeleteId] = reactExports.useState(null);
  reactExports.useEffect(() => {
    saveCustom(customs);
  }, [customs]);
  const handleSave = reactExports.useCallback(() => {
    if (!form.title.trim()) {
      dispatch({ type: "error", msg: "Title is required." });
      return;
    }
    if (!form.formula.trim()) {
      dispatch({ type: "error", msg: "Formula is required." });
      return;
    }
    if (form.editId) {
      setCustoms(
        (prev) => prev.map(
          (f) => f.id === form.editId ? {
            ...f,
            subject: form.subject,
            chapter: form.chapter,
            title: form.title.trim(),
            formula: form.formula.trim(),
            icon: form.icon.trim()
          } : f
        )
      );
    } else {
      const newFormula = {
        id: `custom_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        subject: form.subject,
        chapter: form.chapter,
        title: form.title.trim(),
        formula: form.formula.trim(),
        icon: form.icon.trim()
      };
      setCustoms((prev) => [...prev, newFormula]);
    }
    dispatch({ type: "close" });
  }, [form]);
  const handleEdit = reactExports.useCallback((f) => {
    dispatch({ type: "edit", formula: f });
  }, []);
  const handleDeleteRequest = reactExports.useCallback((id) => {
    setDeleteId(id);
  }, []);
  const handleDeleteConfirm = reactExports.useCallback(() => {
    if (deleteId) {
      setCustoms((prev) => prev.filter((f) => f.id !== deleteId));
      setDeleteId(null);
    }
  }, [deleteId]);
  const handleAddToChapter = reactExports.useCallback(
    (subject, chapterId) => {
      dispatch({ type: "open", defaults: { subject, chapter: chapterId } });
    },
    []
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-2xl mx-auto px-4 py-6 space-y-5",
      "data-ocid": "formula-wall.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-xl font-bold text-foreground flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "⚗️" }),
              " Formula Wall"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Class 9 Maths & Physics — click a chapter to view formulas" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              size: "sm",
              "data-ocid": "formula.add_button",
              onClick: () => dispatch({ type: "open" }),
              className: "shrink-0 flex items-center gap-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                "Add Formula"
              ]
            }
          )
        ] }),
        SUBJECTS.map((subject) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          SubjectSection,
          {
            subject,
            customFormulas: customs,
            onEdit: handleEdit,
            onDelete: handleDeleteRequest,
            onAddToChapter: handleAddToChapter
          },
          subject.id
        )),
        customs.filter(
          (f) => {
            var _a;
            return !((_a = SUBJECTS.find((s) => s.id === f.subject)) == null ? void 0 : _a.chapters.find(
              (c) => c.id === f.chapter
            ));
          }
        ).length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border border-border overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 py-4 bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "📋 Other Custom Formulas" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-3 space-y-2", children: customs.filter(
            (f) => {
              var _a;
              return !((_a = SUBJECTS.find((s) => s.id === f.subject)) == null ? void 0 : _a.chapters.find(
                (c) => c.id === f.chapter
              ));
            }
          ).map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            FormulaCard,
            {
              icon: c.icon || "📐",
              title: c.title,
              formula: c.formula,
              custom: true,
              onEdit: () => handleEdit(c),
              onDelete: () => handleDeleteRequest(c.id)
            },
            c.id
          )) })
        ] }),
        form.open && /* @__PURE__ */ jsxRuntimeExports.jsx(AddFormulaModal, { form, dispatch, onSave: handleSave }),
        deleteId && /* @__PURE__ */ jsxRuntimeExports.jsx(
          DeleteConfirmModal,
          {
            onConfirm: handleDeleteConfirm,
            onCancel: () => setDeleteId(null)
          }
        )
      ]
    }
  );
}
export {
  FormulaWall as default
};
