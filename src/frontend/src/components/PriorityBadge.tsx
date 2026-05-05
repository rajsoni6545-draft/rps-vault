// ─── Priority Badge ───────────────────────────────────────────────────────────
// Displays a color-coded priority badge for files and notes.
// Wraps in SectionErrorBoundary so any crash stays local.

import type { PriorityLevel } from "../hooks/usePriorityMode";
import { SectionErrorBoundary } from "./SectionErrorBoundary";

const CONFIG: Record<
  PriorityLevel,
  { label: string; bg: string; dot: string }
> = {
  high: {
    label: "High",
    bg: "bg-destructive/15 text-destructive border-destructive/30",
    dot: "bg-destructive",
  },
  medium: {
    label: "Medium",
    bg: "bg-yellow-500/15 text-yellow-600 dark:text-yellow-400 border-yellow-500/30",
    dot: "bg-yellow-500",
  },
  low: {
    label: "Low",
    bg: "bg-primary/15 text-primary border-primary/30",
    dot: "bg-primary",
  },
  none: { label: "", bg: "", dot: "" },
};

interface Props {
  priority: PriorityLevel;
  size?: "sm" | "xs";
  /** Show dot only — no label */
  dotOnly?: boolean;
  className?: string;
  "data-ocid"?: string;
}

function PriorityBadgeInner({
  priority,
  size = "sm",
  dotOnly = false,
  className = "",
  ...rest
}: Props) {
  if (!priority || priority === "none") return null;

  const cfg = CONFIG[priority];
  const textSize = size === "xs" ? "text-[10px]" : "text-xs";

  if (dotOnly) {
    return (
      <span
        className={`inline-block w-2 h-2 rounded-full ${cfg.dot} shrink-0 ${className}`}
        title={cfg.label}
        {...(rest["data-ocid"] ? { "data-ocid": rest["data-ocid"] } : {})}
      />
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded border font-medium ${textSize} ${cfg.bg} ${className}`}
      {...(rest["data-ocid"] ? { "data-ocid": rest["data-ocid"] } : {})}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      {cfg.label}
    </span>
  );
}

export function PriorityBadge(props: Props) {
  return (
    <SectionErrorBoundary>
      <PriorityBadgeInner {...props} />
    </SectionErrorBoundary>
  );
}

// ── Context menu / popover to set priority ─────────────────────────────────

interface PriorityPickerProps {
  currentPriority: PriorityLevel;
  onSelect: (level: PriorityLevel) => void;
  className?: string;
}

const LEVELS: PriorityLevel[] = ["high", "medium", "low", "none"];

function PriorityPickerInner({
  currentPriority,
  onSelect,
  className = "",
}: PriorityPickerProps) {
  return (
    <div
      className={`flex flex-col gap-1 p-1 min-w-[120px] ${className}`}
      data-ocid="priority.picker"
    >
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground px-2 pb-1">
        Set Priority
      </p>
      {LEVELS.map((level) => {
        const isNone = level === "none";
        const cfg = CONFIG[level];
        const isActive = currentPriority === level;
        return (
          <button
            key={level}
            type="button"
            onClick={() => onSelect(level)}
            className={`flex items-center gap-2 px-2 py-1.5 rounded text-sm text-left transition-colors
              ${isActive ? "bg-muted" : "hover:bg-muted/50"}
              ${isNone ? "text-muted-foreground" : ""}`}
            data-ocid={`priority.option.${level}`}
          >
            {!isNone && <span className={`w-2 h-2 rounded-full ${cfg.dot}`} />}
            {isNone && <span className="w-2 h-2" />}
            <span>{isNone ? "Clear" : cfg.label}</span>
            {isActive && (
              <span className="ml-auto text-primary text-xs">✓</span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export function PriorityPicker(props: PriorityPickerProps) {
  return (
    <SectionErrorBoundary>
      <PriorityPickerInner {...props} />
    </SectionErrorBoundary>
  );
}
