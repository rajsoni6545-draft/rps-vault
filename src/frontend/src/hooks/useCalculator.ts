/**
 * useCalculator — manages all calculator state with localStorage persistence.
 * Isolated: any localStorage or parsing errors are caught and never propagate.
 */

import { useCallback, useEffect, useRef, useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

export type CalcMode = "basic" | "scientific";
export type CalcTab = "pad" | "converter" | "history";

export interface CalcLine {
  id: string;
  expression: string;
  result: string;
  hasError: boolean;
}

export interface HistoryEntry {
  expression: string;
  result: string;
  timestamp: number;
}

export type ConverterCategory = "length" | "weight" | "speed";

export interface ConverterState {
  category: ConverterCategory;
  value: string;
  fromUnit: string;
  toUnit: string;
  result: string;
}

// ─── Safe evaluator ───────────────────────────────────────────────────────────

const ALLOWED_CHARS = /^[0-9+\-*/^().,%\s\w]*$/;

function parseTimeExpression(expr: string): string | null {
  const cleaned = expr.trim();
  const timePattern =
    /^(\d+(?:\.\d+)?)\s*h\s*(\d+(?:\.\d+)?)\s*m\s*([+-])\s*(\d+(?:\.\d+)?)\s*h\s*(\d+(?:\.\d+)?)\s*m$/i;
  const m = cleaned.match(timePattern);
  if (!m) return null;
  const [, h1, m1, op, h2, m2] = m;
  const totalMins1 = Number.parseFloat(h1) * 60 + Number.parseFloat(m1);
  const totalMins2 = Number.parseFloat(h2) * 60 + Number.parseFloat(m2);
  let result = op === "+" ? totalMins1 + totalMins2 : totalMins1 - totalMins2;
  if (result < 0) result = 0;
  const hours = Math.floor(result / 60);
  const mins = Math.round(result % 60);
  return `${hours}h ${mins}m`;
}

function parsePercentage(expr: string): string | null {
  const cleaned = expr.trim();
  const ofMatch = cleaned.match(
    /^(\d+(?:\.\d+)?)\s*%\s*of\s*(\d+(?:\.\d+)?)$/i,
  );
  if (ofMatch) {
    return String(
      Number.parseFloat(ofMatch[2]) * (Number.parseFloat(ofMatch[1]) / 100),
    );
  }
  const addMatch = cleaned.match(/^(\d+(?:\.\d+)?)\s*\+\s*(\d+(?:\.\d+)?)%$/);
  if (addMatch) {
    return String(
      Number.parseFloat(addMatch[1]) *
        (1 + Number.parseFloat(addMatch[2]) / 100),
    );
  }
  const subMatch = cleaned.match(/^(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)%$/);
  if (subMatch) {
    return String(
      Number.parseFloat(subMatch[1]) *
        (1 - Number.parseFloat(subMatch[2]) / 100),
    );
  }
  return null;
}

function solveEquation(expr: string): string | null {
  const cleaned = expr.trim();
  if (!cleaned.includes("=") || !cleaned.includes("x")) return null;
  const parts = cleaned.split("=");
  if (parts.length !== 2) return null;
  const [lhsRaw, rhsRaw] = parts;
  const lhs = lhsRaw.trim();
  const rhs = rhsRaw.trim();
  const rhsNum = Number.parseFloat(rhs);
  if (Number.isNaN(rhsNum)) return null;
  if (lhs === "x") return `x = ${rhsNum}`;
  const axMatch = lhs.match(/^(-?\d*\.?\d*)x$/);
  if (axMatch) {
    const aStr = axMatch[1];
    const a =
      aStr === "" || aStr === "+"
        ? 1
        : aStr === "-"
          ? -1
          : Number.parseFloat(aStr);
    if (a === 0) return null;
    return `x = ${rhsNum / a}`;
  }
  const axbMatch = lhs.match(/^(-?\d*\.?\d*)x\s*([+-])\s*(\d+\.?\d*)$/);
  if (axbMatch) {
    const aStr = axbMatch[1];
    const a =
      aStr === "" || aStr === "+"
        ? 1
        : aStr === "-"
          ? -1
          : Number.parseFloat(aStr);
    const sign = axbMatch[2] === "+" ? 1 : -1;
    const b = Number.parseFloat(axbMatch[3]) * sign;
    if (a === 0) return null;
    return `x = ${(rhsNum - b) / a}`;
  }
  const xdivMatch = lhs.match(/^x\s*\/\s*(-?\d+\.?\d*)$/);
  if (xdivMatch) {
    const a = Number.parseFloat(xdivMatch[1]);
    if (a === 0) return null;
    return `x = ${rhsNum * a}`;
  }
  return null;
}

export function safeEval(
  expr: string,
  precision: number,
): { result: string; hasError: boolean } {
  if (!expr.trim()) return { result: "", hasError: false };
  const timeResult = parseTimeExpression(expr);
  if (timeResult !== null) return { result: timeResult, hasError: false };
  const pctResult = parsePercentage(expr);
  if (pctResult !== null) {
    const num = Number.parseFloat(pctResult);
    return {
      result: Number.isNaN(num)
        ? pctResult
        : Number.parseFloat(num.toFixed(precision)).toString(),
      hasError: false,
    };
  }
  const eqResult = solveEquation(expr);
  if (eqResult !== null) return { result: eqResult, hasError: false };
  if (!ALLOWED_CHARS.test(expr)) return { result: "Error", hasError: true };
  const sanitised = expr
    .replace(/\bsin\b/g, "Math.sin")
    .replace(/\bcos\b/g, "Math.cos")
    .replace(/\btan\b/g, "Math.tan")
    .replace(/\bln\b/g, "Math.log")
    .replace(/\blog\b/g, "Math.log10")
    .replace(/\bsqrt\b/g, "Math.sqrt")
    .replace(/\babs\b/g, "Math.abs")
    .replace(/\bπ\b/g, String(Math.PI))
    .replace(/\bpi\b/gi, String(Math.PI))
    .replace(/\be\b/g, String(Math.E))
    .replace(/\^/g, "**");
  try {
    // eslint-disable-next-line no-new-func
    const fn = new Function(`"use strict"; return (${sanitised})`);
    const raw = fn() as unknown;
    if (typeof raw !== "number" || !Number.isFinite(raw)) {
      return { result: "Error", hasError: true };
    }
    return {
      result: Number.parseFloat(raw.toFixed(precision)).toString(),
      hasError: false,
    };
  } catch {
    return { result: "Error", hasError: true };
  }
}

// ─── Unit Converter ───────────────────────────────────────────────────────────

export const CONVERSIONS: Record<
  ConverterCategory,
  { units: string[]; toBase: Record<string, number> }
> = {
  length: {
    units: ["m", "km", "cm", "ft", "in", "mi"],
    toBase: { m: 1, km: 1000, cm: 0.01, ft: 0.3048, in: 0.0254, mi: 1609.344 },
  },
  weight: {
    units: ["kg", "g", "lb", "oz"],
    toBase: { kg: 1, g: 0.001, lb: 0.453592, oz: 0.0283495 },
  },
  speed: {
    units: ["m/s", "km/h", "mph"],
    toBase: { "m/s": 1, "km/h": 1 / 3.6, mph: 0.44704 },
  },
};

export function convertUnit(
  value: number,
  from: string,
  to: string,
  category: ConverterCategory,
): number {
  const cat = CONVERSIONS[category];
  const baseValue = value * (cat.toBase[from] ?? 1);
  return baseValue / (cat.toBase[to] ?? 1);
}

// ─── Sound Effects ────────────────────────────────────────────────────────────

function getSoundEnabled(): boolean {
  try {
    return localStorage.getItem("rps-vault-calc-sound") !== "false";
  } catch {
    return true;
  }
}

function getVolume(): number {
  try {
    const v = Number.parseFloat(
      localStorage.getItem("rps-vault-calc-volume") ?? "0.7",
    );
    return Number.isNaN(v) ? 0.7 : Math.max(0, Math.min(1, v));
  } catch {
    return 0.7;
  }
}

function playTone(
  frequency: number,
  duration: number,
  gainValue: number,
  type: OscillatorType = "sine",
  endFrequency?: number,
): void {
  if (!getSoundEnabled()) return;
  const volume = getVolume();
  try {
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);
    if (endFrequency !== undefined) {
      osc.frequency.linearRampToValueAtTime(
        endFrequency,
        ctx.currentTime + duration / 1000,
      );
    }
    gainNode.gain.setValueAtTime(gainValue * volume, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(
      0.001,
      ctx.currentTime + duration / 1000,
    );
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + duration / 1000);
    osc.onended = () => {
      ctx.close();
    };
  } catch {
    /* silently ignore audio errors */
  }
}

