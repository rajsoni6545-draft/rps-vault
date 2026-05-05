/**
 * VaultCalculator — full-featured calculator panel for the Tools page.
 * Crash-isolated via SectionErrorBoundary. All sounds use Web Audio API only.
 * Matches dark vault theme with green accents + glassmorphism.
 */

import { SectionErrorBoundary } from "@/components/SectionErrorBoundary";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CONVERSIONS,
  type CalcLine,
  type CalcTab,
  type ConverterCategory,
  sounds,
  useCalculator,
} from "@/hooks/useCalculator";
import { cn } from "@/lib/utils";
import {
  Calculator,
  ChevronDown,
  ChevronUp,
  Clock,
  History,
  RefreshCw,
  Settings2,
  Trash2,
  Volume2,
  VolumeX,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

// ─── Button grid definitions ──────────────────────────────────────────────────

interface GridBtn {
  label: string;
  key: string;
}
const BASIC_BUTTONS: GridBtn[][] = [
  [
    { label: "(", key: "lparen" },
    { label: ")", key: "rparen" },
    { label: "%", key: "pct" },
    { label: "÷", key: "div" },
  ],
  [
    { label: "7", key: "n7" },
    { label: "8", key: "n8" },
    { label: "9", key: "n9" },
    { label: "×", key: "mul" },
  ],
  [
    { label: "4", key: "n4" },
    { label: "5", key: "n5" },
    { label: "6", key: "n6" },
    { label: "−", key: "sub" },
  ],
  [
    { label: "1", key: "n1" },
    { label: "2", key: "n2" },
    { label: "3", key: "n3" },
    { label: "+", key: "add" },
  ],
  [
    { label: "0", key: "n0" },
    { label: ".", key: "dot" },
    { label: "⌫", key: "bksp" },
    { label: "=", key: "eq" },
  ],
];

const SCI_EXTRA = [
  "sin(",
  "cos(",
  "tan(",
  "ln(",
  "log(",
  "sqrt(",
  "^",
  "π",
  "e",
  "(",
  ")",
  "⌫",
];

const BTN_MAP: Record<string, string> = { "÷": "/", "×": "*", "−": "-" };

// ─── CalcButton ───────────────────────────────────────────────────────────────

interface CalcButtonProps {
  label: string;
  onClick: () => void;
  variant?: "default" | "operator" | "equals" | "function";
  wide?: boolean;
  ocid?: string;
}

function CalcButton({
  label,
  onClick,
  variant = "default",
  wide,
  ocid,
}: CalcButtonProps) {
  const base =
    "flex items-center justify-center rounded-xl font-mono text-sm font-bold select-none cursor-pointer transition-all duration-150 active:scale-95 min-h-[44px]";
  const variants = {
    default:
      "bg-card border border-border text-foreground hover:border-primary/40 hover:bg-primary/5",
    operator:
      "bg-primary/10 border border-primary/30 text-primary hover:bg-primary/20 hover:border-primary/50",
    equals:
      "bg-primary border border-primary text-primary-foreground hover:opacity-90 shadow-lg shadow-primary/20",
    function:
      "bg-muted/50 border border-border/60 text-muted-foreground hover:text-foreground hover:border-primary/30 text-xs",
  };
  return (
    <button
      type="button"
      onClick={onClick}
      data-ocid={ocid}
      className={cn(base, variants[variant], wide && "col-span-2")}
    >
      {label}
    </button>
  );
}

// ─── CalcLinePad ──────────────────────────────────────────────────────────────

interface CalcLinePadProps {
  line: CalcLine;
  isActive: boolean;
  onFocus: () => void;
  onChange: (val: string) => void;
  onEnter: () => void;
  onDelete: () => void;
  onCommit: () => void;
}

function CalcLinePad({
  line,
  isActive,
  onFocus,
  onChange,
  onEnter,
  onDelete,
  onCommit,
}: CalcLinePadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isActive) inputRef.current?.focus();
  }, [isActive]);

  return (
    <div
      data-ocid="calc-line-row"
      className={cn(
        "flex items-center gap-2 rounded-xl px-3 py-2 border transition-all duration-150",
        isActive
          ? "border-primary/50 bg-primary/5 shadow-sm shadow-primary/10"
          : "border-border/40 bg-card/50 hover:border-border",
      )}
    >
      <input
        ref={inputRef}
        type="text"
        value={line.expression}
        onChange={(e) => onChange(e.target.value)}
        onFocus={onFocus}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            onEnter();
          }
          if (e.key === "Backspace" && !line.expression) {
            e.preventDefault();
            onDelete();
          }
          if (e.key === "=") {
            e.preventDefault();
            onCommit();
          }
        }}
        placeholder="Enter expression…"
        className="flex-1 bg-transparent font-mono text-sm text-foreground placeholder:text-muted-foreground/40 outline-none min-w-0"
        data-ocid="calc-expression-input"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
      />
      {/* Live result */}
      {line.result && (
        <div
          className={cn(
            "shrink-0 font-mono text-sm font-bold px-2 py-0.5 rounded-lg",
            line.hasError
              ? "text-destructive bg-destructive/10 border border-destructive/20"
              : "text-primary bg-primary/10 border border-primary/20",
          )}
          data-ocid="calc-result-display"
        >
          = {line.result}
        </div>
      )}
      {/* Delete line button */}
      <button
        type="button"
        onClick={onDelete}
        className="shrink-0 text-muted-foreground hover:text-destructive transition-colors p-1 rounded"
        data-ocid="calc-delete-line-btn"
      >
        ×
      </button>
    </div>
  );
}

