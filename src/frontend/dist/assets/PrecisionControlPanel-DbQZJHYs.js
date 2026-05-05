import { j as jsxRuntimeExports, r as reactExports, aj as Settings2, A as AnimatePresence, m as motion, aS as Gauge, X, T as Trash2, V as RotateCcw, Z as Zap, aN as Layers, L as Lock, S as Shield, e as Eye, H as ChevronDown } from "./index-DejwtqRQ.js";
import { C as Clock } from "./clock-BLJTdzBc.js";
import { N as Navigation } from "./navigation-DMx80aUO.js";
class PrecisionErrorBoundary extends reactExports.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center h-full gap-3 p-8 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Settings2, { className: "w-8 h-8 text-zinc-600" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-zinc-400", children: "Feature temporarily unavailable" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => this.setState({ hasError: false }),
            className: "text-xs text-green-400 hover:underline",
            children: "Try again"
          }
        )
      ] });
    }
    return this.props.children;
  }
}
const LS_KEY = "rps-vault-precision-settings";
const DEFAULTS = {
  gesturePadEnabled: true,
  gestureSensitivity: 0.6,
  trainingMode: false,
  customGestures: [],
  commandAnimSpeed: "normal",
  commandAutoExecuteSecs: 0,
  commandShowHistory: true,
  dualUiMode: "casual",
  longPressThresholdMs: 500,
  predictiveActions: true,
  muscleMemory: true,
  privacyMode: false,
  privacyPassword: "",
  blurIntensity: "medium",
  maxActionHistory: 20,
  backgroundTasks: true,
  idleThresholdMins: 2,
  multiLayerNav: true,
  navStackDepth: 10,
  contextAwareHeader: true
};
function loadSettings() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return { ...DEFAULTS };
    return { ...DEFAULTS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULTS };
  }
}
function saveSettings(s) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(s));
  } catch {
  }
}
function getPrecisionSettings() {
  return loadSettings();
}
function Toggle({ id, checked, onChange, label, desc }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 py-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: id, className: "text-sm text-zinc-200 cursor-pointer", children: label }),
      desc && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-500 mt-0.5", children: desc })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        id,
        role: "switch",
        "aria-checked": checked,
        onClick: () => {
          try {
            onChange(!checked);
          } catch {
          }
        },
        "data-ocid": `precision.${id}.toggle`,
        className: `relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500/60 ${checked ? "bg-green-500" : "bg-zinc-700"}`,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-200 ${checked ? "translate-x-4" : "translate-x-0.5"}`
          }
        )
      }
    )
  ] });
}
function SelectRow({
  id,
  label,
  value,
  options,
  onChange
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 py-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: id, className: "text-sm text-zinc-200", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "select",
      {
        id,
        value,
        onChange: (e) => {
          try {
            const raw = e.target.value;
            const parsed = typeof value === "number" ? Number(raw) : raw;
            onChange(parsed);
          } catch {
          }
        },
        "data-ocid": `precision.${id}.select`,
        className: "text-xs text-zinc-200 bg-zinc-800 border border-zinc-700/60 rounded-lg px-2 py-1.5 outline-none focus:border-green-500/50 cursor-pointer",
        children: options.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: o.value, children: o.label }, String(o.value)))
      }
    )
  ] });
}
function SectionBlock({
  icon,
  title,
  id,
  isOpen,
  onToggle,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-zinc-700/40 rounded-xl overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: onToggle,
        "data-ocid": `precision.section.${id}`,
        className: "w-full flex items-center gap-3 px-4 py-3 bg-zinc-800/40 hover:bg-zinc-800/70 transition-colors text-left",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-400 shrink-0", children: icon }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 text-sm font-medium text-zinc-100", children: title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ChevronDown,
            {
              className: `w-4 h-4 text-zinc-500 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { initial: false, children: isOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { height: 0, opacity: 0 },
        animate: { height: "auto", opacity: 1 },
        exit: { height: 0, opacity: 0 },
        transition: { duration: 0.2 },
        className: "overflow-hidden",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-2 pb-3 bg-zinc-900/70 divide-y divide-zinc-700/30", children })
      },
      "body"
    ) })
  ] });
}
function PrecisionControlPanelInner({
  isOpen,
  onClose
}) {
  const [settings, setSettings] = reactExports.useState(loadSettings);
  const [openSections, setOpenSections] = reactExports.useState(
    /* @__PURE__ */ new Set(["gesture"])
  );
  const [showPasswordInput, setShowPasswordInput] = reactExports.useState(false);
  const [passwordDraft, setPasswordDraft] = reactExports.useState("");
  const [savedBanner, setSavedBanner] = reactExports.useState(false);
  reactExports.useEffect(() => {
    try {
      saveSettings(settings);
    } catch {
    }
  }, [settings]);
  reactExports.useEffect(() => {
    if (!isOpen) return;
    const handle = (e) => {
      if (e.key === "Escape") {
        try {
          onClose();
        } catch {
        }
      }
    };
    document.addEventListener("keydown", handle);
    return () => document.removeEventListener("keydown", handle);
  }, [isOpen, onClose]);
  const update = reactExports.useCallback(
    (key, value) => {
      try {
        setSettings((prev) => ({ ...prev, [key]: value }));
        setSavedBanner(true);
        setTimeout(() => setSavedBanner(false), 1500);
      } catch {
      }
    },
    []
  );
  const toggleSection = reactExports.useCallback((id) => {
    setOpenSections((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);
  const resetDefaults = reactExports.useCallback(() => {
    try {
      setSettings({ ...DEFAULTS });
      setSavedBanner(true);
      setTimeout(() => setSavedBanner(false), 1500);
    } catch {
    }
  }, []);
  const deleteCustomGesture = reactExports.useCallback((id) => {
    try {
      setSettings((prev) => ({
        ...prev,
        customGestures: prev.customGestures.filter((g) => g.id !== id)
      }));
    } catch {
    }
  }, []);
  const setPrivacyPassword = reactExports.useCallback(() => {
    try {
      if (!passwordDraft.trim()) return;
      update("privacyPassword", passwordDraft.trim());
      setPasswordDraft("");
      setShowPasswordInput(false);
    } catch {
    }
  }, [passwordDraft, update]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: isOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.2 },
        className: "fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm",
        onClick: onClose
      },
      "pcp-backdrop"
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { x: "100%" },
        animate: { x: 0 },
        exit: { x: "100%" },
        transition: { type: "spring", stiffness: 300, damping: 30 },
        "data-ocid": "precision.panel",
        className: "fixed inset-y-0 right-0 z-[90] w-full max-w-md flex flex-col",
        style: {
          background: "rgb(9 9 11 / 0.98)",
          borderLeft: "1px solid rgb(63 63 70 / 0.5)"
        },
        onClick: (e) => e.stopPropagation(),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-5 py-4 border-b border-zinc-700/50 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-green-500/15 border border-green-500/30 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Gauge, { className: "w-4 h-4 text-green-400" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-zinc-100", children: "Precision Controls" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-500", children: "Advanced interaction settings" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              savedBanner && /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.span,
                {
                  initial: { opacity: 0, y: -4 },
                  animate: { opacity: 1, y: 0 },
                  exit: { opacity: 0 },
                  className: "text-xs text-green-400",
                  children: "Saved"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: onClose,
                  "data-ocid": "precision.close_button",
                  className: "w-8 h-8 flex items-center justify-center rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/60 transition-colors",
                  "aria-label": "Close precision controls",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto px-5 py-4 space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              SectionBlock,
              {
                id: "gesture",
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4" }),
                title: "Gesture System",
                isOpen: openSections.has("gesture"),
                onToggle: () => toggleSection("gesture"),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Toggle,
                    {
                      id: "gesturePadEnabled",
                      checked: settings.gesturePadEnabled,
                      onChange: (v) => update("gesturePadEnabled", v),
                      label: "Gesture Pad",
                      desc: "Enable the floating gesture drawing pad"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-2 space-y-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "label",
                        {
                          htmlFor: "gestureSensitivityRange",
                          className: "text-sm text-zinc-200",
                          children: "Sensitivity"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-zinc-400 font-mono", children: settings.gestureSensitivity.toFixed(1) })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        type: "range",
                        id: "gestureSensitivityRange",
                        min: "0.1",
                        max: "1.0",
                        step: "0.1",
                        value: settings.gestureSensitivity,
                        onChange: (e) => update(
                          "gestureSensitivity",
                          Number.parseFloat(e.target.value)
                        ),
                        "data-ocid": "precision.gestureSensitivity.input",
                        className: "w-full accent-green-500 cursor-pointer",
                        "aria-label": "Gesture sensitivity"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-[10px] text-zinc-600", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Low (0.1)" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "High (1.0)" })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Toggle,
                    {
                      id: "trainingMode",
                      checked: settings.trainingMode,
                      onChange: (v) => update("trainingMode", v),
                      label: "Training Mode",
                      desc: "Record new gestures from the gesture pad"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-2 space-y-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-zinc-500", children: [
                      "Custom Gestures (",
                      settings.customGestures.length,
                      ")"
                    ] }),
                    settings.customGestures.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-600 italic", children: "No custom gestures yet — draw in training mode to add one." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1", children: settings.customGestures.map((g) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-800/60 border border-zinc-700/40",
                        "data-ocid": `precision.custom_gesture.${g.id}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex-1 text-xs text-zinc-300", children: [
                            g.name,
                            " →",
                            " ",
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-400", children: g.action })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "button",
                            {
                              type: "button",
                              onClick: () => deleteCustomGesture(g.id),
                              "data-ocid": `precision.delete_gesture.${g.id}`,
                              className: "text-zinc-600 hover:text-red-400 transition-colors",
                              "aria-label": `Delete gesture ${g.name}`,
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
                            }
                          )
                        ]
                      },
                      g.id
                    )) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: resetDefaults,
                      "data-ocid": "precision.reset_button",
                      className: "flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-300 transition-colors",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "w-3 h-3" }),
                        "Reset all to defaults"
                      ]
                    }
                  ) })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              SectionBlock,
              {
                id: "command",
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Settings2, { className: "w-4 h-4" }),
                title: "Command Panel",
                isOpen: openSections.has("command"),
                onToggle: () => toggleSection("command"),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectRow,
                    {
                      id: "commandAnimSpeed",
                      label: "Animation speed",
                      value: settings.commandAnimSpeed,
                      options: [
                        { value: "fast", label: "Fast" },
                        { value: "normal", label: "Normal" },
                        { value: "slow", label: "Slow" }
                      ],
                      onChange: (v) => update("commandAnimSpeed", v)
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectRow,
                    {
                      id: "commandAutoExecuteSecs",
                      label: "Auto-execute after",
                      value: settings.commandAutoExecuteSecs,
                      options: [
                        { value: 0, label: "Never" },
                        { value: 2, label: "2 seconds" },
                        { value: 5, label: "5 seconds" },
                        { value: 10, label: "10 seconds" }
                      ],
                      onChange: (v) => update("commandAutoExecuteSecs", v)
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Toggle,
                    {
                      id: "commandShowHistory",
                      checked: settings.commandShowHistory,
                      onChange: (v) => update("commandShowHistory", v),
                      label: "Show command history",
                      desc: "Display recently used commands in the panel"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              SectionBlock,
              {
                id: "interaction",
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Layers, { className: "w-4 h-4" }),
                title: "Interaction",
                isOpen: openSections.has("interaction"),
                onToggle: () => toggleSection("interaction"),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectRow,
                    {
                      id: "dualUiMode",
                      label: "UI Mode",
                      value: settings.dualUiMode,
                      options: [
                        { value: "casual", label: "Casual — simple & clean" },
                        { value: "hardcore", label: "Hardcore — dense & powerful" }
                      ],
                      onChange: (v) => update("dualUiMode", v)
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectRow,
                    {
                      id: "longPressThresholdMs",
                      label: "Long press threshold",
                      value: settings.longPressThresholdMs,
                      options: [
                        { value: 300, label: "300ms (fast)" },
                        { value: 500, label: "500ms (normal)" },
                        { value: 800, label: "800ms (slow)" }
                      ],
                      onChange: (v) => update("longPressThresholdMs", v)
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Toggle,
                    {
                      id: "predictiveActions",
                      checked: settings.predictiveActions,
                      onChange: (v) => update("predictiveActions", v),
                      label: "Predictive actions",
                      desc: "Suggest next actions based on your workflow"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Toggle,
                    {
                      id: "muscleMemory",
                      checked: settings.muscleMemory,
                      onChange: (v) => update("muscleMemory", v),
                      label: "Muscle memory suggestions",
                      desc: "Learn frequent actions and offer shortcuts"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              SectionBlock,
              {
                id: "privacy",
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-4 h-4" }),
                title: "Privacy",
                isOpen: openSections.has("privacy"),
                onToggle: () => toggleSection("privacy"),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Toggle,
                    {
                      id: "privacyMode",
                      checked: settings.privacyMode,
                      onChange: (v) => update("privacyMode", v),
                      label: "Privacy Mode",
                      desc: "Blur sensitive sections when others are nearby"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectRow,
                    {
                      id: "blurIntensity",
                      label: "Blur intensity",
                      value: settings.blurIntensity,
                      options: [
                        { value: "light", label: "Light" },
                        { value: "medium", label: "Medium" },
                        { value: "heavy", label: "Heavy" }
                      ],
                      onChange: (v) => update("blurIntensity", v)
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-2 space-y-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-zinc-200", children: "Privacy Password" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                        settings.privacyPassword && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-green-400", children: "Set ✓" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "button",
                          {
                            type: "button",
                            onClick: () => setShowPasswordInput((v) => !v),
                            "data-ocid": "precision.set_privacy_password_button",
                            className: "flex items-center gap-1 text-xs text-zinc-400 hover:text-zinc-200 transition-colors",
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-3.5 h-3.5" }),
                              settings.privacyPassword ? "Change" : "Set"
                            ]
                          }
                        )
                      ] })
                    ] }),
                    showPasswordInput && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "input",
                        {
                          type: "password",
                          value: passwordDraft,
                          onChange: (e) => setPasswordDraft(e.target.value),
                          placeholder: "Enter new password",
                          "data-ocid": "precision.privacy_password.input",
                          className: "flex-1 px-3 py-1.5 text-sm rounded-lg bg-zinc-800 border border-zinc-700/60 text-zinc-100 placeholder:text-zinc-600 outline-none focus:border-green-500/50",
                          onKeyDown: (e) => {
                            if (e.key === "Enter") setPrivacyPassword();
                          }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: setPrivacyPassword,
                          "data-ocid": "precision.save_password_button",
                          className: "px-3 py-1.5 text-xs rounded-lg bg-green-500/20 border border-green-500/40 text-green-300 hover:bg-green-500/30 transition-colors",
                          children: "Save"
                        }
                      )
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              SectionBlock,
              {
                id: "performance",
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4" }),
                title: "Performance",
                isOpen: openSections.has("performance"),
                onToggle: () => toggleSection("performance"),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectRow,
                    {
                      id: "maxActionHistory",
                      label: "Max action history",
                      value: settings.maxActionHistory,
                      options: [
                        { value: 10, label: "10 actions" },
                        { value: 20, label: "20 actions" },
                        { value: 50, label: "50 actions" }
                      ],
                      onChange: (v) => update("maxActionHistory", v)
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Toggle,
                    {
                      id: "backgroundTasks",
                      checked: settings.backgroundTasks,
                      onChange: (v) => update("backgroundTasks", v),
                      label: "Background tasks",
                      desc: "Allow sync and cleanup to run when idle"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectRow,
                    {
                      id: "idleThresholdMins",
                      label: "Idle detection",
                      value: settings.idleThresholdMins,
                      options: [
                        { value: 1, label: "1 minute" },
                        { value: 2, label: "2 minutes" },
                        { value: 5, label: "5 minutes" }
                      ],
                      onChange: (v) => update("idleThresholdMins", v)
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              SectionBlock,
              {
                id: "navigation",
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Navigation, { className: "w-4 h-4" }),
                title: "Navigation",
                isOpen: openSections.has("navigation"),
                onToggle: () => toggleSection("navigation"),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Toggle,
                    {
                      id: "multiLayerNav",
                      checked: settings.multiLayerNav,
                      onChange: (v) => update("multiLayerNav", v),
                      label: "Multi-layer navigation",
                      desc: "Stack-based nav with clean multi-step back"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectRow,
                    {
                      id: "navStackDepth",
                      label: "Nav stack depth",
                      value: settings.navStackDepth,
                      options: [
                        { value: 5, label: "5 levels" },
                        { value: 10, label: "10 levels" },
                        { value: 20, label: "20 levels" }
                      ],
                      onChange: (v) => update("navStackDepth", v)
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Toggle,
                    {
                      id: "contextAwareHeader",
                      checked: settings.contextAwareHeader,
                      onChange: (v) => update("contextAwareHeader", v),
                      label: "Context-aware header",
                      desc: "Header adapts to time of day and usage pattern"
                    }
                  )
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-3 border-t border-zinc-700/40 shrink-0 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: resetDefaults,
                "data-ocid": "precision.reset_all_button",
                className: "flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-300 transition-colors",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "w-3.5 h-3.5" }),
                  "Reset all defaults"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-zinc-600", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Changes auto-save" })
            ] })
          ] })
        ]
      },
      "pcp-panel"
    )
  ] }) });
}
function PrecisionControlPanel(props) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(PrecisionErrorBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(PrecisionControlPanelInner, { ...props }) });
}
export {
  PrecisionControlPanel,
  getPrecisionSettings
};
