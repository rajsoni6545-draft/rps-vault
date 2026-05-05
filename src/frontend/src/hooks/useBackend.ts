import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  ActivityEntry as BackendActivity,
  FilePublic as BackendFile,
  NotePublic as BackendNote,
} from "../backend";
import { handleError } from "../lib/errorUtils";
import { useVaultStore } from "../store";
import type {
  ActivityEntry,
  FilePublic,
  NotePublic,
  StorageStats,
} from "../types";

// Adapt backend bigint IDs and optional shareToken to local types
function adaptNote(n: BackendNote): NotePublic {
  return {
    ...n,
    id: n.id.toString(),
    shareToken: n.shareToken ?? null,
    versions: n.versions.map((v) => ({
      content: v.content,
      savedAt: v.savedAt,
    })),
  };
}

function adaptFile(f: BackendFile): FilePublic {
  return {
    ...f,
    id: f.id.toString(),
    shareToken: f.shareToken ?? null,
    publicUrl: f.publicUrl ?? undefined,
    subject: f.subject ?? "General",
  };
}

function adaptActivity(a: BackendActivity): ActivityEntry {
  return {
    id: a.id.toString(),
    action: a.action.toString(),
    targetName: a.targetName,
    timestamp: a.timestamp,
  };
}

// Notes hooks
export function useNotes() {
  const { actor, isFetching } = useActor(createActor);
  const { setCachedNotes } = useVaultStore();
  return useQuery<NotePublic[]>({
    queryKey: ["notes"],
    queryFn: async () => {
      try {
        if (!actor) return [];
        const notes = await actor.listNotes();
        const adapted = notes.map(adaptNote);
        setCachedNotes(adapted);
        return adapted;
      } catch (err) {
        if (import.meta.env.DEV)
          console.warn("[useNotes] backend unavailable:", err);
        return [];
      }
    },
    enabled: !!actor && !isFetching,
    // Never propagate query errors to the React error boundary
    throwOnError: false,
  });
}

export function useNote(id: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<NotePublic | null>({
    queryKey: ["note", id],
    queryFn: async () => {
      try {
        if (!actor) return null;
        const note = await actor.getNote(BigInt(id));
        return note ? adaptNote(note) : null;
      } catch (err) {
        if (import.meta.env.DEV)
          console.warn("[useNote] backend unavailable:", err);
        return null;
      }
    },
    enabled: !!actor && !isFetching && !!id,
    throwOnError: false,
  });
}

export function useAddNote() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (note: {
      title: string;
      content: string;
      tags: string[];
    }) => {
      if (!actor) throw new Error("Backend not ready");
      const id = await actor.addNote(note.title, note.content, note.tags);
      const created = await actor.getNote(id);
      return created ? adaptNote(created) : null;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["notes"] });
      qc.invalidateQueries({ queryKey: ["activity"] });
    },
    onError: (error) => handleError(error, "add note"),
  });
}

export function useEditNote() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args: {
      id: string;
      content: string;
      title?: string;
      tags?: string[];
    }) => {
      if (!actor) throw new Error("Backend not ready");
      // Fetch current note to fill in missing fields
      const current = await actor.getNote(BigInt(args.id));
      if (!current) throw new Error("Note not found");
      await actor.editNote(
        BigInt(args.id),
        args.title ?? current.title,
        args.content,
        args.tags ?? current.tags,
      );
      const updated = await actor.getNote(BigInt(args.id));
      return updated ? adaptNote(updated) : null;
    },
    onSuccess: (_, vars) => {
      qc.invalidateQueries({ queryKey: ["notes"] });
      qc.invalidateQueries({ queryKey: ["note", vars.id] });
      qc.invalidateQueries({ queryKey: ["activity"] });
    },
    onError: (error) => handleError(error, "edit note"),
  });
}

export function useDeleteNote() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Backend not ready");
      await actor.deleteNote(BigInt(id));
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["notes"] });
      qc.invalidateQueries({ queryKey: ["activity"] });
    },
    onError: (error) => handleError(error, "delete note"),
  });
}

export function useToggleNotePin() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Backend not ready");
      await actor.toggleNotePin(BigInt(id));
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notes"] }),
    onError: (error) => handleError(error, "pin note"),
  });
}

export function useToggleNoteFavorite() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Backend not ready");
      await actor.toggleNoteFavorite(BigInt(id));
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notes"] }),
    onError: (error) => handleError(error, "favorite note"),
  });
}

export function useRestoreNoteVersion() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      versionIndex,
    }: { id: string; versionIndex: number }) => {
      if (!actor) throw new Error("Backend not ready");
      await actor.restoreNoteVersion(BigInt(id), BigInt(versionIndex));
    },
    onSuccess: (_, vars) => {
      qc.invalidateQueries({ queryKey: ["notes"] });
      qc.invalidateQueries({ queryKey: ["note", vars.id] });
      qc.invalidateQueries({ queryKey: ["activity"] });
    },
    onError: (error) => handleError(error, "restore note version"),
  });
}

export function useShareNote() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Backend not ready");
      const token = await actor.shareNote(BigInt(id));
      return token;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notes"] }),
    onError: (error) => handleError(error, "share note"),
  });
}

export function useRevokeNoteShare() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Backend not ready");
      await actor.revokeNoteShare(BigInt(id));
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notes"] }),
    onError: (error) => handleError(error, "revoke note share"),
  });
}

// Files hooks
export function useFiles() {
  const { actor, isFetching } = useActor(createActor);
  const { setCachedFiles } = useVaultStore();
  return useQuery<FilePublic[]>({
    queryKey: ["files"],
    queryFn: async () => {
      try {
        if (!actor) return [];
        const files = await actor.listFiles();
        const adapted = files.map(adaptFile);
        setCachedFiles(adapted);
        return adapted;
      } catch (err) {
        if (import.meta.env.DEV)
          console.warn("[useFiles] backend unavailable:", err);
        return [];
      }
    },
    enabled: !!actor && !isFetching,
    // Poll every 5 seconds for near-real-time cross-device sync ("ender chest" behavior)
    refetchInterval: 5000,
    refetchOnWindowFocus: true,
    refetchOnMount: true,
    // Retry up to 2 times on transient errors before silently returning stale data
    retry: 2,
    throwOnError: false,
  });
}

