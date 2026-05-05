// ─── Cache Manager Panel ─────────────────────────────────────────────────────
// Shows cache stats and provides clear / toggle controls.
// Wrapped in SectionErrorBoundary so any failure stays isolated.

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Database, RefreshCw, Trash2 } from "lucide-react";
import { useState } from "react";
import { useCacheManager } from "../hooks/useCacheManager";
import { SectionErrorBoundary } from "./SectionErrorBoundary";

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function formatAge(ageMs: number | null): string {
  if (ageMs === null) return "Unknown";
  if (ageMs < 60_000) return "< 1 min ago";
  if (ageMs < 3_600_000) return `${Math.floor(ageMs / 60_000)} min ago`;
  if (ageMs < 86_400_000) return `${Math.floor(ageMs / 3_600_000)}h ago`;
  return `${Math.floor(ageMs / 86_400_000)}d ago`;
}

function CacheManagerPanelInner() {
  const {
    cacheStats,
    clearCache,
    toggleCaching,
    isCachingEnabled,
    lastClearTime,
    refresh,
  } = useCacheManager();
  const [showConfirm, setShowConfirm] = useState(false);

  const handleClearConfirm = () => {
    clearCache();
    setShowConfirm(false);
  };

  return (
    <div className="space-y-4" data-ocid="cache_manager.panel">
      {/* Stats row */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-lg border bg-card p-3 space-y-1">
          <p className="text-xs text-muted-foreground">Cached Items</p>
          <p
            className="text-2xl font-bold text-foreground font-mono"
            data-ocid="cache_manager.item_count"
          >
            {cacheStats.itemCount}
          </p>
        </div>
        <div className="rounded-lg border bg-card p-3 space-y-1">
          <p className="text-xs text-muted-foreground">Est. Size</p>
          <p
            className="text-2xl font-bold text-foreground font-mono"
            data-ocid="cache_manager.size"
          >
            {formatBytes(cacheStats.estimatedBytes)}
          </p>
        </div>
      </div>

      {/* Last clear time */}
      {lastClearTime && (
        <p
          className="text-xs text-muted-foreground"
          data-ocid="cache_manager.last_clear"
        >
          Last cleared: {new Date(lastClearTime).toLocaleString()}
        </p>
      )}

      {/* Category ages */}
      <div className="space-y-1.5">
        <p className="text-xs font-medium text-foreground/70 uppercase tracking-wider">
          Cache Age by Category
        </p>
        {cacheStats.categories.map((cat) => (
          <div
            key={cat.label}
            className="flex items-center justify-between text-sm px-2 py-1.5 rounded-md bg-muted/40"
          >
            <span className="text-foreground/80">{cat.label}</span>
            <Badge
              variant="outline"
              className="text-xs font-mono"
              data-ocid={`cache_manager.category_age.${cat.label.replace(/\s+/g, "_").toLowerCase()}`}
            >
              {formatAge(cat.ageMs)}
            </Badge>
          </div>
        ))}
      </div>

      {/* Toggle caching */}
      <div className="flex items-center justify-between py-2 border-t border-border/50">
        <div>
          <p className="text-sm font-medium">Enable Caching</p>
          <p className="text-xs text-muted-foreground">
            Cache recent data for offline access
          </p>
        </div>
        <Switch
          checked={isCachingEnabled}
          onCheckedChange={toggleCaching}
          data-ocid="cache_manager.caching_toggle"
        />
      </div>

      {/* Actions */}
      <div className="flex gap-2 flex-wrap">
        <Button
          size="sm"
          variant="outline"
          onClick={refresh}
          className="text-xs"
          data-ocid="cache_manager.refresh_button"
        >
          <RefreshCw className="w-3 h-3 mr-1" />
          Refresh Stats
        </Button>
        <Button
          size="sm"
          variant="destructive"
          onClick={() => setShowConfirm(true)}
          className="text-xs"
          data-ocid="cache_manager.clear_button"
        >
          <Trash2 className="w-3 h-3 mr-1" />
          Clear Cache
        </Button>
      </div>

      {/* Confirm clear dialog */}
      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent data-ocid="cache_manager.confirm_dialog">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Database className="w-4 h-4" />
              Clear Cache?
            </DialogTitle>
            <DialogDescription>
              This will remove {cacheStats.itemCount} cached item
              {cacheStats.itemCount !== 1 ? "s" : ""} (
              {formatBytes(cacheStats.estimatedBytes)}). Your profile, settings,
              and fingerprints will NOT be affected.
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-2 justify-end pt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowConfirm(false)}
              data-ocid="cache_manager.confirm_cancel_button"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={handleClearConfirm}
              data-ocid="cache_manager.confirm_clear_button"
            >
              <Trash2 className="w-3 h-3 mr-1" />
              Clear
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export function CacheManagerPanel() {
  return (
    <SectionErrorBoundary>
      <CacheManagerPanelInner />
    </SectionErrorBoundary>
  );
}
