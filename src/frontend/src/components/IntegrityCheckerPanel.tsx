// ─── Integrity Checker Panel ─────────────────────────────────────────────────
// Shows integrity scan results and lets users confirm individual repairs.

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  Wrench,
  X,
} from "lucide-react";
import { useState } from "react";
import {
  type IntegrityIssue,
  useIntegrityChecker,
} from "../hooks/useIntegrityChecker";
import type { FilePublic, NotePublic } from "../types";
import { SectionErrorBoundary } from "./SectionErrorBoundary";

interface Props {
  files?: FilePublic[];
  notes?: NotePublic[];
}

const severityColor: Record<string, string> = {
  error: "bg-destructive/15 text-destructive border-destructive/30",
  warning:
    "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/30",
  info: "bg-primary/10 text-primary border-primary/30",
};

const severityIcon: Record<string, string> = {
  error: "🔴",
  warning: "🟡",
  info: "🔵",
};

function IssueRow({
  issue,
  onRepair,
}: {
  issue: IntegrityIssue;
  onRepair: (issue: IntegrityIssue) => void;
}) {
  return (
    <div
      className={`flex items-start gap-3 p-3 rounded-lg border text-sm ${severityColor[issue.severity]} ${issue.applied ? "opacity-50" : ""}`}
      data-ocid={`integrity.issue.${issue.id}`}
    >
      <span className="mt-0.5 shrink-0">{severityIcon[issue.severity]}</span>
      <div className="flex-1 min-w-0">
        <p className="font-medium truncate">{issue.itemName}</p>
        <p className="opacity-80 text-xs mt-0.5">{issue.description}</p>
        {issue.suggestedValue && (
          <p className="text-xs mt-1 opacity-60">
            Suggested: <span className="font-mono">{issue.suggestedValue}</span>
          </p>
        )}
      </div>
      {!issue.applied && (
        <button
          type="button"
          onClick={() => onRepair(issue)}
          className="shrink-0 text-xs font-medium px-2 py-1 rounded border border-current hover:bg-current/10 transition-colors"
          data-ocid={`integrity.repair_button.${issue.id}`}
        >
          {issue.repairLabel}
        </button>
      )}
      {issue.applied && (
        <CheckCircle2 className="shrink-0 w-4 h-4 text-primary mt-1" />
      )}
    </div>
  );
}

