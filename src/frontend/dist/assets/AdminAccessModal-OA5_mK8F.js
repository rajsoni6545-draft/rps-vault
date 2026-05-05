import { r as reactExports, an as __vitePreload, j as jsxRuntimeExports, A as AnimatePresence, m as motion } from "./index-DejwtqRQ.js";
const LINE1 = "> ACCESS TERMINAL";
const LINE2 = "> ENTER SECURITY KEY:";
const CHAR_DELAY = 28;
function useTypewriter(isOpen) {
  const [phase, setPhase] = reactExports.useState("typing-line1");
  const [line1, setLine1] = reactExports.useState("");
  const [line2, setLine2] = reactExports.useState("");
  reactExports.useEffect(() => {
    if (!isOpen) {
      setPhase("typing-line1");
      setLine1("");
      setLine2("");
      return;
    }
    setPhase("typing-line1");
    let i = 0;
    const timer1 = setInterval(() => {
      i++;
      setLine1(LINE1.slice(0, i));
      if (i >= LINE1.length) {
        clearInterval(timer1);
        setTimeout(() => {
          setPhase("typing-line2");
          let j = 0;
          const timer2 = setInterval(() => {
            j++;
            setLine2(LINE2.slice(0, j));
            if (j >= LINE2.length) {
              clearInterval(timer2);
              setTimeout(() => setPhase("ready"), 200);
            }
          }, CHAR_DELAY);
        }, 300);
      }
    }, CHAR_DELAY);
    return () => clearInterval(timer1);
  }, [isOpen]);
  return { phase, line1, line2 };
}
function AdminAccessModal({
  isOpen,
  onClose,
  onAuthSuccess
}) {
  const [keyInput, setKeyInput] = reactExports.useState("");
  const [feedback, setFeedback] = reactExports.useState({ text: "", type: null });
  const [isAuthenticating, setIsAuthenticating] = reactExports.useState(false);
  const inputRef = reactExports.useRef(null);
  const { phase, line1, line2 } = useTypewriter(isOpen);
  reactExports.useEffect(() => {
    if (phase === "ready" || phase === "done") {
      setTimeout(() => {
        var _a;
        return (_a = inputRef.current) == null ? void 0 : _a.focus();
      }, 100);
    }
  }, [phase]);
  reactExports.useEffect(() => {
    if (!isOpen) {
      setKeyInput("");
      setFeedback({ text: "", type: null });
      setIsAuthenticating(false);
    }
  }, [isOpen]);
  reactExports.useEffect(() => {
    if (!isOpen) return;
    const handle = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, [isOpen, onClose]);
  const handleSubmit = reactExports.useCallback(async () => {
    var _a;
    try {
      if (isAuthenticating) return;
      if (!keyInput.trim()) {
        setFeedback({ text: "Key required", type: "error" });
        return;
      }
      setIsAuthenticating(true);
      setFeedback({ text: "", type: null });
      let resolveResult = { role: null };
      try {
        const { resolveAdminKey } = await __vitePreload(async () => {
          const { resolveAdminKey: resolveAdminKey2 } = await import("./adminKeyResolver-BfhWBtHy.js");
          return { resolveAdminKey: resolveAdminKey2 };
        }, true ? [] : void 0);
        resolveResult = resolveAdminKey(keyInput.trim());
      } catch (importErr) {
        if (false)
          ;
      }
      await new Promise((r) => setTimeout(r, 400));
      if (!resolveResult.role) {
        setFeedback({ text: "ACCESS DENIED", type: "error" });
        setKeyInput("");
        setIsAuthenticating(false);
        try {
          (_a = inputRef.current) == null ? void 0 : _a.focus();
        } catch {
        }
        return;
      }
      setFeedback({
        text: `${resolveResult.role.toUpperCase()} ACCESS GRANTED`,
        type: "success"
      });
      await new Promise((r) => setTimeout(r, 700));
      try {
        onAuthSuccess(resolveResult.role);
      } catch (callbackErr) {
        if (false)
          ;
      }
    } catch {
      setFeedback({ text: "System error. Try again.", type: "error" });
      setIsAuthenticating(false);
    }
  }, [keyInput, isAuthenticating, onAuthSuccess]);
  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSubmit();
  };
  const inputReady = phase === "ready" || phase === "done";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: isOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      transition: { duration: 0.2 },
      className: "fixed inset-0 z-[500] flex items-center justify-center p-4",
      style: {
        background: "rgba(0,0,0,0.85)",
        backdropFilter: "blur(8px)"
      },
      onClick: (e) => {
        if (e.target === e.currentTarget) onClose();
      },
      "data-ocid": "admin-access.dialog",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { scale: 0.9, opacity: 0, y: 20 },
          animate: { scale: 1, opacity: 1, y: 0 },
          exit: { scale: 0.92, opacity: 0, y: 10 },
          transition: { type: "spring", stiffness: 320, damping: 30 },
          className: "relative w-full max-w-md",
          style: {
            background: "linear-gradient(145deg, rgba(10,16,28,0.97) 0%, rgba(6,12,22,0.98) 100%)",
            border: "1px solid rgba(0,255,128,0.18)",
            borderRadius: "12px",
            boxShadow: "0 0 60px rgba(0,255,128,0.08), 0 0 120px rgba(0,100,255,0.06), 0 20px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(0,255,128,0.08)"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute top-0 left-0 right-0 h-px rounded-t-xl",
                style: {
                  background: "linear-gradient(90deg, transparent, rgba(0,255,128,0.4) 40%, rgba(0,160,255,0.4) 60%, transparent)"
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute top-0 left-0 w-12 h-12 pointer-events-none",
                style: {
                  background: "radial-gradient(circle at 0% 0%, rgba(0,255,128,0.08) 0%, transparent 70%)"
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute bottom-0 right-0 w-12 h-12 pointer-events-none",
                style: {
                  background: "radial-gradient(circle at 100% 100%, rgba(0,160,255,0.08) 0%, transparent 70%)"
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-red-500/70" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-yellow-500/70" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "w-2.5 h-2.5 rounded-full",
                      style: {
                        background: "rgba(0,255,128,0.7)",
                        boxShadow: "0 0 6px rgba(0,255,128,0.6)"
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "ml-2 text-xs font-mono tracking-widest uppercase",
                    style: { color: "rgba(0,255,128,0.5)" },
                    children: "rps-vault — admin shell"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: onClose,
                    "data-ocid": "admin-access.close_button",
                    "aria-label": "Close admin access modal",
                    className: "ml-auto w-6 h-6 flex items-center justify-center rounded transition-all duration-150",
                    style: { color: "rgba(255,255,255,0.3)" },
                    onMouseEnter: (e) => {
                      e.currentTarget.style.color = "rgba(255,80,80,0.8)";
                    },
                    onMouseLeave: (e) => {
                      e.currentTarget.style.color = "rgba(255,255,255,0.3)";
                    },
                    children: "×"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "rounded-lg p-4 mb-5 font-mono text-sm min-h-[80px]",
                  style: {
                    background: "rgba(0,0,0,0.5)",
                    border: "1px solid rgba(0,255,128,0.1)"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          style: {
                            color: "rgba(0,255,128,0.9)",
                            textShadow: "0 0 8px rgba(0,255,128,0.4)"
                          },
                          children: line1
                        }
                      ),
                      phase === "typing-line1" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "inline-block w-2 h-4 ml-0.5",
                          style: {
                            background: "rgba(0,255,128,0.8)",
                            animation: "terminal-blink 1s step-end infinite"
                          }
                        }
                      )
                    ] }),
                    (phase === "typing-line2" || phase === "ready" || phase === "done") && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-0 mt-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "rgba(0,200,255,0.85)" }, children: line2 }),
                      phase === "typing-line2" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "inline-block w-2 h-4 ml-0.5",
                          style: {
                            background: "rgba(0,200,255,0.8)",
                            animation: "terminal-blink 1s step-end infinite"
                          }
                        }
                      )
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: inputReady && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 8 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.25 },
                  className: "space-y-3",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "absolute left-3 top-1/2 -translate-y-1/2 font-mono text-sm pointer-events-none",
                          style: { color: "rgba(0,255,128,0.5)" },
                          children: "$"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "input",
                        {
                          ref: inputRef,
                          type: "password",
                          autoComplete: "off",
                          autoCorrect: "off",
                          autoCapitalize: "off",
                          spellCheck: false,
                          value: keyInput,
                          onChange: (e) => {
                            setKeyInput(e.target.value);
                            if (feedback.type === "error")
                              setFeedback({ text: "", type: null });
                          },
                          onKeyDown: handleKeyDown,
                          disabled: isAuthenticating,
                          placeholder: "enter security key...",
                          "data-ocid": "admin-access.input",
                          className: "w-full pl-8 pr-4 py-3 font-mono text-sm rounded-lg outline-none transition-all duration-200 disabled:opacity-50",
                          style: {
                            background: "rgba(0,0,0,0.6)",
                            border: "1px solid rgba(0,255,128,0.2)",
                            color: "rgba(0,255,200,0.9)",
                            letterSpacing: "0.08em",
                            boxShadow: "none"
                          },
                          onFocus: (e) => {
                            e.currentTarget.style.border = "1px solid rgba(0,255,128,0.55)";
                            e.currentTarget.style.boxShadow = "0 0 14px rgba(0,255,128,0.12), inset 0 0 10px rgba(0,255,128,0.04)";
                          },
                          onBlur: (e) => {
                            e.currentTarget.style.border = "1px solid rgba(0,255,128,0.2)";
                            e.currentTarget.style.boxShadow = "none";
                          }
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: feedback.text && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      motion.p,
                      {
                        initial: { opacity: 0, x: -6 },
                        animate: { opacity: 1, x: 0 },
                        exit: { opacity: 0 },
                        transition: { duration: 0.15 },
                        className: "font-mono text-xs px-1",
                        style: {
                          color: feedback.type === "success" ? "rgba(0,255,128,0.9)" : feedback.type === "error" ? "rgba(255,80,80,0.9)" : "rgba(0,200,255,0.8)",
                          textShadow: feedback.type === "success" ? "0 0 8px rgba(0,255,128,0.4)" : feedback.type === "error" ? "0 0 8px rgba(255,80,80,0.3)" : "none"
                        },
                        "data-ocid": feedback.type === "error" ? "admin-access.error_state" : "admin-access.success_state",
                        children: [
                          feedback.type === "success" ? "✓ " : "✗ ",
                          feedback.text
                        ]
                      },
                      feedback.text
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: handleSubmit,
                        disabled: isAuthenticating,
                        "data-ocid": "admin-access.submit_button",
                        className: "w-full py-3 font-mono text-sm font-bold tracking-widest uppercase rounded-lg transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed",
                        style: {
                          background: isAuthenticating ? "rgba(0,255,128,0.05)" : "linear-gradient(135deg, rgba(0,255,128,0.1) 0%, rgba(0,160,255,0.1) 100%)",
                          border: "1px solid rgba(0,255,128,0.3)",
                          color: isAuthenticating ? "rgba(0,255,128,0.5)" : "rgba(0,255,128,0.9)",
                          boxShadow: isAuthenticating ? "none" : "0 0 20px rgba(0,255,128,0.08)"
                        },
                        onMouseEnter: (e) => {
                          if (!isAuthenticating) {
                            e.currentTarget.style.background = "linear-gradient(135deg, rgba(0,255,128,0.18) 0%, rgba(0,160,255,0.15) 100%)";
                            e.currentTarget.style.boxShadow = "0 0 30px rgba(0,255,128,0.15), 0 0 60px rgba(0,160,255,0.08)";
                            e.currentTarget.style.borderColor = "rgba(0,255,128,0.5)";
                          }
                        },
                        onMouseLeave: (e) => {
                          if (!isAuthenticating) {
                            e.currentTarget.style.background = "linear-gradient(135deg, rgba(0,255,128,0.1) 0%, rgba(0,160,255,0.1) 100%)";
                            e.currentTarget.style.boxShadow = "0 0 20px rgba(0,255,128,0.08)";
                            e.currentTarget.style.borderColor = "rgba(0,255,128,0.3)";
                          }
                        },
                        children: isAuthenticating ? "AUTHENTICATING..." : "AUTHENTICATE"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-center text-xs font-mono",
                        style: { color: "rgba(255,255,255,0.2)" },
                        children: "Press ESC to cancel"
                      }
                    )
                  ]
                }
              ) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute bottom-0 left-0 right-0 h-px rounded-b-xl",
                style: {
                  background: "linear-gradient(90deg, transparent, rgba(0,160,255,0.2) 50%, transparent)"
                }
              }
            )
          ]
        },
        "admin-modal-panel"
      )
    },
    "admin-modal-backdrop"
  ) });
}
export {
  AdminAccessModal
};