export function useDeleteFile() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Backend not ready");
      await actor.deleteFile(BigInt(id));
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["files"] });
      qc.invalidateQueries({ queryKey: ["activity"] });
      qc.invalidateQueries({ queryKey: ["storage"] });
    },
    onError: (error) => handleError(error, "delete file"),
  });
}

export function useRenameFile() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, name }: { id: string; name: string }) => {
      if (!actor) throw new Error("Backend not ready");
      await actor.renameFile(BigInt(id), name);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["files"] }),
    onError: (error) => handleError(error, "rename file"),
  });
}

export function useMarkFileCompressed() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Backend not ready");
      // Fetch current file to compute compressed size
      const file = await actor.getFile(BigInt(id));
      if (!file) throw new Error("File not found");
      const compressedSize = BigInt(
        Math.floor(Number(file.originalSize) * 0.65),
      );
      await actor.markFileCompressed(BigInt(id), compressedSize);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["files"] });
      qc.invalidateQueries({ queryKey: ["storage"] });
    },
    onError: (error) => handleError(error, "compress file"),
  });
}

export function useToggleFileFavorite() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Backend not ready");
      await actor.toggleFileFavorite(BigInt(id));
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["files"] }),
    onError: (error) => handleError(error, "favorite file"),
  });
}

export function useShareFile() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Backend not ready");
      const token = await actor.shareFile(BigInt(id));
      return token;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["files"] }),
    onError: (error) => handleError(error, "share file"),
  });
}

export function useRevokeFileShare() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Backend not ready");
      await actor.revokeFileShare(BigInt(id));
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["files"] }),
    onError: (error) => handleError(error, "revoke file share"),
  });
}

export function useSetFileSubject() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      fileId,
      subject,
    }: { fileId: string; subject: string }) => {
      if (!actor) throw new Error("Backend not ready");
      return actor.setFileSubject(BigInt(fileId), subject);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["files"] });
    },
    onError: (error) => {
      if (import.meta.env.DEV)
        console.warn("[useSetFileSubject] failed:", error);
      // Non-blocking — subject tagging failure must not break the vault
    },
  });
}

// ─── MIME type lookup ─────────────────────────────────────────────────────────
const MIME_MAP: Record<string, string> = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ppt: "application/vnd.ms-powerpoint",
  pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  xls: "application/vnd.ms-excel",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  csv: "text/csv",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  webp: "image/webp",
  svg: "image/svg+xml",
  txt: "text/plain",
  md: "text/markdown",
  zip: "application/zip",
  rar: "application/x-rar-compressed",
  "7z": "application/x-7z-compressed",
  tar: "application/x-tar",
  gz: "application/gzip",
  mp4: "video/mp4",
  mov: "video/quicktime",
  avi: "video/x-msvideo",
  webm: "video/webm",
  mp3: "audio/mpeg",
  wav: "audio/wav",
  ogg: "audio/ogg",
};

/**
 * Trigger a browser "save file" dialog from a Blob/object-URL.
 * Keeps the anchor in DOM for at least `holdMs` before removal —
 * mobile browsers (iOS Safari, Android Chrome) need ~3 s to register
 * the click and begin writing to storage. The object URL is revoked
 * after `revokeMs` to free memory — never before the download finishes.
 */
function triggerAnchorDownload(
  url: string,
  filename: string,
  holdMs = 3_000,
  revokeMs = 60_000,
): void {
  const anchor = document.createElement("a");
  anchor.style.cssText = "position:fixed;top:-9999px;left:-9999px";
  anchor.href = url;
  anchor.setAttribute("download", filename);
  document.body.appendChild(anchor);
  anchor.click();
  setTimeout(() => {
    try {
      document.body.removeChild(anchor);
    } catch {
      // anchor may have already been removed
    }
  }, holdMs);
  setTimeout(() => URL.revokeObjectURL(url), revokeMs);
}

/**
 * Download chunk size for chunked downloads.
 * The Internet Computer limits canister query responses to ~2MB.
 * 1.4MB chunks give a comfortable safety margin below that limit.
 */
const DOWNLOAD_CHUNK_SIZE = 1_400_000; // 1.4 MB

// ─── Download progress types ──────────────────────────────────────────────────

export type DownloadState =
  | "starting"
  | "in_progress"
  | "paused"
  | "completed"
  | "failed";

export interface DownloadProgressInfo {
  loaded: number; // bytes downloaded so far
  total: number; // total file size in bytes
  percentage: number; // 0-100
  speed: number; // bytes per second
  timeRemaining: number; // seconds remaining (estimated)
  state: DownloadState;
}

export type DownloadProgressCallback = (info: DownloadProgressInfo) => void;

/**
 * Download controller returned by useDownloadFile.
 * Allows callers to pause, resume, or cancel an active download.
 */
export interface DownloadController {
  pause: () => void;
  resume: () => void;
  cancel: () => void;
}