export const sounds = {
  click: () => playTone(880, 50, 0.1, "square"),
  result: () => {
    playTone(440, 100, 0.12, "sine");
    setTimeout(() => playTone(880, 100, 0.12, "sine"), 110);
  },
  error: () => playTone(220, 150, 0.15, "sawtooth"),
  modeSwitch: () => playTone(440, 200, 0.1, "sine", 660),
  open: () => playTone(200, 300, 0.12, "sine", 800),
  close: () => playTone(800, 300, 0.12, "sine", 200),
};

// ─── localStorage helpers ─────────────────────────────────────────────────────

function loadHistory(): HistoryEntry[] {
  try {
    const raw = localStorage.getItem("rps-vault-calc-session");
    if (!raw) return [];
    const parsed = JSON.parse(raw) as HistoryEntry[];
    return Array.isArray(parsed) ? parsed.slice(0, 50) : [];
  } catch {
    return [];
  }
}

function saveHistory(entries: HistoryEntry[]): void {
  try {
    localStorage.setItem(
      "rps-vault-calc-session",
      JSON.stringify(entries.slice(0, 50)),
    );
  } catch {
    /* */
  }
}

function newLine(expression = ""): CalcLine {
  return { id: crypto.randomUUID(), expression, result: "", hasError: false };
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useCalculator() {
  const [mode, setMode] = useState<CalcMode>("basic");
  const [activeTab, setActiveTab] = useState<CalcTab>("pad");
  const [lines, setLines] = useState<CalcLine[]>(() => [newLine()]);
  const [activeLineId, setActiveLineId] = useState<string>("");
  const [history, setHistory] = useState<HistoryEntry[]>(loadHistory);
  const [memory, setMemory] = useState<number>(0);
  const [precision, setPrecision] = useState<number>(4);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(getSoundEnabled);
  const [volume, setVolume] = useState<number>(getVolume);
  const [showHistory, setShowHistory] = useState(false);
  const [converter, setConverter] = useState<ConverterState>({
    category: "length",
    value: "",
    fromUnit: "m",
    toUnit: "km",
    result: "",
  });

  const debounceTimers = useRef<Map<string, ReturnType<typeof setTimeout>>>(
    new Map(),
  );
  const linesRef = useRef(lines);
  linesRef.current = lines;

  useEffect(() => {
    try {
      localStorage.setItem("rps-vault-calc-sound", String(soundEnabled));
    } catch {
      /* */
    }
  }, [soundEnabled]);

  useEffect(() => {
    try {
      localStorage.setItem("rps-vault-calc-volume", String(volume));
    } catch {
      /* */
    }
  }, [volume]);

  const evaluateLine = useCallback(
    (id: string, expression: string, prec: number) => {
      const existing = debounceTimers.current.get(id);
      if (existing) clearTimeout(existing);
      const timer = setTimeout(() => {
        debounceTimers.current.delete(id);
        if (!expression.trim()) {
          setLines((prev) =>
            prev.map((l) =>
              l.id === id ? { ...l, result: "", hasError: false } : l,
            ),
          );
          return;
        }
        const { result, hasError } = safeEval(expression, prec);
        setLines((prev) =>
          prev.map((l) => (l.id === id ? { ...l, result, hasError } : l)),
        );
      }, 100);
      debounceTimers.current.set(id, timer);
    },
    [],
  );

  const updateLine = useCallback(
    (id: string, expression: string) => {
      setLines((prev) =>
        prev.map((l) => (l.id === id ? { ...l, expression } : l)),
      );
      evaluateLine(id, expression, precision);
    },
    [evaluateLine, precision],
  );

  const addLine = useCallback(() => {
    const line = newLine();
    setLines((prev) => [...prev, line]);
    setActiveLineId(line.id);
    sounds.click();
  }, []);

  const removeLine = useCallback((id: string) => {
    setLines((prev) => {
      if (prev.length <= 1) return [newLine()];
      return prev.filter((l) => l.id !== id);
    });
  }, []);

  const commitLine = useCallback((id: string) => {
    const line = linesRef.current.find((l) => l.id === id);
    if (!line || !line.expression.trim() || !line.result || line.hasError)
      return;
    const entry: HistoryEntry = {
      expression: line.expression,
      result: line.result,
      timestamp: Date.now(),
    };
    setHistory((h) => {
      const updated = [entry, ...h].slice(0, 50);
      saveHistory(updated);
      return updated;
    });
    sounds.result();
  }, []);

  const clearPad = useCallback(() => {
    const line = newLine();
    setLines([line]);
    setActiveLineId(line.id);
  }, []);

  const loadFromHistory = useCallback(
    (entry: HistoryEntry) => {
      const line = newLine(entry.expression);
      const { result, hasError } = safeEval(entry.expression, precision);
      line.result = result;
      line.hasError = hasError;
      setLines((prev) => [...prev, line]);
      setActiveLineId(line.id);
      setActiveTab("pad");
      sounds.click();
    },
    [precision],
  );

  const clearHistory = useCallback(() => {
    setHistory([]);
    saveHistory([]);
  }, []);

  const memoryAdd = useCallback((lineId: string) => {
    const line = linesRef.current.find((l) => l.id === lineId);
    if (!line || !line.result || line.hasError) return;
    const num = Number.parseFloat(line.result);
    if (!Number.isNaN(num)) setMemory((m) => m + num);
    sounds.click();
  }, []);

  const memorySub = useCallback((lineId: string) => {
    const line = linesRef.current.find((l) => l.id === lineId);
    if (!line || !line.result || line.hasError) return;
    const num = Number.parseFloat(line.result);
    if (!Number.isNaN(num)) setMemory((m) => m - num);
    sounds.click();
  }, []);

  const memoryRecall = useCallback(
    (lineId: string) => {
      const memStr = String(memory);
      setLines((prev) =>
        prev.map((l) =>
          l.id === lineId ? { ...l, expression: l.expression + memStr } : l,
        ),
      );
      const currentExpr =
        (linesRef.current.find((l) => l.id === lineId)?.expression ?? "") +
        memStr;
      evaluateLine(lineId, currentExpr, precision);
      sounds.click();
    },
    [memory, evaluateLine, precision],
  );

  const memoryClear = useCallback(() => {
    setMemory(0);
    sounds.click();
  }, []);

  const toggleMode = useCallback(() => {
    sounds.modeSwitch();
    setMode((m) => (m === "basic" ? "scientific" : "basic"));
  }, []);

  const updateConverter = useCallback(
    (patch: Partial<ConverterState>) => {
      setConverter((prev) => {
        const next = { ...prev, ...patch };
        if (next.value) {
          const num = Number.parseFloat(next.value);
          if (!Number.isNaN(num)) {
            const res = convertUnit(
              num,
              next.fromUnit,
              next.toUnit,
              next.category,
            );
            next.result = Number.parseFloat(res.toFixed(precision)).toString();
          } else {
            next.result = "Error";
          }
        } else {
          next.result = "";
        }
        return next;
      });
    },
    [precision],
  );

  const setCategoryUnits = useCallback((category: ConverterCategory) => {
    const units = CONVERSIONS[category].units;
    setConverter((prev) => ({
      ...prev,
      category,
      fromUnit: units[0],
      toUnit: units[1],
      value: "",
      result: "",
    }));
  }, []);

  return {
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
    history,
    loadFromHistory,
    clearHistory,
    showHistory,
    setShowHistory,
    memory,
    memoryAdd,
    memorySub,
    memoryRecall,
    memoryClear,
    precision,
    setPrecision,
    soundEnabled,
    setSoundEnabled,
    volume,
    setVolume,
    converter,
    updateConverter,
    setCategoryUnits,
    CONVERSIONS,
  };
}
