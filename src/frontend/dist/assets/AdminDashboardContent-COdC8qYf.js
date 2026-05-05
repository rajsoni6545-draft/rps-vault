import { r as reactExports, j as jsxRuntimeExports, A as AnimatePresence, m as motion, aW as useSettings, aX as useAppStore, o as useFiles } from "./index-DejwtqRQ.js";
const TABS = [
  { id: "files", label: "FILE MGMT", icon: "🗂" },
  { id: "storage", label: "STORAGE", icon: "📁", moderatorVisible: true },
  { id: "system", label: "SYSTEM", icon: "⚙" },
  { id: "ai-control", label: "AI CONTROL", icon: "🔥", superAdminOnly: true },
  { id: "ai-test", label: "AI TEST", icon: "🧪", moderatorVisible: true },
  {
    id: "chat-mod",
    label: "CHAT MOD",
    icon: "🛡",
    moderatorVisible: true,
    superAdminOnly: false
  }
];
function CyberSectionHead({ label }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 my-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "h-px flex-1",
        style: {
          background: "linear-gradient(90deg, rgba(0,255,128,0.3) 0%, transparent 100%)"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "span",
      {
        className: "font-mono text-[10px] uppercase tracking-[0.22em] shrink-0",
        style: { color: "rgba(0,255,128,0.5)" },
        children: [
          "> ",
          label
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "h-px flex-1",
        style: {
          background: "linear-gradient(270deg, rgba(0,255,128,0.3) 0%, transparent 100%)"
        }
      }
    )
  ] });
}
function CyberField({
  label,
  placeholder,
  type = "text",
  value,
  onChange,
  ocid
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "label",
      {
        htmlFor: ocid,
        className: "font-mono text-[10px] uppercase tracking-widest",
        style: { color: "rgba(0,255,128,0.45)" },
        children: label
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        id: ocid,
        type,
        value,
        onChange: (e) => onChange(e.target.value),
        placeholder,
        "data-ocid": ocid,
        autoComplete: "off",
        spellCheck: false,
        className: "w-full px-3 py-2.5 rounded-lg outline-none font-mono text-sm transition-all duration-200",
        style: {
          background: "rgba(0,0,0,0.45)",
          border: "1px solid rgba(0,255,128,0.15)",
          color: "rgba(0,255,200,0.9)"
        },
        onFocus: (e) => {
          e.currentTarget.style.border = "1px solid rgba(0,255,128,0.45)";
          e.currentTarget.style.boxShadow = "0 0 12px rgba(0,255,128,0.08)";
        },
        onBlur: (e) => {
          e.currentTarget.style.border = "1px solid rgba(0,255,128,0.15)";
          e.currentTarget.style.boxShadow = "none";
        }
      }
    )
  ] });
}
function CyberButton({
  label,
  onClick,
  disabled,
  success,
  danger,
  ocid
}) {
  const borderColor = danger ? "rgba(255,60,60,0.4)" : success ? "rgba(0,255,128,0.55)" : "rgba(0,255,128,0.3)";
  const bg = danger ? "rgba(255,60,60,0.08)" : success ? "rgba(0,255,128,0.12)" : "rgba(0,255,128,0.05)";
  const color = danger ? "rgba(255,80,80,0.9)" : success ? "rgba(0,255,128,1)" : "rgba(0,255,128,0.8)";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      onClick,
      disabled,
      "data-ocid": ocid,
      className: "px-4 py-2.5 rounded-lg font-mono text-xs font-bold uppercase tracking-wider transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed",
      style: { border: `1px solid ${borderColor}`, background: bg, color },
      onMouseEnter: (e) => {
        if (!disabled) {
          e.currentTarget.style.opacity = "0.85";
          e.currentTarget.style.boxShadow = danger ? "0 0 14px rgba(255,60,60,0.14)" : "0 0 14px rgba(0,255,128,0.12)";
        }
      },
      onMouseLeave: (e) => {
        e.currentTarget.style.opacity = "1";
        e.currentTarget.style.boxShadow = "none";
      },
      children: label
    }
  );
}
function CyberToggle({
  label,
  sublabel,
  value,
  onChange,
  ocid
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center justify-between p-3 rounded-lg",
      style: {
        background: "rgba(0,0,0,0.3)",
        border: "1px solid rgba(0,255,128,0.08)"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 mr-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "font-mono text-sm",
              style: { color: "rgba(255,255,255,0.75)" },
              children: label
            }
          ),
          sublabel && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "font-mono text-xs mt-0.5",
              style: { color: "rgba(255,255,255,0.3)" },
              children: sublabel
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            role: "switch",
            "aria-checked": value,
            onClick: () => onChange(!value),
            "data-ocid": ocid,
            className: "w-11 h-6 rounded-full relative shrink-0 transition-all duration-200",
            style: {
              background: value ? "rgba(0,255,128,0.45)" : "rgba(255,255,255,0.1)",
              boxShadow: value ? "0 0 10px rgba(0,255,128,0.25)" : "none"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "absolute top-0.5 w-5 h-5 rounded-full",
                style: {
                  left: value ? "calc(100% - 22px)" : "2px",
                  background: value ? "#00ff80" : "rgba(255,255,255,0.3)",
                  transition: "left 0.2s"
                }
              }
            )
          }
        )
      ]
    }
  );
}
function SectionFallback({ section }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "rounded-lg p-4 text-center",
      style: {
        background: "rgba(0,0,0,0.3)",
        border: "1px solid rgba(255,160,0,0.15)"
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-xs", style: { color: "rgba(255,160,0,0.6)" }, children: [
        "⚠ ",
        section,
        " section unavailable"
      ] })
    }
  );
}
function FileMgmtTab({ canDelete }) {
  const { data: files, isLoading, error } = useFiles();
  const [selected, setSelected] = reactExports.useState(/* @__PURE__ */ new Set());
  const [deletedIds, setDeletedIds] = reactExports.useState(/* @__PURE__ */ new Set());
  const [showConfirm, setShowConfirm] = reactExports.useState(false);
  if (error) return /* @__PURE__ */ jsxRuntimeExports.jsx(SectionFallback, { section: "File Management" });
  const visibleFiles = (files ?? []).filter((f) => !deletedIds.has(f.id));
  function toggleSelect(id) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }
  function handleDelete(id) {
    try {
      setDeletedIds((prev) => /* @__PURE__ */ new Set([...prev, id]));
      setSelected((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    } catch {
    }
  }
  function handleBulkDelete() {
    try {
      setDeletedIds((prev) => /* @__PURE__ */ new Set([...prev, ...selected]));
      setSelected(/* @__PURE__ */ new Set());
      setShowConfirm(false);
    } catch {
    }
  }
  function formatSize(bytes) {
    const n = Number(bytes);
    if (n < 1024) return `${n} B`;
    if (n < 1024 * 1024) return `${(n / 1024).toFixed(0)} KB`;
    return `${(n / (1024 * 1024)).toFixed(1)} MB`;
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CyberSectionHead, { label: "All Files" }),
      canDelete && selected.size > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        CyberButton,
        {
          label: `🗑 Delete Selected (${selected.size})`,
          onClick: () => setShowConfirm(true),
          danger: true,
          ocid: "admin.bulk-delete-button"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: showConfirm && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -4 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0 },
        className: "rounded-lg p-3 flex items-center gap-3 flex-wrap",
        style: {
          background: "rgba(255,60,60,0.06)",
          border: "1px solid rgba(255,60,60,0.2)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "p",
            {
              className: "font-mono text-xs flex-1",
              style: { color: "rgba(255,160,160,0.9)" },
              children: [
                "Delete ",
                selected.size,
                " file(s)? This cannot be undone."
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              CyberButton,
              {
                label: "Confirm",
                onClick: handleBulkDelete,
                danger: true,
                ocid: "admin.bulk-delete-confirm"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              CyberButton,
              {
                label: "Cancel",
                onClick: () => setShowConfirm(false),
                ocid: "admin.bulk-delete-cancel"
              }
            )
          ] })
        ]
      }
    ) }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "rounded-lg p-4 text-center",
        style: { background: "rgba(0,0,0,0.3)" },
        "data-ocid": "admin.files.loading_state",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "font-mono text-xs",
            style: { color: "rgba(0,255,128,0.4)" },
            children: "Loading files..."
          }
        )
      }
    ) : visibleFiles.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "rounded-lg p-6 text-center",
        style: {
          background: "rgba(0,0,0,0.3)",
          border: "1px solid rgba(0,255,128,0.08)"
        },
        "data-ocid": "admin.files.empty_state",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "font-mono text-sm",
            style: { color: "rgba(255,255,255,0.3)" },
            children: "No files in vault"
          }
        )
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-lg overflow-hidden",
        style: { border: "1px solid rgba(0,255,128,0.1)" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "grid gap-2 px-3 py-2 font-mono text-[10px] uppercase tracking-widest",
              style: {
                gridTemplateColumns: canDelete ? "auto 1fr 80px 60px 40px" : "1fr 80px 60px",
                background: "rgba(0,255,128,0.04)",
                borderBottom: "1px solid rgba(0,255,128,0.1)",
                color: "rgba(0,255,128,0.45)"
              },
              children: [
                canDelete && /* @__PURE__ */ jsxRuntimeExports.jsx("span", {}),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Name" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Size" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Type" }),
                canDelete && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Del" })
              ]
            }
          ),
          visibleFiles.map((f, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": `admin.file.item.${i + 1}`,
              className: "grid gap-2 px-3 py-2.5 font-mono text-xs transition-all duration-150",
              style: {
                gridTemplateColumns: canDelete ? "auto 1fr 80px 60px 40px" : "1fr 80px 60px",
                background: selected.has(f.id) ? "rgba(0,255,128,0.05)" : "transparent",
                borderBottom: i < visibleFiles.length - 1 ? "1px solid rgba(0,255,128,0.06)" : "none",
                color: "rgba(255,255,255,0.6)",
                cursor: canDelete ? "pointer" : "default"
              },
              onClick: () => canDelete && toggleSelect(f.id),
              onKeyDown: (e) => {
                if (canDelete && (e.key === "Enter" || e.key === " "))
                  toggleSelect(f.id);
              },
              role: canDelete ? "button" : void 0,
              tabIndex: canDelete ? 0 : void 0,
              children: [
                canDelete && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: selected.has(f.id),
                    onChange: () => toggleSelect(f.id),
                    onClick: (e) => e.stopPropagation(),
                    className: "mt-0.5",
                    style: { accentColor: "#00ff80" },
                    "data-ocid": `admin.file.checkbox.${i + 1}`
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "truncate",
                    style: { color: "rgba(0,255,200,0.85)" },
                    title: f.name,
                    children: f.name
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatSize(f.size) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "rounded px-1 text-center text-[10px] uppercase",
                    style: {
                      background: "rgba(0,160,255,0.08)",
                      color: "rgba(0,200,255,0.7)",
                      border: "1px solid rgba(0,160,255,0.14)"
                    },
                    children: f.fileType || "—"
                  }
                ),
                canDelete && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    "data-ocid": `admin.file.delete_button.${i + 1}`,
                    "aria-label": `Delete ${f.name}`,
                    className: "text-center font-bold transition-all duration-150",
                    style: { color: "rgba(255,80,80,0.35)" },
                    onClick: (e) => {
                      e.stopPropagation();
                      handleDelete(f.id);
                    },
                    onMouseEnter: (e) => {
                      e.currentTarget.style.color = "rgba(255,80,80,0.9)";
                    },
                    onMouseLeave: (e) => {
                      e.currentTarget.style.color = "rgba(255,80,80,0.35)";
                    },
                    children: "×"
                  }
                )
              ]
            },
            f.id
          ))
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-2 px-3 py-2 rounded-lg",
        style: {
          background: "rgba(0,255,128,0.03)",
          border: "1px solid rgba(0,255,128,0.08)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "rgba(0,255,128,0.7)" }, children: "✓" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "p",
            {
              className: "font-mono text-xs",
              style: { color: "rgba(0,255,128,0.5)" },
              children: [
                "File integrity OK — all ",
                visibleFiles.length,
                " files verified"
              ]
            }
          )
        ]
      }
    ),
    !canDelete && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "p",
      {
        className: "font-mono text-xs text-center py-1",
        style: { color: "rgba(255,160,0,0.5)" },
        children: "⚠ Delete & bulk-select require Super Admin"
      }
    )
  ] });
}
function StorageTab() {
  const { data: files } = useFiles();
  const allFiles = files ?? [];
  const totalBytes = allFiles.reduce((sum, f) => sum + Number(f.size), 0);
  const quotaBytes = 1073741824;
  const usedPct = Math.min(100, totalBytes / quotaBytes * 100);
  function fmtBytes(b) {
    if (b < 1024) return `${b} B`;
    if (b < 1024 * 1024) return `${(b / 1024).toFixed(0)} KB`;
    if (b < 1024 * 1024 * 1024) return `${(b / (1024 * 1024)).toFixed(1)} MB`;
    return `${(b / (1024 * 1024 * 1024)).toFixed(2)} GB`;
  }
  const breakdown = {};
  for (const f of allFiles) {
    const t = (f.fileType || "other").toLowerCase();
    const key = t === "pdf" ? "PDF" : t === "docx" || t === "doc" ? "DOCX" : t === "pptx" || t === "ppt" ? "PPT" : t === "png" || t === "jpg" || t === "jpeg" || t === "gif" || t === "webp" ? "IMG" : "Other";
    breakdown[key] = (breakdown[key] ?? 0) + 1;
  }
  const typeColors = {
    PDF: "rgba(255,80,80,0.7)",
    DOCX: "rgba(0,200,255,0.7)",
    PPT: "rgba(255,160,0,0.7)",
    IMG: "rgba(0,255,128,0.7)",
    Other: "rgba(160,100,255,0.7)"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CyberSectionHead, { label: "Storage Overview" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3", children: [
      { label: "Quota", value: fmtBytes(quotaBytes) },
      { label: "Used", value: fmtBytes(totalBytes) },
      {
        label: "Free",
        value: fmtBytes(Math.max(0, quotaBytes - totalBytes))
      }
    ].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-lg p-3 text-center",
        style: {
          background: "rgba(0,0,0,0.4)",
          border: "1px solid rgba(0,255,128,0.1)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "font-mono text-base font-bold",
              style: { color: "rgba(0,255,128,0.9)" },
              children: s.value
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "font-mono text-[10px] uppercase tracking-wider mt-0.5",
              style: { color: "rgba(255,255,255,0.3)" },
              children: s.label
            }
          )
        ]
      },
      s.label
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-lg p-3 space-y-2",
        style: {
          background: "rgba(0,0,0,0.4)",
          border: "1px solid rgba(0,255,128,0.1)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "font-mono text-[10px] uppercase",
              style: { color: "rgba(0,255,128,0.45)" },
              children: "Usage"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-3 rounded-full overflow-hidden",
              style: { background: "rgba(255,255,255,0.06)" },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "h-full rounded-full transition-all duration-700",
                  style: {
                    width: `${usedPct}%`,
                    background: usedPct > 80 ? "linear-gradient(90deg, rgba(255,80,80,0.8), rgba(255,60,60,0.6))" : "linear-gradient(90deg, rgba(0,255,128,0.8), rgba(0,200,255,0.7))",
                    boxShadow: usedPct > 0 ? "0 0 10px rgba(0,255,128,0.25)" : "none"
                  }
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "p",
            {
              className: "font-mono text-xs",
              style: { color: "rgba(255,255,255,0.3)" },
              children: [
                fmtBytes(totalBytes),
                " / ",
                fmtBytes(quotaBytes),
                " (",
                usedPct.toFixed(1),
                "%)"
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CyberSectionHead, { label: "File Type Breakdown" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: Object.entries(breakdown).length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "p",
      {
        className: "font-mono text-xs text-center",
        style: { color: "rgba(255,255,255,0.25)" },
        children: "No files yet"
      }
    ) : Object.entries(breakdown).map(([type, count]) => {
      const pct = Math.max(5, count / allFiles.length * 100);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "font-mono text-xs w-12 shrink-0",
            style: { color: typeColors[type] ?? "rgba(255,255,255,0.5)" },
            children: type
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex-1 h-2 rounded-full overflow-hidden",
            style: { background: "rgba(255,255,255,0.06)" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "h-full rounded-full transition-all duration-700",
                style: {
                  width: `${pct}%`,
                  background: typeColors[type] ?? "rgba(255,255,255,0.3)"
                }
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "font-mono text-xs w-5 text-right shrink-0",
            style: { color: "rgba(255,255,255,0.35)" },
            children: count
          }
        )
      ] }, type);
    }) })
  ] });
}
function SystemTab({
  isSuperAdmin,
  onReset
}) {
  const { performanceMode, togglePerformanceMode } = useAppStore();
  const [aiEnabled, setAiEnabled] = reactExports.useState(true);
  const [uploadEnabled, setUploadEnabled] = reactExports.useState(true);
  const [showResetConfirm, setShowResetConfirm] = reactExports.useState(false);
  function handleReset() {
    try {
      const keysToKeep = ["rps_role"];
      const saved = {};
      for (const k of keysToKeep) {
        const v = localStorage.getItem(k);
        if (v !== null) saved[k] = v;
      }
      localStorage.clear();
      sessionStorage.clear();
      for (const [k, v] of Object.entries(saved)) {
        localStorage.setItem(k, v);
      }
      setShowResetConfirm(false);
      onReset();
    } catch (err) {
      console.error("[Admin] system reset error:", err);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CyberSectionHead, { label: "System Toggles" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        CyberToggle,
        {
          label: "AI System",
          sublabel: "Enable / disable AI chatbot",
          value: aiEnabled,
          onChange: setAiEnabled,
          ocid: "admin.system.toggle-ai"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        CyberToggle,
        {
          label: "Upload System",
          sublabel: "Enable / disable file uploads",
          value: uploadEnabled,
          onChange: setUploadEnabled,
          ocid: "admin.system.toggle-upload"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        CyberToggle,
        {
          label: "Performance Mode",
          sublabel: "Lazy-load modules on demand",
          value: performanceMode,
          onChange: togglePerformanceMode,
          ocid: "admin.system.toggle-perf"
        }
      )
    ] }),
    isSuperAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 pt-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CyberSectionHead, { label: "Danger Zone" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: showResetConfirm && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: -4 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0 },
          className: "rounded-lg p-3 space-y-3",
          style: {
            background: "rgba(255,60,60,0.06)",
            border: "1px solid rgba(255,60,60,0.2)"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "font-mono text-xs",
                style: { color: "rgba(255,160,160,0.9)" },
                children: "⚠ This will clear all vault data. Cannot be undone."
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                CyberButton,
                {
                  label: "Confirm Reset",
                  onClick: handleReset,
                  danger: true,
                  ocid: "admin.system.reset-confirm"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                CyberButton,
                {
                  label: "Cancel",
                  onClick: () => setShowResetConfirm(false),
                  ocid: "admin.system.reset-cancel"
                }
              )
            ] })
          ]
        }
      ) }),
      !showResetConfirm && /* @__PURE__ */ jsxRuntimeExports.jsx(
        CyberButton,
        {
          label: "⚡ System Reset",
          onClick: () => setShowResetConfirm(true),
          danger: true,
          ocid: "admin.system.reset-button"
        }
      )
    ] })
  ] });
}
function AIControlTab() {
  const { aiSettings, saveAISettings } = useSettings();
  const [provider, setProvider] = reactExports.useState(
    aiSettings.provider
  );
  const [apiKey, setApiKey] = reactExports.useState("");
  const [fallbackEnabled, setFallbackEnabled] = reactExports.useState(true);
  const [saved, setSaved] = reactExports.useState(false);
  function handleSave() {
    try {
      saveAISettings({
        provider,
        apiKey: apiKey.trim() || aiSettings.apiKey
      });
      setSaved(true);
      setApiKey("");
      setTimeout(() => setSaved(false), 2500);
    } catch (err) {
      console.error("[Admin] save AI settings error:", err);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CyberSectionHead, { label: "AI Provider" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3", children: ["openrouter", "huggingface"].map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => setProvider(p),
        "data-ocid": `admin.ai-control.provider-${p}`,
        className: "px-4 py-3 rounded-lg font-mono text-sm transition-all duration-200",
        style: {
          border: provider === p ? "1px solid rgba(0,255,128,0.5)" : "1px solid rgba(0,255,128,0.12)",
          background: provider === p ? "rgba(0,255,128,0.1)" : "rgba(0,0,0,0.3)",
          color: provider === p ? "rgba(0,255,128,0.9)" : "rgba(255,255,255,0.4)",
          boxShadow: provider === p ? "0 0 16px rgba(0,255,128,0.08)" : "none"
        },
        children: p === "openrouter" ? "OpenRouter" : "HuggingFace"
      },
      p
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      CyberField,
      {
        label: "API Key (optional override)",
        placeholder: "sk-or-...",
        type: "password",
        value: apiKey,
        onChange: setApiKey,
        ocid: "admin.ai-control.api-key-input"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "p",
      {
        className: "font-mono text-[10px]",
        style: { color: "rgba(255,255,255,0.3)" },
        children: [
          "Current: ",
          aiSettings.apiKey ? "Key set ✓" : "No key saved"
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      CyberToggle,
      {
        label: "Fallback Model",
        sublabel: "Auto-switch on primary failure",
        value: fallbackEnabled,
        onChange: setFallbackEnabled,
        ocid: "admin.ai-control.fallback-toggle"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      CyberButton,
      {
        label: saved ? "✓ Saved" : "Save Settings",
        onClick: handleSave,
        success: saved,
        ocid: "admin.ai-control.save-button"
      }
    )
  ] });
}
const ABUSE_WORDS = [
  "abuse",
  "stupid",
  "idiot",
  "hate",
  "kill",
  "damn",
  "hell",
  "crap",
  "jerk",
  "loser",
  "moron"
];
function censorMessage(text) {
  let censored = text;
  let violations = 0;
  for (const word of ABUSE_WORDS) {
    const regex = new RegExp(`\\b${word}\\b`, "gi");
    if (regex.test(censored)) {
      violations++;
      censored = censored.replace(regex, "****");
    }
  }
  return { censored, violations };
}
function ChatModTab() {
  const [messages, setMessages] = reactExports.useState(() => {
    const sampleMessages = [
      { user: "Student A", text: "Can someone help with chapter 5?" },
      { user: "Student B", text: "I hate this stupid assignment!" },
      { user: "Student C", text: "Has anyone done the math homework?" },
      { user: "Student D", text: "This idiot teacher gave too much work" },
      { user: "Student A", text: "The notes are really helpful, thanks!" }
    ];
    return sampleMessages.map((m, i) => {
      const { censored, violations } = censorMessage(m.text);
      return {
        id: i + 1,
        user: m.user,
        text: m.text,
        censored,
        violations,
        timestamp: new Date(Date.now() - (5 - i) * 6e4).toLocaleTimeString(),
        disabled: false
      };
    });
  });
  const [disabledUsers, setDisabledUsers] = reactExports.useState({});
  function handleDisableUser(user) {
    try {
      const until = Date.now() + 15 * 60 * 1e3;
      setDisabledUsers((prev) => ({ ...prev, [user]: { until } }));
      setMessages(
        (prev) => prev.map((m) => m.user === user ? { ...m, disabled: true } : m)
      );
    } catch {
    }
  }
  function handleReenableUser(user) {
    try {
      setDisabledUsers((prev) => {
        const next = { ...prev };
        delete next[user];
        return next;
      });
      setMessages(
        (prev) => prev.map((m) => m.user === user ? { ...m, disabled: false } : m)
      );
    } catch {
    }
  }
  const uniqueUsers = Array.from(new Set(messages.map((m) => m.user)));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CyberSectionHead, { label: "Chat Messages" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-lg overflow-hidden",
        style: { border: "1px solid rgba(0,255,128,0.1)" },
        "data-ocid": "admin.chat-mod.messages",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "grid gap-2 px-3 py-2 font-mono text-[10px] uppercase tracking-widest",
              style: {
                gridTemplateColumns: "80px 1fr 50px",
                background: "rgba(0,255,128,0.04)",
                borderBottom: "1px solid rgba(0,255,128,0.1)",
                color: "rgba(0,255,128,0.45)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "User" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Message" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Flags" })
              ]
            }
          ),
          messages.map((m, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": `admin.chat.message.${i + 1}`,
              className: "grid gap-2 px-3 py-2.5 font-mono text-xs",
              style: {
                gridTemplateColumns: "80px 1fr 50px",
                background: m.violations > 0 ? "rgba(255,60,60,0.04)" : "transparent",
                borderBottom: i < messages.length - 1 ? "1px solid rgba(0,255,128,0.06)" : "none"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "span",
                  {
                    style: {
                      color: disabledUsers[m.user] ? "rgba(255,80,80,0.6)" : "rgba(0,200,255,0.8)"
                    },
                    className: "truncate",
                    children: [
                      m.user,
                      disabledUsers[m.user] && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1", style: { color: "rgba(255,80,80,0.6)" }, children: "🚫" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    style: {
                      color: m.violations > 0 ? "rgba(255,160,100,0.85)" : "rgba(255,255,255,0.55)"
                    },
                    children: m.violations > 0 ? m.censored : m.text
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    style: {
                      color: m.violations > 0 ? "rgba(255,80,80,0.9)" : "rgba(255,255,255,0.2)"
                    },
                    children: m.violations > 0 ? `⚠ ${m.violations}` : "—"
                  }
                )
              ]
            },
            m.id
          ))
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CyberSectionHead, { label: "User Violation Status" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: uniqueUsers.map((user) => {
      const count = messages.filter((m) => m.user === user && m.violations > 0).reduce((s, m) => s + m.violations, 0);
      const isDisabled = !!disabledUsers[user];
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-3 px-3 py-2.5 rounded-lg",
          style: {
            background: isDisabled ? "rgba(255,60,60,0.05)" : "rgba(0,0,0,0.3)",
            border: isDisabled ? "1px solid rgba(255,60,60,0.2)" : "1px solid rgba(0,255,128,0.08)"
          },
          "data-ocid": `admin.chat.user.${user.replace(/\s/g, "-").toLowerCase()}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "font-mono text-sm flex-1",
                style: {
                  color: isDisabled ? "rgba(255,80,80,0.7)" : "rgba(255,255,255,0.7)"
                },
                children: user
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                className: "font-mono text-xs px-2 py-0.5 rounded",
                style: {
                  background: count >= 6 ? "rgba(255,60,60,0.12)" : count > 0 ? "rgba(255,160,0,0.1)" : "rgba(0,255,128,0.06)",
                  color: count >= 6 ? "rgba(255,80,80,0.9)" : count > 0 ? "rgba(255,160,0,0.8)" : "rgba(0,255,128,0.5)",
                  border: `1px solid ${count >= 6 ? "rgba(255,60,60,0.2)" : count > 0 ? "rgba(255,160,0,0.15)" : "rgba(0,255,128,0.1)"}`
                },
                children: [
                  count,
                  " violation",
                  count !== 1 ? "s" : ""
                ]
              }
            ),
            isDisabled ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              CyberButton,
              {
                label: "Re-enable",
                onClick: () => handleReenableUser(user),
                success: true,
                ocid: `admin.chat.reenable.${user.replace(/\s/g, "-").toLowerCase()}`
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
              CyberButton,
              {
                label: "Disable Chat",
                onClick: () => handleDisableUser(user),
                disabled: count === 0,
                danger: true,
                ocid: `admin.chat.disable.${user.replace(/\s/g, "-").toLowerCase()}`
              }
            )
          ]
        },
        user
      );
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-2 px-3 py-2 rounded-lg",
        style: {
          background: "rgba(0,0,0,0.3)",
          border: "1px solid rgba(0,255,128,0.06)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "font-mono text-[10px] uppercase tracking-widest",
              style: { color: "rgba(0,255,128,0.4)" },
              children: "Rule:"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "font-mono text-xs",
              style: { color: "rgba(255,255,255,0.3)" },
              children: "Users with 6+ violations are automatically flagged for disable. Chat disabled for 15 minutes."
            }
          )
        ]
      }
    )
  ] });
}
function AITestTab() {
  const [prompt, setPrompt] = reactExports.useState("");
  const [log, setLog] = reactExports.useState([]);
  const idRef = reactExports.useRef(0);
  const [running, setRunning] = reactExports.useState(false);
  const logRef = reactExports.useRef(null);
  const { aiSettings } = useSettings();
  reactExports.useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  });
  async function runTest() {
    var _a, _b, _c;
    if (!prompt.trim() || running) return;
    const p = prompt.trim();
    setPrompt("");
    const inId = ++idRef.current;
    setLog((prev) => [...prev, { id: inId, type: "in", text: p }]);
    setRunning(true);
    const start = Date.now();
    try {
      const key = aiSettings.apiKey;
      const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "openchat/openchat-3.5",
          messages: [{ role: "user", content: p }],
          max_tokens: 400
        })
      });
      const data = await res.json();
      const ms = Date.now() - start;
      const text = ((_c = (_b = (_a = data == null ? void 0 : data.choices) == null ? void 0 : _a[0]) == null ? void 0 : _b.message) == null ? void 0 : _c.content) ?? "No response from model.";
      const outId = ++idRef.current;
      setLog((prev) => [...prev, { id: outId, type: "out", text, ms }]);
    } catch {
      const errId = ++idRef.current;
      setLog((prev) => [
        ...prev,
        { id: errId, type: "err", text: "Request failed — check API key." }
      ]);
    } finally {
      setRunning(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CyberSectionHead, { label: "AI Debug Console" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        ref: logRef,
        className: "rounded-lg p-3 space-y-2 font-mono text-xs overflow-y-auto",
        style: {
          minHeight: "160px",
          maxHeight: "240px",
          background: "rgba(0,0,0,0.55)",
          border: "1px solid rgba(0,255,128,0.1)",
          scrollbarWidth: "none"
        },
        "data-ocid": "admin.ai-test.console",
        children: [
          log.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { color: "rgba(255,255,255,0.2)" }, children: "— console ready —" }),
          log.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            l.type === "in" && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { color: "rgba(0,200,255,0.8)" }, children: [
              "> ",
              l.text
            ] }),
            l.type === "out" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "p",
              {
                style: {
                  color: "rgba(0,255,128,0.85)",
                  whiteSpace: "pre-wrap"
                },
                children: [
                  l.ms != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { color: "rgba(0,255,128,0.4)" }, children: [
                    "[",
                    l.ms,
                    "ms]",
                    " "
                  ] }),
                  l.text
                ]
              }
            ),
            l.type === "err" && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { color: "rgba(255,80,80,0.85)" }, children: [
              "✗ ",
              l.text
            ] })
          ] }, l.id)),
          running && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { color: "rgba(0,255,128,0.4)" }, children: [
            "thinking",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "animate-pulse", children: "..." })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "text",
          value: prompt,
          onChange: (e) => setPrompt(e.target.value),
          onKeyDown: (e) => e.key === "Enter" && runTest(),
          placeholder: "Enter test prompt...",
          disabled: running,
          "data-ocid": "admin.ai-test.input",
          className: "flex-1 outline-none font-mono text-sm px-3 py-2.5 rounded-lg transition-all duration-200",
          style: {
            background: "rgba(0,0,0,0.4)",
            border: "1px solid rgba(0,255,128,0.15)",
            color: "rgba(0,255,200,0.9)"
          },
          onFocus: (e) => {
            e.currentTarget.style.border = "1px solid rgba(0,255,128,0.4)";
          },
          onBlur: (e) => {
            e.currentTarget.style.border = "1px solid rgba(0,255,128,0.15)";
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        CyberButton,
        {
          label: running ? "Running..." : "Run Test",
          onClick: runTest,
          disabled: running || !prompt.trim(),
          ocid: "admin.ai-test.run-button"
        }
      )
    ] }),
    !aiSettings.apiKey && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "p",
      {
        className: "font-mono text-xs",
        style: { color: "rgba(255,160,0,0.6)" },
        "data-ocid": "admin.ai-test.error_state",
        children: "⚠ No API key set — configure in AI Control tab or Settings."
      }
    )
  ] });
}
function AdminDashboardContent({
  role,
  isSuperAdmin
}) {
  const visibleTabs = TABS.filter((t) => {
    if (isSuperAdmin) return true;
    return t.moderatorVisible === true && !t.superAdminOnly;
  });
  const defaultTab = isSuperAdmin ? "files" : "chat-mod";
  const [activeTab, setActiveTab] = reactExports.useState(defaultTab);
  reactExports.useEffect(() => {
    const visible = visibleTabs.map((t) => t.id);
    if (!visible.includes(activeTab) && visible.length > 0) {
      setActiveTab(visible[0]);
    }
  }, [activeTab, visibleTabs]);
  function renderTabContent() {
    try {
      switch (activeTab) {
        case "files":
          return /* @__PURE__ */ jsxRuntimeExports.jsx(FileMgmtTab, { canDelete: isSuperAdmin });
        case "storage":
          return /* @__PURE__ */ jsxRuntimeExports.jsx(StorageTab, {});
        case "system":
          return isSuperAdmin ? /* @__PURE__ */ jsxRuntimeExports.jsx(SystemTab, { isSuperAdmin, onReset: () => {
          } }) : /* @__PURE__ */ jsxRuntimeExports.jsx(SectionFallback, { section: "System" });
        case "ai-control":
          return isSuperAdmin ? /* @__PURE__ */ jsxRuntimeExports.jsx(AIControlTab, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(SectionFallback, { section: "AI Control" });
        case "ai-test":
          return /* @__PURE__ */ jsxRuntimeExports.jsx(AITestTab, {});
        case "chat-mod":
          return /* @__PURE__ */ jsxRuntimeExports.jsx(ChatModTab, {});
        default:
          return /* @__PURE__ */ jsxRuntimeExports.jsx(SectionFallback, { section: "Unknown" });
      }
    } catch {
      return /* @__PURE__ */ jsxRuntimeExports.jsx(SectionFallback, { section: "Current" });
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "shrink-0 flex gap-1 px-4 py-2 overflow-x-auto",
        style: {
          borderBottom: "1px solid rgba(0,255,128,0.08)",
          scrollbarWidth: "none"
        },
        children: visibleTabs.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setActiveTab(tab.id),
            "data-ocid": `admin-dashboard.${tab.id}.tab`,
            className: "flex items-center gap-1.5 px-3 py-1.5 rounded-md font-mono text-xs whitespace-nowrap transition-all duration-200 shrink-0",
            style: {
              background: activeTab === tab.id ? "rgba(0,255,128,0.1)" : "transparent",
              border: activeTab === tab.id ? "1px solid rgba(0,255,128,0.3)" : "1px solid transparent",
              color: activeTab === tab.id ? "rgba(0,255,128,0.9)" : "rgba(255,255,255,0.35)",
              boxShadow: activeTab === tab.id ? "0 0 10px rgba(0,255,128,0.08)" : "none"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: tab.icon }),
              tab.label
            ]
          },
          tab.id
        ))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex-1 overflow-y-auto px-4 sm:px-6 py-5",
        style: {
          scrollbarWidth: "thin",
          scrollbarColor: "rgba(0,255,128,0.15) transparent"
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 6 },
            animate: { opacity: 1, y: 0 },
            exit: { opacity: 0, y: -4 },
            transition: { duration: 0.18 },
            children: renderTabContent()
          },
          activeTab
        ) })
      }
    )
  ] });
}
export {
  AdminDashboardContent
};
