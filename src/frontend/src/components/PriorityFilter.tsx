// ─── Priority Filter ──────────────────────────────────────────────────────────
// Dropdown to filter file/note lists by priority level.
// Crash-isolated in SectionErrorBoundary.

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { PriorityLevel } from "../hooks/usePriorityMode";
import { SectionErrorBoundary } from "./SectionErrorBoundary";

export type PriorityFilter = PriorityLevel | "all";

interface Props {
  value: PriorityFilter;
  onChange: (value: PriorityFilter) => void;
  className?: string;
  "data-ocid"?: string;
}

const OPTIONS: { value: PriorityFilter; label: string; dot?: string }[] = [
  { value: "all", label: "All priorities" },
  { value: "high", label: "High priority", dot: "bg-destructive" },
  { value: "medium", label: "Medium priority", dot: "bg-yellow-500" },
  { value: "low", label: "Low priority", dot: "bg-primary" },
  { value: "none", label: "No priority" },
];

function PriorityFilterInner({
  value,
  onChange,
  className = "",
  ...rest
}: Props) {
  return (
    <Select value={value} onValueChange={(v) => onChange(v as PriorityFilter)}>
      <SelectTrigger
        className={`w-40 text-sm ${className}`}
        {...(rest["data-ocid"]
          ? { "data-ocid": rest["data-ocid"] }
          : { "data-ocid": "priority.filter_select" })}
      >
        <SelectValue placeholder="Filter by priority" />
      </SelectTrigger>
      <SelectContent>
        {OPTIONS.map((opt) => (
          <SelectItem
            key={opt.value}
            value={opt.value}
            data-ocid={`priority.filter_option.${opt.value}`}
          >
            <span className="flex items-center gap-2">
              {opt.dot && (
                <span className={`w-2 h-2 rounded-full ${opt.dot}`} />
              )}
              {!opt.dot && <span className="w-2 h-2" />}
              {opt.label}
            </span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export function PriorityFilter(props: Props) {
  return (
    <SectionErrorBoundary>
      <PriorityFilterInner {...props} />
    </SectionErrorBoundary>
  );
}
