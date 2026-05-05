import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, Lock, Shield, Zap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { FakeDefenseMode } from "../components/FakeDefenseMode";
import { useAdminAuth } from "../hooks/useAdminAuth";
import { useAuth } from "../hooks/useAuth";
import { useFingerprint } from "../hooks/useFingerprint";
import { useUserIdentity } from "../hooks/useUserIdentity";
import { useWrongAttempts } from "../hooks/useWrongAttempts";

type Status = "idle" | "checking" | "granted" | "denied";
type AdminModalState = "hidden" | "prompt" | "success" | "error";

/* ---------- Animated background grid ---------- */
function VaultGrid() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Radial glow from center */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,oklch(0.72_0.18_142/0.09),transparent)]" />
      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(circle, oklch(0.72 0.18 142) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      {/* Line grid overlay (subtle) */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.72 0.18 142) 1px, transparent 1px), linear-gradient(90deg, oklch(0.72 0.18 142) 1px, transparent 1px)",
          backgroundSize: "84px 84px",
        }}
      />
      {/* Scanline sweep */}
      <motion.div
        className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-primary/40 to-transparent"
        animate={{ top: ["0%", "100%"] }}
        transition={{
          duration: 5,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
          repeatDelay: 3,
        }}
      />
      {/* Corner brackets */}
      {[
        { cls: "top-4 left-4 border-t-2 border-l-2", id: "tl" },
        { cls: "top-4 right-4 border-t-2 border-r-2", id: "tr" },
        { cls: "bottom-4 left-4 border-b-2 border-l-2", id: "bl" },
        { cls: "bottom-4 right-4 border-b-2 border-r-2", id: "br" },
      ].map(({ cls, id }) => (
        <div
          key={id}
          className={cn("absolute w-10 h-10 border-primary/25", cls)}
        />
      ))}
    </div>
  );
}

