/**
 * AuditLogViewer — table view of the audit log with search, export, and
 * auto-cleanup controls. Designed to live inside Settings → Advanced section.
 * Isolated in SectionErrorBoundary.
 */

import { SectionErrorBoundary } from "@/components/SectionErrorBoundary";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { type AuditEntry, useAuditSystem } from "@/hooks/useAuditSystem";
import { Download, Search, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";

const ACTION_LABELS: Record<string, string> = {
  "file-delete": "File Deleted",
  "note-delete": "Note Deleted",
  "ultimate-reset": "Ultimate Reset",
  "wrong-password": "Wrong Password",
  "admin-action": "Admin Action",
  "settings-change": "Settings Changed",
  "trash-empty": "Trash Emptied",
  "file-upload": "File Upload",
  "note-save": "Note Saved",
  login: "Login",
  logout: "Logout",
};

function formatTs(ts: number): string {
  try {
    return new Date(ts).toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "—";
  }
}

function AuditRow({ entry, index }: { entry: AuditEntry; index: number }) {
  return (
    <tr
      className="border-b border-border hover:bg-muted/20 transition-colors"
      data-ocid={`audit.item.${index + 1}`}
    >
      <td className="px-3 py-2 text-xs text-muted-foreground whitespace-nowrap">
        {formatTs(entry.timestamp)}
      </td>
      <td className="px-3 py-2 text-xs font-medium text-foreground whitespace-nowrap">
        {ACTION_LABELS[entry.actionType] ?? entry.actionType}
      </td>
      <td className="px-3 py-2 text-xs text-foreground max-w-[180px] truncate">
        {entry.affectedItem}
      </td>
      <td className="px-3 py-2 whitespace-nowrap">
        <Badge
          variant={entry.result === "success" ? "default" : "destructive"}
          className="text-[10px]"
        >
          {entry.result}
        </Badge>
      </td>
      <td className="px-3 py-2 text-xs text-muted-foreground">
        {entry.username}
      </td>
    </tr>
  );
}

function Inner() {
  const { auditLog, exportLog, clearOldLogs } = useAuditSystem();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return auditLog;
    return auditLog.filter(
      (e) =>
        e.actionType.includes(q) ||
        e.affectedItem.toLowerCase().includes(q) ||
        e.username.toLowerCase().includes(q) ||
        e.result.includes(q),
    );
  }, [auditLog, query]);

  return (
    <div className="flex flex-col gap-3" data-ocid="audit.panel">
      {/* Toolbar */}
      <div className="flex items-center gap-2 flex-wrap">
        <div className="relative flex-1 min-w-[180px]">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
          <Input
            placeholder="Search audit log…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-8 h-8 text-xs"
            data-ocid="audit.search_input"
          />
        </div>
        <Button
          size="sm"
          variant="outline"
          onClick={exportLog}
          className="h-8 text-xs gap-1.5"
          data-ocid="audit.export_button"
        >
          <Download className="w-3.5 h-3.5" />
          Export JSON
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={clearOldLogs}
          className="h-8 text-xs gap-1.5 text-muted-foreground hover:text-destructive"
          data-ocid="audit.cleanup_button"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Clear Old (90d)
        </Button>
      </div>

      {/* Count */}
      <p className="text-xs text-muted-foreground">
        {filtered.length} of {auditLog.length} entries
      </p>

      {/* Table */}
      {filtered.length === 0 ? (
        <div
          className="py-10 text-center text-sm text-muted-foreground"
          data-ocid="audit.empty_state"
        >
          No audit log entries yet.
        </div>
      ) : (
        <ScrollArea className="max-h-80 rounded-md border border-border">
          <table className="w-full text-left">
            <thead className="sticky top-0 bg-card z-10">
              <tr className="border-b border-border">
                {["Time", "Action", "Item", "Result", "User"].map((h) => (
                  <th
                    key={h}
                    className="px-3 py-2 text-[10px] font-semibold text-muted-foreground uppercase tracking-wide whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((entry, i) => (
                <AuditRow key={entry.id} entry={entry} index={i} />
              ))}
            </tbody>
          </table>
        </ScrollArea>
      )}
    </div>
  );
}

export function AuditLogViewer() {
  return (
    <SectionErrorBoundary>
      <Inner />
    </SectionErrorBoundary>
  );
}
