export interface NoteVersion {
  content: string;
  savedAt: bigint;
}

export interface NotePublic {
  id: string;
  title: string;
  content: string;
  tags: string[];
  isPinned: boolean;
  isFavorite: boolean;
  createdAt: bigint;
  updatedAt: bigint;
  versions: NoteVersion[];
  shareToken: string | null;
}

export interface FilePublic {
  id: string;
  name: string;
  size: bigint;
  fileType: string;
  uploadedAt: bigint;
  isCompressed: boolean;
  originalSize: bigint;
  compressedSize: bigint;
  isFavorite: boolean;
  shareToken: string | null;
  publicUrl?: string;
  subject?: string;
}

export interface ActivityEntry {
  id: string;
  action: string;
  targetName: string;
  timestamp: bigint;
}

export interface StorageStats {
  used: bigint;
  total: bigint;
  fileCount: bigint;
}

export type ShareableItem =
  | { type: "note"; data: NotePublic }
  | { type: "file"; data: FilePublic };

export interface ChatMessage {
  id: string;
  senderName: string;
  content: string;
  isBlocked: boolean;
  timestamp: bigint;
  isDeleted: boolean;
  isEdited: boolean;
  editedAt?: bigint;
  replyToId?: string;
  replyToContent?: string;
  replyToSender?: string;
  isForwarded: boolean;
  isPinned: boolean;
  messageType: string; // 'text' | 'file' | 'image'
  fileName?: string;
  fileUrl?: string;
  fileSize?: bigint;
  fileType?: string;
  deliveredTo: string[];
}

export interface ChatBanStatus {
  isBanned: boolean;
  banExpiresAt: bigint;
}
