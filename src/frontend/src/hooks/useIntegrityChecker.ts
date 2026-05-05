// ─── Integrity Checker Hook ─────────────────────────────────────────────────
// Validates file/note metadata consistency and generates a repair report.
// Read-only scan; repairs only happen when user explicitly confirms each one.

import { useCallback, useState } from "react";
import type { FilePublic, NotePublic } from "../types";

export type RepairSeverity = "error" | "warning" | "info";

export interface IntegrityIssue {
  id: string;
  itemId: string;
  itemType: "file" | "note";
  itemName: string;
  description: string;
  severity: RepairSeverity;
  field?: string;
  suggestedValue?: string;
  repairLabel: string;
  applied?: boolean;
}

export interface IntegrityResult {
  issues: IntegrityIssue[];
  checkedAt: number;
  fileCount: number;
  noteCount: number;
}

const DISABLED_FLAG = "rps-vault-integrity-check-disabled";

let issueCounter = 0;
function makeId(): string {
  return `integrity-${Date.now()}-${++issueCounter}`;
}

function checkFiles(files: FilePublic[]): IntegrityIssue[] {
  const issues: IntegrityIssue[] = [];
  const seenNames = new Map<string, string>();

  for (const f of files) {
    const name = f.name?.trim() || "";
    const id = f.id || "";

    if (!name) {
      issues.push({
        id: makeId(),
        itemId: id,
        itemType: "file",
        itemName: id || "(unknown)",
        description: "File is missing a name field.",
        severity: "error",
        field: "name",
        suggestedValue: `Unnamed File ${id.slice(0, 6)}`,
        repairLabel: "Set default name",
      });
    }

    if (!f.uploadedAt) {
      issues.push({
        id: makeId(),
        itemId: id,
        itemType: "file",
        itemName: name || id,
        description: "File is missing an uploadedAt timestamp.",
        severity: "warning",
        field: "uploadedAt",
        suggestedValue: String(Date.now()),
        repairLabel: "Set current timestamp",
      });
    }

    if (!f.fileType) {
      issues.push({
        id: makeId(),
        itemId: id,
        itemType: "file",
        itemName: name || id,
        description: "File is missing a fileType field.",
        severity: "warning",
        field: "fileType",
        suggestedValue: "application/octet-stream",
        repairLabel: "Set generic type",
      });
    }

    // Orphaned subject: subject string present but empty/whitespace
    if (
      f.subject !== undefined &&
      f.subject !== null &&
      f.subject.trim() === ""
    ) {
      issues.push({
        id: makeId(),
        itemId: id,
        itemType: "file",
        itemName: name || id,
        description: "File has an empty subject assignment (orphaned).",
        severity: "info",
        field: "subject",
        suggestedValue: undefined,
        repairLabel: "Clear subject field",
      });
    }

    // Duplicate detection
    if (name) {
      if (seenNames.has(name)) {
        issues.push({
          id: makeId(),
          itemId: id,
          itemType: "file",
          itemName: name,
          description: `Duplicate file name: another file named "${name}" already exists (ID: ${seenNames.get(name)}).`,
          severity: "warning",
          field: "name",
          repairLabel: "Rename duplicate",
        });
      } else {
        seenNames.set(name, id);
      }
    }

    // Size mismatch
    if (f.isCompressed) {
      const orig = Number(f.originalSize ?? 0);
      const comp = Number(f.compressedSize ?? 0);
      if (comp > orig && orig > 0) {
        issues.push({
          id: makeId(),
          itemId: id,
          itemType: "file",
          itemName: name || id,
          description: `Compressed size (${comp}) is larger than original size (${orig}).`,
          severity: "warning",
          field: "compressedSize",
          repairLabel: "Reset size metadata",
        });
      }
    }
  }
  return issues;
}

function checkNotes(notes: NotePublic[]): IntegrityIssue[] {
  const issues: IntegrityIssue[] = [];

  for (const n of notes) {
    const id = n.id || "";
    const title = n.title?.trim() || "";

    if (!title) {
      issues.push({
        id: makeId(),
        itemId: id,
        itemType: "note",
        itemName: id || "(unknown)",
        description: "Note is missing a title.",
        severity: "error",
        field: "title",
        suggestedValue: `Untitled Note ${id.slice(0, 6)}`,
        repairLabel: "Set default title",
      });
    }

    if (!n.createdAt) {
      issues.push({
        id: makeId(),
        itemId: id,
        itemType: "note",
        itemName: title || id,
        description: "Note is missing a createdAt timestamp.",
        severity: "warning",
        field: "createdAt",
        suggestedValue: String(Date.now()),
        repairLabel: "Set current timestamp",
      });
    }

    if (n.updatedAt && n.createdAt && n.updatedAt < n.createdAt) {
      issues.push({
        id: makeId(),
        itemId: id,
        itemType: "note",
        itemName: title || id,
        description:
          "Note's updatedAt is earlier than createdAt — possible clock skew.",
        severity: "warning",
        field: "updatedAt",
        repairLabel: "Sync updatedAt to createdAt",
      });
    }

    if (n.content === undefined || n.content === null) {
      issues.push({
        id: makeId(),
        itemId: id,
        itemType: "note",
        itemName: title || id,
        description: "Note content field is null or undefined.",
        severity: "error",
        field: "content",
        suggestedValue: "",
        repairLabel: "Set empty content",
      });
    }
  }
  return issues;
}

export function useIntegrityChecker() {
  const [issues, setIssues] = useState<IntegrityIssue[]>([]);
  const [isChecking, setIsChecking] = useState(false);
  const [lastCheckResult, setLastCheckResult] =
    useState<IntegrityResult | null>(null);

  const isDisabled = useCallback(() => {
    try {
      return localStorage.getItem(DISABLED_FLAG) === "true";
    } catch {
      return false;
    }
  }, []);

  const runCheck = useCallback(
    (files: FilePublic[], notes: NotePublic[], { force = false } = {}) => {
      if (isDisabled() && !force) return;
      setIsChecking(true);
      try {
        const fileIssues = checkFiles(files);
        const noteIssues = checkNotes(notes);
        const all = [...fileIssues, ...noteIssues];
        setIssues(all);
        const result: IntegrityResult = {
          issues: all,
          checkedAt: Date.now(),
          fileCount: files.length,
          noteCount: notes.length,
        };
        setLastCheckResult(result);
      } catch (err) {
        if (import.meta.env.DEV)
          console.warn("[useIntegrityChecker] error:", err);
      } finally {
        setIsChecking(false);
      }
    },
    [isDisabled],
  );

  // Mark an issue as applied (repair is caller-executed — hook just tracks state)
  const applyRepair = useCallback((issueId: string) => {
    setIssues((prev) =>
      prev.map((i) => (i.id === issueId ? { ...i, applied: true } : i)),
    );
  }, []);

  const repairAll = useCallback(() => {
    setIssues((prev) => prev.map((i) => ({ ...i, applied: true })));
  }, []);

  const openIssues = issues.filter((i) => !i.applied);

  return {
    runCheck,
    issues,
    openIssues,
    isChecking,
    applyRepair,
    repairAll,
    lastCheckResult,
    isCheckingDisabled: isDisabled(),
  };
}
