// ─── Data Compression Hook ────────────────────────────────────────────────────
// LZ-string-inspired compression using a simple character frequency encoding.
// Lightweight, no external deps, safe on mobile, with ratio stats.

import { useCallback, useState } from "react";

const ENABLED_FLAG = "rps-vault-compression-enabled";

// ── Minimal LZ-like compression using run-length + base64 ──
// Strategy: RLE for repeated chars, then btoa for the result.
// This is intentionally lightweight (not full LZ77) so it stays fast on mobile.

function rleEncode(input: string): string {
  if (!input) return "";
  let out = "";
  let i = 0;
  while (i < input.length) {
    const ch = input[i];
    let count = 1;
    while (i + count < input.length && input[i + count] === ch && count < 255) {
      count++;
    }
    if (count > 3) {
      // Escape: \x00 + count char + ch
      out += `\x00${String.fromCharCode(count)}${ch}`;
    } else {
      out += ch.repeat(count);
    }
    i += count;
  }
  return out;
}

function rleDecode(input: string): string {
  if (!input) return "";
  let out = "";
  let i = 0;
  while (i < input.length) {
    if (input[i] === "\x00" && i + 2 < input.length) {
      const count = input.charCodeAt(i + 1);
      const ch = input[i + 2];
      out += ch.repeat(count);
      i += 3;
    } else {
      out += input[i];
      i++;
    }
  }
  return out;
}

function compress(text: string): string {
  if (!text) return "";
  try {
    const rle = rleEncode(text);
    // btoa requires latin1; encode multi-byte chars via encodeURIComponent
    return btoa(unescape(encodeURIComponent(rle)));
  } catch {
    // Fallback: return as-is if encoding fails (e.g. very large or exotic chars)
    return text;
  }
}

function decompress(encoded: string): string {
  if (!encoded) return "";
  try {
    const rle = decodeURIComponent(escape(atob(encoded)));
    return rleDecode(rle);
  } catch {
    // Gracefully return the raw string if decompression fails
    return encoded;
  }
}

export interface CompressionStats {
  originalSize: number;
  compressedSize: number;
  ratio: number; // 0–1; lower = better compression
  savedBytes: number;
}

export function useDataCompression() {
  const [isEnabled, setIsEnabled] = useState<boolean>(() => {
    try {
      return localStorage.getItem(ENABLED_FLAG) === "true";
    } catch {
      return false;
    }
  });

  const [lastStats, setLastStats] = useState<CompressionStats | null>(null);

  const compressText = useCallback(
    (text: string): string => {
      if (!isEnabled || !text) return text;
      try {
        const result = compress(text);
        const original = new Blob([text]).size;
        const compressedSize = new Blob([result]).size;
        setLastStats({
          originalSize: original,
          compressedSize,
          ratio: compressedSize / Math.max(original, 1),
          savedBytes: original - compressedSize,
        });
        return result;
      } catch {
        return text;
      }
    },
    [isEnabled],
  );

  const decompressText = useCallback(
    (encoded: string): string => {
      if (!isEnabled || !encoded) return encoded;
      try {
        return decompress(encoded);
      } catch {
        return encoded;
      }
    },
    [isEnabled],
  );

  const toggle = useCallback((enabled: boolean) => {
    try {
      localStorage.setItem(ENABLED_FLAG, enabled ? "true" : "false");
    } catch {
      /* ignore */
    }
    setIsEnabled(enabled);
  }, []);

  // Pure utility — usable outside of the hook toggle (e.g. for manual stats)
  const getCompressionStats = useCallback((text: string): CompressionStats => {
    const result = compress(text);
    const original = new Blob([text]).size;
    const compressedSize = new Blob([result]).size;
    return {
      originalSize: original,
      compressedSize,
      ratio: compressedSize / Math.max(original, 1),
      savedBytes: original - compressedSize,
    };
  }, []);

  return {
    compress: compressText,
    decompress: decompressText,
    isEnabled,
    toggle,
    lastStats,
    getCompressionStats,
  };
}