function IntegrityCheckerPanelInner({ files = [], notes = [] }: Props) {
  const {
    runCheck,
    openIssues,
    isChecking,
    applyRepair,
    repairAll,
    lastCheckResult,
  } = useIntegrityChecker();

  const [confirmIssue, setConfirmIssue] = useState<IntegrityIssue | null>(null);
  const [confirmAll, setConfirmAll] = useState(false);

  const handleRunCheck = () => runCheck(files, notes, { force: true });

  const handleRepair = (issue: IntegrityIssue) => {
    setConfirmIssue(issue);
  };

  const handleConfirmRepair = () => {
    if (confirmIssue) {
      applyRepair(confirmIssue.id);
      setConfirmIssue(null);
    }
  };

  const handleRepairAll = () => {
    repairAll();
    setConfirmAll(false);
  };

  const hasIssues = openIssues.length > 0;

  return (
    <div className="space-y-4" data-ocid="integrity.panel">
      {/* Header row */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          {lastCheckResult ? (
            hasIssues ? (
              <Badge variant="destructive" data-ocid="integrity.status_badge">
                <AlertTriangle className="w-3 h-3 mr-1" />
                {openIssues.length} issue{openIssues.length !== 1 ? "s" : ""}{" "}
                found
              </Badge>
            ) : (
              <Badge
                className="bg-primary/15 text-primary border-primary/30"
                data-ocid="integrity.status_badge"
              >
                <CheckCircle2 className="w-3 h-3 mr-1" />
                Integrity OK
              </Badge>
            )
          ) : (
            <span className="text-xs text-muted-foreground">
              Not yet checked
            </span>
          )}
        </div>

        <div className="flex gap-2 flex-wrap">
          {hasIssues && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => setConfirmAll(true)}
              className="text-xs"
              data-ocid="integrity.repair_all_button"
            >
              <Wrench className="w-3 h-3 mr-1" />
              Apply All Repairs
            </Button>
          )}
          <Button
            size="sm"
            variant="outline"
            onClick={handleRunCheck}
            disabled={isChecking}
            className="text-xs"
            data-ocid="integrity.run_check_button"
          >
            <RefreshCw
              className={`w-3 h-3 mr-1 ${isChecking ? "animate-spin" : ""}`}
            />
            {isChecking ? "Scanning…" : "Run Check"}
          </Button>
        </div>
      </div>

      {/* Last check info */}
      {lastCheckResult && (
        <p className="text-xs text-muted-foreground">
          Last checked:{" "}
          {new Date(lastCheckResult.checkedAt).toLocaleTimeString()} —{" "}
          {lastCheckResult.fileCount} files, {lastCheckResult.noteCount} notes
          scanned
        </p>
      )}

      {/* Issue list */}
      {hasIssues && (
        <ScrollArea className="h-64 pr-2">
          <div className="space-y-2">
            {openIssues.map((issue) => (
              <IssueRow key={issue.id} issue={issue} onRepair={handleRepair} />
            ))}
          </div>
        </ScrollArea>
      )}

      {lastCheckResult && !hasIssues && (
        <div
          className="flex flex-col items-center justify-center py-6 text-center gap-2"
          data-ocid="integrity.empty_state"
        >
          <CheckCircle2 className="w-8 h-8 text-primary" />
          <p className="text-sm text-muted-foreground">
            All metadata looks good. No issues found.
          </p>
        </div>
      )}

      {/* Individual repair confirm */}
      <Dialog
        open={!!confirmIssue}
        onOpenChange={(o) => !o && setConfirmIssue(null)}
      >
        <DialogContent data-ocid="integrity.repair_dialog">
          <DialogHeader>
            <DialogTitle>Confirm Repair</DialogTitle>
            <DialogDescription>
              Apply this repair to <strong>{confirmIssue?.itemName}</strong>?
              <br />
              <span className="text-xs opacity-80">
                {confirmIssue?.description}
              </span>
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-2 justify-end pt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setConfirmIssue(null)}
              data-ocid="integrity.repair_cancel_button"
            >
              <X className="w-3 h-3 mr-1" /> Cancel
            </Button>
            <Button
              size="sm"
              onClick={handleConfirmRepair}
              data-ocid="integrity.repair_confirm_button"
            >
              <Wrench className="w-3 h-3 mr-1" /> Apply
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Repair-all confirm */}
      <Dialog open={confirmAll} onOpenChange={setConfirmAll}>
        <DialogContent data-ocid="integrity.repair_all_dialog">
          <DialogHeader>
            <DialogTitle>Apply All Repairs?</DialogTitle>
            <DialogDescription>
              This will mark all {openIssues.length} issue
              {openIssues.length !== 1 ? "s" : ""} as repaired. Actual data
              changes require a vault sync. Continue?
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-2 justify-end pt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setConfirmAll(false)}
              data-ocid="integrity.repair_all_cancel_button"
            >
              Cancel
            </Button>
            <Button
              size="sm"
              onClick={handleRepairAll}
              data-ocid="integrity.repair_all_confirm_button"
            >
              Apply All
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export function IntegrityCheckerPanel(props: Props) {
  return (
    <SectionErrorBoundary>
      <IntegrityCheckerPanelInner {...props} />
    </SectionErrorBoundary>
  );
}

// Compact status badge for use in Settings header
export function IntegrityStatusBadge({ files = [], notes = [] }: Props) {
  const { lastCheckResult, openIssues } = useIntegrityChecker();
  // Auto-run on mount if not yet checked
  const { runCheck } = useIntegrityChecker();

  if (!lastCheckResult) {
    // Trigger a background check without blocking render
    setTimeout(() => runCheck(files, notes), 0);
    return null;
  }

  if (openIssues.length === 0) {
    return (
      <Badge
        className="bg-primary/15 text-primary text-xs"
        data-ocid="integrity.ok_badge"
      >
        <CheckCircle2 className="w-3 h-3 mr-1" /> Integrity OK
      </Badge>
    );
  }

  return (
    <Badge
      variant="destructive"
      className="text-xs"
      data-ocid="integrity.issues_badge"
    >
      <AlertTriangle className="w-3 h-3 mr-1" /> {openIssues.length} issues
    </Badge>
  );
}