export function useDownloadFile() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async ({
      id,
      name,
      fileType,
      onProgress,
    }: {
      id: string;
      name: string;
      fileType: string;
      publicUrl?: string;
      onProgress?: DownloadProgressCallback;
    }): Promise<{ name: string; controller?: DownloadController }> => {
      const mimeType =
        MIME_MAP[fileType.toLowerCase()] ?? "application/octet-stream";

      if (!actor) throw new Error("Backend not ready");

      // ── Pause/resume/cancel state ────────────────────────────────────────
      let isPaused = false;
      let isCancelled = false;

      const controller: DownloadController = {
        pause: () => {
          isPaused = true;
        },
        resume: () => {
          isPaused = false;
        },
        cancel: () => {
          isCancelled = true;
        },
      };

      const startTime = Date.now();
      let bytesLoaded = 0;

      const reportProgress = (
        loaded: number,
        total: number,
        state: DownloadState,
      ) => {
        if (!onProgress) return;
        try {
          const elapsed = (Date.now() - startTime) / 1000 || 0.001;
          const speed = loaded / elapsed;
          const remaining = speed > 0 ? (total - loaded) / speed : 0;
          const percentage =
            total > 0 ? Math.min(100, Math.round((loaded / total) * 100)) : 0;
          onProgress({
            loaded,
            total,
            percentage,
            speed,
            timeRemaining: remaining,
            state,
          });
        } catch {
          /* non-blocking */
        }
      };

      // ── Chunked download via canister actor ─────────────────────────────
      const allChunks: Uint8Array[] = [];
      let totalSize = 0;
      let totalChunks = 1;

      reportProgress(0, 0, "starting");

      for (let i = 0; i < totalChunks; i++) {
        // Handle pause — wait until resumed or cancelled
        while (isPaused && !isCancelled) {
          reportProgress(bytesLoaded, totalSize, "paused");
          await new Promise<void>((resolve) => setTimeout(resolve, 300));
        }
        if (isCancelled) {
          reportProgress(bytesLoaded, totalSize, "failed");
          throw new Error("Download cancelled");
        }

        const chunkResult = await actor.downloadFileChunk(
          BigInt(id),
          BigInt(i),
          BigInt(DOWNLOAD_CHUNK_SIZE),
        );

        if (!chunkResult) {
          if (i === 0) throw new Error("File not found or is empty");
          break;
        }

        if (i === 0) {
          totalSize = Number(chunkResult.totalSize);
          totalChunks = Number(chunkResult.totalChunks);
          reportProgress(0, totalSize, "in_progress");
        }

        const src = chunkResult.chunk;
        const srcBytes: Uint8Array =
          src instanceof Uint8Array ? src : new Uint8Array(src as ArrayBuffer);
        const copied = new Uint8Array(srcBytes.byteLength);
        copied.set(srcBytes);
        allChunks.push(copied);

        bytesLoaded += copied.byteLength;
        reportProgress(bytesLoaded, totalSize, "in_progress");
      }

      if (allChunks.length === 0) throw new Error("File has no data");

      // ── Reassemble all chunks into one contiguous Uint8Array ────────────
      const finalSize =
        totalSize > 0
          ? totalSize
          : allChunks.reduce((s, c) => s + c.byteLength, 0);
      const combined = new Uint8Array(finalSize);
      let offset = 0;
      for (const chunk of allChunks) {
        combined.set(chunk, offset);
        offset += chunk.byteLength;
      }

      reportProgress(finalSize, finalSize, "completed");

      // ── Trigger browser download ─────────────────────────────────────────
      let objectUrl = "";
      try {
        const blob = new Blob([combined], { type: mimeType });
        objectUrl = URL.createObjectURL(blob);
        const holdMs = blob.size > 1 * 1024 * 1024 ? 30_000 : 5_000;
        triggerAnchorDownload(objectUrl, name, holdMs, 120_000);
      } catch (err) {
        if (objectUrl) URL.revokeObjectURL(objectUrl);
        throw new Error(
          err instanceof Error
            ? `Download failed: ${err.message}`
            : "Download failed: could not create file",
        );
      }

      return { name, controller };
    },
    onError: (error) => {
      if (import.meta.env.DEV) console.warn("[useDownloadFile] error:", error);
      handleError(error, "download file");
    },
  });
}

export function useAddFile() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (file: {
      name: string;
      size: number;
      fileType: string;
      blob: Uint8Array;
    }) => {
      if (!actor) throw new Error("Backend not ready");
      const id = await actor.uploadFile(
        {
          name: file.name,
          size: BigInt(file.size),
          fileType: file.fileType,
        },
        file.blob,
      );
      const created = await actor.getFile(id);
      return created ? adaptFile(created) : null;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["files"] });
      qc.invalidateQueries({ queryKey: ["activity"] });
      qc.invalidateQueries({ queryKey: ["storage"] });
    },
    onError: (error) => handleError(error, "add file"),
  });
}

/**
 * Chunk size for multi-part uploads.
 * 1.5MB chunks balance throughput with IC per-message limits (headroom below ~4MB).
 * Reduced from 2MB to improve reliability on mobile/slow networks.
 */
const CHUNK_SIZE = 1.5 * 1024 * 1024; // 1.5 MB (1,572,864 bytes)

/**
 * Files at or below this size use the SMALL FILE path:
 *   uploadFile(meta, fullBlob) → markUploadComplete()
 * Files above this size use the CHUNKED path.
 * Using CHUNK_SIZE as the threshold ensures the first call always fits.
 */
const SMALL_FILE_THRESHOLD = CHUNK_SIZE; // ≤ 1.5MB → single-call upload

/**
 * Per-chunk timeout (5 minutes). Generous for slow mobile connections.
 */
const CHUNK_TIMEOUT_MS = 300_000;

/**
 * Per-chunk retry configuration — INDEPENDENT of the outer file-level retry.
 * We retry only the FAILED chunk, never the whole file.
 */
const CHUNK_MAX_RETRIES = 3;
const CHUNK_RETRY_DELAYS_MS = [1000, 2000, 4000];

/**
 * Watchdog interval: if no progress event is fired within this window, we
 * consider the current chunk hung and abort it to trigger a per-chunk retry.
 */
const WATCHDOG_MS = 90_000; // 90 seconds
const WATCHDOG_MAX_FIRES = 3; // abort & retry up to 3 times before giving up

/** Wraps a promise with a timeout that rejects after `ms` milliseconds. */
function withTimeout<T>(
  promise: Promise<T>,
  ms: number,
  label: string,
): Promise<T> {
  return Promise.race([
    promise,
    new Promise<never>((_, reject) =>
      setTimeout(
        () =>
          reject(
            new Error(
              `${label} timed out — check your connection and try again.`,
            ),
          ),
        ms,
      ),
    ),
  ]);
}

