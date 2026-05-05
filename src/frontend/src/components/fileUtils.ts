import {
  File,
  FileImage,
  FileSpreadsheet,
  FileText,
  FileType,
  FileType2,
  FileVideo,
  Presentation,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${Number.parseFloat((bytes / k ** i).toFixed(1))} ${sizes[i]}`;
}

export function getFileIcon(fileType: string): LucideIcon {
  const ft = fileType.toLowerCase();
  if (["pdf"].includes(ft)) return FileType;
  if (["doc", "docx"].includes(ft)) return FileType2;
  if (["ppt", "pptx"].includes(ft)) return Presentation;
  if (["xls", "xlsx", "csv"].includes(ft)) return FileSpreadsheet;
  if (["png", "jpg", "jpeg", "gif", "webp", "svg"].includes(ft))
    return FileImage;
  if (["mp4", "mov", "avi", "webm"].includes(ft)) return FileVideo;
  if (["txt", "md"].includes(ft)) return FileText;
  return File;
}

export function getFileTypeLabel(fileType: string): string {
  return fileType.toUpperCase();
}

export function getMimeType(fileType: string): string {
  const map: Record<string, string> = {
    pdf: "application/pdf",
    doc: "application/msword",
    docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ppt: "application/vnd.ms-powerpoint",
    pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    xls: "application/vnd.ms-excel",
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    gif: "image/gif",
    webp: "image/webp",
    txt: "text/plain",
  };
  return map[fileType.toLowerCase()] ?? "application/octet-stream";
}

// All MIME types accepted — no restriction. Keep for display/icon mapping only.
export const ALLOWED_TYPES: Record<string, string[]> = {
  "application/pdf": ["pdf"],
  "application/msword": ["doc"],
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [
    "docx",
  ],
  "application/vnd.ms-powerpoint": ["ppt"],
  "application/vnd.openxmlformats-officedocument.presentationml.presentation": [
    "pptx",
  ],
  "image/png": ["png"],
  "image/jpeg": ["jpg", "jpeg"],
  "image/gif": ["gif"],
  "image/webp": ["webp"],
  "text/plain": ["txt"],
};

// Accept all file types in the file input
export const ALLOWED_EXTENSIONS = ["*"];

// No client-side size cap — chunked upload supports files up to 200MB.
// The canister backend handles large files via sequential 1.5MB chunks.
export const MAX_FILE_SIZE = Number.MAX_SAFE_INTEGER; // no practical limit

export function getFileExtension(filename: string): string {
  return filename.split(".").pop()?.toLowerCase() ?? "";
}

/**
 * Validate a file before upload.
 * All file types are allowed.
 * Only reject genuinely empty (0-byte) files — nothing else is blocked.
 */
export function isAllowedFile(file: File): { ok: boolean; error?: string } {
  if (file.size === 0) {
    return { ok: false, error: "File is empty and cannot be uploaded." };
  }
  // All file types and all sizes are accepted — chunked upload handles large files.
  return { ok: true };
}