// ─── ConverterPanel ───────────────────────────────────────────────────────────

function ConverterPanel({ calc }: { calc: ReturnType<typeof useCalculator> }) {
  const { converter, updateConverter, setCategoryUnits } = calc;
  const categories: ConverterCategory[] = ["length", "weight", "speed"];
  const units = CONVERSIONS[converter.category].units;

  return (
    <div className="space-y-4" data-ocid="calc-converter-panel">
      {/* Category tabs */}
      <div className="flex gap-2">
        {categories.map((cat) => (
          <button
            type="button"
            key={cat}
            onClick={() => {
              setCategoryUnits(cat);
              sounds.click();
            }}
            data-ocid={`calc-converter-category-${cat}`}
            className={cn(
              "flex-1 py-2 rounded-xl text-xs font-semibold border capitalize transition-all",
              converter.category === cat
                ? "bg-primary/15 border-primary/50 text-primary shadow-sm shadow-primary/10"
                : "bg-card border-border text-muted-foreground hover:border-primary/30",
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Value input */}
      <input
        type="number"
        value={converter.value}
        onChange={(e) => updateConverter({ value: e.target.value })}
        placeholder="Enter value…"
        className="w-full bg-card border border-border rounded-xl px-4 py-3 font-mono text-foreground placeholder:text-muted-foreground/40 outline-none focus:border-primary/50 transition-colors"
        data-ocid="calc-converter-input"
      />

      {/* Unit selectors */}
      <div className="flex items-center gap-3">
        <select
          value={converter.fromUnit}
          onChange={(e) => updateConverter({ fromUnit: e.target.value })}
          className="flex-1 bg-card border border-border rounded-xl px-3 py-2.5 text-foreground text-sm outline-none focus:border-primary/50"
          data-ocid="calc-converter-from-unit"
        >
          {units.map((u) => (
            <option key={u} value={u}>
              {u}
            </option>
          ))}
        </select>
        <div className="text-muted-foreground font-bold text-lg shrink-0">
          →
        </div>
        <select
          value={converter.toUnit}
          onChange={(e) => updateConverter({ toUnit: e.target.value })}
          className="flex-1 bg-card border border-border rounded-xl px-3 py-2.5 text-foreground text-sm outline-none focus:border-primary/50"
          data-ocid="calc-converter-to-unit"
        >
          {units.map((u) => (
            <option key={u} value={u}>
              {u}
            </option>
          ))}
        </select>
      </div>

      {/* Result */}
      {converter.result && (
        <div
          className={cn(
            "rounded-xl px-4 py-3 font-mono text-lg font-bold text-center border",
            converter.result === "Error"
              ? "bg-destructive/10 border-destructive/30 text-destructive"
              : "bg-primary/10 border-primary/30 text-primary",
          )}
          data-ocid="calc-converter-result"
        >
          {converter.result} {converter.toUnit}
        </div>
      )}
    </div>
  );
}

// ─── HistoryPanel ─────────────────────────────────────────────────────────────

function HistoryPanel({ calc }: { calc: ReturnType<typeof useCalculator> }) {
  const { history, loadFromHistory, clearHistory } = calc;

  if (!history.length) {
    return (
      <div
        className="text-center py-10 text-muted-foreground text-sm"
        data-ocid="calc-history-empty"
      >
        <Clock className="w-8 h-8 mx-auto mb-2 opacity-30" />
        No calculations yet. Use = or Enter to save a calculation.
      </div>
    );
  }

  return (
    <div
      className="space-y-1.5 max-h-64 overflow-y-auto pr-1"
      data-ocid="calc-history-list"
    >
      <div className="flex items-center justify-between pb-1">
        <span className="text-xs text-muted-foreground font-medium">
          Last {history.length} calculations
        </span>
        <button
          type="button"
          onClick={() => {
            clearHistory();
            sounds.click();
          }}
          className="text-xs text-muted-foreground hover:text-destructive transition-colors flex items-center gap-1"
          data-ocid="calc-history-clear-btn"
        >
          <Trash2 className="w-3 h-3" /> Clear
        </button>
      </div>
      {history.map((entry, i) => (
        <button
          type="button"
          key={`${entry.timestamp}-${i}`}
          onClick={() => loadFromHistory(entry)}
          data-ocid={`calc-history-item.${i + 1}`}
          className="w-full text-left rounded-xl px-3 py-2.5 border border-border hover:border-primary/40 hover:bg-primary/5 transition-all group"
        >
          <div className="font-mono text-sm text-foreground group-hover:text-foreground truncate">
            {entry.expression}
          </div>
          <div className="font-mono text-xs text-primary mt-0.5">
            = {entry.result}
          </div>
        </button>
      ))}
    </div>
  );
}

// ─── Settings Drawer ──────────────────────────────────────────────────────────

function CalcSettings({ calc }: { calc: ReturnType<typeof useCalculator> }) {
  const {
    soundEnabled,
    setSoundEnabled,
    volume,
    setVolume,
    precision,
    setPrecision,
    mode,
    toggleMode,
  } = calc;

  return (
    <div
      className="space-y-4 p-4 rounded-xl bg-card border border-border"
      data-ocid="calc-settings-panel"
    >
      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
        Calculator Settings
      </p>

      {/* Sound toggle */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-foreground">
          {soundEnabled ? (
            <Volume2 className="w-4 h-4 text-primary" />
          ) : (
            <VolumeX className="w-4 h-4 text-muted-foreground" />
          )}
          Sound Effects
        </div>
        <button
          type="button"
          onClick={() => setSoundEnabled((v) => !v)}
          data-ocid="calc-sound-toggle"
          className={cn(
            "relative w-10 h-5.5 rounded-full transition-colors border",
            soundEnabled
              ? "bg-primary border-primary"
              : "bg-muted border-border",
          )}
        >
          <span
            className={cn(
              "absolute top-0.5 w-4 h-4 rounded-full bg-card shadow transition-transform",
              soundEnabled ? "translate-x-5" : "translate-x-0.5",
            )}
          />
        </button>
      </div>

      {/* Volume */}
      {soundEnabled && (
        <div className="space-y-1.5">
          <label
            className="text-xs text-muted-foreground"
            htmlFor="calc-volume"
          >
            Volume: {Math.round(volume * 100)}%
          </label>
          <input
            id="calc-volume"
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={(e) => setVolume(Number.parseFloat(e.target.value))}
            className="w-full accent-primary"
            data-ocid="calc-volume-slider"
          />
        </div>
      )}

      {/* Precision */}
      <div className="space-y-1.5">
        <label
          className="text-xs text-muted-foreground"
          htmlFor="calc-precision"
        >
          Decimal precision: {precision}
        </label>
        <input
          id="calc-precision"
          type="range"
          min="0"
          max="10"
          step="1"
          value={precision}
          onChange={(e) => setPrecision(Number.parseInt(e.target.value, 10))}
          className="w-full accent-primary"
          data-ocid="calc-precision-slider"
        />
      </div>

      {/* Mode */}
      <div className="flex items-center justify-between">
        <span className="text-sm text-foreground">Scientific Mode</span>
        <button
          type="button"
          onClick={toggleMode}
          data-ocid="calc-mode-toggle"
          className={cn(
            "relative w-10 h-5.5 rounded-full transition-colors border",
            mode === "scientific"
              ? "bg-primary border-primary"
              : "bg-muted border-border",
          )}
        >
          <span
            className={cn(
              "absolute top-0.5 w-4 h-4 rounded-full bg-card shadow transition-transform",
              mode === "scientific" ? "translate-x-5" : "translate-x-0.5",
            )}
          />
        </button>
      </div>
    </div>
  );
}

// ─── Main VaultCalculator ─────────────────────────────────────────────────────

function VaultCalculatorInner() {
  const calc = useCalculator();
  const {
    mode,
    toggleMode,
    activeTab,
    setActiveTab,
    lines,
    updateLine,
    addLine,
    removeLine,
    commitLine,
    clearPad,
    activeLineId,
    setActiveLineId,
    memory,
    memoryAdd,
    memorySub,
    memoryRecall,
    memoryClear,
    precision,
    soundEnabled,
  } = calc;

  const [showSettings, setShowSettings] = useState(false);
  const padEndRef = useRef<HTMLDivElement>(null);

  // Ensure there's always an active line
  const effectiveActiveId = activeLineId || lines[lines.length - 1]?.id || "";

  useEffect(() => {
    if (!activeLineId && lines.length > 0) {
      setActiveLineId(lines[lines.length - 1].id);
    }
  }, [lines, activeLineId, setActiveLineId]);

  const linesLengthRef = useRef(lines.length);
  useEffect(() => {
    if (linesLengthRef.current !== lines.length) {
      linesLengthRef.current = lines.length;
      padEndRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  });

  const handleButtonPress = (label: string) => {
    sounds.click();
    const mapped = BTN_MAP[label] ?? label;
    if (label === "=") {
      commitLine(effectiveActiveId);
      return;
    }
    if (label === "⌫") {
      const line = lines.find((l) => l.id === effectiveActiveId);
      if (line) updateLine(effectiveActiveId, line.expression.slice(0, -1));
      return;
    }
    const line = lines.find((l) => l.id === effectiveActiveId);
    if (line) updateLine(effectiveActiveId, line.expression + mapped);
  };

  const TABS: { id: CalcTab; label: string; icon: React.ReactNode }[] = [
    {
      id: "pad",
      label: "Calculator",
      icon: <Calculator className="w-3.5 h-3.5" />,
    },
    {
      id: "converter",
      label: "Converter",
      icon: <Zap className="w-3.5 h-3.5" />,
    },
    {
      id: "history",
      label: "History",
      icon: <History className="w-3.5 h-3.5" />,
    },
  ];

  return (
    <div
      className="rounded-2xl border border-primary/30 bg-card overflow-hidden shadow-xl shadow-primary/5"
      style={{
        background:
          "linear-gradient(135deg, rgba(0,0,0,0.4) 0%, rgba(0,20,10,0.3) 100%)",
      }}
      data-ocid="vault-calculator"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border/60 bg-card/80 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center">
            <Calculator className="w-4 h-4 text-primary" />
          </div>
          <div>
            <h3 className="font-display font-bold text-foreground text-sm leading-tight">
              Vault Calculator
            </h3>
            <div className="flex items-center gap-1.5 mt-0.5">
              <Badge
                variant="outline"
                className="text-[10px] px-1.5 py-0 border-primary/30 text-primary bg-primary/10"
                data-ocid="calc-mode-badge"
              >
                {mode === "scientific" ? "Scientific" : "Basic"}
              </Badge>
              {memory !== 0 && (
                <Badge
                  variant="outline"
                  className="text-[10px] px-1.5 py-0 border-amber-500/30 text-amber-400 bg-amber-500/10"
                  data-ocid="calc-memory-indicator"
                >
                  M: {Number.parseFloat(memory.toFixed(precision))}
                </Badge>
              )}
              {!soundEnabled && (
                <Badge
                  variant="outline"
                  className="text-[10px] px-1.5 py-0 border-muted-foreground/30 text-muted-foreground"
                >
                  🔇
                </Badge>
              )}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              sounds.click();
              setShowSettings((v) => !v);
            }}
            data-ocid="calc-settings-toggle"
            className="p-1.5 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
          >
            <Settings2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              sounds.modeSwitch();
              toggleMode();
            }}
            data-ocid="calc-scientific-toggle"
            className={cn(
              "px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all",
              mode === "scientific"
                ? "bg-primary/15 border-primary/50 text-primary"
                : "bg-muted/50 border-border text-muted-foreground hover:border-primary/30",
            )}
          >
            {mode === "scientific" ? "Basic" : "Sci"}
          </button>
        </div>
      </div>

      {/* Settings drawer */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="p-4 border-b border-border/60">
              <CalcSettings calc={calc} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tab bar */}
      <div className="flex border-b border-border/60 px-4 pt-2 gap-0.5 bg-card/60">
        {TABS.map((tab) => (
          <button
            type="button"
            key={tab.id}
            onClick={() => {
              sounds.click();
              setActiveTab(tab.id);
            }}
            data-ocid={`calc-tab-${tab.id}`}
            className={cn(
              "flex items-center gap-1.5 px-3 py-2 rounded-t-lg text-xs font-semibold border-b-2 transition-all",
              activeTab === tab.id
                ? "border-primary text-primary bg-primary/5"
                : "border-transparent text-muted-foreground hover:text-foreground hover:bg-primary/5",
            )}
          >
            {tab.icon}
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Body */}
      <div className="p-4">
        {/* ── Calculator Pad ── */}
        {activeTab === "pad" && (
          <div className="space-y-3">
            {/* Memory controls */}
            <div className="flex items-center gap-1.5 flex-wrap">
              {(["M+", "M−", "MR", "MC"] as const).map((btn) => (
                <button
                  type="button"
                  key={btn}
                  onClick={() => {
                    sounds.click();
                    if (btn === "M+") memoryAdd(effectiveActiveId);
                    else if (btn === "M−") memorySub(effectiveActiveId);
                    else if (btn === "MR") memoryRecall(effectiveActiveId);
                    else memoryClear();
                  }}
                  data-ocid={`calc-memory-${btn.toLowerCase().replace("−", "sub")}`}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold bg-muted/50 border border-border text-muted-foreground hover:text-primary hover:border-primary/30 transition-all"
                >
                  {btn}
                </button>
              ))}
              <div className="ml-auto">
                <button
                  type="button"
                  onClick={() => {
                    sounds.click();
                    clearPad();
                  }}
                  data-ocid="calc-clear-pad-btn"
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-muted/50 border border-border text-muted-foreground hover:text-destructive hover:border-destructive/30 transition-all"
                >
                  <RefreshCw className="w-3 h-3" /> Clear
                </button>
              </div>
            </div>

            {/* Multi-line pad */}
            <div
              className="space-y-1.5 max-h-44 overflow-y-auto pr-0.5"
              data-ocid="calc-multiline-pad"
            >
              {lines.map((line) => (
                <CalcLinePad
                  key={line.id}
                  line={line}
                  isActive={line.id === effectiveActiveId}
                  onFocus={() => setActiveLineId(line.id)}
                  onChange={(val) => updateLine(line.id, val)}
                  onEnter={addLine}
                  onDelete={() => removeLine(line.id)}
                  onCommit={() => commitLine(line.id)}
                />
              ))}
              <div ref={padEndRef} />
            </div>

            {/* Add line */}
            <button
              type="button"
              onClick={addLine}
              data-ocid="calc-add-line-btn"
              className="w-full py-1.5 rounded-xl border border-dashed border-border/60 text-xs text-muted-foreground hover:border-primary/40 hover:text-primary transition-all"
            >
              + New line (Enter)
            </button>

            {/* Scientific function buttons */}
            <AnimatePresence>
              {mode === "scientific" && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                  data-ocid="calc-scientific-buttons"
                >
                  <div className="grid grid-cols-6 gap-1.5 pt-1">
                    {SCI_EXTRA.map((btn) => (
                      <CalcButton
                        key={`sci-${btn}`}
                        label={btn}
                        onClick={() => handleButtonPress(btn)}
                        variant="function"
                        ocid={`calc-sci-btn-${btn.replace(/[^a-z0-9]/gi, "")}`}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Main button grid */}
            <div
              className="grid grid-cols-4 gap-1.5"
              data-ocid="calc-button-grid"
            >
              {BASIC_BUTTONS.flatMap((row) =>
                row.map((btn) => {
                  const isOp = ["÷", "×", "−", "+", "%"].includes(btn.label);
                  const isEq = btn.label === "=";
                  return (
                    <CalcButton
                      key={btn.key}
                      label={btn.label}
                      onClick={() => handleButtonPress(btn.label)}
                      variant={isEq ? "equals" : isOp ? "operator" : "default"}
                      ocid={`calc-btn-${btn.key}`}
                    />
                  );
                }),
              )}
            </div>
          </div>
        )}

        {/* ── Converter ── */}
        {activeTab === "converter" && <ConverterPanel calc={calc} />}

        {/* ── History ── */}
        {activeTab === "history" && <HistoryPanel calc={calc} />}
      </div>

      {/* Footer status bar */}
      <div className="flex items-center gap-3 px-4 py-2 border-t border-border/40 bg-card/40 text-[10px] text-muted-foreground font-mono flex-wrap">
        <span data-ocid="calc-precision-display">Precision: {precision}dp</span>
        <span className="text-border">|</span>
        <span data-ocid="calc-mode-display">Mode: {mode}</span>
        <span className="text-border">|</span>
        <span data-ocid="calc-lines-display">Lines: {lines.length}</span>
        {memory !== 0 && (
          <>
            <span className="text-border">|</span>
            <span className="text-amber-400" data-ocid="calc-memory-status">
              Mem: {Number.parseFloat(memory.toFixed(precision))}
            </span>
          </>
        )}
        <button
          type="button"
          onClick={() => {
            sounds.click();
            calc.setShowHistory((v) => !v);
          }}
          data-ocid="calc-history-toggle-btn"
          className="ml-auto flex items-center gap-1 hover:text-primary transition-colors"
        >
          <History className="w-3 h-3" />
          History ({calc.history.length})
          {calc.showHistory ? (
            <ChevronUp className="w-3 h-3" />
          ) : (
            <ChevronDown className="w-3 h-3" />
          )}
        </button>
      </div>
    </div>
  );
}

// ─── Export with error boundary ───────────────────────────────────────────────

export default function VaultCalculator() {
  return (
    <SectionErrorBoundary
      fallback={
        <div className="rounded-2xl border border-border bg-card p-6 text-center space-y-2">
          <Calculator className="w-8 h-8 text-muted-foreground mx-auto" />
          <p className="text-sm text-muted-foreground">
            Calculator is temporarily unavailable.
          </p>
          <p className="text-xs text-muted-foreground/60">
            Other tools are still working.
          </p>
        </div>
      }
    >
      <VaultCalculatorInner />
    </SectionErrorBoundary>
  );
}
