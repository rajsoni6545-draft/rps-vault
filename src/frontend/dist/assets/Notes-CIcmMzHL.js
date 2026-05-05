import { h as createLucideIcon, j as jsxRuntimeExports, r as reactExports, z as useComposedRefs, d as cn, C as buttonVariants, s as SectionErrorBoundary, A as AnimatePresence, m as motion, X, i as Badge, B as Button, n as useNotes, D as useDeleteNote, G as Search, I as Input, v as Star, F as FileText, H as ChevronDown, J as ue, t as Skeleton, K as useToggleNotePin, N as useToggleNoteFavorite, e as Eye, O as History, L as Lock, T as Trash2, P as useAddNote, Q as useEditNote, R as useRestoreNoteVersion, V as RotateCcw, W as useShareNote, Y as useRevokeNoteShare } from "./index-DejwtqRQ.js";
import { c as composeEventHandlers, a as createSlottable, b as createContextScope } from "./index-Xsrgrkm7.js";
import { R as Root, W as WarningProvider, C as Content, T as Title, D as Description, a as Close, c as createDialogScope, P as Portal, O as Overlay, b as Trigger, d as Dialog, e as DialogContent, f as DialogHeader, g as DialogTitle, h as DialogFooter } from "./dialog-CLjGWAfI.js";
import { T as Textarea } from "./textarea-CbKeqK44.js";
import { i as isItemLocked, D as DeletePasswordModal, F as FileLockModal, L as LockBadge, C as Copy } from "./FileLockModal-9T9M6eBq.js";
import { P as Plus } from "./plus-DyG5mP0Z.js";
import { T as Tag } from "./tag-DesYMfZ1.js";
import { P as Pin } from "./pin-GP_R6JNd.js";
import { S as Share2 } from "./share-2-0fbLAJJj.js";
import { P as PenLine } from "./pen-line-CpDxpTMU.js";
import { D as Download } from "./download-KE1ZmdTY.js";
import { C as Check } from "./check-D31mhGoL.js";
import "./index-DFtNDvt9.js";
import "./FakeDefenseMode-BTDBPVZQ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M9 17H7A5 5 0 0 1 7 7", key: "10o201" }],
  ["path", { d: "M15 7h2a5 5 0 0 1 4 8", key: "1d3206" }],
  ["line", { x1: "8", x2: "12", y1: "12", y2: "12", key: "rvw6j4" }],
  ["line", { x1: "2", x2: "22", y1: "2", y2: "22", key: "a6p6uj" }]
];
const Link2Off = createLucideIcon("link-2-off", __iconNode);
var ROOT_NAME = "AlertDialog";
var [createAlertDialogContext] = createContextScope(ROOT_NAME, [
  createDialogScope
]);
var useDialogScope = createDialogScope();
var AlertDialog$1 = (props) => {
  const { __scopeAlertDialog, ...alertDialogProps } = props;
  const dialogScope = useDialogScope(__scopeAlertDialog);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root, { ...dialogScope, ...alertDialogProps, modal: true });
};
AlertDialog$1.displayName = ROOT_NAME;
var TRIGGER_NAME = "AlertDialogTrigger";
var AlertDialogTrigger = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, ...triggerProps } = props;
    const dialogScope = useDialogScope(__scopeAlertDialog);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Trigger, { ...dialogScope, ...triggerProps, ref: forwardedRef });
  }
);
AlertDialogTrigger.displayName = TRIGGER_NAME;
var PORTAL_NAME = "AlertDialogPortal";
var AlertDialogPortal$1 = (props) => {
  const { __scopeAlertDialog, ...portalProps } = props;
  const dialogScope = useDialogScope(__scopeAlertDialog);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Portal, { ...dialogScope, ...portalProps });
};
AlertDialogPortal$1.displayName = PORTAL_NAME;
var OVERLAY_NAME = "AlertDialogOverlay";
var AlertDialogOverlay$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, ...overlayProps } = props;
    const dialogScope = useDialogScope(__scopeAlertDialog);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Overlay, { ...dialogScope, ...overlayProps, ref: forwardedRef });
  }
);
AlertDialogOverlay$1.displayName = OVERLAY_NAME;
var CONTENT_NAME = "AlertDialogContent";
var [AlertDialogContentProvider, useAlertDialogContentContext] = createAlertDialogContext(CONTENT_NAME);
var Slottable = createSlottable("AlertDialogContent");
var AlertDialogContent$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, children, ...contentProps } = props;
    const dialogScope = useDialogScope(__scopeAlertDialog);
    const contentRef = reactExports.useRef(null);
    const composedRefs = useComposedRefs(forwardedRef, contentRef);
    const cancelRef = reactExports.useRef(null);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      WarningProvider,
      {
        contentName: CONTENT_NAME,
        titleName: TITLE_NAME,
        docsSlug: "alert-dialog",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogContentProvider, { scope: __scopeAlertDialog, cancelRef, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Content,
          {
            role: "alertdialog",
            ...dialogScope,
            ...contentProps,
            ref: composedRefs,
            onOpenAutoFocus: composeEventHandlers(contentProps.onOpenAutoFocus, (event) => {
              var _a;
              event.preventDefault();
              (_a = cancelRef.current) == null ? void 0 : _a.focus({ preventScroll: true });
            }),
            onPointerDownOutside: (event) => event.preventDefault(),
            onInteractOutside: (event) => event.preventDefault(),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Slottable, { children }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(DescriptionWarning, { contentRef })
            ]
          }
        ) })
      }
    );
  }
);
AlertDialogContent$1.displayName = CONTENT_NAME;
var TITLE_NAME = "AlertDialogTitle";
var AlertDialogTitle$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, ...titleProps } = props;
    const dialogScope = useDialogScope(__scopeAlertDialog);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Title, { ...dialogScope, ...titleProps, ref: forwardedRef });
  }
);
AlertDialogTitle$1.displayName = TITLE_NAME;
var DESCRIPTION_NAME = "AlertDialogDescription";
var AlertDialogDescription$1 = reactExports.forwardRef((props, forwardedRef) => {
  const { __scopeAlertDialog, ...descriptionProps } = props;
  const dialogScope = useDialogScope(__scopeAlertDialog);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Description, { ...dialogScope, ...descriptionProps, ref: forwardedRef });
});
AlertDialogDescription$1.displayName = DESCRIPTION_NAME;
var ACTION_NAME = "AlertDialogAction";
var AlertDialogAction$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, ...actionProps } = props;
    const dialogScope = useDialogScope(__scopeAlertDialog);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Close, { ...dialogScope, ...actionProps, ref: forwardedRef });
  }
);
AlertDialogAction$1.displayName = ACTION_NAME;
var CANCEL_NAME = "AlertDialogCancel";
var AlertDialogCancel$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, ...cancelProps } = props;
    const { cancelRef } = useAlertDialogContentContext(CANCEL_NAME, __scopeAlertDialog);
    const dialogScope = useDialogScope(__scopeAlertDialog);
    const ref = useComposedRefs(forwardedRef, cancelRef);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Close, { ...dialogScope, ...cancelProps, ref });
  }
);
AlertDialogCancel$1.displayName = CANCEL_NAME;
var DescriptionWarning = ({ contentRef }) => {
  const MESSAGE = `\`${CONTENT_NAME}\` requires a description for the component to be accessible for screen reader users.

You can add a description to the \`${CONTENT_NAME}\` by passing a \`${DESCRIPTION_NAME}\` component as a child, which also benefits sighted users by adding visible context to the dialog.

Alternatively, you can use your own component as a description by assigning it an \`id\` and passing the same value to the \`aria-describedby\` prop in \`${CONTENT_NAME}\`. If the description is confusing or duplicative for sighted users, you can use the \`@radix-ui/react-visually-hidden\` primitive as a wrapper around your description component.

For more information, see https://radix-ui.com/primitives/docs/components/alert-dialog`;
  reactExports.useEffect(() => {
    var _a;
    const hasDescription = document.getElementById(
      (_a = contentRef.current) == null ? void 0 : _a.getAttribute("aria-describedby")
    );
    if (!hasDescription) console.warn(MESSAGE);
  }, [MESSAGE, contentRef]);
  return null;
};
var Root2 = AlertDialog$1;
var Portal2 = AlertDialogPortal$1;
var Overlay2 = AlertDialogOverlay$1;
var Content2 = AlertDialogContent$1;
var Action = AlertDialogAction$1;
var Cancel = AlertDialogCancel$1;
var Title2 = AlertDialogTitle$1;
var Description2 = AlertDialogDescription$1;
function AlertDialog({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root2, { "data-slot": "alert-dialog", ...props });
}
function AlertDialogPortal({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Portal2, { "data-slot": "alert-dialog-portal", ...props });
}
function AlertDialogOverlay({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Overlay2,
    {
      "data-slot": "alert-dialog-overlay",
      className: cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        className
      ),
      ...props
    }
  );
}
function AlertDialogContent({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogPortal, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogOverlay, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Content2,
      {
        "data-slot": "alert-dialog-content",
        className: cn(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg",
          className
        ),
        ...props
      }
    )
  ] });
}
function AlertDialogHeader({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "alert-dialog-header",
      className: cn("flex flex-col gap-2 text-center sm:text-left", className),
      ...props
    }
  );
}
function AlertDialogFooter({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "alert-dialog-footer",
      className: cn(
        "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        className
      ),
      ...props
    }
  );
}
function AlertDialogTitle({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Title2,
    {
      "data-slot": "alert-dialog-title",
      className: cn("text-lg font-semibold", className),
      ...props
    }
  );
}
function AlertDialogDescription({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Description2,
    {
      "data-slot": "alert-dialog-description",
      className: cn("text-muted-foreground text-sm", className),
      ...props
    }
  );
}
function AlertDialogAction({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Action,
    {
      className: cn(buttonVariants(), className),
      ...props
    }
  );
}
function AlertDialogCancel({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Cancel,
    {
      className: cn(buttonVariants({ variant: "outline" }), className),
      ...props
    }
  );
}
const SUBJECT_KEYWORDS = {
  Geography: [
    "map",
    "country",
    "continent",
    "river",
    "mountain",
    "climate",
    "latitude",
    "longitude",
    "region",
    "state"
  ],
  Biology: [
    "cell",
    "organism",
    "dna",
    "gene",
    "photosynthesis",
    "enzyme",
    "protein",
    "chromosome",
    "evolution",
    "species"
  ],
  Chemistry: [
    "element",
    "compound",
    "reaction",
    "atom",
    "molecule",
    "acid",
    "base",
    "bond",
    "formula",
    "periodic"
  ],
  Physics: [
    "force",
    "energy",
    "velocity",
    "acceleration",
    "mass",
    "gravity",
    "momentum",
    "wave",
    "electric",
    "magnetic"
  ],
  Maths: [
    "equation",
    "theorem",
    "proof",
    "integral",
    "derivative",
    "matrix",
    "vector",
    "angle",
    "triangle",
    "function"
  ],
  History: [
    "war",
    "century",
    "empire",
    "king",
    "queen",
    "revolution",
    "dynasty",
    "battle",
    "civilization",
    "ancient"
  ],
  Economics: [
    "market",
    "supply",
    "demand",
    "inflation",
    "gdp",
    "trade",
    "currency",
    "investment",
    "profit",
    "economy"
  ],
  English: [
    "grammar",
    "vocabulary",
    "poem",
    "essay",
    "paragraph",
    "sentence",
    "noun",
    "verb",
    "adjective",
    "literature"
  ]
};
function detectSubject(title, content) {
  const text = `${title} ${content}`.toLowerCase();
  let best = "General";
  let bestCount = 0;
  for (const [subject, keywords] of Object.entries(SUBJECT_KEYWORDS)) {
    const count = keywords.filter((kw) => text.includes(kw)).length;
    if (count > bestCount) {
      bestCount = count;
      best = subject;
    }
  }
  return best;
}
function detectType(title, content) {
  const t = title.toLowerCase();
  if (/textbook|book|chapter\s*\d+|unit\s*\d+/.test(t)) return "Textbook";
  if (/notes?|summary|revision|key\s*points/.test(t)) return "Notes";
  const lines = content.split("\n").filter((l) => l.trim().length > 0);
  const shortLines = lines.filter((l) => l.trim().length < 80).length;
  if (lines.length > 3 && shortLines / lines.length > 0.6) return "Notes";
  return "Notes";
}
function generateTags(title, content) {
  const tags = [];
  const text = content.toLowerCase();
  const titleLower = title.toLowerCase();
  if (/[=×÷]/.test(content)) tags.push("formula");
  if (/\b(1[89]\d{2}|20\d{2})\b/.test(content)) tags.push("dates");
  if (/is defined as|means|refers to/.test(text)) tags.push("definition");
  if (/chapter/.test(text)) tags.push("chapter");
  if (/important|key|main|critical/.test(titleLower)) tags.push("important");
  if (/figure|diagram|table/.test(text)) tags.push("diagram");
  return tags;
}
function getSuggestion(tags, updatedAt) {
  if (tags.includes("important") || tags.includes("formula")) {
    return {
      label: "🔥 High Priority",
      color: "text-orange-400 bg-orange-400/10 border-orange-400/30"
    };
  }
  const daysSince = (Date.now() - Number(updatedAt / 1000000n)) / (1e3 * 60 * 60 * 24);
  if (daysSince >= 7) {
    return {
      label: "🔄 Revise This",
      color: "text-yellow-400 bg-yellow-400/10 border-yellow-400/30"
    };
  }
  if (daysSince < 1) {
    return {
      label: "✨ Recently Updated",
      color: "text-primary bg-primary/10 border-primary/30"
    };
  }
  return null;
}
function NoteAnalyzerInner({ note, onClose, onAcceptTags }) {
  const analysis = reactExports.useMemo(() => {
    try {
      const subject = detectSubject(note.title, note.content);
      const type = detectType(note.title, note.content);
      const tags = generateTags(note.title, note.content);
      const suggestion = getSuggestion(tags, note.updatedAt);
      return { subject, type, tags, suggestion };
    } catch {
      return { subject: "General", type: "Notes", tags: [], suggestion: null };
    }
  }, [note]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, x: 20, scale: 0.97 },
      animate: { opacity: 1, x: 0, scale: 1 },
      exit: { opacity: 0, x: 20, scale: 0.97 },
      transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
      className: "fixed inset-y-0 right-0 z-50 w-[min(340px,100vw)] bg-card border-l border-border shadow-2xl flex flex-col",
      "data-ocid": "note-analyzer.panel",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3 border-b border-border shrink-0 bg-card/95 backdrop-blur-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base", children: "🔍" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-sm text-foreground", children: "Note Analysis" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: onClose,
              className: "w-7 h-7 flex items-center justify-center rounded hover:bg-muted transition-colors text-muted-foreground hover:text-foreground",
              "aria-label": "Close analyzer",
              "data-ocid": "note-analyzer.close_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto p-4 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 bg-background/60 border border-border/60 rounded-lg", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: "Analyzing note" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground line-clamp-2", children: note.title })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "Detected Subject" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/25 text-primary text-sm font-semibold", children: analysis.subject }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "Content Type" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs px-3 py-1", children: analysis.type })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "Auto-generated Tags" }),
            analysis.tags.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: analysis.tags.map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "px-2.5 py-0.5 rounded-full text-xs bg-accent/60 border border-accent text-accent-foreground font-medium",
                children: tag
              },
              tag
            )) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground italic", children: "No specific tags detected." })
          ] }),
          analysis.suggestion && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "Suggestion" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-semibold border ${analysis.suggestion.color}`,
                children: analysis.suggestion.label
              }
            )
          ] }),
          analysis.tags.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 bg-muted/30 border border-border/60 rounded-lg space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: note.tags.length > 0 ? `Current tags: ${note.tags.join(", ")}` : "This note has no tags yet." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-primary/80", children: [
              "Suggested: ",
              analysis.tags.join(", ")
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 border-t border-border shrink-0 flex flex-col gap-2", children: [
          analysis.tags.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              className: "w-full",
              size: "sm",
              onClick: () => onAcceptTags(note, analysis.tags),
              "data-ocid": "note-analyzer.accept_tags_button",
              children: "Accept Tags & Edit Note"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              size: "sm",
              className: "w-full",
              onClick: onClose,
              "data-ocid": "note-analyzer.cancel_button",
              children: "Close"
            }
          )
        ] })
      ]
    }
  );
}
function NoteAnalyzer(props) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(SectionErrorBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(NoteAnalyzerInner, { ...props }) }) });
}
function formatDate(ts) {
  return new Date(Number(ts / 1000000n)).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}
function formatTime(ts) {
  return new Date(Number(ts / 1000000n)).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}
function NoteCard({
  note,
  index,
  onEdit,
  onPreview,
  onHistory,
  onDelete,
  onShare,
  onAnalyze,
  onLock
}) {
  const togglePin = useToggleNotePin();
  const toggleFav = useToggleNoteFavorite();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 24 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, scale: 0.95 },
      transition: {
        duration: 0.28,
        delay: index * 0.04,
        ease: [0.22, 1, 0.36, 1]
      },
      className: "relative group flex flex-col bg-card border border-border rounded-xl overflow-hidden hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-smooth",
      "data-ocid": "note-card",
      children: [
        note.isPinned && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 left-0 right-0 h-0.5 bg-primary rounded-t-xl" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-base leading-snug line-clamp-2", children: note.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LockBadge, { itemId: note.id }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => toggleFav.mutate(note.id),
                  className: "p-1 rounded transition-smooth opacity-60 hover:opacity-100",
                  "aria-label": note.isFavorite ? "Unstar" : "Star",
                  "data-ocid": "note-favorite-toggle",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Star,
                    {
                      size: 15,
                      className: note.isFavorite ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => togglePin.mutate(note.id),
                  className: "p-1 rounded transition-smooth opacity-60 hover:opacity-100",
                  "aria-label": note.isPinned ? "Unpin" : "Pin",
                  "data-ocid": "note-pin-toggle",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Pin,
                    {
                      size: 15,
                      className: note.isPinned ? "fill-primary text-primary" : "text-muted-foreground"
                    }
                  )
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm line-clamp-3 leading-relaxed mb-3", children: note.content.replace(/#+\s?/g, "").replace(/\n/g, " ") }),
          note.tags.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5 mb-3", children: note.tags.map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "badge-accent", children: tag }, tag)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              "Updated ",
              formatDate(note.updatedAt)
            ] }),
            note.versions.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "·" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                note.versions.length,
                " version",
                note.versions.length !== 1 ? "s" : ""
              ] })
            ] }),
            note.shareToken && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "·" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { size: 11, className: "text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "Shared" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border/60 px-3 py-2 bg-muted/30 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-smooth", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "ghost",
              size: "sm",
              className: "h-7 px-2 text-xs",
              onClick: () => onPreview(note),
              "data-ocid": "note-preview-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 13, className: "mr-1" }),
                " Preview"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "ghost",
              size: "sm",
              className: "h-7 px-2 text-xs",
              onClick: () => onEdit(note),
              "data-ocid": "note-edit-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { size: 13, className: "mr-1" }),
                " Edit"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "ghost",
              size: "sm",
              className: "h-7 px-2 text-xs",
              onClick: () => onHistory(note),
              "data-ocid": "note-history-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(History, { size: 13, className: "mr-1" }),
                " History"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "ghost",
              size: "sm",
              className: "h-7 px-2 text-xs",
              onClick: () => onShare(note),
              "data-ocid": "note-share-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { size: 13, className: "mr-1" }),
                " Share"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "sm",
              className: "h-7 px-2 text-xs",
              onClick: () => onAnalyze(note),
              "data-ocid": "note-analyze-btn",
              "aria-label": "Analyze note",
              children: "🔍"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "sm",
              className: "h-7 px-2 text-xs",
              onClick: () => onLock(note),
              "data-ocid": "note-lock-btn",
              "aria-label": isItemLocked(note.id) ? "Manage lock" : "Set lock",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Lock,
                {
                  size: 13,
                  className: isItemLocked(note.id) ? "text-primary" : "text-muted-foreground"
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "sm",
              className: "h-7 px-2 text-xs text-destructive hover:text-destructive",
              onClick: () => onDelete(note),
              "data-ocid": "note-delete-btn",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 13 })
            }
          )
        ] })
      ]
    }
  );
}
function NoteFormModal({
  open,
  note,
  existingTitles,
  onClose
}) {
  const [title, setTitle] = reactExports.useState((note == null ? void 0 : note.title) ?? "");
  const [content, setContent] = reactExports.useState((note == null ? void 0 : note.content) ?? "");
  const [tagsStr, setTagsStr] = reactExports.useState(((note == null ? void 0 : note.tags) ?? []).join(", "));
  const [dupWarn, setDupWarn] = reactExports.useState(false);
  const addNote = useAddNote();
  const editNote = useEditNote();
  const isEdit = !!note;
  const handleOpen = reactExports.useCallback(() => {
    setTitle((note == null ? void 0 : note.title) ?? "");
    setContent((note == null ? void 0 : note.content) ?? "");
    setTagsStr(((note == null ? void 0 : note.tags) ?? []).join(", "));
    setDupWarn(false);
  }, [note]);
  const handleSave = async () => {
    const trimTitle = title.trim();
    const trimContent = content.trim();
    if (!trimTitle || !trimContent) {
      ue.error("Title and content are required.");
      return;
    }
    const isDup = !isEdit && existingTitles.some((t) => t.toLowerCase() === trimTitle.toLowerCase());
    if (isDup && !dupWarn) {
      setDupWarn(true);
      return;
    }
    const tags = tagsStr.split(",").map((t) => t.trim()).filter(Boolean);
    if (isEdit) {
      await editNote.mutateAsync({
        id: note.id,
        title: trimTitle,
        content: trimContent,
        tags
      });
      ue.success("Note updated.");
    } else {
      await addNote.mutateAsync({
        title: trimTitle,
        content: trimContent,
        tags
      });
      ue.success("Note created.");
    }
    onClose();
  };
  const isPending = addNote.isPending || editNote.isPending;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Dialog,
    {
      open,
      onOpenChange: (v) => {
        if (!v) onClose();
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        DialogContent,
        {
          className: "bg-card border-border max-w-2xl w-full",
          onOpenAutoFocus: () => handleOpen(),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-lg", children: isEdit ? "Edit Note" : "New Note" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "note-title",
                    className: "text-sm font-medium text-foreground mb-1.5 block",
                    children: "Title"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "note-title",
                    value: title,
                    onChange: (e) => {
                      setTitle(e.target.value);
                      setDupWarn(false);
                    },
                    placeholder: "Note title…",
                    className: "bg-background",
                    "data-ocid": "note-title-input"
                  }
                ),
                dupWarn && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-yellow-400 mt-1.5 flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "⚠️" }),
                  " A note with this title already exists. Save anyway?"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "note-content",
                    className: "text-sm font-medium text-foreground mb-1.5 block",
                    children: "Content"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    id: "note-content",
                    value: content,
                    onChange: (e) => setContent(e.target.value),
                    placeholder: "Write your note… (markdown supported)",
                    className: "bg-background min-h-[200px] font-mono text-sm resize-y",
                    "data-ocid": "note-content-input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "label",
                  {
                    htmlFor: "note-tags",
                    className: "text-sm font-medium text-foreground mb-1.5 flex items-center gap-1.5",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { size: 13 }),
                      " Tags",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-normal", children: "(comma separated)" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "note-tags",
                    value: tagsStr,
                    onChange: (e) => setTagsStr(e.target.value),
                    placeholder: "physics, chapter-5, important",
                    className: "bg-background",
                    "data-ocid": "note-tags-input"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", onClick: onClose, disabled: isPending, children: "Cancel" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  onClick: handleSave,
                  disabled: isPending,
                  "data-ocid": "note-save-btn",
                  children: isPending ? "Saving…" : dupWarn ? "Save Anyway" : isEdit ? "Save Changes" : "Create Note"
                }
              )
            ] })
          ]
        }
      )
    }
  );
}
function PreviewModal({
  note,
  onClose,
  overrideContent,
  readOnly,
  title
}) {
  if (!note) return null;
  const displayContent = overrideContent ?? note.content;
  const displayTitle = title ?? note.title;
  const handleDownload = () => {
    const blob = new Blob(
      [
        `${displayTitle}
