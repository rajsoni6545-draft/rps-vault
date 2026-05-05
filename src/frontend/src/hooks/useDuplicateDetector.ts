/**
 * useDuplicateDetector — Scans files and notes for duplicates on-demand.
 * Detects by name (case-insensitive) and file size.
 * Ignored duplicates stored in localStorage to avoid re-reporting.
 * ISOLATED: failure never affects other vault features.
 */

import { useCallback, useState } from "react";
import type { FilePublic, NotePublic } from "../types";

const IGNORED_KEY = "rps-vault-ignored-duplicates";

export interface DuplicateGroup {
  id: string;
  reason: "name" | "size";
  items: Array<FilePublic | NotePublic>;
  kind: "file" | "note";
}

function readIgnored(): Set<string> {
  try {
    const raw = localStorage.getItem(IGNORED_KEY);
    if (!raw) return new Set();
    return new Set(JSON.parse(raw) as string[]);
  } catch {
    return new Set();
  }
}

function writeIgnored(ids: Set<string>): void {
  try {
    localStorage.setItem(IGNORED_KEY, JSON.stringify([...ids]));
  } catch {
    // non-blocking
  }
}

export function useDuplicateDetector() {
  const [duplicates, setDuplicates] = useState<DuplicateGroup[]>([]);
  const [isScanning, setIsScanning] = useState(false);

  const scanForDuplicates = useCallback(
    (files: FilePublic[], notes: NotePublic[]) => {
      try {
        setIsScanning(true);
        const ignored = readIgnored();
        const groups: DuplicateGroup[] = [];

        // File: name duplicates (case-insensitive)
        const fileNameMap = new Map<string, FilePublic[]>();
        for (const f of files) {
          const key = f.name.toLowerCase().trim();
          const arr = fileNameMap.get(key) ?? [];
          arr.push(f);
          fileNameMap.set(key, arr);
        }
        for (const [, items] of fileNameMap) {
          if (items.length < 2) continue;
          const gid = `file-name-${items
            .map((i) => i.id)
            .sort()
            .join("-")}`;
          if (ignored.has(gid)) continue;
          groups.push({ id: gid, reason: "name", items, kind: "file" });
        }

        // File: size duplicates (only non-zero sizes, ignore name matches already found)
        const fileSizeMap = new Map<string, FilePublic[]>();
        for (const f of files) {
          if (Number(f.size) === 0) continue;
          const key = f.size.toString();
          const arr = fileSizeMap.get(key) ?? [];
          arr.push(f);
          fileSizeMap.set(key, arr);
        }
        for (const [, items] of fileSizeMap) {
          if (items.length < 2) continue;
          // Skip if already reported as name duplicate
          const nameKey = items[0].name.toLowerCase().trim();
          const alreadyByName = groups.some(
            (g) =>
              g.kind === "file" &&
              g.reason === "name" &&
              (g.items[0] as FilePublic).name.toLowerCase().trim() === nameKey,
          );
          if (alreadyByName) continue;
          const gid = `file-size-${items
            .map((i) => i.id)
            .sort()
            .join("-")}`;
          if (ignored.has(gid)) continue;
          groups.push({ id: gid, reason: "size", items, kind: "file" });
        }

        // Note: name duplicates (case-insensitive title match)
        const noteNameMap = new Map<string, NotePublic[]>();
        for (const n of notes) {
          const key = n.title.toLowerCase().trim();
          const arr = noteNameMap.get(key) ?? [];
          arr.push(n);
          noteNameMap.set(key, arr);
        }
        for (const [, items] of noteNameMap) {
          if (items.length < 2) continue;
          const gid = `note-name-${items
            .map((i) => i.id)
            .sort()
            .join("-")}`;
          if (ignored.has(gid)) continue;
          groups.push({ id: gid, reason: "name", items, kind: "note" });
        }

        setDuplicates(groups);
      } catch {
        // isolated — leave duplicates as-is
      } finally {
        setIsScanning(false);
      }
    },
    [],
  );

  const ignoreDuplicate = useCallback((id: string) => {
    try {
      const ignored = readIgnored();
      ignored.add(id);
      writeIgnored(ignored);
      setDuplicates((prev) => prev.filter((g) => g.id !== id));
    } catch {
      // isolated
    }
  }, []);

  const clearDuplicates = useCallback(() => {
    setDuplicates([]);
  }, []);

  return {
    scanForDuplicates,
    duplicates,
    isScanning,
    ignoreDuplicate,
    clearDuplicates,
  };
}
