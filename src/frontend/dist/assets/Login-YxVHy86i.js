import { r as reactExports, u as useAuth, a as useNavigate, b as useAdminAuth, j as jsxRuntimeExports, A as AnimatePresence, m as motion, S as Shield, B as Button, L as Lock, c as Label, I as Input, d as cn, Z as Zap, E as EyeOff, e as Eye, f as useFingerprint, g as useUserIdentity } from "./index-DejwtqRQ.js";
import { F as FakeDefenseMode } from "./FakeDefenseMode-BTDBPVZQ.js";
function useWrongAttempts() {
  const [attemptCount, setAttemptCount] = reactExports.useState(0);
  const recordWrongAttempt = reactExports.useCallback(() => {
    setAttemptCount((prev) => prev + 1);
  }, []);
  const resetAttempts = reactExports.useCallback(() => {
    setAttemptCount(0);
  }, []);
  return {
    attemptCount,
    recordWrongAttempt,
    resetAttempts,
    shouldTriggerDefense: attemptCount >= 3
  };
}
function VaultGrid() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 pointer-events-none overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,oklch(0.72_0.18_142/0.09),transparent)]" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-0 opacity-[0.05]",
        style: {
          backgroundImage: "radial-gradient(circle, oklch(0.72 0.18 142) 1px, transparent 1px)",
          backgroundSize: "28px 28px"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-0 opacity-[0.025]",
        style: {
          backgroundImage: "linear-gradient(oklch(0.72 0.18 142) 1px, transparent 1px), linear-gradient(90deg, oklch(0.72 0.18 142) 1px, transparent 1px)",
          backgroundSize: "84px 84px"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        className: "absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-primary/40 to-transparent",
        animate: { top: ["0%", "100%"] },
        transition: {
          duration: 5,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
          repeatDelay: 3
        }
      }
    ),
    [
      { cls: "top-4 left-4 border-t-2 border-l-2", id: "tl" },
      { cls: "top-4 right-4 border-t-2 border-r-2", id: "tr" },
      { cls: "bottom-4 left-4 border-b-2 border-l-2", id: "bl" },
      { cls: "bottom-4 right-4 border-b-2 border-r-2", id: "br" }
    ].map(({ cls, id }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: cn("absolute w-10 h-10 border-primary/25", cls)
      },
      id
    ))
  ] });
}
function Particles() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 6 + 5,
    delay: Math.random() * 4
  }));
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 pointer-events-none overflow-hidden", children: particles.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      className: "absolute rounded-full bg-primary/25",
      style: {
        left: `${p.x}%`,
        top: `${p.y}%`,
        width: p.size,
        height: p.size,
        boxShadow: `0 0 ${p.size * 3}px oklch(0.72 0.18 142 / 0.4)`
      },
      animate: { y: [-10, 10, -10], opacity: [0.1, 0.45, 0.1] },
      transition: {
        duration: p.duration,
        delay: p.delay,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut"
      }
    },
    p.id
  )) });
}
function StatusOverlay({ status }) {
  const isGranted = status === "granted";
  const isVisible = status === "granted" || status === "denied";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: isVisible && /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      transition: { duration: 0.28 },
      className: cn(
        "fixed inset-0 z-50 flex flex-col items-center justify-center",
        isGranted ? "bg-background/96" : "bg-background/92"
      ),
      children: isGranted ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "absolute inset-0 pointer-events-none",
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            style: {
              background: "radial-gradient(ellipse 70% 60% at 50% 50%, oklch(0.72 0.18 142 / 0.2), transparent)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { scale: 0.4, opacity: 0 },
            animate: { scale: 1, opacity: 1 },
            transition: { type: "spring", stiffness: 260, damping: 16 },
            className: "relative mb-6",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "w-28 h-28 rounded-[28px] bg-primary/15 border-2 border-primary flex items-center justify-center",
                  style: {
                    boxShadow: "0 0 60px oklch(0.72 0.18 142/0.55), 0 0 120px oklch(0.72 0.18 142/0.2), inset 0 1px 0 oklch(0.72 0.18 142/0.3)"
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-14 h-14 text-primary" })
                }
              ),
              [0, 0.18, 0.36].map((delay) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  className: "absolute inset-0 rounded-[28px] border border-primary/30",
                  initial: { scale: 1, opacity: 0.7 },
                  animate: { scale: 2.4, opacity: 0 },
                  transition: {
                    duration: 1.4,
                    delay,
                    repeat: Number.POSITIVE_INFINITY
                  }
                },
                delay
              ))
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 14 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.2 },
            className: "text-center",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "font-display text-4xl font-bold text-primary tracking-widest uppercase",
                  style: { textShadow: "0 0 32px oklch(0.72 0.18 142/0.5)" },
                  children: "Access Granted"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-2 tracking-wider font-mono", children: "Unlocking vault…" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { width: 0 },
            animate: { width: "220px" },
            transition: { duration: 1.5, delay: 0.3, ease: "easeInOut" },
            className: "h-0.5 bg-primary rounded-full mt-8",
            style: {
              boxShadow: "0 0 12px oklch(0.72 0.18 142/0.9), 0 0 24px oklch(0.72 0.18 142/0.4)"
            }
          }
        )
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "absolute inset-0 pointer-events-none",
            initial: { opacity: 0 },
            animate: { opacity: [0, 1, 0.7] },
            transition: { duration: 0.5 },
            style: {
              background: "radial-gradient(ellipse 60% 50% at 50% 50%, oklch(0.55 0.22 25 / 0.18), transparent)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { scale: 0.6, opacity: 0 },
            animate: { scale: 1, opacity: 1 },
            transition: { type: "spring", stiffness: 300, damping: 18 },
            className: "mb-6",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                animate: { x: [-10, 10, -8, 8, -5, 5, 0] },
                transition: { duration: 0.5, delay: 0.1 },
                className: "w-28 h-28 rounded-[28px] bg-destructive/15 border-2 border-destructive flex items-center justify-center",
                style: {
                  boxShadow: "0 0 40px oklch(0.55 0.22 25/0.45), 0 0 80px oklch(0.55 0.22 25/0.15)"
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-14 h-14 text-destructive" })
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.15 },
            className: "text-center",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "font-display text-4xl font-bold text-destructive tracking-widest uppercase",
                  style: { textShadow: "0 0 24px oklch(0.55 0.22 25/0.5)" },
                  children: "Access Denied"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-2 tracking-wider font-mono", children: "Invalid vault key — try again" })
            ]
          }
        )
      ] })
    },
    status
  ) });
}
function VaultBoltRow({ unlocking }) {
  const bolts = [0, 1, 2, 3];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 justify-center mb-5", children: bolts.map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      className: "w-2 h-2 rounded-full border border-primary/40 bg-primary/10",
      animate: unlocking ? {
        scale: [1, 1.5, 0.8, 1],
        backgroundColor: "oklch(0.72 0.18 142 / 0.7)",
        boxShadow: "0 0 8px oklch(0.72 0.18 142 / 0.8)"
      } : { scale: 1, boxShadow: "none" },
      transition: { delay: i * 0.12, duration: 0.45 }
    },
    i
  )) });
}
function LoginPage() {
  const [password, setPassword] = reactExports.useState("");
  const [showPassword, setShowPassword] = reactExports.useState(false);
  const [status, setStatus] = reactExports.useState("idle");
  const [inputFocused, setInputFocused] = reactExports.useState(false);
  const [terminalLines, setTerminalLines] = reactExports.useState([]);
  const [fpError, setFpError] = reactExports.useState(null);
  const [fpLoading, setFpLoading] = reactExports.useState(false);
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const { authenticateFingerprint, getRegisteredFingerprints } = useFingerprint();
  const { setCurrentUser } = useUserIdentity();
  const { shouldTriggerDefense, recordWrongAttempt, resetAttempts } = useWrongAttempts();
  const [defenseActive, setDefenseActive] = reactExports.useState(false);
  const [adminModalState, setAdminModalState] = reactExports.useState("hidden");
  const [adminKeyInput, setAdminKeyInput] = reactExports.useState("");
  const [adminError, setAdminError] = reactExports.useState(null);
  const { loginAdmin, logoutAdmin, adminRole } = useAdminAuth();
  const hasFingerprintsRegistered = (() => {
    try {
      return getRegisteredFingerprints().length > 0;
    } catch {
      return false;
    }
  })();
  reactExports.useEffect(() => {
    const lines = [
      "> RPS Digital Vault v3.0",
      "> Security protocol: ACTIVE",
      "> Awaiting authentication…"
    ];
    lines.forEach((line, i) => {
      setTimeout(
        () => {
          setTerminalLines((prev) => [...prev, line]);
        },
        i * 480 + 300
      );
    });
  }, []);
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!password || status !== "idle") return;
    setStatus("checking");
    await new Promise((r) => setTimeout(r, 700));
    const result = await signIn(password);
    if (result.success) {
      resetAttempts();
      setStatus("granted");
      await new Promise((r) => setTimeout(r, 1900));
      navigate({ to: "/vault" });
    } else {
      setStatus("denied");
      recordWrongAttempt();
      await new Promise((r) => setTimeout(r, 1400));
      setStatus("idle");
      setPassword("");
    }
  };
  reactExports.useEffect(() => {
    if (shouldTriggerDefense && !defenseActive) {
      setDefenseActive(true);
      setStatus("idle");
      setPassword("");
    }
  }, [shouldTriggerDefense, defenseActive]);
  async function handleFingerprintLogin() {
    if (fpLoading || status !== "idle") return;
    setFpError(null);
    setFpLoading(true);
    try {
      const result = await authenticateFingerprint();
      if (result.success) {
        setCurrentUser(result.username);
        await signIn("rpstogoathai");
        setStatus("granted");
        await new Promise((r) => setTimeout(r, 1900));
        navigate({ to: "/vault" });
      } else {
        setFpError(result.error);
        setTimeout(() => setFpError(null), 5e3);
      }
    } catch (err) {
      setFpError(
        "Fingerprint authentication failed. Please use your vault key."
      );
      setTimeout(() => setFpError(null), 5e3);
    } finally {
      setFpLoading(false);
    }
  }
  const handleOpenAdminModal = () => {
    setAdminKeyInput("");
    setAdminError(null);
    setAdminModalState("prompt");
  };
  const handleAdminSubmit = (e) => {
    e.preventDefault();
    const trimmed = adminKeyInput.trim();
    if (!trimmed) {
      setAdminError("Please enter a password.");
      return;
    }
    const result = loginAdmin(trimmed);
    if (result.success) {
      setAdminError(null);
      setAdminModalState("success");
    } else {
      setAdminError("Wrong password. Try again.");
      setAdminKeyInput("");
    }
  };
  const handleAdminLogout = () => {
    logoutAdmin();
    setAdminModalState("hidden");
  };
  const isLocked = status === "checking" || status === "granted";
  const handleDefenseDismiss = () => {
    setDefenseActive(false);
    resetAttempts();
    setStatus("idle");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background flex items-center justify-center p-4 relative", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(VaultGrid, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Particles, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(StatusOverlay, { status }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      FakeDefenseMode,
      {
        active: defenseActive,
        onDismiss: handleDefenseDismiss
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: adminModalState !== "hidden" && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { scale: 0.92, y: 16 },
            animate: { scale: 1, y: 0 },
            exit: { scale: 0.92, y: 16 },
            transition: { type: "spring", stiffness: 340, damping: 22 },
            className: "w-full max-w-sm rounded-2xl border border-border bg-card p-6 shadow-xl",
            style: {
              boxShadow: "0 0 0 1px oklch(var(--primary)/0.1), 0 24px 64px oklch(0 0 0/0.5)"
            },
            children: adminModalState === "success" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-7 h-7 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-lg text-foreground", children: [
                  adminRole === "superadmin" ? "ADMIN" : "MODERATOR",
                  " ",
                  "ACCESS GRANTED"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-1", children: [
                  "Logged in as",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-semibold", children: adminRole == null ? void 0 : adminRole.toUpperCase() })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    variant: "outline",
                    className: "flex-1",
                    onClick: handleAdminLogout,
                    "data-ocid": "admin.logout_button",
                    children: "Logout Admin"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    className: "flex-1",
                    onClick: () => setAdminModalState("hidden"),
                    "data-ocid": "admin.close_button",
                    children: "Continue"
                  }
                )
              ] })
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleAdminSubmit, className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-5 h-5 text-primary" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground", children: "Admin / Moderator" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setAdminModalState("hidden"),
                    className: "text-muted-foreground hover:text-foreground transition-colors",
                    "aria-label": "Close admin modal",
                    "data-ocid": "admin.close_button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-4 h-4" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Enter your admin or moderator password to activate elevated access." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "admin-key",
                    className: "text-xs font-semibold tracking-wider uppercase text-muted-foreground",
                    children: "Access Key"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "admin-key",
                    type: "password",
                    value: adminKeyInput,
                    onChange: (e) => {
                      setAdminKeyInput(e.target.value);
                      setAdminError(null);
                    },
                    placeholder: "Enter access key\\u2026",
                    autoFocus: true,
                    autoComplete: "off",
                    className: "font-mono",
                    "data-ocid": "admin.key_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: adminError && /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.p,
                {
                  initial: { opacity: 0, y: -4 },
                  animate: { opacity: 1, y: 0 },
                  exit: { opacity: 0 },
                  className: "text-xs text-destructive font-medium",
                  "data-ocid": "admin.error_state",
                  children: adminError
                },
                "admin-err"
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    variant: "outline",
                    className: "flex-1",
                    onClick: () => setAdminModalState("hidden"),
                    "data-ocid": "admin.cancel_button",
                    children: "Cancel"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "submit",
                    className: "flex-1",
                    disabled: !adminKeyInput.trim(),
                    "data-ocid": "admin.submit_button",
                    children: "Authenticate"
                  }
                )
              ] })
            ] })
          }
        )
      },
      "admin-modal"
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 32, scale: 0.97 },
        animate: { opacity: 1, y: 0, scale: 1 },
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
        className: "w-full max-w-sm relative z-10",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center mb-8 select-none", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mb-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute inset-[-8px] rounded-[30px] pointer-events-none",
                  style: {
                    background: "radial-gradient(circle, oklch(var(--primary)/0.12) 0%, transparent 70%)"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  animate: status === "checking" ? { rotate: 360 } : { rotate: 0 },
                  transition: {
                    duration: 1.5,
                    repeat: status === "checking" ? Number.POSITIVE_INFINITY : 0,
                    ease: "linear"
                  },
                  className: cn(
                    "w-20 h-20 rounded-[22px] border-2 flex items-center justify-center transition-smooth relative",
                    status === "granted" ? "bg-primary/15 border-primary" : status === "denied" ? "bg-destructive/15 border-destructive" : "bg-card/80 border-border hover:border-primary/50 backdrop-blur"
                  ),
                  style: status === "granted" ? {
                    boxShadow: "0 0 40px oklch(var(--primary)/0.5), 0 0 80px oklch(var(--primary)/0.2), inset 0 1px 0 oklch(var(--primary)/0.25)"
                  } : status === "denied" ? {
                    boxShadow: "0 0 28px oklch(var(--destructive)/0.4), inset 0 1px 0 oklch(var(--destructive)/0.2)"
                  } : inputFocused ? {
                    boxShadow: "0 0 24px oklch(var(--primary)/0.25), 0 0 0 1px oklch(var(--primary)/0.2)",
                    borderColor: "oklch(var(--primary)/0.5)"
                  } : void 0,
                  children: [
                    status === "denied" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-9 h-9 text-destructive" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Shield,
                      {
                        className: cn(
                          "w-9 h-9 transition-smooth",
                          status === "granted" || status === "checking" ? "text-primary" : inputFocused ? "text-primary" : "text-muted-foreground"
                        )
                      }
                    ),
                    status === "idle" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.span,
                      {
                        className: "absolute top-2 right-2 w-2 h-2 rounded-full bg-primary",
                        animate: { opacity: [1, 0.25, 1] },
                        transition: {
                          duration: 2.2,
                          repeat: Number.POSITIVE_INFINITY
                        },
                        style: { boxShadow: "0 0 6px oklch(var(--primary)/0.8)" }
                      }
                    )
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-foreground tracking-tight", children: "RPS Digital Vault" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mt-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-3 h-3 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground tracking-widest uppercase font-mono", children: "Secure School Drive" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "border rounded-lg px-3 py-2 mb-5 min-h-[64px] font-mono text-[11px] text-primary/70 space-y-0.5 overflow-hidden relative",
              style: {
                background: "oklch(var(--card)/0.5)",
                backdropFilter: "blur(8px)",
                borderColor: "oklch(var(--primary)/0.2)",
                boxShadow: "inset 0 1px 0 oklch(var(--primary)/0.08), 0 0 16px oklch(var(--primary)/0.05)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-2 right-3 flex gap-1 opacity-40", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-muted-foreground" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-muted-foreground" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-primary/60" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "popLayout", children: terminalLines.map((line, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, x: -10 },
                    animate: { opacity: 1, x: 0 },
                    transition: { duration: 0.28 },
                    className: cn(
                      "transition-colors",
                      i === terminalLines.length - 1 ? "text-primary" : "text-muted-foreground/50"
                    ),
                    children: [
                      line,
                      i === terminalLines.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.span,
                        {
                          animate: { opacity: [1, 0, 1] },
                          transition: {
                            duration: 0.85,
                            repeat: Number.POSITIVE_INFINITY
                          },
                          className: "ml-0.5 inline-block w-1.5 h-3.5 bg-primary align-text-bottom",
                          style: { boxShadow: "0 0 6px oklch(var(--primary)/0.8)" }
                        }
                      )
                    ]
                  },
                  line
                )) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-2xl overflow-hidden",
              style: {
                background: "oklch(var(--card)/0.8)",
                backdropFilter: "blur(16px)",
                border: "1px solid oklch(var(--border)/0.7)",
                boxShadow: "0 0 0 1px oklch(var(--primary)/0.07), 0 16px 48px oklch(0 0 0/0.35), inset 0 1px 0 oklch(var(--foreground)/0.05)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-center gap-2 px-4 py-2.5 border-b",
                    style: {
                      background: "oklch(var(--muted)/0.4)",
                      borderColor: "oklch(var(--border)/0.6)"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-destructive/60 hover:bg-destructive/80 transition-smooth" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-yellow-500/50 hover:bg-yellow-500/70 transition-smooth" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: "w-2.5 h-2.5 rounded-full bg-primary/60 hover:bg-primary/80 transition-smooth",
                            style: { boxShadow: "0 0 4px oklch(var(--primary)/0.5)" }
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-mono text-muted-foreground/50 tracking-widest uppercase ml-auto", children: "vault.auth" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(VaultBoltRow, { unlocking: status === "checking" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Label,
                        {
                          htmlFor: "vault-key",
                          className: "text-xs font-semibold tracking-wider uppercase text-muted-foreground",
                          children: "Vault Key"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Input,
                          {
                            id: "vault-key",
                            type: showPassword ? "text" : "password",
                            value: password,
                            onChange: (e) => setPassword(e.target.value),
                            onFocus: () => setInputFocused(true),
                            onBlur: () => setInputFocused(false),
                            placeholder: "Enter vault key\\u2026",
                            "data-ocid": "login-password-input",
                            disabled: isLocked,
                            className: "pr-10 font-mono text-sm placeholder:font-sans placeholder:text-muted-foreground/50 input-glow bg-muted/30 border-input focus-visible:border-primary/60",
                            autoComplete: "current-password",
                            onKeyDown: (e) => e.key === "Enter" && handleSubmit(e)
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            type: "button",
                            onClick: () => setShowPassword((v) => !v),
                            disabled: isLocked,
                            className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-smooth disabled:opacity-40",
                            "aria-label": showPassword ? "Hide password" : "Show password",
                            children: showPassword ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4" })
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        type: "submit",
                        "data-ocid": "login-submit",
                        disabled: !password || isLocked,
                        className: cn(
                          "w-full font-semibold tracking-wide transition-smooth relative overflow-hidden group",
                          status === "denied" ? "bg-destructive/20 border border-destructive/40 text-destructive hover:bg-destructive/30" : "bg-primary text-primary-foreground hover:bg-primary/90 btn-glow"
                        ),
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative flex items-center justify-center gap-2", children: [
                            status === "checking" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                              motion.span,
                              {
                                animate: { rotate: 360 },
                                transition: {
                                  duration: 1,
                                  repeat: Number.POSITIVE_INFINITY,
                                  ease: "linear"
                                },
                                className: "w-4 h-4 border-2 border-primary-foreground/40 border-t-primary-foreground rounded-full inline-block"
                              }
                            ),
                            status === "checking" ? "Verifying…" : status === "granted" ? "Vault Opened ✓" : "Unlock Vault"
                          ] })
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-border/60" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-mono text-muted-foreground/50 uppercase tracking-wider", children: "staff" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-border/60" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        "data-ocid": "admin.open_modal_button",
                        onClick: handleOpenAdminModal,
                        className: cn(
                          "w-full flex items-center justify-center gap-2 py-2 px-4 rounded-xl",
                          "border text-sm font-medium font-mono tracking-wide transition-smooth",
                          adminRole ? "border-primary/40 bg-primary/10 text-primary hover:bg-primary/15" : "border-border/60 bg-muted/20 text-muted-foreground hover:bg-muted/40 hover:text-foreground"
                        ),
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-3.5 h-3.5" }),
                          adminRole ? `${adminRole.toUpperCase()} Mode Active` : "Admin Mode"
                        ]
                      }
                    )
                  ] }),
                  hasFingerprintsRegistered && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-border/60" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-mono text-muted-foreground/50 uppercase tracking-wider", children: "or" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-border/60" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        "data-ocid": "login.fingerprint_button",
                        onClick: handleFingerprintLogin,
                        disabled: isLocked || fpLoading,
                        className: cn(
                          "w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl",
                          "border border-primary/25 bg-primary/5 text-primary",
                          "text-sm font-medium font-mono tracking-wide",
                          "hover:bg-primary/10 hover:border-primary/40 transition-smooth",
                          "disabled:opacity-40 disabled:pointer-events-none"
                        ),
                        style: { boxShadow: "0 0 12px oklch(var(--primary) / 0.08)" },
                        children: fpLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 rounded-full border-2 border-primary/40 border-t-primary animate-spin" }),
                          "Scanning\\u2026"
                        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: "🔑 Unlock with Fingerprint" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: fpError && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.p,
                      {
                        initial: { opacity: 0, y: -4 },
                        animate: { opacity: 1, y: 0 },
                        exit: { opacity: 0 },
                        "data-ocid": "login.fingerprint_error",
                        className: "text-xs text-destructive mt-2 text-center",
                        children: fpError
                      },
                      "fp-error"
                    ) })
                  ] })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-[11px] text-muted-foreground/40 mt-6 font-mono", children: [
            "\\u00A9 ",
            (/* @__PURE__ */ new Date()).getFullYear(),
            " RPS Digital Vault \\u00B7",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "hover:text-primary transition-smooth",
                children: "caffeine.ai"
              }
            )
          ] })
        ]
      }
    )
  ] });
}
export {
  LoginPage as default
};
