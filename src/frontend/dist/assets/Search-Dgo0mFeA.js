import { h as createLucideIcon, r as reactExports, j as jsxRuntimeExports, A as AnimatePresence, m as motion, i as Badge, v as Star, X, B as Button, V as RotateCcw, ad as useSearch, a as useNavigate, n as useNotes, o as useFiles, G as Search, I as Input, F as FileText, t as Skeleton } from "./index-DejwtqRQ.js";
import { D as Download } from "./download-KE1ZmdTY.js";
import { S as Share2 } from "./share-2-0fbLAJJj.js";
import { S as ScrollArea } from "./scroll-area-BdfxEsc2.js";
import { P as Pin } from "./pin-GP_R6JNd.js";
import { C as Clock } from "./clock-BLJTdzBc.js";
import { T as Tag } from "./tag-DesYMfZ1.js";
import { F as File } from "./file-DoHHbdeO.js";
import "./index-Xsrgrkm7.js";
import "./index-CjlPIRjE.js";
import "./index-IXOTxK3N.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
];
const SlidersHorizontal = createLucideIcon("sliders-horizontal", __iconNode);
function formatFileSize$1(bytes) {
  const n = Number(bytes);
  if (n < 1024) return `${n} B`;
  if (n < 1048576) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1048576).toFixed(1)} MB`;
}
function formatDate$1(ts) {
  return new Date(Number(ts)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}
function getMimeType(fileType) {
  const map = {
    pdf: "application/pdf",
    docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    doc: "application/msword",
    pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    ppt: "application/vnd.ms-powerpoint",
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    xls: "application/vnd.ms-excel",
    txt: "text/plain",
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    gif: "image/gif",
    webp: "image/webp"
  };
  return map[fileType.toLowerCase()] ?? "application/octet-stream";
}
const EXT_COLORS = {
  pdf: "text-red-400 bg-red-400/10 border-red-400/20",
  docx: "text-blue-400 bg-blue-400/10 border-blue-400/20",
  doc: "text-blue-400 bg-blue-400/10 border-blue-400/20",
  pptx: "text-orange-400 bg-orange-400/10 border-orange-400/20",
  ppt: "text-orange-400 bg-orange-400/10 border-orange-400/20",
  xlsx: "text-teal-400 bg-teal-400/10 border-teal-400/20",
  xls: "text-teal-400 bg-teal-400/10 border-teal-400/20"
};
function FilePreviewModal({ file, onClose }) {
  const overlayRef = reactExports.useRef(null);
  const ext = file.fileType.toUpperCase();
  const colorClass = EXT_COLORS[file.fileType] ?? "text-muted-foreground bg-muted border-border";
  const isImage = ["png", "jpg", "jpeg", "gif", "webp"].includes(
    file.fileType.toLowerCase()
  );
  reactExports.useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);
  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) onClose();
  };
  const handleDownload = () => {
    const mimeType = getMimeType(file.fileType);
    const blob = new Blob(
      [
        `[${file.name} — ${formatFileSize$1(file.size)} — Downloaded from RPS Vault]`
      ],
      { type: mimeType }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  const handleCopyLink = () => {
    if (file.shareToken) {
      navigator.clipboard.writeText(
        `${window.location.origin}/share/${file.shareToken}`
      );
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      ref: overlayRef,
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      transition: { duration: 0.18 },
      className: "fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4",
      onClick: handleOverlayClick,
      "data-ocid": "file-modal-overlay",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.dialog,
        {
          initial: { opacity: 0, y: 24, scale: 0.97 },
          animate: { opacity: 1, y: 0, scale: 1 },
          exit: { opacity: 0, y: 24, scale: 0.97 },
          transition: { type: "spring", stiffness: 340, damping: 30 },
          className: "w-full sm:max-w-lg bg-card border border-border rounded-t-2xl sm:rounded-2xl shadow-2xl flex flex-col p-0 m-0 open:flex",
          "aria-label": file.name,
          open: true,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 p-5 border-b border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `w-12 h-12 rounded-xl border flex items-center justify-center font-mono text-sm font-bold flex-shrink-0 ${colorClass}`,
                  children: ext.slice(0, 4)
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: "text-[10px] px-1.5 py-0 border-border text-muted-foreground flex-shrink-0",
                      children: "File"
                    }
                  ),
                  file.isFavorite && /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3.5 h-3.5 text-amber-400 fill-amber-400 flex-shrink-0" }),
                  file.isCompressed && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: "text-[10px] px-1.5 py-0 border-primary/20 text-primary/70 flex-shrink-0",
                      children: "Compressed"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-base mt-1 leading-snug break-all", children: file.name })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: onClose,
                  "aria-label": "Close file preview",
                  "data-ocid": "file-modal-close",
                  className: "flex-shrink-0 w-8 h-8 rounded-lg bg-muted hover:bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 space-y-4", children: [
              isImage ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-40 rounded-xl bg-muted border border-border flex items-center justify-center overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: "/assets/images/placeholder.svg",
                  alt: file.name,
                  className: "max-h-full max-w-full object-contain opacity-40"
                }
              ) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full h-40 rounded-xl bg-muted border border-border flex flex-col items-center justify-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `w-16 h-16 rounded-2xl border-2 flex items-center justify-center font-mono text-lg font-bold ${colorClass}`,
                    children: ext.slice(0, 4)
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  "Preview not available for ",
                  ext,
                  " files"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 rounded-lg bg-background border border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground uppercase tracking-wide mb-0.5", children: "Size" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: formatFileSize$1(file.size) }),
                  file.isCompressed && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-primary mt-0.5", children: [
                    "Original: ",
                    formatFileSize$1(file.originalSize)
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 rounded-lg bg-background border border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground uppercase tracking-wide mb-0.5", children: "Uploaded" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: formatDate$1(file.uploadedAt) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 rounded-lg bg-background border border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground uppercase tracking-wide mb-0.5", children: "Type" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground uppercase", children: file.fileType })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 rounded-lg bg-background border border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground uppercase tracking-wide mb-0.5", children: "Status" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: `w-1.5 h-1.5 rounded-full ${file.isCompressed ? "bg-primary" : "bg-muted-foreground"}`
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: file.isCompressed ? "Compressed" : "Original" })
                  ] })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 p-4 border-t border-border flex-shrink-0 bg-card rounded-b-2xl", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  onClick: handleDownload,
                  className: "gap-1.5 flex-1 sm:flex-none",
                  "data-ocid": "file-modal-download",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3.5 h-3.5" }),
                    "Download"
                  ]
                }
              ),
              file.shareToken && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  className: "gap-1.5",
                  onClick: handleCopyLink,
                  "data-ocid": "file-modal-copy-link",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "w-3.5 h-3.5" }),
                    "Copy Link"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "ghost",
                  size: "sm",
                  className: "ml-auto",
                  onClick: onClose,
                  "data-ocid": "file-modal-cancel",
                  children: "Close"
                }
              )
            ] })
          ]
        }
      )
    }
  ) });
}
function formatDate(ts) {
  return new Date(Number(ts)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}
function renderMarkdown(md) {
  return md.replace(
    /^### (.+)$/gm,
    '<h3 class="text-sm font-semibold text-foreground mt-3 mb-1">$1</h3>'
  ).replace(
    /^## (.+)$/gm,
    '<h2 class="text-base font-semibold text-foreground mt-4 mb-1.5">$1</h2>'
  ).replace(
    /^# (.+)$/gm,
    '<h1 class="text-lg font-bold text-foreground mt-4 mb-2">$1</h1>'
  ).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(
    /`(.+?)`/g,
    '<code class="bg-muted px-1 rounded text-primary text-xs font-mono">$1</code>'
  ).replace(
    /^- (.+)$/gm,
    '<li class="ml-4 list-disc text-foreground/80">$1</li>'
  ).replace(/\n/g, "<br />");
}
function NoteModal({ note, onClose }) {
  const [tab, setTab] = reactExports.useState("preview");
  const overlayRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);
  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) onClose();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      ref: overlayRef,
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      transition: { duration: 0.18 },
      className: "fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4",
      onClick: handleOverlayClick,
      "data-ocid": "note-modal-overlay",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.dialog,
        {
          initial: { opacity: 0, y: 24, scale: 0.97 },
          animate: { opacity: 1, y: 0, scale: 1 },
          exit: { opacity: 0, y: 24, scale: 0.97 },
          transition: { type: "spring", stiffness: 340, damping: 30 },
          className: "w-full sm:max-w-2xl bg-card border border-border rounded-t-2xl sm:rounded-2xl shadow-2xl flex flex-col max-h-[90vh] p-0 m-0 open:flex",
          "aria-label": note.title,
          open: true,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 p-5 border-b border-border flex-shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: "text-[10px] px-1.5 py-0 border-primary/30 text-primary bg-primary/5 flex-shrink-0",
                      children: "Note"
                    }
                  ),
                  note.isPinned && /* @__PURE__ */ jsxRuntimeExports.jsx(Pin, { className: "w-3.5 h-3.5 text-amber-400 flex-shrink-0" }),
                  note.isFavorite && /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3.5 h-3.5 text-amber-400 fill-amber-400 flex-shrink-0" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-lg mt-1 leading-snug break-words", children: note.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-1.5 text-xs text-muted-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                    "Updated ",
                    formatDate(note.updatedAt)
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: onClose,
                  "aria-label": "Close note preview",
                  "data-ocid": "note-modal-close",
                  className: "flex-shrink-0 w-8 h-8 rounded-lg bg-muted hover:bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex border-b border-border flex-shrink-0 px-5", children: ["preview", "versions"].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setTab(t),
                "data-ocid": `note-modal-tab-${t}`,
                className: `py-2.5 px-3 text-xs font-medium border-b-2 transition-smooth capitalize -mb-px ${tab === t ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`,
                children: [
                  t,
                  t === "versions" && note.versions.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1.5 bg-muted text-muted-foreground rounded-full px-1.5 py-0.5 text-[10px]", children: note.versions.length })
                ]
              },
              t
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(ScrollArea, { className: "flex-1 min-h-0", children: [
              tab === "preview" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5", children: [
                note.tags.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap mb-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "w-3.5 h-3.5 text-muted-foreground" }),
                  note.tags.map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "badge-accent text-xs", children: [
                    "#",
                    tag
                  ] }, tag))
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "prose-sm text-foreground/90 text-sm leading-relaxed",
                    dangerouslySetInnerHTML: {
                      __html: renderMarkdown(note.content)
                    }
                  }
                )
              ] }),
              tab === "versions" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-5 space-y-3", children: note.versions.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-8 text-center text-muted-foreground text-sm", children: "No version history yet. Changes are saved automatically." }) : note.versions.map((v, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "p-3 rounded-lg border border-border bg-background space-y-2",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground flex items-center gap-1.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "w-3 h-3" }),
                      "Version ",
                      note.versions.length - i,
                      " ·",
                      " ",
                      formatDate(v.savedAt)
                    ] }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground line-clamp-3 leading-relaxed", children: [
                      v.content.slice(0, 200),
                      v.content.length > 200 ? "…" : ""
                    ] })
                  ]
                },
                Number(v.savedAt)
              )) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 p-4 border-t border-border flex-shrink-0 bg-card rounded-b-2xl", children: [
              note.shareToken && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  className: "gap-1.5",
                  onClick: () => {
                    navigator.clipboard.writeText(
                      `${window.location.origin}/share/${note.shareToken}`
                    );
                  },
                  "data-ocid": "note-modal-copy-link",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "w-3.5 h-3.5" }),
                    "Copy Link"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "ghost",
                  size: "sm",
                  className: "ml-auto",
                  onClick: onClose,
                  "data-ocid": "note-modal-cancel",
                  children: "Close"
                }
              )
            ] })
          ]
        }
      )
    }
  ) });
}
const RECENT_KEY = "vault_recent_searches";
const MAX_RECENT = 5;
const FILTER_LABELS = [
  { value: "all", label: "All", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-3.5 h-3.5" }) },
  {
    value: "notes",
    label: "Notes",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-3.5 h-3.5" })
  },
  { value: "files", label: "Files", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(File, { className: "w-3.5 h-3.5" }) },
  {
    value: "favorites",
    label: "Favorites",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3.5 h-3.5" })
  },
  { value: "pinned", label: "Pinned", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Pin, { className: "w-3.5 h-3.5" }) }
];
function loadRecentSearches() {
  try {
    return JSON.parse(localStorage.getItem(RECENT_KEY) ?? "[]");
  } catch {
    return [];
  }
}
function saveRecentSearch(query) {
  if (!query.trim()) return;
  const existing = loadRecentSearches().filter((q) => q !== query);
  const updated = [query, ...existing].slice(0, MAX_RECENT);
  localStorage.setItem(RECENT_KEY, JSON.stringify(updated));
}
function removeRecentSearch(query) {
  const updated = loadRecentSearches().filter((q) => q !== query);
  localStorage.setItem(RECENT_KEY, JSON.stringify(updated));
}
function getSnippet(content, query) {
  if (!query) return content.slice(0, 120);
  const idx = content.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return content.slice(0, 120);
  const start = Math.max(0, idx - 40);
  const end = Math.min(content.length, idx + query.length + 80);
  return (start > 0 ? "…" : "") + content.slice(start, end) + (end < content.length ? "…" : "");
}
function formatFileSize(bytes) {
  const n = Number(bytes);
  if (n < 1024) return `${n} B`;
  if (n < 1048576) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1048576).toFixed(1)} MB`;
}
function timeAgo(ts) {
  const diff = Date.now() - Number(ts);
  const m = Math.floor(diff / 6e4);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  return `${d}d ago`;
}
function Highlight({ text, query }) {
  if (!query.trim()) return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: text });
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`(${escaped})`, "gi");
  const parts = text.split(regex);
  let cursor = 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: parts.map((part) => {
    const key = `${cursor}-${part.length}`;
    cursor += part.length;
    const isMatch = part.toLowerCase() === query.toLowerCase();
    return isMatch ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "mark",
      {
        className: "bg-primary/30 text-primary rounded-sm px-0.5 not-italic",
        children: part
      },
      key
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: part }, key);
  }) });
}
function NoteResultCard({
  result,
  query,
  index,
  onClick
}) {
  const { item, snippet } = result;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.button,
    {
      type: "button",
      initial: { opacity: 0, y: 10 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.2, delay: index * 0.04 },
      onClick,
      "data-ocid": "search-note-result",
      className: "w-full text-left group flex items-start gap-3 p-4 rounded-xl border border-border bg-card hover:border-primary/40 hover:bg-primary/5 transition-smooth cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-4 h-4 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-foreground text-sm group-hover:text-primary transition-smooth truncate", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Highlight, { text: item.title, query }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: "text-[10px] px-1.5 py-0 border-primary/30 text-primary bg-primary/5 flex-shrink-0",
                children: "Note"
              }
            ),
            item.isPinned && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Pin,
              {
                className: "w-3 h-3 text-amber-400 flex-shrink-0",
                "aria-label": "Pinned"
              }
            ),
            item.isFavorite && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Star,
              {
                className: "w-3 h-3 text-amber-400 fill-amber-400 flex-shrink-0",
                "aria-label": "Favorite"
              }
            )
          ] }),
          snippet && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Highlight, { text: snippet, query }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mt-2 flex-wrap", children: [
            item.tags.map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] badge-accent", children: [
              "#",
              tag
            ] }, tag)),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground ml-auto", children: timeAgo(item.updatedAt) })
          ] })
        ] })
      ]
    }
  );
}
function FileResultCard({
  result,
  query,
  index,
  onClick
}) {
  const { item } = result;
  const ext = item.fileType.toUpperCase();
  const extColors = {
    pdf: "text-red-400 bg-red-400/10 border-red-400/20",
    docx: "text-blue-400 bg-blue-400/10 border-blue-400/20",
    doc: "text-blue-400 bg-blue-400/10 border-blue-400/20",
    pptx: "text-orange-400 bg-orange-400/10 border-orange-400/20",
    ppt: "text-orange-400 bg-orange-400/10 border-orange-400/20",
    xlsx: "text-teal-400 bg-teal-400/10 border-teal-400/20",
    xls: "text-teal-400 bg-teal-400/10 border-teal-400/20"
  };
  const colorClass = extColors[item.fileType] ?? "text-muted-foreground bg-muted border-border";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.button,
    {
      type: "button",
      initial: { opacity: 0, y: 10 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.2, delay: index * 0.04 },
      onClick,
      "data-ocid": "search-file-result",
      className: "w-full text-left group flex items-center gap-3 p-4 rounded-xl border border-border bg-card hover:border-primary/40 hover:bg-primary/5 transition-smooth cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `w-9 h-9 rounded-lg border flex items-center justify-center flex-shrink-0 font-mono text-[10px] font-bold ${colorClass}`,
            children: ext.slice(0, 4)
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-foreground text-sm group-hover:text-primary transition-smooth truncate", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Highlight, { text: item.name, query }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: "text-[10px] px-1.5 py-0 border-border text-muted-foreground flex-shrink-0",
                children: "File"
              }
            ),
            item.isFavorite && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Star,
              {
                className: "w-3 h-3 text-amber-400 fill-amber-400 flex-shrink-0",
                "aria-label": "Favorite"
              }
            ),
            item.isCompressed && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: "text-[10px] px-1.5 py-0 border-primary/20 text-primary/70 flex-shrink-0",
                children: "Compressed"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mt-1.5 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground", children: formatFileSize(item.size) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground", children: "·" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground", children: timeAgo(item.uploadedAt) })
          ] })
        ] })
      ]
    }
  );
}
function SectionHeader({
  icon,
  label,
  count
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: icon }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground bg-muted rounded-full px-2 py-0.5", children: count })
  ] });
}
function EmptyState({ query }) {
  const suggestions = [
    "physics",
    "chemistry",
    "math",
    "report",
    "presentation"
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.97 },
      animate: { opacity: 1, scale: 1 },
      transition: { duration: 0.25 },
      className: "flex flex-col items-center justify-center py-16 text-center",
      "data-ocid": "search-empty-state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-muted border border-border flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-7 h-7 text-muted-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-semibold text-foreground text-lg mb-1", children: [
          "No results for “",
          query,
          "”"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-6 max-w-xs", children: "Try a different spelling, fewer keywords, or explore these suggestions:" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2 justify-center", children: suggestions.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs badge-accent cursor-default", children: s }, s)) })
      ]
    }
  );
}
function ResultSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-start gap-3 p-4 rounded-xl border border-border bg-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-9 h-9 rounded-lg flex-shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-2/3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-1/3" })
        ] })
      ]
    },
    i
  )) });
}
function SearchPage() {
  const routeSearch = useSearch({ from: "/vault/search" });
  const navigate = useNavigate();
  const [query, setQuery] = reactExports.useState(routeSearch.q ?? "");
  const [debouncedQuery, setDebouncedQuery] = reactExports.useState(query);
  const [filter, setFilter] = reactExports.useState("all");
  const [recentSearches, setRecentSearches] = reactExports.useState(loadRecentSearches);
  const [selectedNote, setSelectedNote] = reactExports.useState(null);
  const [selectedFile, setSelectedFile] = reactExports.useState(null);
  const [subjectFilter, setSubjectFilter] = reactExports.useState("");
  const [tagFilter, setTagFilter] = reactExports.useState("");
  const inputRef = reactExports.useRef(null);
  const { data: notes = [], isLoading: notesLoading } = useNotes();
  const { data: files = [], isLoading: filesLoading } = useFiles();
  const isLoading = notesLoading || filesLoading;
  reactExports.useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedQuery(query);
      if (query.trim()) {
        navigate({ to: "/vault/search", search: { q: query } });
      }
    }, 300);
    return () => clearTimeout(t);
  }, [query, navigate]);
  reactExports.useEffect(() => {
    const urlQ = routeSearch.q ?? "";
    if (urlQ && !query) setQuery(urlQ);
  }, []);
  reactExports.useEffect(() => {
    var _a;
    (_a = inputRef.current) == null ? void 0 : _a.focus();
  }, []);
  const handleSearch = reactExports.useCallback(
    (q) => {
      setQuery(q);
      if (!q.trim()) {
        navigate({ to: "/vault/search", search: { q: "" } });
      }
    },
    [navigate]
  );
  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      saveRecentSearch(query.trim());
      setRecentSearches(loadRecentSearches());
    }
  };
  const handleRecentClick = (q) => {
    var _a;
    setQuery(q);
    setDebouncedQuery(q);
    (_a = inputRef.current) == null ? void 0 : _a.focus();
  };
  const handleRemoveRecent = (q, e) => {
    e.stopPropagation();
    removeRecentSearch(q);
    setRecentSearches(loadRecentSearches());
  };
  const clearQuery = () => {
    var _a;
    setQuery("");
    setDebouncedQuery("");
    navigate({ to: "/vault/search", search: { q: "" } });
    (_a = inputRef.current) == null ? void 0 : _a.focus();
  };
  const results = reactExports.useMemo(() => {
    const q = debouncedQuery.toLowerCase().trim();
    const subj = subjectFilter.trim().toLowerCase();
    const tagF = tagFilter.trim().toLowerCase();
    const out = [];
    if (filter !== "files") {
      for (const note of notes) {
        if (filter === "favorites" && !note.isFavorite) continue;
        if (filter === "pinned" && !note.isPinned) continue;
        if (tagF && !note.tags.some((t) => t.toLowerCase().includes(tagF)))
          continue;
        if (!q) {
          out.push({
            kind: "note",
            item: note,
            snippet: getSnippet(note.content, "")
          });
          continue;
        }
        const inTitle = note.title.toLowerCase().includes(q);
        const inContent = note.content.toLowerCase().includes(q);
        const inTags = note.tags.some((t) => t.toLowerCase().includes(q));
        if (inTitle || inContent || inTags) {
          out.push({
            kind: "note",
            item: note,
            snippet: getSnippet(note.content, debouncedQuery)
          });
        }
      }
    }
    if (filter !== "notes" && filter !== "pinned") {
      for (const file of files) {
        if (filter === "favorites" && !file.isFavorite) continue;
        if (subj && !(file.subject ?? "general").toLowerCase().includes(subj))
          continue;
        if (!q) {
          out.push({ kind: "file", item: file });
          continue;
        }
        const inName = file.name.toLowerCase().includes(q);
        const inType = file.fileType.toLowerCase().includes(q);
        const inSubject = (file.subject ?? "").toLowerCase().includes(q);
        if (inName || inType || inSubject) {
          out.push({ kind: "file", item: file });
        }
      }
    }
    return out;
  }, [debouncedQuery, filter, notes, files, subjectFilter, tagFilter]);
  const noteResults = results.filter((r) => r.kind === "note");
  const fileResults = results.filter((r) => r.kind === "file");
  const showEmpty = debouncedQuery.trim() && !isLoading && results.length === 0;
  const showResults = !isLoading && (debouncedQuery.trim() || filter !== "all");
  const showRecents = !debouncedQuery.trim() && recentSearches.length > 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col h-full", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border bg-card px-4 sm:px-6 py-4 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              ref: inputRef,
              value: query,
              onChange: (e) => handleSearch(e.target.value),
              placeholder: "Search notes, files, tags…",
              className: "pl-10 pr-10 h-11 bg-background border-input focus-visible:ring-primary/50 font-body text-sm",
              "aria-label": "Search vault",
              "data-ocid": "search-input"
            }
          ),
          query && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: clearQuery,
              "aria-label": "Clear search",
              className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 overflow-x-auto pb-0.5 scrollbar-none", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SlidersHorizontal,
            {
              className: "w-3.5 h-3.5 text-muted-foreground flex-shrink-0",
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("fieldset", { className: "flex items-center gap-2 border-0 p-0 m-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("legend", { className: "sr-only", children: "Filter search results" }),
            FILTER_LABELS.map(({ value, label, icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setFilter(value),
                "data-ocid": `search-filter-${value}`,
                className: `flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border flex-shrink-0 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${filter === value ? "bg-primary/15 border-primary/40 text-primary" : "bg-background border-border text-muted-foreground hover:border-primary/30 hover:text-foreground"}`,
                children: [
                  icon,
                  label
                ]
              },
              value
            ))
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap pt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "search-subject-filter",
                className: "text-xs text-muted-foreground whitespace-nowrap flex-shrink-0",
                children: "Subject:"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "select",
              {
                id: "search-subject-filter",
                value: subjectFilter,
                onChange: (e) => setSubjectFilter(e.target.value),
                "data-ocid": "search-subject-filter",
                className: "h-7 rounded-lg border border-border bg-background text-xs text-foreground px-2 focus:outline-none focus:border-primary transition-smooth flex-1 min-w-0 max-w-[140px]",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "All Subjects" }),
                  [
                    "Geography",
                    "Civics",
                    "History",
                    "Economics",
                    "Biology",
                    "Chemistry",
                    "Physics",
                    "English",
                    "Maths",
                    "Hindi",
                    "Sanskrit",
                    "IT",
                    "AI",
                    "General"
                  ].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s.toLowerCase(), children: s }, s))
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "search-tag-filter",
                className: "text-xs text-muted-foreground whitespace-nowrap flex-shrink-0",
                children: "Tag:"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "search-tag-filter",
                type: "text",
                value: tagFilter,
                onChange: (e) => setTagFilter(e.target.value),
                placeholder: "e.g. formula",
                "data-ocid": "search-tag-filter",
                className: "h-7 rounded-lg border border-border bg-background text-xs text-foreground px-2 focus:outline-none focus:border-primary transition-smooth flex-1 min-w-0 max-w-[140px]"
              }
            )
          ] }),
          (subjectFilter || tagFilter) && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => {
                setSubjectFilter("");
                setTagFilter("");
              },
              className: "text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 transition-smooth flex-shrink-0",
              "data-ocid": "search-clear-filters",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" }),
                " Clear filters"
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto px-4 sm:px-6 py-5", children: [
        isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResultSkeleton, {}) }),
        !isLoading && showRecents && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 8 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.2 },
            className: "mb-6",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5 text-muted-foreground" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-muted-foreground uppercase tracking-wide", children: "Recent Searches" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: recentSearches.map((q) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => handleRecentClick(q),
                  "data-ocid": "search-recent-item",
                  className: "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs border border-border bg-card text-foreground hover:border-primary/40 hover:bg-primary/5 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring group",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3 text-muted-foreground" }),
                    q,
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      X,
                      {
                        className: "w-3 h-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-smooth",
                        onClick: (e) => handleRemoveRecent(q, e),
                        "aria-label": `Remove ${q} from recent searches`
                      }
                    )
                  ]
                },
                q
              )) })
            ]
          }
        ),
        !isLoading && !debouncedQuery.trim() && filter === "all" && recentSearches.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            className: "flex flex-col items-center justify-center py-20 text-center",
            "data-ocid": "search-idle-state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-7 h-7 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-lg mb-1", children: "Search the Vault" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs", children: "Find notes by title, content or tags. Find files by name or type. Results appear as you type." })
            ]
          }
        ),
        showEmpty && /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, { query: debouncedQuery }),
        showResults && !showEmpty && results.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 },
            transition: { duration: 0.15 },
            className: "space-y-8",
            children: [
              noteResults.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SectionHeader,
                  {
                    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-4 h-4" }),
                    label: "Notes",
                    count: noteResults.length
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: noteResults.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  NoteResultCard,
                  {
                    result: r,
                    query: debouncedQuery,
                    index: i,
                    onClick: () => {
                      if (debouncedQuery.trim()) {
                        saveRecentSearch(debouncedQuery.trim());
                        setRecentSearches(loadRecentSearches());
                      }
                      setSelectedNote(r.item);
                    }
                  },
                  r.item.id
                )) })
              ] }),
              fileResults.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SectionHeader,
                  {
                    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(File, { className: "w-4 h-4" }),
                    label: "Files",
                    count: fileResults.length
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: fileResults.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  FileResultCard,
                  {
                    result: r,
                    query: debouncedQuery,
                    index: i + noteResults.length,
                    onClick: () => {
                      if (debouncedQuery.trim()) {
                        saveRecentSearch(debouncedQuery.trim());
                        setRecentSearches(loadRecentSearches());
                      }
                      setSelectedFile(r.item);
                    }
                  },
                  r.item.id
                )) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground text-center pb-2", children: [
                results.length,
                " result",
                results.length !== 1 ? "s" : "",
                debouncedQuery.trim() ? ` for "${debouncedQuery}"` : ""
              ] })
            ]
          },
          debouncedQuery + filter
        ) })
      ] })
    ] }),
    selectedNote && /* @__PURE__ */ jsxRuntimeExports.jsx(NoteModal, { note: selectedNote, onClose: () => setSelectedNote(null) }),
    selectedFile && /* @__PURE__ */ jsxRuntimeExports.jsx(
      FilePreviewModal,
      {
        file: selectedFile,
        onClose: () => setSelectedFile(null)
      }
    )
  ] });
}
export {
  SearchPage as default
};
