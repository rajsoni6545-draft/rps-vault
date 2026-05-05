var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { h as createLucideIcon, j as jsxRuntimeExports, r as reactExports, t as Skeleton, B as Button, T as Trash2, ao as CalendarDays, i as Badge, c as Label, I as Input } from "./index-DejwtqRQ.js";
import { u as useStudySessions, a as useMarkSessionComplete, b as useDeleteStudySession, C as Card, c as CardHeader, d as CardContent, e as useAddStudySession } from "./useStudy-C4MVOM3d.js";
import { d as Dialog, e as DialogContent, f as DialogHeader, g as DialogTitle } from "./dialog-CLjGWAfI.js";
import { T as Textarea } from "./textarea-CbKeqK44.js";
import { P as Plus } from "./plus-DyG5mP0Z.js";
import { C as CircleCheck } from "./circle-check-Dn4-vAJG.js";
import { C as Clock } from "./clock-BLJTdzBc.js";
import "./index-Xsrgrkm7.js";
import "./index-DFtNDvt9.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]];
const Circle = createLucideIcon("circle", __iconNode);
class ErrorBoundary extends reactExports.Component {
  constructor() {
    super(...arguments);
    __publicField(this, "state", { hasError: false });
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError)
      return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6 text-muted-foreground text-sm", children: "Feature unavailable. Try again." });
    return this.props.children;
  }
}
function formatScheduled(ts) {
  try {
    return new Date(Number(ts)).toLocaleString(void 0, {
      dateStyle: "medium",
      timeStyle: "short"
    });
  } catch {
    return "—";
  }
}
function AddSessionModal({
  open,
  onClose
}) {
  const addSession = useAddStudySession();
  const [form, setForm] = reactExports.useState({
    title: "",
    description: "",
    scheduledAt: "",
    durationMinutes: "60"
  });
  function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim() || !form.scheduledAt) return;
    const ts = new Date(form.scheduledAt).getTime();
    addSession.mutate(
      {
        title: form.title.trim(),
        description: form.description.trim(),
        scheduledAt: ts,
        durationMinutes: Number(form.durationMinutes) || 60
      },
      {
        onSuccess: () => {
          setForm({
            title: "",
            description: "",
            scheduledAt: "",
            durationMinutes: "60"
          });
          onClose();
        }
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "sm:max-w-md", "data-ocid": "study-planner.dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Add Study Session" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4 pt-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "sp-title", children: "Title" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "sp-title",
            "data-ocid": "study-planner.input",
            placeholder: "e.g. Math Chapter 5 Review",
            value: form.title,
            onChange: (e) => setForm((f) => ({ ...f, title: e.target.value })),
            required: true
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "sp-desc", children: "Description (optional)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            id: "sp-desc",
            placeholder: "What will you study?",
            value: form.description,
            onChange: (e) => setForm((f) => ({ ...f, description: e.target.value })),
            rows: 2
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "sp-date", children: "Date & Time" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "sp-date",
              type: "datetime-local",
              value: form.scheduledAt,
              onChange: (e) => setForm((f) => ({ ...f, scheduledAt: e.target.value })),
              required: true
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "sp-dur", children: "Duration (min)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "sp-dur",
              type: "number",
              min: 5,
              max: 480,
              value: form.durationMinutes,
              onChange: (e) => setForm((f) => ({ ...f, durationMinutes: e.target.value }))
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 justify-end pt-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            onClick: onClose,
            "data-ocid": "study-planner.cancel_button",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            disabled: addSession.isPending,
            "data-ocid": "study-planner.submit_button",
            children: addSession.isPending ? "Adding…" : "Add Session"
          }
        )
      ] })
    ] })
  ] }) });
}
function SessionCard({ session }) {
  const markComplete = useMarkSessionComplete();
  const deleteSession = useDeleteStudySession();
  const isCompleted = session.isCompleted;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Card,
    {
      "data-ocid": `study-planner.item.${session.id}`,
      className: `transition-smooth ${isCompleted ? "opacity-60" : ""}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-2 flex flex-row items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => !isCompleted && markComplete.mutate(session.id),
              disabled: isCompleted || markComplete.isPending,
              className: "mt-0.5 shrink-0 text-muted-foreground hover:text-primary transition-colors disabled:cursor-default",
              "aria-label": isCompleted ? "Completed" : "Mark complete",
              children: isCompleted ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-5 h-5 text-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Circle, { className: "w-5 h-5" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: `font-medium text-sm leading-snug ${isCompleted ? "line-through text-muted-foreground" : "text-foreground"}`,
                children: session.title
              }
            ),
            session.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 line-clamp-2", children: session.description })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => deleteSession.mutate(session.id),
              disabled: deleteSession.isPending,
              "data-ocid": `study-planner.delete_button.${session.id}`,
              className: "shrink-0 text-muted-foreground/50 hover:text-destructive transition-colors",
              "aria-label": "Delete session",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-0 pl-11 flex flex-wrap gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "w-3 h-3" }),
            formatScheduled(session.scheduledAt)
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
            session.durationMinutes.toString(),
            " min"
          ] }),
          isCompleted && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-[10px] py-0", children: "Completed" })
        ] })
      ]
    }
  );
}
function StudyPlannerContent() {
  const { data: sessions = [], isLoading } = useStudySessions();
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  const upcoming = sessions.filter((s) => !s.isCompleted);
  const completed = sessions.filter((s) => s.isCompleted);
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 w-full rounded-lg" }, i)) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Study Planner" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Schedule and track your study sessions" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: () => setModalOpen(true),
          "data-ocid": "study-planner.open_modal_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-2" }),
            "Add Session"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3", children: [
          "Upcoming (",
          upcoming.length,
          ")"
        ] }),
        upcoming.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            "data-ocid": "study-planner.empty_state",
            className: "text-center py-10 text-muted-foreground text-sm border border-dashed border-border rounded-lg",
            children: "No upcoming sessions. Add one to get started!"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3", children: upcoming.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SessionCard, { session: s }, s.id.toString())) })
      ] }),
      completed.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3", children: [
          "Completed (",
          completed.length,
          ")"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3", children: completed.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SessionCard, { session: s }, s.id.toString())) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AddSessionModal, { open: modalOpen, onClose: () => setModalOpen(false) })
  ] });
}
function StudyPlannerPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ErrorBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6 max-w-5xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StudyPlannerContent, {}) }) });
}
export {
  StudyPlannerPage as default
};
