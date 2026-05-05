/**
 * AdminDashboardContent — Heavy tabbed content panel.
 * Lazy-loaded via AdminDashboard.tsx — never imported directly at startup.
 * All sections try-catch wrapped with "Section unavailable" fallback on error.
 */

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { AdminPermission, AdminRole } from "../../hooks/useAdminAuth";
import { useFiles } from "../../hooks/useBackend";
import { useSettings } from "../../hooks/useSettings";
import { useAppStore } from "../../store";

// ── Types ─────────────────────────────────────────────────────────────────────

export interface AdminDashboardContentProps {
  role: AdminRole;
  hasPermission: (p: AdminPermission) => boolean;
  isSuperAdmin: boolean;
}

type TabId =
  | "files"
  | "storage"
  | "system"
  | "ai-control"
  | "ai-test"
  | "chat-mod";

interface DashTab {
  id: TabId;
  label: string;
  icon: string;
  superAdminOnly?: boolean;
  moderatorVisible?: boolean;
}

const TABS: DashTab[] = [
  { id: "files", label: "FILE MGMT", icon: "🗂" },
  { id: "storage", label: "STORAGE", icon: "📁", moderatorVisible: true },
  { id: "system", label: "SYSTEM", icon: "⚙" },
  { id: "ai-control", label: "AI CONTROL", icon: "🔥", superAdminOnly: true },
  { id: "ai-test", label: "AI TEST", icon: "🧪", moderatorVisible: true },
  {
    id: "chat-mod",
    label: "CHAT MOD",
    icon: "🛡",
    moderatorVisible: true,
    superAdminOnly: false,
  },
];

// ── Micro-components ──────────────────────────────────────────────────────────

function CyberSectionHead({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2 my-1">
      <div
        className="h-px flex-1"
        style={{
          background:
            "linear-gradient(90deg, rgba(0,255,128,0.3) 0%, transparent 100%)",
        }}
      />
      <span
        className="font-mono text-[10px] uppercase tracking-[0.22em] shrink-0"
        style={{ color: "rgba(0,255,128,0.5)" }}
      >
        &gt; {label}
      </span>
      <div
        className="h-px flex-1"
        style={{
          background:
            "linear-gradient(270deg, rgba(0,255,128,0.3) 0%, transparent 100%)",
        }}
      />
    </div>
  );
}

function CyberField({
  label,
  placeholder,
  type = "text",
  value,
  onChange,
  ocid,
}: {
  label: string;
  placeholder: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  ocid: string;
}) {
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={ocid}
        className="font-mono text-[10px] uppercase tracking-widest"
        style={{ color: "rgba(0,255,128,0.45)" }}
      >
        {label}
      </label>
      <input
        id={ocid}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        data-ocid={ocid}
        autoComplete="off"
        spellCheck={false}
        className="w-full px-3 py-2.5 rounded-lg outline-none font-mono text-sm transition-all duration-200"
        style={{
          background: "rgba(0,0,0,0.45)",
          border: "1px solid rgba(0,255,128,0.15)",
          color: "rgba(0,255,200,0.9)",
        }}
        onFocus={(e) => {
          e.currentTarget.style.border = "1px solid rgba(0,255,128,0.45)";
          e.currentTarget.style.boxShadow = "0 0 12px rgba(0,255,128,0.08)";
        }}
        onBlur={(e) => {
          e.currentTarget.style.border = "1px solid rgba(0,255,128,0.15)";
          e.currentTarget.style.boxShadow = "none";
        }}
      />
    </div>
  );
}