${"=".repeat(displayTitle.length)}

${displayContent}`
      ],
      {
        type: "text/plain;charset=utf-8"
      }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${displayTitle.replace(/[^a-z0-9]/gi, "_")}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    ue.success("Download started.");
  };
  const renderContent = (text) => {
    return text.split("\n").map((line, idx) => {
      const key = `line-${idx}-${line.slice(0, 8)}`;
      if (/^###\s/.test(line))
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          "h4",
          {
            className: "font-display font-semibold text-base text-foreground mt-4 mb-1",
            children: line.replace(/^###\s/, "")
          },
          key
        );
      if (/^##\s/.test(line))
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          "h3",
          {
            className: "font-display font-bold text-lg text-foreground mt-5 mb-1.5",
            children: line.replace(/^##\s/, "")
          },
          key
        );
      if (/^#\s/.test(line))
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          "h2",
          {
            className: "font-display font-bold text-xl text-foreground mt-6 mb-2",
            children: line.replace(/^#\s/, "")
          },
          key
        );
      if (/^- /.test(line))
        return /* @__PURE__ */ jsxRuntimeExports.jsx("li", { className: "ml-4 text-foreground/90 text-sm list-disc", children: line.replace(/^- /, "") }, key);
      if (line === "") return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2" }, key);
      return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/90 text-sm leading-relaxed", children: line }, key);
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Dialog,
    {
      open: !!note,
      onOpenChange: (v) => {
        if (!v) onClose();
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "bg-card border-border max-w-2xl w-full max-h-[85vh] flex flex-col", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { className: "shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-lg pr-8", children: readOnly ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(History, { size: 16, className: "text-primary" }),
          displayTitle,
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: "Past Version" })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 16, className: "text-primary" }),
          displayTitle
        ] }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto border border-border/60 rounded-lg bg-background/50 p-4 my-2 min-h-[200px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-0.5", children: renderContent(displayContent) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2 shrink-0", children: [
          note.tags.length > 0 && !readOnly && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1.5 flex-1 flex-wrap", children: note.tags.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "badge-accent", children: t }, t)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", onClick: onClose, children: "Close" }),
          !readOnly && /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { onClick: handleDownload, "data-ocid": "note-download-btn", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 14, className: "mr-1.5" }),
            " Download .txt"
          ] })
        ] })
      ] })
    }
  );
}
function VersionHistoryModal({ note, onClose }) {
  const [viewingVersion, setViewingVersion] = reactExports.useState(
    null
  );
  const [confirmRestore, setConfirmRestore] = reactExports.useState(null);
  const restore = useRestoreNoteVersion();
  if (!note) return null;
  const handleRestore = async (versionIndex) => {
    await restore.mutateAsync({ id: note.id, versionIndex });
    ue.success("Version restored successfully.");
    setConfirmRestore(null);
    onClose();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: !!note && !viewingVersion && confirmRestore === null,
        onOpenChange: (v) => {
          if (!v) onClose();
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "bg-card border-border max-w-xl w-full max-h-[80vh] flex flex-col", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { className: "shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(History, { size: 16, className: "text-primary" }),
            "Version History",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground font-normal text-sm", children: [
              "· ",
              note.title
            ] })
          ] }) }),
          note.versions.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col items-center justify-center py-12 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(History, { size: 32, className: "text-muted-foreground/40 mb-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "No past versions yet." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground/60 text-xs mt-1", children: "Versions are saved each time you edit." })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto space-y-2 py-1 pr-1", children: note.versions.map((v, vIdx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, x: -16 },
              animate: { opacity: 1, x: 0 },
              transition: { delay: vIdx * 0.05 },
              className: "flex items-center justify-between gap-3 border border-border/60 rounded-lg p-3 bg-background/40 hover:border-border transition-smooth",
              "data-ocid": "version-row",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-foreground", children: [
                    "Version ",
                    note.versions.length - vIdx
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: formatTime(v.savedAt) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground/70 mt-1 line-clamp-1 font-mono", children: [
                    v.content.slice(0, 80),
                    "…"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 shrink-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      variant: "ghost",
                      size: "sm",
                      className: "h-7 px-2 text-xs",
                      onClick: () => setViewingVersion(v),
                      "data-ocid": "version-view-btn",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 12, className: "mr-1" }),
                        " View"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      variant: "ghost",
                      size: "sm",
                      className: "h-7 px-2 text-xs text-primary hover:text-primary",
                      onClick: () => setConfirmRestore(vIdx),
                      "data-ocid": "version-restore-btn",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { size: 12, className: "mr-1" }),
                        " Restore"
                      ]
                    }
                  )
                ] })
              ]
            },
            `version-${vIdx}-${String(v.savedAt)}`
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogFooter, { className: "shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", onClick: onClose, children: "Close" }) })
        ] })
      }
    ),
    viewingVersion && /* @__PURE__ */ jsxRuntimeExports.jsx(
      PreviewModal,
      {
        note,
        onClose: () => setViewingVersion(null),
        overrideContent: viewingVersion.content,
        readOnly: true,
        title: `${note.title} — Past Version`
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlertDialog,
      {
        open: confirmRestore !== null,
        onOpenChange: (v) => {
          if (!v) setConfirmRestore(null);
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { className: "bg-card border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Restore this version?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { children: "The current content will be saved as a new version before restoring. This action cannot be undone directly." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { children: "Cancel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                onClick: () => confirmRestore !== null && handleRestore(confirmRestore),
                disabled: restore.isPending,
                "data-ocid": "version-restore-confirm-btn",
                children: restore.isPending ? "Restoring…" : "Restore Version"
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
function ShareModal({ note, onClose }) {
  const [copied, setCopied] = reactExports.useState(false);
  const share = useShareNote();
  const revoke = useRevokeNoteShare();
  if (!note) return null;
  const shareUrl = note.shareToken ? `${window.location.origin}/share/${note.shareToken}` : null;
  const handleCopy = () => {
    if (!shareUrl) return;
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2e3);
      ue.success("Link copied to clipboard.");
    });
  };
  const handleGenerate = async () => {
    await share.mutateAsync(note.id);
    ue.success("Share link generated.");
  };
  const handleRevoke = async () => {
    await revoke.mutateAsync(note.id);
    ue.success("Share link revoked.");
    onClose();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Dialog,
    {
      open: !!note,
      onOpenChange: (v) => {
        if (!v) onClose();
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "bg-card border-border max-w-md w-full", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { size: 16, className: "text-primary" }),
          " Share Note"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-2 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
            "Share",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground font-medium", children: [
              '"',
              note.title,
              '"'
            ] }),
            " ",
            "with a public link."
          ] }),
          shareUrl ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 p-3 bg-background border border-border rounded-lg", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  readOnly: true,
                  value: shareUrl,
                  className: "flex-1 min-w-0 text-xs text-foreground bg-transparent outline-none font-mono",
                  "data-ocid": "share-url-input"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "ghost",
                  size: "sm",
                  className: "h-7 px-2 shrink-0",
                  onClick: handleCopy,
                  "data-ocid": "share-copy-btn",
                  children: copied ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 13, className: "text-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { size: 13 })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                size: "sm",
                className: "w-full text-destructive border-destructive/40 hover:bg-destructive/10",
                onClick: handleRevoke,
                disabled: revoke.isPending,
                "data-ocid": "share-revoke-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link2Off, { size: 13, className: "mr-1.5" }),
                  revoke.isPending ? "Revoking…" : "Revoke Share Link"
                ]
              }
            )
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              className: "w-full",
              onClick: handleGenerate,
              disabled: share.isPending,
              "data-ocid": "share-generate-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { size: 14, className: "mr-1.5" }),
                share.isPending ? "Generating…" : "Generate Share Link"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogFooter, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", onClick: onClose, children: "Close" }) })
      ] })
    }
  );
}
function NoteCardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-4 space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-full" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-2/3" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-14 rounded-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-18 rounded-full" })
    ] })
  ] });
}
function NotesPage() {
  const { data: notes = [], isLoading } = useNotes();
  const deleteNoteMutation = useDeleteNote();
  const [search, setSearch] = reactExports.useState("");
  const [activeTag, setActiveTag] = reactExports.useState(null);
  const [showFavOnly, setShowFavOnly] = reactExports.useState(false);
  const [addOpen, setAddOpen] = reactExports.useState(false);
  const [editNote, setEditNote] = reactExports.useState(null);
  const [previewNote, setPreviewNote] = reactExports.useState(null);
  const [historyNote, setHistoryNote] = reactExports.useState(null);
  const [deleteNote, setDeleteNote] = reactExports.useState(null);
  const [shareNote, setShareNote] = reactExports.useState(null);
  const [analyzeNote, setAnalyzeNote] = reactExports.useState(null);
  const [lockNote, setLockNote] = reactExports.useState(null);
  const [lockMode, setLockMode] = reactExports.useState("set");
  const allTags = reactExports.useMemo(() => {
    const set = /* @__PURE__ */ new Set();
    for (const n of notes) {
      for (const t of n.tags) {
        set.add(t);
      }
    }
    return Array.from(set).sort();
  }, [notes]);
  const filtered = reactExports.useMemo(() => {
    let result = notes;
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (n) => n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q) || n.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    if (activeTag) result = result.filter((n) => n.tags.includes(activeTag));
    if (showFavOnly) result = result.filter((n) => n.isFavorite);
    return [...result].sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return Number(b.updatedAt) - Number(a.updatedAt);
    });
  }, [notes, search, activeTag, showFavOnly]);
  const existingTitles = notes.map((n) => n.title);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col min-h-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sticky top-0 z-10 bg-card/95 backdrop-blur-sm border-b border-border px-4 sm:px-6 py-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto flex items-center justify-between gap-3 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl font-bold text-foreground", children: "Notes" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
            notes.length,
            " note",
            notes.length !== 1 ? "s" : "",
            notes.filter((n) => n.isPinned).length > 0 && ` · ${notes.filter((n) => n.isPinned).length} pinned`
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { onClick: () => setAddOpen(true), "data-ocid": "add-note-btn", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 15, className: "mr-1.5" }),
          " New Note"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto mt-3 space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Search,
            {
              size: 15,
              className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: search,
              onChange: (e) => setSearch(e.target.value),
              placeholder: "Search notes…",
              className: "pl-9 bg-background h-9 text-sm",
              "data-ocid": "notes-search-input"
            }
          ),
          search && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setSearch(""),
              className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 13 })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setShowFavOnly(!showFavOnly),
              className: `flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border transition-smooth ${showFavOnly ? "bg-yellow-400/15 border-yellow-400/40 text-yellow-400" : "border-border text-muted-foreground hover:border-foreground/30"}`,
              "data-ocid": "notes-filter-favorites",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Star,
                  {
                    size: 11,
                    className: showFavOnly ? "fill-yellow-400" : ""
                  }
                ),
                " ",
                "Favorites"
              ]
            }
          ),
          allTags.map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setActiveTag(activeTag === tag ? null : tag),
              className: `flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border transition-smooth ${activeTag === tag ? "bg-primary/15 border-primary/40 text-primary" : "border-border text-muted-foreground hover:border-foreground/30"}`,
              "data-ocid": "notes-filter-tag",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { size: 10 }),
                " ",
                tag
              ]
            },
            tag
          )),
          (activeTag || showFavOnly || search) && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => {
                setActiveTag(null);
                setShowFavOnly(false);
                setSearch("");
              },
              className: "px-3 py-1 rounded-full text-xs border border-border/60 text-muted-foreground hover:text-foreground transition-smooth flex items-center gap-1",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 10 }),
                " Clear"
              ]
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 p-4 sm:p-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: ["sk1", "sk2", "sk3", "sk4", "sk5", "sk6"].map(
      (k) => /* @__PURE__ */ jsxRuntimeExports.jsx(NoteCardSkeleton, {}, k)
    ) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        className: "flex flex-col items-center justify-center py-24 text-center",
        "data-ocid": "notes-empty-state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-2xl bg-primary/10 border-2 border-dashed border-primary/30 flex items-center justify-center mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 36, className: "text-primary/60" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold text-foreground mb-2", children: search || activeTag || showFavOnly ? "No matching notes" : "No notes yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-xs mb-6", children: search || activeTag || showFavOnly ? "Try adjusting your search or filters." : "Create your first note to get started. Capture ideas, formulas, and study notes here." }),
          !search && !activeTag && !showFavOnly && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "lg",
              onClick: () => setAddOpen(true),
              "data-ocid": "empty-state-create-btn",
              className: "gap-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 16 }),
                " Create Your First Note"
              ]
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      filtered.some((n) => n.isPinned) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Pin, { size: 12, className: "text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "Pinned" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 12, className: "text-muted-foreground" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "popLayout", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: filtered.map((note, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        NoteCard,
        {
          note,
          index: i,
          onEdit: setEditNote,
          onPreview: setPreviewNote,
          onHistory: setHistoryNote,
          onDelete: setDeleteNote,
          onShare: setShareNote,
          onAnalyze: setAnalyzeNote,
          onLock: (n) => {
            setLockNote(n);
            setLockMode(isItemLocked(n.id) ? "unlock" : "set");
          }
        },
        note.id
      )) }) })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      NoteFormModal,
      {
        open: addOpen,
        existingTitles,
        onClose: () => setAddOpen(false)
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      NoteFormModal,
      {
        open: !!editNote,
        note: editNote,
        existingTitles: existingTitles.filter((t) => t !== (editNote == null ? void 0 : editNote.title)),
        onClose: () => setEditNote(null)
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(PreviewModal, { note: previewNote, onClose: () => setPreviewNote(null) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      VersionHistoryModal,
      {
        note: historyNote,
        onClose: () => setHistoryNote(null)
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ShareModal, { note: shareNote, onClose: () => setShareNote(null) }),
    analyzeNote && /* @__PURE__ */ jsxRuntimeExports.jsx(
      NoteAnalyzer,
      {
        note: analyzeNote,
        onClose: () => setAnalyzeNote(null),
        onAcceptTags: (note, suggestedTags) => {
          setAnalyzeNote(null);
          setEditNote({
            ...note,
            tags: [.../* @__PURE__ */ new Set([...note.tags, ...suggestedTags])]
          });
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      DeletePasswordModal,
      {
        open: !!deleteNote,
        itemName: (deleteNote == null ? void 0 : deleteNote.title) ?? "",
        itemType: "note",
        onCancel: () => setDeleteNote(null),
        onConfirm: async () => {
          if (!deleteNote) return;
          await deleteNoteMutation.mutateAsync(deleteNote.id);
          ue.success("Note deleted.");
          setDeleteNote(null);
        }
      }
    ),
    lockNote && /* @__PURE__ */ jsxRuntimeExports.jsx(
      FileLockModal,
      {
        open: !!lockNote,
        mode: lockMode,
        itemId: lockNote.id,
        itemName: lockNote.title,
        onClose: () => setLockNote(null)
      }
    )
  ] });
}
export {
  NotesPage as default
};