/* ---------- Floating particles ---------- */
function Particles() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 6 + 5,
    delay: Math.random() * 4,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-primary/25"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            boxShadow: `0 0 ${p.size * 3}px oklch(0.72 0.18 142 / 0.4)`,
          }}
          animate={{ y: [-10, 10, -10], opacity: [0.1, 0.45, 0.1] }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

/* ---------- Full-screen status overlay ---------- */
function StatusOverlay({ status }: { status: Status }) {
  const isGranted = status === "granted";
  const isVisible = status === "granted" || status === "denied";

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key={status}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className={cn(
            "fixed inset-0 z-50 flex flex-col items-center justify-center",
            isGranted ? "bg-background/96" : "bg-background/92",
          )}
        >
          {isGranted ? (
            <>
              <motion.div
                className="absolute inset-0 pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{
                  background:
                    "radial-gradient(ellipse 70% 60% at 50% 50%, oklch(0.72 0.18 142 / 0.2), transparent)",
                }}
              />
              <motion.div
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 16 }}
                className="relative mb-6"
              >
                <div
                  className="w-28 h-28 rounded-[28px] bg-primary/15 border-2 border-primary flex items-center justify-center"
                  style={{
                    boxShadow:
                      "0 0 60px oklch(0.72 0.18 142/0.55), 0 0 120px oklch(0.72 0.18 142/0.2), inset 0 1px 0 oklch(0.72 0.18 142/0.3)",
                  }}
                >
                  <Shield className="w-14 h-14 text-primary" />
                </div>
                {[0, 0.18, 0.36].map((delay) => (
                  <motion.div
                    key={delay}
                    className="absolute inset-0 rounded-[28px] border border-primary/30"
                    initial={{ scale: 1, opacity: 0.7 }}
                    animate={{ scale: 2.4, opacity: 0 }}
                    transition={{
                      duration: 1.4,
                      delay,
                      repeat: Number.POSITIVE_INFINITY,
                    }}
                  />
                ))}
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-center"
              >
                <p
                  className="font-display text-4xl font-bold text-primary tracking-widest uppercase"
                  style={{ textShadow: "0 0 32px oklch(0.72 0.18 142/0.5)" }}
                >
                  Access Granted
                </p>
                <p className="text-muted-foreground text-sm mt-2 tracking-wider font-mono">
                  Unlocking vault…
                </p>
              </motion.div>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "220px" }}
                transition={{ duration: 1.5, delay: 0.3, ease: "easeInOut" }}
                className="h-0.5 bg-primary rounded-full mt-8"
                style={{
                  boxShadow:
                    "0 0 12px oklch(0.72 0.18 142/0.9), 0 0 24px oklch(0.72 0.18 142/0.4)",
                }}
              />
            </>
          ) : (
            <>
              <motion.div
                className="absolute inset-0 pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0.7] }}
                transition={{ duration: 0.5 }}
                style={{
                  background:
                    "radial-gradient(ellipse 60% 50% at 50% 50%, oklch(0.55 0.22 25 / 0.18), transparent)",
                }}
              />
              <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
                className="mb-6"
              >
                <motion.div
                  animate={{ x: [-10, 10, -8, 8, -5, 5, 0] }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="w-28 h-28 rounded-[28px] bg-destructive/15 border-2 border-destructive flex items-center justify-center"
                  style={{
                    boxShadow:
                      "0 0 40px oklch(0.55 0.22 25/0.45), 0 0 80px oklch(0.55 0.22 25/0.15)",
                  }}
                >
                  <Lock className="w-14 h-14 text-destructive" />
                </motion.div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="text-center"
              >
                <p
                  className="font-display text-4xl font-bold text-destructive tracking-widest uppercase"
                  style={{ textShadow: "0 0 24px oklch(0.55 0.22 25/0.5)" }}
                >
                  Access Denied
                </p>
                <p className="text-muted-foreground text-sm mt-2 tracking-wider font-mono">
                  Invalid vault key — try again
                </p>
              </motion.div>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- Vault door bolt animation ---------- */
function VaultBoltRow({ unlocking }: { unlocking: boolean }) {
  const bolts = [0, 1, 2, 3];
  return (
    <div className="flex gap-2 justify-center mb-5">
      {bolts.map((i) => (
        <motion.div
          key={i}
          className="w-2 h-2 rounded-full border border-primary/40 bg-primary/10"
          animate={
            unlocking
              ? {
                  scale: [1, 1.5, 0.8, 1],
                  backgroundColor: "oklch(0.72 0.18 142 / 0.7)",
                  boxShadow: "0 0 8px oklch(0.72 0.18 142 / 0.8)",
                }
              : { scale: 1, boxShadow: "none" }
          }
          transition={{ delay: i * 0.12, duration: 0.45 }}
        />
      ))}
    </div>
  );
}

/* ---------- Main login page ---------- */
export default function LoginPage() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [inputFocused, setInputFocused] = useState(false);
  const [terminalLines, setTerminalLines] = useState<string[]>([]);
  const [fpError, setFpError] = useState<string | null>(null);
  const [fpLoading, setFpLoading] = useState(false);
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const { authenticateFingerprint, getRegisteredFingerprints } =
    useFingerprint();
  const { setCurrentUser } = useUserIdentity();
  const { shouldTriggerDefense, recordWrongAttempt, resetAttempts } =
    useWrongAttempts();
  const [defenseActive, setDefenseActive] = useState(false);

  // ── Admin Mode State ───────────────────────────────────────────────────────
  const [adminModalState, setAdminModalState] =
    useState<AdminModalState>("hidden");
  const [adminKeyInput, setAdminKeyInput] = useState("");
  const [adminError, setAdminError] = useState<string | null>(null);
  const { loginAdmin, logoutAdmin, adminRole } = useAdminAuth();

  const hasFingerprintsRegistered = (() => {
    try {
      return getRegisteredFingerprints().length > 0;
    } catch {
      return false;
    }
  })();

  useEffect(() => {
    const lines = [
      "> RPS Digital Vault v3.0",
      "> Security protocol: ACTIVE",
      "> Awaiting authentication\u2026",
    ];
    lines.forEach((line, i) => {
      setTimeout(
        () => {
          setTerminalLines((prev) => [...prev, line]);
        },
        i * 480 + 300,
      );
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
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

  // Trigger defense overlay when attempt threshold reached
  useEffect(() => {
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
        setTimeout(() => setFpError(null), 5000);
      }
    } catch (err) {
      if (import.meta.env.DEV)
        console.warn("[Login] fingerprint auth error:", err);
      setFpError(
        "Fingerprint authentication failed. Please use your vault key.",
      );
      setTimeout(() => setFpError(null), 5000);
    } finally {
      setFpLoading(false);
    }
  }

  // ── Admin mode handlers ────────────────────────────────────────────────────
  const handleOpenAdminModal = () => {
    setAdminKeyInput("");
    setAdminError(null);
    setAdminModalState("prompt");
  };

  const handleAdminSubmit = (e: React.FormEvent) => {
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
      // Persist role is already done inside loginAdmin via sessionStorage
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

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative">
      <VaultGrid />
      <Particles />
      <StatusOverlay status={status} />

      {/* Fake Defense Mode \u2014 visual only, no real tracking */}
      <FakeDefenseMode
        active={defenseActive}
        onDismiss={handleDefenseDismiss}
      />

      {/* Admin Mode Modal */}
      <AnimatePresence>
        {adminModalState !== "hidden" && (
          <motion.div
            key="admin-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.92, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 16 }}
              transition={{ type: "spring", stiffness: 340, damping: 22 }}
              className="w-full max-w-sm rounded-2xl border border-border bg-card p-6 shadow-xl"
              style={{
                boxShadow:
                  "0 0 0 1px oklch(var(--primary)/0.1), 0 24px 64px oklch(0 0 0/0.5)",
              }}
            >
              {adminModalState === "success" ? (
                <div className="text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center mx-auto">
                    <Shield className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-lg text-foreground">
                      {adminRole === "superadmin" ? "ADMIN" : "MODERATOR"}{" "}
                      ACCESS GRANTED
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Logged in as{" "}
                      <span className="text-primary font-semibold">
                        {adminRole?.toUpperCase()}
                      </span>
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      className="flex-1"
                      onClick={handleAdminLogout}
                      data-ocid="admin.logout_button"
                    >
                      Logout Admin
                    </Button>
                    <Button
                      type="button"
                      className="flex-1"
                      onClick={() => setAdminModalState("hidden")}
                      data-ocid="admin.close_button"
                    >
                      Continue
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleAdminSubmit} className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Shield className="w-5 h-5 text-primary" />
                      <h2 className="font-display font-bold text-foreground">
                        Admin / Moderator
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setAdminModalState("hidden")}
                      className="text-muted-foreground hover:text-foreground transition-colors"
                      aria-label="Close admin modal"
                      data-ocid="admin.close_button"
                    >
                      <Lock className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Enter your admin or moderator password to activate elevated
                    access.
                  </p>
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="admin-key"
                      className="text-xs font-semibold tracking-wider uppercase text-muted-foreground"
                    >
                      Access Key
                    </Label>
                    <Input
                      id="admin-key"
                      type="password"
                      value={adminKeyInput}
                      onChange={(e) => {
                        setAdminKeyInput(e.target.value);
                        setAdminError(null);
                      }}
                      placeholder="Enter access key\u2026"
                      autoFocus
                      autoComplete="off"
                      className="font-mono"
                      data-ocid="admin.key_input"
                    />
                  </div>
                  <AnimatePresence>
                    {adminError && (
                      <motion.p
                        key="admin-err"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="text-xs text-destructive font-medium"
                        data-ocid="admin.error_state"
                      >
                        {adminError}
                      </motion.p>
                    )}
                  </AnimatePresence>
                  <div className="flex gap-2 pt-1">
                    <Button
                      type="button"
                      variant="outline"
                      className="flex-1"
                      onClick={() => setAdminModalState("hidden")}
                      data-ocid="admin.cancel_button"
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      className="flex-1"
                      disabled={!adminKeyInput.trim()}
                      data-ocid="admin.submit_button"
                    >
                      Authenticate
                    </Button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-sm relative z-10"
      >
        {/* Header branding */}
        <div className="flex flex-col items-center mb-8 select-none">
          <div className="relative mb-5">
            <div
              className="absolute inset-[-8px] rounded-[30px] pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, oklch(var(--primary)/0.12) 0%, transparent 70%)",
              }}
            />
            <motion.div
              animate={status === "checking" ? { rotate: 360 } : { rotate: 0 }}
              transition={{
                duration: 1.5,
                repeat: status === "checking" ? Number.POSITIVE_INFINITY : 0,
                ease: "linear",
              }}
              className={cn(
                "w-20 h-20 rounded-[22px] border-2 flex items-center justify-center transition-smooth relative",
                status === "granted"
                  ? "bg-primary/15 border-primary"
                  : status === "denied"
                    ? "bg-destructive/15 border-destructive"
                    : "bg-card/80 border-border hover:border-primary/50 backdrop-blur",
              )}
              style={
                status === "granted"
                  ? {
                      boxShadow:
                        "0 0 40px oklch(var(--primary)/0.5), 0 0 80px oklch(var(--primary)/0.2), inset 0 1px 0 oklch(var(--primary)/0.25)",
                    }
                  : status === "denied"
                    ? {
                        boxShadow:
                          "0 0 28px oklch(var(--destructive)/0.4), inset 0 1px 0 oklch(var(--destructive)/0.2)",
                      }
                    : inputFocused
                      ? {
                          boxShadow:
                            "0 0 24px oklch(var(--primary)/0.25), 0 0 0 1px oklch(var(--primary)/0.2)",
                          borderColor: "oklch(var(--primary)/0.5)",
                        }
                      : undefined
              }
            >
              {status === "denied" ? (
                <Lock className="w-9 h-9 text-destructive" />
              ) : (
                <Shield
                  className={cn(
                    "w-9 h-9 transition-smooth",
                    status === "granted" || status === "checking"
                      ? "text-primary"
                      : inputFocused
                        ? "text-primary"
                        : "text-muted-foreground",
                  )}
                />
              )}
              {status === "idle" && (
                <motion.span
                  className="absolute top-2 right-2 w-2 h-2 rounded-full bg-primary"
                  animate={{ opacity: [1, 0.25, 1] }}
                  transition={{
                    duration: 2.2,
                    repeat: Number.POSITIVE_INFINITY,
                  }}
                  style={{ boxShadow: "0 0 6px oklch(var(--primary)/0.8)" }}
                />
              )}
            </motion.div>
          </div>

          <h1 className="font-display text-3xl font-bold text-foreground tracking-tight">
            RPS Digital Vault
          </h1>
          <div className="flex items-center gap-1.5 mt-1.5">
            <Zap className="w-3 h-3 text-primary" />
            <p className="text-xs text-muted-foreground tracking-widest uppercase font-mono">
              Secure School Drive
            </p>
          </div>
        </div>

        {/* Terminal readout */}
        <div
          className="border rounded-lg px-3 py-2 mb-5 min-h-[64px] font-mono text-[11px] text-primary/70 space-y-0.5 overflow-hidden relative"
          style={{
            background: "oklch(var(--card)/0.5)",
            backdropFilter: "blur(8px)",
            borderColor: "oklch(var(--primary)/0.2)",
            boxShadow:
              "inset 0 1px 0 oklch(var(--primary)/0.08), 0 0 16px oklch(var(--primary)/0.05)",
          }}
        >
          <div className="absolute top-2 right-3 flex gap-1 opacity-40">
            <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground" />
            <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground" />
            <span className="w-1.5 h-1.5 rounded-full bg-primary/60" />
          </div>

          <AnimatePresence mode="popLayout">
            {terminalLines.map((line, i) => (
              <motion.div
                key={line}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.28 }}
                className={cn(
                  "transition-colors",
                  i === terminalLines.length - 1
                    ? "text-primary"
                    : "text-muted-foreground/50",
                )}
              >
                {line}
                {i === terminalLines.length - 1 && (
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{
                      duration: 0.85,
                      repeat: Number.POSITIVE_INFINITY,
                    }}
                    className="ml-0.5 inline-block w-1.5 h-3.5 bg-primary align-text-bottom"
                    style={{ boxShadow: "0 0 6px oklch(var(--primary)/0.8)" }}
                  />
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Login card */}
        <div
          className="rounded-2xl overflow-hidden"
          style={{
            background: "oklch(var(--card)/0.8)",
            backdropFilter: "blur(16px)",
            border: "1px solid oklch(var(--border)/0.7)",
            boxShadow:
              "0 0 0 1px oklch(var(--primary)/0.07), 0 16px 48px oklch(0 0 0/0.35), inset 0 1px 0 oklch(var(--foreground)/0.05)",
          }}
        >
          {/* Card header stripe */}
          <div
            className="flex items-center gap-2 px-4 py-2.5 border-b"
            style={{
              background: "oklch(var(--muted)/0.4)",
              borderColor: "oklch(var(--border)/0.6)",
            }}
          >
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-destructive/60 hover:bg-destructive/80 transition-smooth" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/50 hover:bg-yellow-500/70 transition-smooth" />
              <span
                className="w-2.5 h-2.5 rounded-full bg-primary/60 hover:bg-primary/80 transition-smooth"
                style={{ boxShadow: "0 0 4px oklch(var(--primary)/0.5)" }}
              />
            </div>
            <span className="text-[10px] font-mono text-muted-foreground/50 tracking-widest uppercase ml-auto">
              vault.auth
            </span>
          </div>

          <div className="p-5">
            <VaultBoltRow unlocking={status === "checking"} />

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label
                  htmlFor="vault-key"
                  className="text-xs font-semibold tracking-wider uppercase text-muted-foreground"
                >
                  Vault Key
                </Label>
                <div className="relative">
                  <Input
                    id="vault-key"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onFocus={() => setInputFocused(true)}
                    onBlur={() => setInputFocused(false)}
                    placeholder="Enter vault key\u2026"
                    data-ocid="login-password-input"
                    disabled={isLocked}
                    className="pr-10 font-mono text-sm placeholder:font-sans placeholder:text-muted-foreground/50 input-glow bg-muted/30 border-input focus-visible:border-primary/60"
                    autoComplete="current-password"
                    onKeyDown={(e) =>
                      e.key === "Enter" &&
                      handleSubmit(e as unknown as React.FormEvent)
                    }
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    disabled={isLocked}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-smooth disabled:opacity-40"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                data-ocid="login-submit"
                disabled={!password || isLocked}
                className={cn(
                  "w-full font-semibold tracking-wide transition-smooth relative overflow-hidden group",
                  status === "denied"
                    ? "bg-destructive/20 border border-destructive/40 text-destructive hover:bg-destructive/30"
                    : "bg-primary text-primary-foreground hover:bg-primary/90 btn-glow",
                )}
              >
                <span className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none" />
                <span className="relative flex items-center justify-center gap-2">
                  {status === "checking" && (
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 1,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "linear",
                      }}
                      className="w-4 h-4 border-2 border-primary-foreground/40 border-t-primary-foreground rounded-full inline-block"
                    />
                  )}
                  {status === "checking"
                    ? "Verifying\u2026"
                    : status === "granted"
                      ? "Vault Opened \u2713"
                      : "Unlock Vault"}
                </span>
              </Button>
            </form>

            {/* \u2500\u2500 Admin Mode button \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */}
            <div className="mt-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex-1 h-px bg-border/60" />
                <span className="text-[10px] font-mono text-muted-foreground/50 uppercase tracking-wider">
                  staff
                </span>
                <div className="flex-1 h-px bg-border/60" />
              </div>
              <button
                type="button"
                data-ocid="admin.open_modal_button"
                onClick={handleOpenAdminModal}
                className={cn(
                  "w-full flex items-center justify-center gap-2 py-2 px-4 rounded-xl",
                  "border text-sm font-medium font-mono tracking-wide transition-smooth",
                  adminRole
                    ? "border-primary/40 bg-primary/10 text-primary hover:bg-primary/15"
                    : "border-border/60 bg-muted/20 text-muted-foreground hover:bg-muted/40 hover:text-foreground",
                )}
              >
                <Shield className="w-3.5 h-3.5" />
                {adminRole
                  ? `${adminRole.toUpperCase()} Mode Active`
                  : "Admin Mode"}
              </button>
            </div>

            {/* \u2500\u2500 Fingerprint login \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */}
            {hasFingerprintsRegistered && (
              <div className="mt-3">
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex-1 h-px bg-border/60" />
                  <span className="text-[10px] font-mono text-muted-foreground/50 uppercase tracking-wider">
                    or
                  </span>
                  <div className="flex-1 h-px bg-border/60" />
                </div>

                <button
                  type="button"
                  data-ocid="login.fingerprint_button"
                  onClick={handleFingerprintLogin}
                  disabled={isLocked || fpLoading}
                  className={cn(
                    "w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl",
                    "border border-primary/25 bg-primary/5 text-primary",
                    "text-sm font-medium font-mono tracking-wide",
                    "hover:bg-primary/10 hover:border-primary/40 transition-smooth",
                    "disabled:opacity-40 disabled:pointer-events-none",
                  )}
                  style={{ boxShadow: "0 0 12px oklch(var(--primary) / 0.08)" }}
                >
                  {fpLoading ? (
                    <>
                      <span className="w-4 h-4 rounded-full border-2 border-primary/40 border-t-primary animate-spin" />
                      Scanning\u2026
                    </>
                  ) : (
                    <>🔑 Unlock with Fingerprint</>
                  )}
                </button>

                {/* Fingerprint error message */}
                <AnimatePresence>
                  {fpError && (
                    <motion.p
                      key="fp-error"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      data-ocid="login.fingerprint_error"
                      className="text-xs text-destructive mt-2 text-center"
                    >
                      {fpError}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-[11px] text-muted-foreground/40 mt-6 font-mono">
          \u00A9 {new Date().getFullYear()} RPS Digital Vault \u00B7{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-smooth"
          >
            caffeine.ai
          </a>
        </p>
      </motion.div>
    </div>
  );
}