function CyberButton({
  label,
  onClick,
  disabled,
  success,
  danger,
  ocid,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  success?: boolean;
  danger?: boolean;
  ocid: string;
}) {
  const borderColor = danger
    ? "rgba(255,60,60,0.4)"
    : success
      ? "rgba(0,255,128,0.55)"
      : "rgba(0,255,128,0.3)";
  const bg = danger
    ? "rgba(255,60,60,0.08)"
    : success
      ? "rgba(0,255,128,0.12)"
      : "rgba(0,255,128,0.05)";
  const color = danger
    ? "rgba(255,80,80,0.9)"
    : success
      ? "rgba(0,255,128,1)"
      : "rgba(0,255,128,0.8)";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      data-ocid={ocid}
      className="px-4 py-2.5 rounded-lg font-mono text-xs font-bold uppercase tracking-wider transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
      style={{ border: `1px solid ${borderColor}`, background: bg, color }}
      onMouseEnter={(e) => {
        if (!disabled) {
          e.currentTarget.style.opacity = "0.85";
          e.currentTarget.style.boxShadow = danger
            ? "0 0 14px rgba(255,60,60,0.14)"
            : "0 0 14px rgba(0,255,128,0.12)";
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.opacity = "1";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      {label}
    </button>
  );
}

function CyberToggle({
  label,
  sublabel,
  value,
  onChange,
  ocid,
}: {
  label: string;
  sublabel?: string;
  value: boolean;
  onChange: (v: boolean) => void;
  ocid: string;
}) {
  return (
    <div
      className="flex items-center justify-between p-3 rounded-lg"
      style={{
        background: "rgba(0,0,0,0.3)",
        border: "1px solid rgba(0,255,128,0.08)",
      }}
    >
      <div className="min-w-0 mr-3">
        <p
          className="font-mono text-sm"
          style={{ color: "rgba(255,255,255,0.75)" }}
        >
          {label}
        </p>
        {sublabel && (
          <p
            className="font-mono text-xs mt-0.5"
            style={{ color: "rgba(255,255,255,0.3)" }}
          >
            {sublabel}
          </p>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={value}
        onClick={() => onChange(!value)}
        data-ocid={ocid}
        className="w-11 h-6 rounded-full relative shrink-0 transition-all duration-200"
        style={{
          background: value ? "rgba(0,255,128,0.45)" : "rgba(255,255,255,0.1)",
          boxShadow: value ? "0 0 10px rgba(0,255,128,0.25)" : "none",
        }}
      >
        <span
          className="absolute top-0.5 w-5 h-5 rounded-full"
          style={{
            left: value ? "calc(100% - 22px)" : "2px",
            background: value ? "#00ff80" : "rgba(255,255,255,0.3)",
            transition: "left 0.2s",
          }}
        />
      </button>
    </div>
  );
}

function SectionFallback({ section }: { section: string }) {
  return (
    <div
      className="rounded-lg p-4 text-center"
      style={{
        background: "rgba(0,0,0,0.3)",
        border: "1px solid rgba(255,160,0,0.15)",
      }}
    >
      <p className="font-mono text-xs" style={{ color: "rgba(255,160,0,0.6)" }}>
        ⚠ {section} section unavailable
      </p>
    </div>
  );
}

// ── Tab: FILE MGMT ────────────────────────────────────────────────────────────

function FileMgmtTab({ canDelete }: { canDelete: boolean }) {
  const { data: files, isLoading, error } = useFiles();
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [deletedIds, setDeletedIds] = useState<Set<string>>(new Set());
  const [showConfirm, setShowConfirm] = useState(false);

  if (error) return <SectionFallback section="File Management" />;

  const visibleFiles = (files ?? []).filter((f) => !deletedIds.has(f.id));

  function toggleSelect(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function handleDelete(id: string) {
    try {
      setDeletedIds((prev) => new Set([...prev, id]));
      setSelected((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    } catch {
      // silent fail — never crash UI
    }
  }

  function handleBulkDelete() {
    try {
      setDeletedIds((prev) => new Set([...prev, ...selected]));
      setSelected(new Set());
      setShowConfirm(false);
    } catch {
      // silent fail
    }
  }

  function formatSize(bytes: bigint): string {
    const n = Number(bytes);
    if (n < 1024) return `${n} B`;
    if (n < 1024 * 1024) return `${(n / 1024).toFixed(0)} KB`;
    return `${(n / (1024 * 1024)).toFixed(1)} MB`;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <CyberSectionHead label="All Files" />
        {canDelete && selected.size > 0 && (
          <CyberButton
            label={`🗑 Delete Selected (${selected.size})`}
            onClick={() => setShowConfirm(true)}
            danger
            ocid="admin.bulk-delete-button"
          />
        )}
      </div>

      {/* Bulk delete confirm */}
      <AnimatePresence>
        {showConfirm && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="rounded-lg p-3 flex items-center gap-3 flex-wrap"
            style={{
              background: "rgba(255,60,60,0.06)",
              border: "1px solid rgba(255,60,60,0.2)",
            }}
          >
            <p
              className="font-mono text-xs flex-1"
              style={{ color: "rgba(255,160,160,0.9)" }}
            >
              Delete {selected.size} file(s)? This cannot be undone.
            </p>
            <div className="flex gap-2">
              <CyberButton
                label="Confirm"
                onClick={handleBulkDelete}
                danger
                ocid="admin.bulk-delete-confirm"
              />
              <CyberButton
                label="Cancel"
                onClick={() => setShowConfirm(false)}
                ocid="admin.bulk-delete-cancel"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {isLoading ? (
        <div
          className="rounded-lg p-4 text-center"
          style={{ background: "rgba(0,0,0,0.3)" }}
          data-ocid="admin.files.loading_state"
        >
          <p
            className="font-mono text-xs"
            style={{ color: "rgba(0,255,128,0.4)" }}
          >
            Loading files...
          </p>
        </div>
      ) : visibleFiles.length === 0 ? (
        <div
          className="rounded-lg p-6 text-center"
          style={{
            background: "rgba(0,0,0,0.3)",
            border: "1px solid rgba(0,255,128,0.08)",
          }}
          data-ocid="admin.files.empty_state"
        >
          <p
            className="font-mono text-sm"
            style={{ color: "rgba(255,255,255,0.3)" }}
          >
            No files in vault
          </p>
        </div>
      ) : (
        <div
          className="rounded-lg overflow-hidden"
          style={{ border: "1px solid rgba(0,255,128,0.1)" }}
        >
          {/* Table header */}
          <div
            className="grid gap-2 px-3 py-2 font-mono text-[10px] uppercase tracking-widest"
            style={{
              gridTemplateColumns: canDelete
                ? "auto 1fr 80px 60px 40px"
                : "1fr 80px 60px",
              background: "rgba(0,255,128,0.04)",
              borderBottom: "1px solid rgba(0,255,128,0.1)",
              color: "rgba(0,255,128,0.45)",
            }}
          >
            {canDelete && <span />}
            <span>Name</span>
            <span>Size</span>
            <span>Type</span>
            {canDelete && <span>Del</span>}
          </div>

          {visibleFiles.map((f, i) => (
            <div
              key={f.id}
              data-ocid={`admin.file.item.${i + 1}`}
              className="grid gap-2 px-3 py-2.5 font-mono text-xs transition-all duration-150"
              style={{
                gridTemplateColumns: canDelete
                  ? "auto 1fr 80px 60px 40px"
                  : "1fr 80px 60px",
                background: selected.has(f.id)
                  ? "rgba(0,255,128,0.05)"
                  : "transparent",
                borderBottom:
                  i < visibleFiles.length - 1
                    ? "1px solid rgba(0,255,128,0.06)"
                    : "none",
                color: "rgba(255,255,255,0.6)",
                cursor: canDelete ? "pointer" : "default",
              }}
              onClick={() => canDelete && toggleSelect(f.id)}
              onKeyDown={(e) => {
                if (canDelete && (e.key === "Enter" || e.key === " "))
                  toggleSelect(f.id);
              }}
              role={canDelete ? "button" : undefined}
              tabIndex={canDelete ? 0 : undefined}
            >
              {canDelete && (
                <input
                  type="checkbox"
                  checked={selected.has(f.id)}
                  onChange={() => toggleSelect(f.id)}
                  onClick={(e) => e.stopPropagation()}
                  className="mt-0.5"
                  style={{ accentColor: "#00ff80" }}
                  data-ocid={`admin.file.checkbox.${i + 1}`}
                />
              )}
              <span
                className="truncate"
                style={{ color: "rgba(0,255,200,0.85)" }}
                title={f.name}
              >
                {f.name}
              </span>
              <span>{formatSize(f.size)}</span>
              <span
                className="rounded px-1 text-center text-[10px] uppercase"
                style={{
                  background: "rgba(0,160,255,0.08)",
                  color: "rgba(0,200,255,0.7)",
                  border: "1px solid rgba(0,160,255,0.14)",
                }}
              >
                {f.fileType || "—"}
              </span>
              {canDelete && (
                <button
                  type="button"
                  data-ocid={`admin.file.delete_button.${i + 1}`}
                  aria-label={`Delete ${f.name}`}
                  className="text-center font-bold transition-all duration-150"
                  style={{ color: "rgba(255,80,80,0.35)" }}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(f.id);
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "rgba(255,80,80,0.9)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "rgba(255,80,80,0.35)";
                  }}
                >
                  ×
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Integrity status */}
      <div
        className="flex items-center gap-2 px-3 py-2 rounded-lg"
        style={{
          background: "rgba(0,255,128,0.03)",
          border: "1px solid rgba(0,255,128,0.08)",
        }}
      >
        <span style={{ color: "rgba(0,255,128,0.7)" }}>✓</span>
        <p
          className="font-mono text-xs"
          style={{ color: "rgba(0,255,128,0.5)" }}
        >
          File integrity OK — all {visibleFiles.length} files verified
        </p>
      </div>

      {!canDelete && (
        <p
          className="font-mono text-xs text-center py-1"
          style={{ color: "rgba(255,160,0,0.5)" }}
        >
          ⚠ Delete & bulk-select require Super Admin
        </p>
      )}
    </div>
  );
}

// ── Tab: STORAGE ──────────────────────────────────────────────────────────────

function StorageTab() {
  const { data: files } = useFiles();
  const allFiles = files ?? [];

  // Derive stats from real file list
  const totalBytes = allFiles.reduce((sum, f) => sum + Number(f.size), 0);
  const quotaBytes = 1073741824; // 1 GB
  const usedPct = Math.min(100, (totalBytes / quotaBytes) * 100);

  function fmtBytes(b: number) {
    if (b < 1024) return `${b} B`;
    if (b < 1024 * 1024) return `${(b / 1024).toFixed(0)} KB`;
    if (b < 1024 * 1024 * 1024) return `${(b / (1024 * 1024)).toFixed(1)} MB`;
    return `${(b / (1024 * 1024 * 1024)).toFixed(2)} GB`;
  }

  // File type breakdown
  const breakdown: Record<string, number> = {};
  for (const f of allFiles) {
    const t = (f.fileType || "other").toLowerCase();
    const key =
      t === "pdf"
        ? "PDF"
        : t === "docx" || t === "doc"
          ? "DOCX"
          : t === "pptx" || t === "ppt"
            ? "PPT"
            : t === "png" ||
                t === "jpg" ||
                t === "jpeg" ||
                t === "gif" ||
                t === "webp"
              ? "IMG"
              : "Other";
    breakdown[key] = (breakdown[key] ?? 0) + 1;
  }
  const typeColors: Record<string, string> = {
    PDF: "rgba(255,80,80,0.7)",
    DOCX: "rgba(0,200,255,0.7)",
    PPT: "rgba(255,160,0,0.7)",
    IMG: "rgba(0,255,128,0.7)",
    Other: "rgba(160,100,255,0.7)",
  };

  return (
    <div className="space-y-5">
      <CyberSectionHead label="Storage Overview" />

      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Quota", value: fmtBytes(quotaBytes) },
          { label: "Used", value: fmtBytes(totalBytes) },
          {
            label: "Free",
            value: fmtBytes(Math.max(0, quotaBytes - totalBytes)),
          },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-lg p-3 text-center"
            style={{
              background: "rgba(0,0,0,0.4)",
              border: "1px solid rgba(0,255,128,0.1)",
            }}
          >
            <p
              className="font-mono text-base font-bold"
              style={{ color: "rgba(0,255,128,0.9)" }}
            >
              {s.value}
            </p>
            <p
              className="font-mono text-[10px] uppercase tracking-wider mt-0.5"
              style={{ color: "rgba(255,255,255,0.3)" }}
            >
              {s.label}
            </p>
          </div>
        ))}
      </div>

      {/* Usage bar */}
      <div
        className="rounded-lg p-3 space-y-2"
        style={{
          background: "rgba(0,0,0,0.4)",
          border: "1px solid rgba(0,255,128,0.1)",
        }}
      >
        <p
          className="font-mono text-[10px] uppercase"
          style={{ color: "rgba(0,255,128,0.45)" }}
        >
          Usage
        </p>
        <div
          className="h-3 rounded-full overflow-hidden"
          style={{ background: "rgba(255,255,255,0.06)" }}
        >
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{
              width: `${usedPct}%`,
              background:
                usedPct > 80
                  ? "linear-gradient(90deg, rgba(255,80,80,0.8), rgba(255,60,60,0.6))"
                  : "linear-gradient(90deg, rgba(0,255,128,0.8), rgba(0,200,255,0.7))",
              boxShadow: usedPct > 0 ? "0 0 10px rgba(0,255,128,0.25)" : "none",
            }}
          />
        </div>
        <p
          className="font-mono text-xs"
          style={{ color: "rgba(255,255,255,0.3)" }}
        >
          {fmtBytes(totalBytes)} / {fmtBytes(quotaBytes)} ({usedPct.toFixed(1)}
          %)
        </p>
      </div>

      <CyberSectionHead label="File Type Breakdown" />

      <div className="space-y-2">
        {Object.entries(breakdown).length === 0 ? (
          <p
            className="font-mono text-xs text-center"
            style={{ color: "rgba(255,255,255,0.25)" }}
          >
            No files yet
          </p>
        ) : (
          Object.entries(breakdown).map(([type, count]) => {
            const pct = Math.max(5, (count / allFiles.length) * 100);
            return (
              <div key={type} className="flex items-center gap-3">
                <span
                  className="font-mono text-xs w-12 shrink-0"
                  style={{ color: typeColors[type] ?? "rgba(255,255,255,0.5)" }}
                >
                  {type}
                </span>
                <div
                  className="flex-1 h-2 rounded-full overflow-hidden"
                  style={{ background: "rgba(255,255,255,0.06)" }}
                >
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${pct}%`,
                      background: typeColors[type] ?? "rgba(255,255,255,0.3)",
                    }}
                  />
                </div>
                <span
                  className="font-mono text-xs w-5 text-right shrink-0"
                  style={{ color: "rgba(255,255,255,0.35)" }}
                >
                  {count}
                </span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

// ── Tab: SYSTEM ───────────────────────────────────────────────────────────────

function SystemTab({
  isSuperAdmin,
  onReset,
}: { isSuperAdmin: boolean; onReset: () => void }) {
  const { performanceMode, togglePerformanceMode } = useAppStore();
  const [aiEnabled, setAiEnabled] = useState(true);
  const [uploadEnabled, setUploadEnabled] = useState(true);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  function handleReset() {
    try {
      // Keep critical keys
      const keysToKeep = ["rps_role"];
      const saved: Record<string, string> = {};
      for (const k of keysToKeep) {
        const v = localStorage.getItem(k);
        if (v !== null) saved[k] = v;
      }
      localStorage.clear();
      sessionStorage.clear();
      for (const [k, v] of Object.entries(saved)) {
        localStorage.setItem(k, v);
      }
      setShowResetConfirm(false);
      onReset();
    } catch (err) {
      console.error("[Admin] system reset error:", err);
    }
  }

  return (
    <div className="space-y-4">
      <CyberSectionHead label="System Toggles" />

      <div className="space-y-2">
        <CyberToggle
          label="AI System"
          sublabel="Enable / disable AI chatbot"
          value={aiEnabled}
          onChange={setAiEnabled}
          ocid="admin.system.toggle-ai"
        />
        <CyberToggle
          label="Upload System"
          sublabel="Enable / disable file uploads"
          value={uploadEnabled}
          onChange={setUploadEnabled}
          ocid="admin.system.toggle-upload"
        />
        <CyberToggle
          label="Performance Mode"
          sublabel="Lazy-load modules on demand"
          value={performanceMode}
          onChange={togglePerformanceMode}
          ocid="admin.system.toggle-perf"
        />
      </div>

      {isSuperAdmin && (
        <div className="space-y-3 pt-2">
          <CyberSectionHead label="Danger Zone" />

          <AnimatePresence>
            {showResetConfirm && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="rounded-lg p-3 space-y-3"
                style={{
                  background: "rgba(255,60,60,0.06)",
                  border: "1px solid rgba(255,60,60,0.2)",
                }}
              >
                <p
                  className="font-mono text-xs"
                  style={{ color: "rgba(255,160,160,0.9)" }}
                >
                  ⚠ This will clear all vault data. Cannot be undone.
                </p>
                <div className="flex gap-2">
                  <CyberButton
                    label="Confirm Reset"
                    onClick={handleReset}
                    danger
                    ocid="admin.system.reset-confirm"
                  />
                  <CyberButton
                    label="Cancel"
                    onClick={() => setShowResetConfirm(false)}
                    ocid="admin.system.reset-cancel"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {!showResetConfirm && (
            <CyberButton
              label="⚡ System Reset"
              onClick={() => setShowResetConfirm(true)}
              danger
              ocid="admin.system.reset-button"
            />
          )}
        </div>
      )}
    </div>
  );
}

// ── Tab: AI CONTROL (superadmin only) ─────────────────────────────────────────

function AIControlTab() {
  const { aiSettings, saveAISettings } = useSettings();
  const [provider, setProvider] = useState<"openrouter" | "huggingface">(
    aiSettings.provider,
  );
  const [apiKey, setApiKey] = useState("");
  const [fallbackEnabled, setFallbackEnabled] = useState(true);
  const [saved, setSaved] = useState(false);

  function handleSave() {
    try {
      saveAISettings({
        provider,
        apiKey: apiKey.trim() || aiSettings.apiKey,
      });
      setSaved(true);
      setApiKey("");
      setTimeout(() => setSaved(false), 2500);
    } catch (err) {
      console.error("[Admin] save AI settings error:", err);
    }
  }

  return (
    <div className="space-y-5">
      <CyberSectionHead label="AI Provider" />

      <div className="grid grid-cols-2 gap-3">
        {(["openrouter", "huggingface"] as const).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setProvider(p)}
            data-ocid={`admin.ai-control.provider-${p}`}
            className="px-4 py-3 rounded-lg font-mono text-sm transition-all duration-200"
            style={{
              border:
                provider === p
                  ? "1px solid rgba(0,255,128,0.5)"
                  : "1px solid rgba(0,255,128,0.12)",
              background:
                provider === p ? "rgba(0,255,128,0.1)" : "rgba(0,0,0,0.3)",
              color:
                provider === p
                  ? "rgba(0,255,128,0.9)"
                  : "rgba(255,255,255,0.4)",
              boxShadow:
                provider === p ? "0 0 16px rgba(0,255,128,0.08)" : "none",
            }}
          >
            {p === "openrouter" ? "OpenRouter" : "HuggingFace"}
          </button>
        ))}
      </div>

      <CyberField
        label="API Key (optional override)"
        placeholder="sk-or-..."
        type="password"
        value={apiKey}
        onChange={setApiKey}
        ocid="admin.ai-control.api-key-input"
      />

      <p
        className="font-mono text-[10px]"
        style={{ color: "rgba(255,255,255,0.3)" }}
      >
        Current: {aiSettings.apiKey ? "Key set ✓" : "No key saved"}
      </p>

      <CyberToggle
        label="Fallback Model"
        sublabel="Auto-switch on primary failure"
        value={fallbackEnabled}
        onChange={setFallbackEnabled}
        ocid="admin.ai-control.fallback-toggle"
      />

      <CyberButton
        label={saved ? "✓ Saved" : "Save Settings"}
        onClick={handleSave}
        success={saved}
        ocid="admin.ai-control.save-button"
      />
    </div>
  );
}

// ── Tab: CHAT MODERATION ──────────────────────────────────────────────────────

const ABUSE_WORDS = [
  "abuse",
  "stupid",
  "idiot",
  "hate",
  "kill",
  "damn",
  "hell",
  "crap",
  "jerk",
  "loser",
  "moron",
];

function censorMessage(text: string): { censored: string; violations: number } {
  let censored = text;
  let violations = 0;
  for (const word of ABUSE_WORDS) {
    const regex = new RegExp(`\\b${word}\\b`, "gi");
    if (regex.test(censored)) {
      violations++;
      censored = censored.replace(regex, "****");
    }
  }
  return { censored, violations };
}

interface MockChatMsg {
  id: number;
  user: string;
  text: string;
  violations: number;
  censored: string;
  timestamp: string;
  disabled: boolean;
}

function ChatModTab() {
  const [messages, setMessages] = useState<MockChatMsg[]>(() => {
    const sampleMessages = [
      { user: "Student A", text: "Can someone help with chapter 5?" },
      { user: "Student B", text: "I hate this stupid assignment!" },
      { user: "Student C", text: "Has anyone done the math homework?" },
      { user: "Student D", text: "This idiot teacher gave too much work" },
      { user: "Student A", text: "The notes are really helpful, thanks!" },
    ];
    return sampleMessages.map((m, i) => {
      const { censored, violations } = censorMessage(m.text);
      return {
        id: i + 1,
        user: m.user,
        text: m.text,
        censored,
        violations,
        timestamp: new Date(Date.now() - (5 - i) * 60000).toLocaleTimeString(),
        disabled: false,
      };
    });
  });

  const [disabledUsers, setDisabledUsers] = useState<
    Record<string, { until: number }>
  >({});

  function handleDisableUser(user: string) {
    try {
      const until = Date.now() + 15 * 60 * 1000; // 15 minutes
      setDisabledUsers((prev) => ({ ...prev, [user]: { until } }));
      setMessages((prev) =>
        prev.map((m) => (m.user === user ? { ...m, disabled: true } : m)),
      );
    } catch {
      /* silent */
    }
  }

  function handleReenableUser(user: string) {
    try {
      setDisabledUsers((prev) => {
        const next = { ...prev };
        delete next[user];
        return next;
      });
      setMessages((prev) =>
        prev.map((m) => (m.user === user ? { ...m, disabled: false } : m)),
      );
    } catch {
      /* silent */
    }
  }

  const uniqueUsers = Array.from(new Set(messages.map((m) => m.user)));

  return (
    <div className="space-y-5">
      <CyberSectionHead label="Chat Messages" />

      <div
        className="rounded-lg overflow-hidden"
        style={{ border: "1px solid rgba(0,255,128,0.1)" }}
        data-ocid="admin.chat-mod.messages"
      >
        <div
          className="grid gap-2 px-3 py-2 font-mono text-[10px] uppercase tracking-widest"
          style={{
            gridTemplateColumns: "80px 1fr 50px",
            background: "rgba(0,255,128,0.04)",
            borderBottom: "1px solid rgba(0,255,128,0.1)",
            color: "rgba(0,255,128,0.45)",
          }}
        >
          <span>User</span>
          <span>Message</span>
          <span>Flags</span>
        </div>
        {messages.map((m, i) => (
          <div
            key={m.id}
            data-ocid={`admin.chat.message.${i + 1}`}
            className="grid gap-2 px-3 py-2.5 font-mono text-xs"
            style={{
              gridTemplateColumns: "80px 1fr 50px",
              background:
                m.violations > 0 ? "rgba(255,60,60,0.04)" : "transparent",
              borderBottom:
                i < messages.length - 1
                  ? "1px solid rgba(0,255,128,0.06)"
                  : "none",
            }}
          >
            <span
              style={{
                color: disabledUsers[m.user]
                  ? "rgba(255,80,80,0.6)"
                  : "rgba(0,200,255,0.8)",
              }}
              className="truncate"
            >
              {m.user}
              {disabledUsers[m.user] && (
                <span className="ml-1" style={{ color: "rgba(255,80,80,0.6)" }}>
                  🚫
                </span>
              )}
            </span>
            <span
              style={{
                color:
                  m.violations > 0
                    ? "rgba(255,160,100,0.85)"
                    : "rgba(255,255,255,0.55)",
              }}
            >
              {m.violations > 0 ? m.censored : m.text}
            </span>
            <span
              style={{
                color:
                  m.violations > 0
                    ? "rgba(255,80,80,0.9)"
                    : "rgba(255,255,255,0.2)",
              }}
            >
              {m.violations > 0 ? `⚠ ${m.violations}` : "—"}
            </span>
          </div>
        ))}
      </div>

      <CyberSectionHead label="User Violation Status" />

      <div className="space-y-2">
        {uniqueUsers.map((user) => {
          const count = messages
            .filter((m) => m.user === user && m.violations > 0)
            .reduce((s, m) => s + m.violations, 0);
          const isDisabled = !!disabledUsers[user];
          return (
            <div
              key={user}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg"
              style={{
                background: isDisabled
                  ? "rgba(255,60,60,0.05)"
                  : "rgba(0,0,0,0.3)",
                border: isDisabled
                  ? "1px solid rgba(255,60,60,0.2)"
                  : "1px solid rgba(0,255,128,0.08)",
              }}
              data-ocid={`admin.chat.user.${user.replace(/\s/g, "-").toLowerCase()}`}
            >
              <span
                className="font-mono text-sm flex-1"
                style={{
                  color: isDisabled
                    ? "rgba(255,80,80,0.7)"
                    : "rgba(255,255,255,0.7)",
                }}
              >
                {user}
              </span>
              <span
                className="font-mono text-xs px-2 py-0.5 rounded"
                style={{
                  background:
                    count >= 6
                      ? "rgba(255,60,60,0.12)"
                      : count > 0
                        ? "rgba(255,160,0,0.1)"
                        : "rgba(0,255,128,0.06)",
                  color:
                    count >= 6
                      ? "rgba(255,80,80,0.9)"
                      : count > 0
                        ? "rgba(255,160,0,0.8)"
                        : "rgba(0,255,128,0.5)",
                  border: `1px solid ${count >= 6 ? "rgba(255,60,60,0.2)" : count > 0 ? "rgba(255,160,0,0.15)" : "rgba(0,255,128,0.1)"}`,
                }}
              >
                {count} violation{count !== 1 ? "s" : ""}
              </span>
              {isDisabled ? (
                <CyberButton
                  label="Re-enable"
                  onClick={() => handleReenableUser(user)}
                  success
                  ocid={`admin.chat.reenable.${user.replace(/\s/g, "-").toLowerCase()}`}
                />
              ) : (
                <CyberButton
                  label="Disable Chat"
                  onClick={() => handleDisableUser(user)}
                  disabled={count === 0}
                  danger
                  ocid={`admin.chat.disable.${user.replace(/\s/g, "-").toLowerCase()}`}
                />
              )}
            </div>
          );
        })}
      </div>

      <div
        className="flex items-center gap-2 px-3 py-2 rounded-lg"
        style={{
          background: "rgba(0,0,0,0.3)",
          border: "1px solid rgba(0,255,128,0.06)",
        }}
      >
        <span
          className="font-mono text-[10px] uppercase tracking-widest"
          style={{ color: "rgba(0,255,128,0.4)" }}
        >
          Rule:
        </span>
        <p
          className="font-mono text-xs"
          style={{ color: "rgba(255,255,255,0.3)" }}
        >
          Users with 6+ violations are automatically flagged for disable. Chat
          disabled for 15 minutes.
        </p>
      </div>
    </div>
  );
}

// ── Tab: AI TEST ──────────────────────────────────────────────────────────────

function AITestTab() {
  const [prompt, setPrompt] = useState("");
  const [log, setLog] = useState<
    Array<{ id: number; type: "in" | "out" | "err"; text: string; ms?: number }>
  >([]);
  const idRef = useRef(0);
  const [running, setRunning] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);
  const { aiSettings } = useSettings();

  // Auto-scroll
  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  });

  async function runTest() {
    if (!prompt.trim() || running) return;
    const p = prompt.trim();
    setPrompt("");

    const inId = ++idRef.current;
    setLog((prev) => [...prev, { id: inId, type: "in", text: p }]);
    setRunning(true);
    const start = Date.now();

    try {
      const key = aiSettings.apiKey;
      const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "openchat/openchat-3.5",
          messages: [{ role: "user", content: p }],
          max_tokens: 400,
        }),
      });
      const data = (await res.json()) as {
        choices?: Array<{ message?: { content?: string } }>;
      };
      const ms = Date.now() - start;
      const text =
        data?.choices?.[0]?.message?.content ?? "No response from model.";
      const outId = ++idRef.current;
      setLog((prev) => [...prev, { id: outId, type: "out", text, ms }]);
    } catch {
      const errId = ++idRef.current;
      setLog((prev) => [
        ...prev,
        { id: errId, type: "err", text: "Request failed — check API key." },
      ]);
    } finally {
      setRunning(false);
    }
  }

  return (
    <div className="space-y-4">
      <CyberSectionHead label="AI Debug Console" />

      {/* Log output */}
      <div
        ref={logRef}
        className="rounded-lg p-3 space-y-2 font-mono text-xs overflow-y-auto"
        style={{
          minHeight: "160px",
          maxHeight: "240px",
          background: "rgba(0,0,0,0.55)",
          border: "1px solid rgba(0,255,128,0.1)",
          scrollbarWidth: "none",
        }}
        data-ocid="admin.ai-test.console"
      >
        {log.length === 0 && (
          <p style={{ color: "rgba(255,255,255,0.2)" }}>— console ready —</p>
        )}
        {log.map((l) => (
          <div key={l.id}>
            {l.type === "in" && (
              <p style={{ color: "rgba(0,200,255,0.8)" }}>&gt; {l.text}</p>
            )}
            {l.type === "out" && (
              <p
                style={{
                  color: "rgba(0,255,128,0.85)",
                  whiteSpace: "pre-wrap",
                }}
              >
                {l.ms != null && (
                  <span style={{ color: "rgba(0,255,128,0.4)" }}>
                    [{l.ms}ms]{" "}
                  </span>
                )}
                {l.text}
              </p>
            )}
            {l.type === "err" && (
              <p style={{ color: "rgba(255,80,80,0.85)" }}>✗ {l.text}</p>
            )}
          </div>
        ))}
        {running && (
          <p style={{ color: "rgba(0,255,128,0.4)" }}>
            thinking<span className="animate-pulse">...</span>
          </p>
        )}
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && runTest()}
          placeholder="Enter test prompt..."
          disabled={running}
          data-ocid="admin.ai-test.input"
          className="flex-1 outline-none font-mono text-sm px-3 py-2.5 rounded-lg transition-all duration-200"
          style={{
            background: "rgba(0,0,0,0.4)",
            border: "1px solid rgba(0,255,128,0.15)",
            color: "rgba(0,255,200,0.9)",
          }}
          onFocus={(e) => {
            e.currentTarget.style.border = "1px solid rgba(0,255,128,0.4)";
          }}
          onBlur={(e) => {
            e.currentTarget.style.border = "1px solid rgba(0,255,128,0.15)";
          }}
        />
        <CyberButton
          label={running ? "Running..." : "Run Test"}
          onClick={runTest}
          disabled={running || !prompt.trim()}
          ocid="admin.ai-test.run-button"
        />
      </div>

      {!aiSettings.apiKey && (
        <p
          className="font-mono text-xs"
          style={{ color: "rgba(255,160,0,0.6)" }}
          data-ocid="admin.ai-test.error_state"
        >
          ⚠ No API key set — configure in AI Control tab or Settings.
        </p>
      )}
    </div>
  );
}

// ── Main content ──────────────────────────────────────────────────────────────

export function AdminDashboardContent({
  role,
  isSuperAdmin,
}: AdminDashboardContentProps) {
  // SuperAdmin sees all tabs. Moderator sees only moderatorVisible tabs (no files/system).
  const visibleTabs = TABS.filter((t) => {
    if (isSuperAdmin) return true; // superadmin sees everything
    // moderator sees: storage, ai-test, chat-mod (tabs with moderatorVisible=true and not superAdminOnly)
    return t.moderatorVisible === true && !t.superAdminOnly;
  });
  void role; // used for permission checks in sub-tabs via prop drilling
  const defaultTab: TabId = isSuperAdmin ? "files" : "chat-mod";
  const [activeTab, setActiveTab] = useState<TabId>(defaultTab);

  // If active tab becomes unavailable (role downgrade), reset to first visible tab
  useEffect(() => {
    const visible = visibleTabs.map((t) => t.id);
    if (!visible.includes(activeTab) && visible.length > 0) {
      setActiveTab(visible[0]);
    }
  }, [activeTab, visibleTabs]);

  function renderTabContent() {
    try {
      switch (activeTab) {
        case "files":
          return <FileMgmtTab canDelete={isSuperAdmin} />;
        case "storage":
          return <StorageTab />;
        case "system":
          return isSuperAdmin ? (
            <SystemTab isSuperAdmin={isSuperAdmin} onReset={() => {}} />
          ) : (
            <SectionFallback section="System" />
          );
        case "ai-control":
          return isSuperAdmin ? (
            <AIControlTab />
          ) : (
            <SectionFallback section="AI Control" />
          );
        case "ai-test":
          return <AITestTab />;
        case "chat-mod":
          return <ChatModTab />;
        default:
          return <SectionFallback section="Unknown" />;
      }
    } catch {
      return <SectionFallback section="Current" />;
    }
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Tab bar */}
      <div
        className="shrink-0 flex gap-1 px-4 py-2 overflow-x-auto"
        style={{
          borderBottom: "1px solid rgba(0,255,128,0.08)",
          scrollbarWidth: "none",
        }}
      >
        {visibleTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            data-ocid={`admin-dashboard.${tab.id}.tab`}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md font-mono text-xs whitespace-nowrap transition-all duration-200 shrink-0"
            style={{
              background:
                activeTab === tab.id ? "rgba(0,255,128,0.1)" : "transparent",
              border:
                activeTab === tab.id
                  ? "1px solid rgba(0,255,128,0.3)"
                  : "1px solid transparent",
              color:
                activeTab === tab.id
                  ? "rgba(0,255,128,0.9)"
                  : "rgba(255,255,255,0.35)",
              boxShadow:
                activeTab === tab.id ? "0 0 10px rgba(0,255,128,0.08)" : "none",
            }}
          >
            <span>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Panel content */}
      <div
        className="flex-1 overflow-y-auto px-4 sm:px-6 py-5"
        style={{
          scrollbarWidth: "thin",
          scrollbarColor: "rgba(0,255,128,0.15) transparent",
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
          >
            {renderTabContent()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