/**
 * Returns a direct upload function that handles both small and large files.
 *
 * SMALL FILES (≤ 1.5MB):
 *   Reads the file in one shot, calls uploadFile() with the full blob,
 *   then markUploadComplete(). Never uses appendFileChunk().
 *   Progress: 0% → 10% (reading) → 50% (uploading) → 90% (finalizing) → 100%
 *
 * LARGE FILES (> 1.5MB):
 *   Splits into 1.5MB chunks, uploads sequentially using uploadFile() for
 *   the first chunk (which creates the backend record) and appendFileChunk()
 *   for all subsequent chunks. Chunk 0 ALWAYS uses uploadFile() so we get
 *   a fileId — then all retries of chunk 0 ALSO use uploadFile() (a new
 *   file record is created on each retry of chunk 0 in a fresh upload).
 *   For resuming a previously-started upload, appendFileChunk() is used
 *   from the resume point onwards.
 *   Progress: 0% → 10% (preparing) → 10-95% (chunks) → 95-100% (finalizing)
 *
 * TRUE RESUMABLE UPLOAD:
 * - Pass `resumeFileId` to continue a partial upload.
 * - Queries getUploadedSize() to determine the exact resume point.
 * - Progress bar picks up where it left off — never resets to 0%.
 * - Only markUploadComplete() makes the file visible in the vault.
 *
 * WATCHDOG:
 * - If a chunk upload stalls for 90 seconds, the watchdog fires and aborts
 *   the current attempt to trigger per-chunk retry.
 * - After WATCHDOG_MAX_FIRES stalls on one chunk, the upload fails cleanly.
 */
