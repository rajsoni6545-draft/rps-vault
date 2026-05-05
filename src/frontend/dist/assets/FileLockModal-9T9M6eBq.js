import { h as createLucideIcon, j as jsxRuntimeExports, s as SectionErrorBoundary, r as reactExports, A as AnimatePresence, m as motion, ac as ShieldAlert, T as Trash2, B as Button, L as Lock, I as Input, E as EyeOff, e as Eye, J as ue } from "./index-DejwtqRQ.js";
import { F as FakeDefenseMode } from "./FakeDefenseMode-BTDBPVZQ.js";
import { d as Dialog, e as DialogContent, f as DialogHeader, g as DialogTitle, h as DialogFooter } from "./dialog-CLjGWAfI.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
];
const Copy = createLucideIcon("copy", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 9.9-1", key: "1mm8w8" }]
];
const LockOpen = createLucideIcon("lock-open", __iconNode$1);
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
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const ShieldCheck = createLucideIcon("shield-check", __iconNode);
const VAULT_PASSWORD = "rpstogoathai";
const ULTIMATE_RESET_PASSWORD = "filedelete100%rpsvault";
function DeletePasswordModalInner({
  open,
  itemName,
  itemType = "file",
  onConfirm,
  onCancel,
  ultimateReset = false
}) {
  const [password, setPassword] = reactExports.useState("");
  const [showPassword, setShowPassword] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(false);
  const [shake, setShake] = reactExports.useState(false);
  const [wrongCount, setWrongCount] = reactExports.useState(0);
  const [defenseActive, setDefenseActive] = reactExports.useState(false);
  const [confirmStep, setConfirmStep] = reactExports.useState(false);
  const inputRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (open) {
      setPassword("");
      setError(false);
      setShake(false);
      setShowPassword(false);
      setConfirmStep(false);
      setWrongCount(0);
      setDefenseActive(false);
      const t = setTimeout(() => {
        var _a;
        return (_a = inputRef.current) == null ? void 0 : _a.focus();
      }, 80);
      return () => clearTimeout(t);
    }
  }, [open]);
  reactExports.useEffect(() => {
    if (!open || defenseActive) return;
    const handler = (e) => {
      if (e.key === "Escape") onCancel();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, onCancel, defenseActive]);
  const triggerWrongAttempt = () => {
    var _a;
    const next = wrongCount + 1;
    setWrongCount(next);
    setError(true);
    setShake(true);
    setTimeout(() => setShake(false), 500);
    setPassword("");
    if (next >= 3) {
      setDefenseActive(true);
    } else {
      (_a = inputRef.current) == null ? void 0 : _a.focus();
    }
  };
  const handleSubmit = () => {
    if (defenseActive) return;
    const expectedPassword = ultimateReset ? ULTIMATE_RESET_PASSWORD : VAULT_PASSWORD;
    if (ultimateReset) {
      if (!confirmStep) {
        if (password === expectedPassword) {
          setError(false);
          setConfirmStep(true);
          setPassword("");
        } else {
          triggerWrongAttempt();
        }
        return;
      }
      return;
    }
    if (password === expectedPassword) {
      setError(false);
      onConfirm();
    } else {
      triggerWrongAttempt();
    }
  };
  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSubmit();
  };
  const handleDefenseDismiss = () => {
    setDefenseActive(false);
    setWrongCount(0);
    setError(false);
    onCancel();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      FakeDefenseMode,
      {
        active: defenseActive,
        onDismiss: handleDefenseDismiss
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: open && !defenseActive && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.18 },
        className: "fixed inset-0 z-50 flex items-center justify-center p-4",
        style: {
          background: "oklch(0.08 0.015 250 / 0.85)",
          backdropFilter: "blur(8px)"
        },
        onClick: onCancel,
        "data-ocid": "delete-password-modal",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, scale: 0.92, y: 16 },
            animate: {
              opacity: 1,
              scale: 1,
              y: 0,
              x: shake ? [0, -10, 10, -8, 8, -4, 4, 0] : 0
            },
            exit: { opacity: 0, scale: 0.92, y: 8 },
            transition: shake ? {
              x: { duration: 0.5, ease: "easeInOut" },
              scale: { duration: 0.2 }
            } : { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
            className: "relative w-full max-w-sm rounded-2xl border border-border bg-card shadow-2xl",
            style: {
              boxShadow: "0 0 0 1px oklch(0.26 0.02 250), 0 24px 64px oklch(0.08 0.015 250 / 0.6), 0 0 40px oklch(0.55 0.22 25 / 0.08)"
            },
            onClick: (e) => e.stopPropagation(),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl",
                  style: {
                    background: "linear-gradient(90deg, oklch(0.55 0.22 25 / 0.7) 0%, oklch(0.55 0.22 25) 50%, oklch(0.55 0.22 25 / 0.7) 100%)"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
                wrongCount > 0 && wrongCount < 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, y: -8 },
                    animate: { opacity: 1, y: 0 },
                    className: "mb-4 flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-mono",
                    style: {
                      background: "oklch(0.55 0.22 25 / 0.10)",
                      borderColor: "oklch(0.55 0.22 25 / 0.35)",
                      color: "oklch(0.70 0.22 25)"
                    },
                    "data-ocid": "delete-password.attempt-warning",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldAlert, { className: "w-3.5 h-3.5 shrink-0" }),
                      3 - wrongCount,
                      " attempt",
                      3 - wrongCount !== 1 ? "s" : "",
                      " ",
                      "remaining before security lockout"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3 mb-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-14 h-14 rounded-2xl flex items-center justify-center border",
                      style: {
                        background: ultimateReset ? "oklch(0.55 0.22 25 / 0.15)" : "oklch(0.55 0.22 25 / 0.12)",
                        borderColor: "oklch(0.55 0.22 25 / 0.3)",
                        boxShadow: "0 0 20px oklch(0.55 0.22 25 / 0.15)"
                      },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        ShieldAlert,
                        {
                          className: "w-6 h-6",
                          style: { color: "oklch(0.65 0.22 25)" }
                        }
                      )
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-bold text-foreground", children: ultimateReset ? "Ultimate Reset" : "Confirm Delete" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: ultimateReset ? confirmStep ? "This will permanently erase all vault data" : "Enter the secure delete password to continue" : `Enter vault password to delete this ${itemType}` })
                  ] })
                ] }),
                !confirmStep && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 mb-5",
                    style: {
                      background: "oklch(0.55 0.22 25 / 0.06)",
                      borderColor: "oklch(0.55 0.22 25 / 0.2)"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Trash2,
                        {
                          className: "w-3.5 h-3.5 shrink-0",
                          style: { color: "oklch(0.65 0.22 25)" }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "text-sm font-medium truncate",
                          style: { color: "oklch(0.78 0.12 25)" },
                          children: ultimateReset ? "All vault data & settings" : itemName
                        }
                      )
                    ]
                  }
                ),
                ultimateReset && confirmStep ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "rounded-xl border px-4 py-3 text-sm text-center space-y-1",
                      style: {
                        background: "oklch(0.55 0.22 25 / 0.08)",
                        borderColor: "oklch(0.55 0.22 25 / 0.3)",
                        color: "oklch(0.72 0.18 25)"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold", children: "⚠ This cannot be undone" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "All files, notes, settings, and vault data will be permanently deleted. Are you sure?" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        variant: "outline",
                        className: "flex-1",
                        onClick: onCancel,
                        "data-ocid": "ultimate-reset.no-button",
                        children: "No, Cancel"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        className: "flex-1 font-semibold",
                        style: {
                          background: "oklch(0.45 0.2 25)",
                          color: "oklch(0.97 0.01 25)",
                          borderColor: "oklch(0.55 0.22 25 / 0.4)"
                        },
                        onClick: onConfirm,
                        "data-ocid": "ultimate-reset.yes-button",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5 mr-1.5" }),
                          "Yes, Delete Everything"
                        ]
                      }
                    )
                  ] })
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 mb-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "label",
                      {
                        htmlFor: "delete-password-input",
                        className: "text-xs font-medium text-muted-foreground flex items-center gap-1.5",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-3 h-3" }),
                          ultimateReset ? "Secure Delete Password" : "Vault Password"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          id: "delete-password-input",
                          ref: inputRef,
                          type: showPassword ? "text" : "password",
                          value: password,
                          onChange: (e) => {
                            setPassword(e.target.value);
                            if (error) setError(false);
                          },
                          onKeyDown: handleKeyDown,
                          placeholder: ultimateReset ? "Enter secure delete password…" : "Enter vault password…",
                          className: "pr-10 bg-background",
                          style: error ? {
                            borderColor: "oklch(0.55 0.22 25 / 0.7)",
                            boxShadow: "0 0 0 2px oklch(0.55 0.22 25 / 0.18)"
                          } : void 0,
                          "data-ocid": "delete-password-input",
                          autoComplete: "current-password"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => setShowPassword((v) => !v),
                          className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors",
                          "aria-label": showPassword ? "Hide password" : "Show password",
                          "data-ocid": "delete-password-toggle",
                          children: showPassword ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-3.5 h-3.5" })
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: error && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      motion.p,
                      {
                        initial: { opacity: 0, y: -4 },
                        animate: { opacity: 1, y: 0 },
                        exit: { opacity: 0 },
                        transition: { duration: 0.15 },
                        className: "text-xs font-medium flex items-center gap-1",
                        style: { color: "oklch(0.65 0.22 25)" },
                        "data-ocid": "delete-password-error",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldAlert, { className: "w-3 h-3 shrink-0" }),
                          "Incorrect password.",
                          " ",
                          wrongCount < 3 ? `${3 - wrongCount} attempt${3 - wrongCount !== 1 ? "s" : ""} remaining.` : ""
                        ]
                      },
                      "error-msg"
                    ) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        variant: "outline",
                        className: "flex-1",
                        onClick: onCancel,
                        "data-ocid": "delete-password-cancel-btn",
                        children: "Cancel"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        className: "flex-1 font-semibold",
                        style: {
                          background: "oklch(0.45 0.2 25)",
                          color: "oklch(0.97 0.01 25)",
                          borderColor: "oklch(0.55 0.22 25 / 0.4)"
                        },
                        onClick: handleSubmit,
                        disabled: !password,
                        "data-ocid": "delete-password-confirm-btn",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5 mr-1.5" }),
                          ultimateReset ? "Continue" : "Delete"
                        ]
                      }
                    )
                  ] })
                ] })
              ] })
            ]
          },
          "delete-modal-card"
        )
      },
      "delete-modal-backdrop"
    ) })
  ] });
}
function DeletePasswordModal(props) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(SectionErrorBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DeletePasswordModalInner, { ...props }) });
}
function getPasswordsKey(username) {
  return `rps-vault-user-${username}.fileLevelPasswords`;
}
function loadPasswords(username) {
  try {
    const raw = localStorage.getItem(getPasswordsKey(username));
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}
function savePasswords(username, data) {
  try {
    localStorage.setItem(getPasswordsKey(username), JSON.stringify(data));
  } catch {
  }
}
function encode(pw) {
  try {
    return btoa(encodeURIComponent(pw));
  } catch {
    return btoa(pw);
  }
}
function decode(encoded) {
  try {
    return decodeURIComponent(atob(encoded));
  } catch {
    try {
      return atob(encoded);
    } catch {
      return encoded;
    }
  }
}
function getSessionUnlockKey(itemId) {
  return `rps-unlock-${itemId}`;
}
function getCurrentUsername() {
  try {
    const raw = localStorage.getItem("rps-vault-user-setup");
    if (raw) {
      const parsed = JSON.parse(raw);
      return parsed.username ?? parsed.name ?? "";
    }
    return "";
  } catch {
    return "";
  }
}
function isItemLocked(itemId) {
  try {
    const username = getCurrentUsername();
    if (!username) return false;
    const passwords = loadPasswords(username);
    return !!passwords[itemId];
  } catch {
    return false;
  }
}
function isItemUnlockedForSession(itemId) {
  try {
    return sessionStorage.getItem(getSessionUnlockKey(itemId)) === "1";
  } catch {
    return false;
  }
}
function FileLockModal({
  open,
  mode,
  itemId,
  itemName,
  onClose,
  onUnlocked
}) {
  const [pw, setPw] = reactExports.useState("");
  const [confirmPw, setConfirmPw] = reactExports.useState("");
  const [error, setError] = reactExports.useState("");
  const [busy, setBusy] = reactExports.useState(false);
  const reset = () => {
    setPw("");
    setConfirmPw("");
    setError("");
  };
  const handleClose = () => {
    reset();
    onClose();
  };
  const handleSet = () => {
    setBusy(true);
    try {
      if (!pw.trim()) {
        setError("Password cannot be empty.");
        return;
      }
      if (pw !== confirmPw) {
        setError("Passwords do not match.");
        return;
      }
      if (pw.length < 4) {
        setError("Password must be at least 4 characters.");
        return;
      }
      const username = getCurrentUsername();
      const passwords = loadPasswords(username);
      passwords[itemId] = encode(pw);
      savePasswords(username, passwords);
      ue.success(`Lock set for "${itemName}"`);
      reset();
      onClose();
    } catch {
      setError("Failed to set lock. Please try again.");
    } finally {
      setBusy(false);
    }
  };
  const handleUnlock = () => {
    setBusy(true);
    try {
      const username = getCurrentUsername();
      const passwords = loadPasswords(username);
      const stored = passwords[itemId];
      if (!stored) {
        sessionStorage.setItem(getSessionUnlockKey(itemId), "1");
        onUnlocked == null ? void 0 : onUnlocked();
        reset();
        onClose();
        return;
      }
      const decoded = decode(stored);
      if (pw !== decoded) {
        setError("Incorrect password. Please try again.");
        return;
      }
      sessionStorage.setItem(getSessionUnlockKey(itemId), "1");
      ue.success("Item unlocked for this session.");
      onUnlocked == null ? void 0 : onUnlocked();
      reset();
      onClose();
    } catch {
      setError("Failed to unlock. Please try again.");
    } finally {
      setBusy(false);
    }
  };
  const handleRemove = () => {
    setBusy(true);
    try {
      const username = getCurrentUsername();
      const passwords = loadPasswords(username);
      const stored = passwords[itemId];
      if (!stored) {
        ue.info("No lock is set for this item.");
        reset();
        onClose();
        return;
      }
      const decoded = decode(stored);
      if (pw !== decoded) {
        setError("Incorrect current password.");
        return;
      }
      delete passwords[itemId];
      savePasswords(username, passwords);
      try {
        sessionStorage.removeItem(getSessionUnlockKey(itemId));
      } catch {
      }
      ue.success(`Lock removed from "${itemName}"`);
      reset();
      onClose();
    } catch {
      setError("Failed to remove lock. Please try again.");
    } finally {
      setBusy(false);
    }
  };
  const modeConfig = {
    set: {
      title: "Set Lock",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-4 h-4 text-primary" }),
      description: `Set a password to protect "${itemName}"`,
      action: handleSet,
      actionLabel: "Set Lock"
    },
    unlock: {
      title: "Unlock Item",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(LockOpen, { className: "w-4 h-4 text-primary" }),
      description: `Enter the password to access "${itemName}"`,
      action: handleUnlock,
      actionLabel: "Unlock"
    },
    remove: {
      title: "Remove Lock",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-4 h-4 text-destructive" }),
      description: `Enter the current password to remove the lock from "${itemName}"`,
      action: handleRemove,
      actionLabel: "Remove Lock"
    }
  }[mode];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Dialog,
    {
      open,
      onOpenChange: (v) => {
        if (!v) handleClose();
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "bg-card border-border max-w-sm w-full", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display flex items-center gap-2", children: [
          modeConfig.icon,
          modeConfig.title
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-2 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: modeConfig.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "file-lock-pw",
                  className: "text-sm font-medium text-foreground mb-1.5 block",
                  children: mode === "remove" ? "Current Password" : "Password"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "file-lock-pw",
                  type: "password",
                  value: pw,
                  onChange: (e) => {
                    setPw(e.target.value);
                    setError("");
                  },
                  placeholder: mode === "unlock" ? "Enter password…" : "Choose a password…",
                  className: "bg-background",
                  autoComplete: "new-password",
                  "data-ocid": "filelock.password_input",
                  onKeyDown: (e) => {
                    if (e.key === "Enter") modeConfig.action();
                  }
                }
              )
            ] }),
            mode === "set" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "file-lock-confirm",
                  className: "text-sm font-medium text-foreground mb-1.5 block",
                  children: "Confirm Password"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "file-lock-confirm",
                  type: "password",
                  value: confirmPw,
                  onChange: (e) => {
                    setConfirmPw(e.target.value);
                    setError("");
                  },
                  placeholder: "Confirm password…",
                  className: "bg-background",
                  autoComplete: "new-password",
                  "data-ocid": "filelock.confirm_input",
                  onKeyDown: (e) => {
                    if (e.key === "Enter") handleSet();
                  }
                }
              )
            ] }),
            error && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "p",
              {
                className: "text-xs text-destructive flex items-center gap-1.5",
                "data-ocid": "filelock.field_error",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-3 h-3 shrink-0" }),
                  error
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              onClick: handleClose,
              disabled: busy,
              "data-ocid": "filelock.cancel_button",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: modeConfig.action,
              disabled: busy || !pw.trim(),
              variant: mode === "remove" ? "destructive" : "default",
              "data-ocid": "filelock.confirm_button",
              children: busy ? "Processing…" : modeConfig.actionLabel
            }
          )
        ] })
      ] })
    }
  );
}
function LockBadge({ itemId }) {
  const locked = isItemLocked(itemId);
  const unlocked = isItemUnlockedForSession(itemId);
  if (!locked) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: "inline-flex items-center gap-0.5 text-[10px] px-1.5 py-0.5 rounded-full font-medium border",
      style: {
        background: unlocked ? "oklch(var(--primary)/0.1)" : "oklch(var(--destructive)/0.1)",
        borderColor: unlocked ? "oklch(var(--primary)/0.25)" : "oklch(var(--destructive)/0.25)",
        color: unlocked ? "oklch(var(--primary))" : "oklch(var(--destructive))"
      },
      title: unlocked ? "Unlocked for this session" : "Password protected",
      children: [
        unlocked ? /* @__PURE__ */ jsxRuntimeExports.jsx(LockOpen, { className: "w-2.5 h-2.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-2.5 h-2.5" }),
        unlocked ? "Unlocked" : "Locked"
      ]
    }
  );
}
export {
  Copy as C,
  DeletePasswordModal as D,
  FileLockModal as F,
  LockBadge as L,
  isItemLocked as i
};
