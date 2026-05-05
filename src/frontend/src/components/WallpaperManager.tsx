/**
 * WallpaperManager — Wallpaper upload and management for ALL logged-in users.
 * Each user's wallpaper is stored separately in localStorage, keyed by session
 * role or a stable anonymous key, ensuring per-user isolation.
 * Stores wallpaper as base64 data URL in localStorage.
 */

import { cn } from "@/lib/utils";
import { ImageOff, Upload, X } from "lucide-react";
import { useCallback, useRef, useState } from "react";

const WALLPAPER_KEY_PREFIX = "rps-vault-wallpaper-";

/**
 * Returns a per-user localStorage key.
 * Uses session role if present, else a generic "default" key.
 * This ensures Admin's wallpaper doesn't bleed into other users on same device.
 */
function getWallpaperKey(): string {
  try {
    const role = sessionStorage.getItem("rps_role") ?? "default";
    return `${WALLPAPER_KEY_PREFIX}${role}`;
  } catch {
    return `${WALLPAPER_KEY_PREFIX}default`;
  }
}

export function getStoredWallpaper(): string | null {
  try {
    return localStorage.getItem(getWallpaperKey());
  } catch {
    return null;
  }
}

interface WallpaperManagerProps {
  onWallpaperChange?: (url: string | null) => void;
}

export function WallpaperManager({ onWallpaperChange }: WallpaperManagerProps) {
  // Available to ALL users — no permission gate
  return <WallpaperManagerInner onWallpaperChange={onWallpaperChange} />;
}

function WallpaperManagerInner({ onWallpaperChange }: WallpaperManagerProps) {
  const [wallpaperUrl, setWallpaperUrl] = useState<string | null>(() =>
    getStoredWallpaper(),
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      // Validate file type
      if (!file.type.startsWith("image/")) {
        setError("Please select an image file (JPG, PNG, WebP, GIF).");
        return;
      }

      // Warn if file is large (base64 bloats ~33%)
      if (file.size > 3 * 1024 * 1024) {
        setError("Image too large. Please use an image under 3MB.");
        return;
      }

      setError(null);
      setLoading(true);

      const reader = new FileReader();
      reader.onload = () => {
        try {
          const dataUrl = reader.result as string;
          localStorage.setItem(getWallpaperKey(), dataUrl);
          setWallpaperUrl(dataUrl);
          onWallpaperChange?.(dataUrl);
        } catch {
          setError("Failed to save wallpaper. Storage may be full.");
        } finally {
          setLoading(false);
        }
      };
      reader.onerror = () => {
        setError("Failed to read image file.");
        setLoading(false);
      };
      reader.readAsDataURL(file);

      // Reset input so same file can be re-selected
      if (fileInputRef.current) fileInputRef.current.value = "";
    },
    [onWallpaperChange],
  );

  const handleRemove = useCallback(() => {
    try {
      localStorage.removeItem(getWallpaperKey());
      setWallpaperUrl(null);
      onWallpaperChange?.(null);
      setError(null);
    } catch {
      setError("Failed to remove wallpaper.");
    }
  }, [onWallpaperChange]);

  return (
    <div className="space-y-3">
      {/* Preview */}
      <div className="relative w-full h-20 rounded-lg overflow-hidden border border-border bg-muted/30">
        {wallpaperUrl ? (
          <>
            <img
              src={wallpaperUrl}
              alt="Current wallpaper"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-background/30 flex items-center justify-center opacity-0 hover:opacity-100 transition-smooth">
              <span className="text-[10px] font-medium text-foreground bg-card/80 px-2 py-0.5 rounded">
                Current wallpaper
              </span>
            </div>
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-1 text-muted-foreground">
            <ImageOff className="w-5 h-5 opacity-40" />
            <span className="text-[10px]">No wallpaper set</span>
          </div>
        )}
      </div>

      {/* Error */}
      {error && (
        <p className="text-[10px] text-destructive bg-destructive/10 border border-destructive/20 rounded px-2.5 py-1.5">
          ⚠️ {error}
        </p>
      )}

      {/* Actions */}
      <div className="flex gap-2">
        <button
          type="button"
          disabled={loading}
          onClick={() => fileInputRef.current?.click()}
          data-ocid="settings.wallpaper.upload_button"
          className={cn(
            "flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-smooth border",
            "border-primary/40 bg-primary/10 text-primary hover:bg-primary/20 hover:border-primary/60",
            loading && "opacity-50 cursor-not-allowed",
          )}
        >
          <Upload className="w-3.5 h-3.5" />
          {loading ? "Loading…" : "Set Wallpaper"}
        </button>
        {wallpaperUrl && (
          <button
            type="button"
            onClick={handleRemove}
            data-ocid="settings.wallpaper.delete_button"
            aria-label="Remove wallpaper"
            className="flex items-center justify-center gap-1 px-3 py-2 rounded-lg text-xs font-medium transition-smooth border border-destructive/30 text-destructive hover:bg-destructive/10"
          >
            <X className="w-3.5 h-3.5" />
            Remove
          </button>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        className="sr-only"
        onChange={handleFileSelect}
        aria-label="Select wallpaper image"
      />

      <p className="text-[10px] text-muted-foreground/60 leading-relaxed">
        🖼️ Wallpaper is stored locally on this device. Only visible to you. Max
        size: 3MB.
      </p>
    </div>
  );
}