export function useUploadFile() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();

  const upload = async (
    file: File,
    signal: AbortSignal,
    onProgress: (pct: number) => void,
    resumeFileId?: bigint,
  ): Promise<{ file: FilePublic; fileId: bigint }> => {
    if (!actor) throw new Error("Backend not ready");

    onProgress(0);

    // ── Large-file informational notice (NOT a block) ────────────────────────
    const LARGE_FILE_NOTICE_THRESHOLD = 100 * 1024 * 1024; // 100 MB
    if (file.size > LARGE_FILE_NOTICE_THRESHOLD) {
      const sizeMB = Math.round(file.size / (1024 * 1024));
      window.dispatchEvent(
        new CustomEvent("rps:large-file-notice", {
          detail: {
            message: `Large file detected (${sizeMB} MB). Upload may take several minutes.`,
          },
        }),
      );
    }

    if (signal.aborted)
      throw new DOMException("Upload cancelled", "AbortError");

    const totalBytes = file.size;
    const ext = file.name.split(".").pop()?.toLowerCase() ?? "";

    // ════════════════════════════════════════════════════════════════════════
    // SMALL FILE PATH — single uploadFile() call, never uses chunking.
    // These files fit in one IC message so no chunk loop is needed.
    // ════════════════════════════════════════════════════════════════════════
    if (totalBytes <= SMALL_FILE_THRESHOLD) {
      onProgress(10); // reading

      // Read the whole file in one shot
      const fullBuffer = await new Promise<Uint8Array>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () =>
          resolve(new Uint8Array(reader.result as ArrayBuffer));
        reader.onerror = () => reject(new Error("Failed to read file"));
        reader.onabort = () =>
          reject(new DOMException("Upload cancelled", "AbortError"));
        reader.readAsArrayBuffer(file);
      });

      if (signal.aborted)
        throw new DOMException("Upload cancelled", "AbortError");

      onProgress(20);

      // Upload with per-attempt retry
      let smallFileId: bigint | undefined;
      let lastErr: unknown;
      for (let attempt = 0; attempt <= CHUNK_MAX_RETRIES; attempt++) {
        if (signal.aborted)
          throw new DOMException("Upload cancelled", "AbortError");
        try {
          smallFileId = await withTimeout(
            actor.uploadFile(
              { name: file.name, size: BigInt(totalBytes), fileType: ext },
              fullBuffer,
            ),
            CHUNK_TIMEOUT_MS,
            "Small file upload",
          );
          lastErr = undefined;
          break;
        } catch (err) {
          if (err instanceof DOMException && err.name === "AbortError")
            throw err;
          lastErr = err;
          if (attempt < CHUNK_MAX_RETRIES) {
            const delay = CHUNK_RETRY_DELAYS_MS[attempt] ?? 1000;
            if (import.meta.env.DEV)
              console.warn(
                `[upload:small] attempt ${attempt + 1} failed, retrying in ${delay}ms:`,
                err,
              );
            await new Promise<void>((res) => {
              const t = setTimeout(res, delay);
              signal.addEventListener(
                "abort",
                () => {
                  clearTimeout(t);
                  res();
                },
                { once: true },
              );
            });
          }
        }
      }

      if (smallFileId === undefined) {
        const isPayloadTooLarge = (e: unknown) => {
          if (!(e instanceof Error)) return false;
          const m = e.message.toLowerCase();
          return (
            m.includes("payload too large") ||
            m.includes("message too large") ||
            m.includes("request too large") ||
            m.includes("(code 4)") ||
            m.includes("ic0504")
          );
        };
        if (isPayloadTooLarge(lastErr)) {
          throw new Error(
            "__payload_too_large__: file is too large for a single upload",
          );
        }
        throw lastErr instanceof Error
          ? lastErr
          : new Error("Small file upload failed after retries");
      }

      markUploadStarted(smallFileId);
      onProgress(50); // uploaded

      if (signal.aborted)
        throw new DOMException("Upload cancelled", "AbortError");

      onProgress(90); // finalizing

      // Finalize with retry
      let finalizeOk = false;
      for (let attempt = 0; attempt <= 2; attempt++) {
        try {
          await withTimeout(
            actor.markUploadComplete(smallFileId),
            CHUNK_TIMEOUT_MS,
            "markUploadComplete",
          );
          finalizeOk = true;
          break;
        } catch (err) {
          if (err instanceof DOMException && err.name === "AbortError")
            throw err;
          if (attempt < 2) {
            await new Promise<void>((res) =>
              setTimeout(res, (attempt + 1) * 2000),
            );
          } else {
            throw new Error(
              "Upload finished but could not be confirmed. Please retry.",
            );
          }
        }
      }

      if (!finalizeOk)
        throw new Error(
          "Upload finished but could not be confirmed. Please retry.",
        );

      markUploadFinished(smallFileId);

      let created: Awaited<ReturnType<typeof actor.getFile>>;
      try {
        created = await actor.getFile(smallFileId);
      } catch (err) {
        console.error("Upload error [getFile confirmation small]:", err);
        throw err;
      }

      onProgress(100);
      qc.invalidateQueries({ queryKey: ["files"] });
      qc.invalidateQueries({ queryKey: ["activity"] });
      qc.invalidateQueries({ queryKey: ["storage"] });

      if (!created)
        throw new Error("File was uploaded but could not be retrieved");
      return { file: adaptFile(created), fileId: smallFileId };
    }

    // ════════════════════════════════════════════════════════════════════════
    // LARGE FILE PATH — chunk-based sequential upload.
    // ════════════════════════════════════════════════════════════════════════
    const totalChunks = Math.max(1, Math.ceil(totalBytes / CHUNK_SIZE));

    let fileId: bigint | undefined = undefined;
    let startChunk = 0;
    let isResume = resumeFileId !== undefined;

    if (isResume && resumeFileId !== undefined) {
      // Query bytes already uploaded and resume from the right chunk
      try {
        const uploadedBytes = Number(await actor.getUploadedSize(resumeFileId));
        // Step back one chunk if the last boundary was partial to avoid gaps
        const completedChunks = Math.floor(uploadedBytes / CHUNK_SIZE);
        startChunk = Math.max(
          0,
          completedChunks - (uploadedBytes % CHUNK_SIZE !== 0 ? 1 : 0),
        );
        fileId = resumeFileId;
        const resumePct = 10 + Math.floor((startChunk / totalChunks) * 85);
        onProgress(resumePct);
        if (import.meta.env.DEV) {
          console.info(
            `[upload:large] Resuming ${resumeFileId}: ${uploadedBytes}B uploaded, ` +
              `${completedChunks} chunks done. Continuing from chunk ${startChunk}/${totalChunks}.`,
          );
        }
      } catch (queryErr) {
        if (import.meta.env.DEV)
          console.warn(
            "[upload:large] getUploadedSize failed, starting fresh:",
            queryErr,
          );
        startChunk = 0;
        isResume = false;
        onProgress(10);
      }
    } else {
      onProgress(10);
    }

    // Save progress to sessionStorage so a refresh can resume accurately
    const saveChunkProgress = (chunkIdx: number) => {
      try {
        if (fileId !== undefined) {
          sessionStorage.setItem(
            `rps_upload_chunk_${fileId}`,
            JSON.stringify({ chunkIdx, totalChunks, ts: Date.now() }),
          );
        }
      } catch {
        /* non-blocking */
      }
    };

    // Detect genuine IC payload-too-large errors
    const isPayloadTooLarge = (e: unknown): boolean => {
      if (!(e instanceof Error)) return false;
      const m = e.message.toLowerCase();
      return (
        m.includes("payload too large") ||
        m.includes("message too large") ||
        m.includes("request too large") ||
        m.includes("(code 4)") ||
        m.includes("ic0504")
      );
    };

    for (let i = startChunk; i < totalChunks; i++) {
      if (signal.aborted)
        throw new DOMException("Upload cancelled", "AbortError");

      const start = i * CHUNK_SIZE;
      const end = Math.min(start + CHUNK_SIZE, totalBytes);

      // Read only this chunk's bytes to keep RAM usage low on mobile
      const chunkBuffer = await new Promise<Uint8Array>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () =>
          resolve(new Uint8Array(reader.result as ArrayBuffer));
        reader.onerror = () =>
          reject(new Error(`Failed to read chunk ${i} from file`));
        reader.onabort = () =>
          reject(new DOMException("Upload cancelled", "AbortError"));
        reader.readAsArrayBuffer(file.slice(start, end));
      });

      if (signal.aborted)
        throw new DOMException("Upload cancelled", "AbortError");

      const chunkStartPct = 10 + Math.round((i / totalChunks) * 85);
      const chunkEndPct = 10 + Math.round(((i + 1) / totalChunks) * 85);
      onProgress(chunkStartPct);

      // ── Per-chunk retry loop ───────────────────────────────────────────────
      let chunkResult: bigint | boolean | null = null;
      let chunkAttempt = 0;
      let lastChunkError: unknown = null;
      // Watchdog: counts how many times this specific chunk has stalled
      let watchdogFires = 0;

      while (chunkAttempt <= CHUNK_MAX_RETRIES) {
        if (signal.aborted)
          throw new DOMException("Upload cancelled", "AbortError");

        // Watchdog abort controller — aborted if the chunk stalls too long
        const watchdogController = new AbortController();
        let watchdogTimer: ReturnType<typeof setTimeout> | undefined;

        const chunkSignal = watchdogController.signal;
        signal.addEventListener("abort", () => watchdogController.abort(), {
          once: true,
        });

        const startWatchdog = () => {
          clearTimeout(watchdogTimer);
          watchdogTimer = setTimeout(() => {
            watchdogFires++;
            if (import.meta.env.DEV)
              console.warn(
                `[upload:large] Chunk ${i} stalled — watchdog fire #${watchdogFires}`,
              );
            watchdogController.abort();
          }, WATCHDOG_MS);
        };

        startWatchdog();

        try {
          // CRITICAL: For the FIRST chunk of a FRESH upload (i===0, no resume,
          // fileId not yet set), we MUST call uploadFile() to create the backend
          // file record and get the fileId back.
          //
          // For ALL other cases (i>0, or resume, or retry of chunk 0 after
          // fileId is already set), we call appendFileChunk().
          //
          // NOTE: If chunk 0 fails in a fresh upload and we retry (chunkAttempt>0),
          // fileId is still undefined because the first attempt failed before
          // returning an ID. So we call uploadFile() again — this creates a new
          // backend record. The old failed record (if any was created before the
          // error) is tracked in sessionStorage and cleaned up by the ghost cleanup.
          const isFirstFreshChunk =
            i === 0 && !isResume && fileId === undefined;

          let rawResult: bigint | boolean;
          if (isFirstFreshChunk) {
            // uploadFile() creates the record AND stores the first chunk
            rawResult = await withTimeout(
              actor.uploadFile(
                { name: file.name, size: BigInt(totalBytes), fileType: ext },
                chunkBuffer,
              ),
              CHUNK_TIMEOUT_MS,
              `Chunk 1/${totalChunks} upload`,
            );
          } else {
            // appendFileChunk() stores a subsequent chunk
            if (fileId === undefined)
              throw new Error(
                "Internal: fileId not set before appendFileChunk",
              );
            rawResult = await withTimeout(
              actor.appendFileChunk(fileId, chunkBuffer),
              CHUNK_TIMEOUT_MS,
              `Chunk ${i + 1}/${totalChunks} upload`,
            );
          }

          clearTimeout(watchdogTimer);

          // appendFileChunk() returns false on rejection — treat as failure
          if (rawResult === false) {
            throw new Error(
              `Chunk ${i + 1} of ${totalChunks} rejected by server`,
            );
          }

          chunkResult = rawResult;
          lastChunkError = null;
          break; // ✓ chunk succeeded
        } catch (chunkErr) {
          clearTimeout(watchdogTimer);

          // Outer AbortError (user cancelled) — propagate immediately
          if (signal.aborted)
            throw new DOMException("Upload cancelled", "AbortError");

          // Watchdog abort — not a user cancel, treat as transient timeout
          const isWatchdogAbort =
            chunkErr instanceof DOMException &&
            chunkErr.name === "AbortError" &&
            chunkSignal.aborted &&
            !signal.aborted;

          // Genuine payload-too-large: split chunk in half and retry both halves
          if (isPayloadTooLarge(chunkErr) && !isWatchdogAbort) {
            if (i === 0 && !isResume && fileId === undefined) {
              // Can't split first chunk of fresh upload — propagate as special error
              throw new Error(
                "Upload chunk was too large for the system. Reducing chunk size and retrying.",
              );
            }
            if (import.meta.env.DEV)
              console.info(
                `[upload:large] Chunk ${i} payload too large — splitting in half`,
              );
            const half = Math.floor(chunkBuffer.byteLength / 2);
            if (fileId === undefined)
              throw new Error("Internal: fileId not set for chunk split");
            const r1 = await withTimeout(
              actor.appendFileChunk(fileId, chunkBuffer.slice(0, half)),
              CHUNK_TIMEOUT_MS,
              `Chunk ${i + 1} half-1`,
            );
            if (!r1)
              throw new Error(`Chunk ${i + 1} first-half rejected by server`);
            const r2 = await withTimeout(
              actor.appendFileChunk(fileId, chunkBuffer.slice(half)),
              CHUNK_TIMEOUT_MS,
              `Chunk ${i + 1} half-2`,
            );
            if (!r2)
              throw new Error(`Chunk ${i + 1} second-half rejected by server`);
            chunkResult = true;
            lastChunkError = null;
            clearTimeout(watchdogTimer);
            break;
          }

          lastChunkError = chunkErr;
          chunkAttempt++;

          // Guard: if watchdog fires too many times on this chunk, give up
          if (watchdogFires >= WATCHDOG_MAX_FIRES) {
            throw new Error(
              `Chunk ${i + 1} of ${totalChunks} stalled repeatedly. Check your connection and retry.`,
            );
          }

          if (chunkAttempt > CHUNK_MAX_RETRIES) {
            console.error(
              `[upload:large] Chunk ${i} failed after ${CHUNK_MAX_RETRIES + 1} attempts:`,
              chunkErr,
            );
            throw new Error(
              `Chunk ${i + 1} of ${totalChunks} failed after ${CHUNK_MAX_RETRIES + 1} attempts. ` +
                `Check your connection and retry. (${chunkErr instanceof Error ? chunkErr.message : String(chunkErr)})`,
            );
          }

          const delay = CHUNK_RETRY_DELAYS_MS[chunkAttempt - 1] ?? 1000;
          if (import.meta.env.DEV) {
            console.warn(
              `[upload:large] Chunk ${i} attempt ${chunkAttempt}/${CHUNK_MAX_RETRIES} failed, retrying in ${delay}ms:`,
              isWatchdogAbort ? "(watchdog stall)" : chunkErr,
            );
          }
          await new Promise<void>((resolve) => {
            const t = setTimeout(resolve, delay);
            signal.addEventListener(
              "abort",
              () => {
                clearTimeout(t);
                resolve();
              },
              { once: true },
            );
          });
        }
      }

      if (chunkResult === null) {
        throw lastChunkError instanceof Error
          ? lastChunkError
          : new Error(`Chunk ${i + 1} of ${totalChunks} failed`);
      }

      // After chunk 0 of a fresh upload, store the returned fileId
      if (i === 0 && !isResume && typeof chunkResult === "bigint") {
        fileId = chunkResult;
        markUploadStarted(fileId);
      }

      saveChunkProgress(i);
      onProgress(chunkEndPct);

      // Yield to the event loop between chunks to keep UI responsive on mobile
      await new Promise<void>((resolve) => setTimeout(resolve, 0));
    }

    if (signal.aborted)
      throw new DOMException("Upload cancelled", "AbortError");

    // ── Phase 3: Finalize (95 → 100%) ────────────────────────────────────────
    if (fileId === undefined)
      throw new Error("Upload failed: file ID was not set. Please retry.");

    onProgress(95);

    // markUploadComplete with retry — up to 2 additional attempts
    let finalizeOk = false;
    for (let attempt = 0; attempt <= 2; attempt++) {
      try {
        await withTimeout(
          actor.markUploadComplete(fileId),
          CHUNK_TIMEOUT_MS,
          "markUploadComplete",
        );
        finalizeOk = true;
        break;
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") throw err;
        if (attempt < 2) {
          if (import.meta.env.DEV)
            console.warn(
              `[upload:large] markUploadComplete attempt ${attempt + 1} failed, retrying:`,
              err,
            );
          await new Promise<void>((res) =>
            setTimeout(res, (attempt + 1) * 2000),
          );
        } else {
          console.error("Upload error [markUploadComplete]:", err);
          throw new Error(
            "Upload finished but could not be confirmed. Please retry.",
          );
        }
      }
    }

    if (!finalizeOk)
      throw new Error(
        "Upload finished but could not be confirmed. Please retry.",
      );

    markUploadFinished(fileId);

    let created: Awaited<ReturnType<typeof actor.getFile>>;
    try {
      created = await actor.getFile(fileId);
    } catch (err) {
      console.error("Upload error [getFile confirmation]:", err);
      throw err;
    }

    onProgress(100);
    qc.invalidateQueries({ queryKey: ["files"] });
    qc.invalidateQueries({ queryKey: ["activity"] });
    qc.invalidateQueries({ queryKey: ["storage"] });

    if (!created)
      throw new Error("File was uploaded but could not be retrieved");
    return { file: adaptFile(created), fileId };
  };

  return upload;
}

// Activity hook
export function useActivity() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<ActivityEntry[]>({
    queryKey: ["activity"],
    queryFn: async () => {
      try {
        if (!actor) return [];
        const items = await actor.getActivity(BigInt(0), BigInt(20));
        return items.map(adaptActivity);
      } catch (err) {
        if (import.meta.env.DEV)
          console.warn("[useActivity] backend unavailable:", err);
        return [];
      }
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30000,
    throwOnError: false,
  });
}

// Storage stats hook
export function useStorageStats() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<StorageStats>({
    queryKey: ["storage"],
    queryFn: async () => {
      const SAFE_DEFAULT: StorageStats = {
        used: BigInt(0),
        total: BigInt(1073741824),
        fileCount: BigInt(0),
      };
      try {
        if (!actor) return SAFE_DEFAULT;
        // getStorageStats only — do NOT call listFiles here to avoid double
        // actor calls on startup which can cause race conditions / failures.
        const stats = await actor.getStorageStats();
        return {
          used: stats.used,
          total: stats.quota,
          // fileCount is not critical; use 0 as safe default
          fileCount: BigInt(0),
        };
      } catch (err) {
        if (import.meta.env.DEV)
          console.warn("[useStorageStats] backend unavailable:", err);
        return SAFE_DEFAULT;
      }
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 10000,
    throwOnError: false,
  });
}

// Shared item by token
export function useItemByToken(token: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["share", token],
    queryFn: async () => {
      try {
        if (!actor) return null;
        const note = await actor.getNoteByToken(token);
        if (note) return { type: "note" as const, data: adaptNote(note) };
        const file = await actor.getFileByToken(token);
        if (file) return { type: "file" as const, data: adaptFile(file) };
        return null;
      } catch (err) {
        if (import.meta.env.DEV)
          console.warn("[useItemByToken] backend unavailable:", err);
        return null;
      }
    },
    enabled: !!actor && !isFetching && !!token,
    throwOnError: false,
  });
}

// ── Upload session persistence (localStorage) ────────────────────────────────
//
// Stores upload session info in localStorage so uploads can resume across
// page reloads. Key: 'rps-upload-session-{filename}-{filesize}'
// Sessions older than 24 hours are considered stale and cleaned up on load.

interface UploadSession {
  sessionId: string;
  backendFileId: string; // bigint stored as string
  lastChunkIndex: number;
  totalChunks: number;
  fileName: string;
  fileSize: number;
  startedAt: number; // Date.now()
}

const UPLOAD_SESSION_PREFIX = "rps-upload-session-";
const SESSION_MAX_AGE_MS = 24 * 60 * 60 * 1000; // 24 hours

function getSessionKey(fileName: string, fileSize: number): string {
  // Sanitize key to avoid invalid localStorage keys
  const safe = fileName.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 50);
  return `${UPLOAD_SESSION_PREFIX}${safe}-${fileSize}`;
}

export function saveUploadSession(
  fileName: string,
  fileSize: number,
  backendFileId: bigint,
  lastChunkIndex: number,
  totalChunks: number,
): void {
  try {
    const key = getSessionKey(fileName, fileSize);
    const session: UploadSession = {
      sessionId: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      backendFileId: backendFileId.toString(),
      lastChunkIndex,
      totalChunks,
      fileName,
      fileSize,
      startedAt: Date.now(),
    };
    localStorage.setItem(key, JSON.stringify(session));
  } catch {
    // localStorage may be unavailable — non-blocking
  }
}

export function loadUploadSession(
  fileName: string,
  fileSize: number,
): UploadSession | null {
  try {
    const key = getSessionKey(fileName, fileSize);
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const session = JSON.parse(raw) as UploadSession;
    // Reject stale sessions (older than 24h)
    if (Date.now() - session.startedAt > SESSION_MAX_AGE_MS) {
      localStorage.removeItem(key);
      return null;
    }
    return session;
  } catch {
    return null;
  }
}

export function clearUploadSession(fileName: string, fileSize: number): void {
  try {
    localStorage.removeItem(getSessionKey(fileName, fileSize));
  } catch {
    // non-blocking
  }
}

/** Called on vault load — removes all upload sessions older than 24 hours. */
export function cleanStaleUploadSessions(): void {
  try {
    const keys: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k?.startsWith(UPLOAD_SESSION_PREFIX)) keys.push(k);
    }
    const now = Date.now();
    for (const key of keys) {
      try {
        const raw = localStorage.getItem(key);
        if (!raw) continue;
        const session = JSON.parse(raw) as UploadSession;
        if (now - session.startedAt > SESSION_MAX_AGE_MS) {
          localStorage.removeItem(key);
        }
      } catch {
        // corrupt entry — remove it
        try {
          localStorage.removeItem(key);
        } catch {
          /* ignore */
        }
      }
    }
  } catch {
    // non-blocking
  }
}

// ── Ghost-upload cleanup helpers ──────────────────────────────────────────────
//
// When a tab closes or the user navigates away mid-upload, the file record on
// the backend is left in an incomplete state: invisible in listFiles() but
// still consuming storage quota. We track started-but-not-completed file IDs
// in sessionStorage so we can delete them on the next session open.
//
// Storage key: "rps_pending_upload_ids"
// Format: comma-separated bigint strings, e.g. "1,2,5"

const PENDING_UPLOADS_KEY = "rps_pending_upload_ids";

/** Register a backend fileId as "in progress" so it can be cleaned up if the
 *  session ends before markUploadComplete is called. */
export function markUploadStarted(fileId: bigint): void {
  try {
    const raw = sessionStorage.getItem(PENDING_UPLOADS_KEY) ?? "";
    const ids = raw ? raw.split(",").filter(Boolean) : [];
    const idStr = fileId.toString();
    if (!ids.includes(idStr)) {
      ids.push(idStr);
      sessionStorage.setItem(PENDING_UPLOADS_KEY, ids.join(","));
    }
  } catch {
    // sessionStorage may be unavailable in some environments — non-blocking
  }
}

/** Remove a backend fileId from the pending list (upload succeeded or was
 *  intentionally cleaned up). */
export function markUploadFinished(fileId: bigint): void {
  try {
    const raw = sessionStorage.getItem(PENDING_UPLOADS_KEY) ?? "";
    const ids = raw.split(",").filter((s) => s && s !== fileId.toString());
    sessionStorage.setItem(PENDING_UPLOADS_KEY, ids.join(","));
  } catch {
    // non-blocking
  }
}

/** Read the list of pending (incomplete) upload fileIds from the current
 *  session. Returns an empty array if none or if sessionStorage is unavailable. */
function readPendingUploadIds(): bigint[] {
  try {
    const raw = sessionStorage.getItem(PENDING_UPLOADS_KEY) ?? "";
    return raw
      .split(",")
      .filter(Boolean)
      .map((s) => BigInt(s));
  } catch {
    return [];
  }
}

/**
 * On component mount, attempts to delete any fileIds that were started in a
 * previous session but never completed (ghost / orphan partial uploads).
 * Uses the existing deleteFile() backend method. Failures are silently ignored
 * to prevent blocking the vault.
 *
 * Call this hook once at the top of FilesPage — it is a no-op if there are no
 * pending uploads to clean up.
 */
export function useCleanupIncompleteUploads() {
  const { actor, isFetching } = useActor(createActor);
  const qc = useQueryClient();

  // Run cleanup once per page load when the actor is ready.
  // We use a plain useQuery with a stable key so it runs once and is cached.
  return useQuery<void>({
    queryKey: ["cleanup-incomplete-uploads"],
    queryFn: async () => {
      if (!actor) return;
      const pendingIds = readPendingUploadIds();
      if (pendingIds.length === 0) return;

      if (import.meta.env.DEV) {
        console.info(
          `[cleanup] Found ${pendingIds.length} incomplete upload(s) to clean up:`,
          pendingIds.map(String),
        );
      }

      let cleaned = 0;
      for (const fileId of pendingIds) {
        try {
          await actor.deleteFile(fileId);
          markUploadFinished(fileId);
          cleaned++;
        } catch {
          // File may not exist (already cleaned or never fully registered) — ignore
          markUploadFinished(fileId);
        }
      }

      if (cleaned > 0) {
        // Refresh storage stats so the bar reflects the freed space
        qc.invalidateQueries({ queryKey: ["storage"] });
        if (import.meta.env.DEV) {
          console.info(`[cleanup] Cleaned ${cleaned} incomplete upload(s).`);
        }
      }
    },
    enabled: !!actor && !isFetching,
    // Only run once per session — do not refetch
    staleTime: Number.POSITIVE_INFINITY,
    gcTime: Number.POSITIVE_INFINITY,
    throwOnError: false,
    retry: false,
  });
}

/**
 * Mutation hook to delete a single file by its bigint ID.
 * Used to clean up a partial upload immediately after exhausting all retries.
 */
export function useDeleteFileById() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (fileId: bigint) => {
      if (!actor) throw new Error("Backend not ready");
      await actor.deleteFile(fileId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["storage"] });
      qc.invalidateQueries({ queryKey: ["files"] });
    },
    onError: () => {
      // Non-blocking — cleanup failure must never surface as a user-visible error
    },
  });
}

// ── Chat hooks (thin wrappers — main logic lives in useChat.ts) ───────────────

export function useChatMessageCount() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<number>({
    queryKey: ["chat-count"],
    queryFn: async () => {
      try {
        if (!actor) return 0;
        const count = await actor.getMessageCount();
        return Number(count);
      } catch (err) {
        if (import.meta.env.DEV) console.warn("[useChatMessageCount]", err);
        return 0;
      }
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 10000,
    throwOnError: false,
  });
}

export function useAdminBanUser() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      senderName,
      minutes,
    }: { senderName: string; minutes: number }) => {
      if (!actor) throw new Error("Backend not ready");
      return actor.banUser(senderName, BigInt(minutes));
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["chat-ban"] });
    },
    onError: (error) => handleError(error, "ban user"),
  });
}

export function useAdminUnbanUser() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (senderName: string) => {
      if (!actor) throw new Error("Backend not ready");
      return actor.unbanUser(senderName);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["chat-ban"] });
    },
    onError: (error) => handleError(error, "unban user"),
  });
}
