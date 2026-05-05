import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface NotePublic {
    id: NoteId;
    title: string;
    content: string;
    createdAt: Timestamp;
    tags: Array<string>;
    shareToken?: ShareToken;
    isFavorite: boolean;
    updatedAt: Timestamp;
    versions: Array<NoteVersion>;
    isPinned: boolean;
}
export type NoteId = bigint;
export type Timestamp = bigint;
export interface Bookmark {
    id: bigint;
    bookmarkLabel: string;
    createdAt: bigint;
    targetType: string;
    targetId: bigint;
}
export interface Task {
    id: bigint;
    title: string;
    isCompleted: boolean;
    createdAt: bigint;
    dueDate: bigint;
    description: string;
    priority: string;
}
export interface FileDownload {
    id: FileId;
    blob: Uint8Array;
    name: string;
    fileType: string;
}
export interface FileUploadInput {
    name: string;
    size: bigint;
    fileType: string;
}
export type ActivityId = bigint;
export interface NoteVersion {
    content: string;
    savedAt: Timestamp;
}
export interface StudySession {
    id: bigint;
    title: string;
    isCompleted: boolean;
    createdAt: bigint;
    description: string;
    durationMinutes: bigint;
    scheduledAt: bigint;
}
export type FileId = bigint;
export interface ChatMessage {
    id: bigint;
    isDeleted: boolean;
    content: string;
    deliveredTo: Array<string>;
    replyToContent?: string;
    isBlocked: boolean;
    fileName?: string;
    fileSize?: bigint;
    fileType?: string;
    messageType: string;
    isEdited: boolean;
    replyToSender?: string;
    timestamp: Timestamp;
    senderName: string;
    replyToId?: bigint;
    editedAt?: Timestamp;
    isPinned: boolean;
    isForwarded: boolean;
    fileUrl?: string;
}
export interface FilePublic {
    id: FileId;
    originalSize: bigint;
    subject: string;
    isCompressed: boolean;
    publicUrl: string;
    name: string;
    size: bigint;
    shareToken?: ShareToken;
    compressedSize: bigint;
    fileType: string;
    isFavorite: boolean;
    uploadedAt: Timestamp;
}
export interface ActivityEntry {
    id: ActivityId;
    action: ActionKind;
    targetName: string;
    timestamp: Timestamp;
}
export type ShareToken = string;
export enum ActionKind {
    renameFile = "renameFile",
    revokeShare = "revokeShare",
    renameNote = "renameNote",
    addNote = "addNote",
    deleteFile = "deleteFile",
    deleteNote = "deleteNote",
    shareFile = "shareFile",
    shareNote = "shareNote",
    compressFile = "compressFile",
    editNote = "editNote",
    uploadFile = "uploadFile",
    restoreNote = "restoreNote"
}
export interface backendInterface {
    addBookmark(targetId: bigint, targetType: string, bookmarkLabel: string): Promise<Bookmark>;
    addNote(title: string, content: string, tags: Array<string>): Promise<NoteId>;
    addStudySession(title: string, description: string, scheduledAt: bigint, durationMinutes: bigint): Promise<StudySession>;
    addTask(title: string, description: string, dueDate: bigint, priority: string): Promise<Task>;
    appendFileChunk(fileId: FileId, chunk: Uint8Array): Promise<boolean>;
    banUser(senderName: string, durationMinutes: bigint): Promise<boolean>;
    deleteFile(id: FileId): Promise<boolean>;
    deleteMessage(messageId: bigint, senderName: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deleteNote(id: NoteId): Promise<boolean>;
    deleteStudySession(id: bigint): Promise<boolean>;
    deleteTask(id: bigint): Promise<boolean>;
    downloadFile(id: FileId): Promise<FileDownload | null>;
    downloadFileChunk(id: FileId, chunkIndex: bigint, chunkSize: bigint): Promise<{
        chunk: Uint8Array;
        totalSize: bigint;
        totalChunks: bigint;
    } | null>;
    editMessage(messageId: bigint, senderName: string, newContent: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    editNote(id: NoteId, title: string, content: string, tags: Array<string>): Promise<boolean>;
    forwardMessage(originalMessageId: bigint, senderName: string): Promise<{
        __kind__: "ok";
        ok: bigint;
    } | {
        __kind__: "err";
        err: string;
    }>;
    getActivity(offset: bigint, limit: bigint): Promise<Array<ActivityEntry>>;
    getBookmarks(): Promise<Array<Bookmark>>;
    getChatBanStatus(senderName: string): Promise<{
        banExpiresAt: bigint;
        isBanned: boolean;
    }>;
    getFile(id: FileId): Promise<FilePublic | null>;
    getFileByToken(token: ShareToken): Promise<FilePublic | null>;
    getMessageCount(): Promise<bigint>;
    getMessages(limit: bigint): Promise<Array<ChatMessage>>;
    getNote(id: NoteId): Promise<NotePublic | null>;
    getNoteByToken(token: ShareToken): Promise<NotePublic | null>;
    getOnlineUsers(): Promise<Array<string>>;
    getPinnedMessages(): Promise<Array<ChatMessage>>;
    getReadReceipts(messageId: bigint): Promise<Array<string>>;
    getRecentNotes(limit: bigint): Promise<Array<NotePublic>>;
    getStorageStats(): Promise<{
        used: bigint;
        quota: bigint;
    }>;
    getStudySessions(): Promise<Array<StudySession>>;
    getTasks(): Promise<Array<Task>>;
    getTypingUsers(): Promise<Array<string>>;
    getUploadedSize(fileId: FileId): Promise<bigint>;
    isBookmarked(targetId: bigint, targetType: string): Promise<boolean>;
    isDuplicateFileName(name: string): Promise<boolean>;
    isDuplicateNoteTitle(title: string): Promise<boolean>;
    listFiles(): Promise<Array<FilePublic>>;
    listNotes(): Promise<Array<NotePublic>>;
    markDelivered(senderName: string, upToMessageId: bigint): Promise<void>;
    markFileCompressed(id: FileId, compressedSize: bigint): Promise<boolean>;
    markMessagesRead(senderName: string, upToMessageId: bigint): Promise<void>;
    markSessionComplete(id: bigint): Promise<{
        __kind__: "ok";
        ok: StudySession;
    } | {
        __kind__: "err";
        err: string;
    }>;
    markUploadComplete(fileId: FileId): Promise<boolean>;
    pinMessage(messageId: bigint): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    removeBookmark(id: bigint): Promise<boolean>;
    renameFile(id: FileId, newName: string): Promise<boolean>;
    renameNote(id: NoteId, newTitle: string): Promise<boolean>;
    reportViolation(senderName: string): Promise<bigint>;
    restoreNoteVersion(id: NoteId, versionIndex: bigint): Promise<boolean>;
    revokeFileShare(id: FileId): Promise<boolean>;
    revokeNoteShare(id: NoteId): Promise<boolean>;
    sendFileMessage(senderName: string, fileName: string, fileUrl: string, fileSize: bigint, fileType: string, replyToId: bigint | null): Promise<{
        __kind__: "ok";
        ok: bigint;
    } | {
        __kind__: "err";
        err: string;
    }>;
    sendMessage(senderName: string, content: string, replyToId: bigint | null): Promise<{
        __kind__: "ok";
        ok: bigint;
    } | {
        __kind__: "err";
        err: string;
    }>;
    setFileSubject(fileId: FileId, subject: string): Promise<boolean>;
    setTyping(senderName: string, isTyping: boolean): Promise<void>;
    shareFile(id: FileId): Promise<ShareToken | null>;
    shareNote(id: NoteId): Promise<ShareToken | null>;
    toggleBookmark(targetId: bigint, targetType: string, bookmarkLabel: string): Promise<boolean>;
    toggleFileFavorite(id: FileId): Promise<boolean>;
    toggleNoteFavorite(id: NoteId): Promise<boolean>;
    toggleNotePin(id: NoteId): Promise<boolean>;
    toggleTaskComplete(id: bigint): Promise<{
        __kind__: "ok";
        ok: Task;
    } | {
        __kind__: "err";
        err: string;
    }>;
    unbanUser(senderName: string): Promise<boolean>;
    unpinMessage(messageId: bigint): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    updatePresence(senderName: string): Promise<void>;
    updateStudySession(id: bigint, title: string, description: string, scheduledAt: bigint, durationMinutes: bigint, isCompleted: boolean): Promise<{
        __kind__: "ok";
        ok: StudySession;
    } | {
        __kind__: "err";
        err: string;
    }>;
    updateTask(id: bigint, title: string, description: string, dueDate: bigint, priority: string, isCompleted: boolean): Promise<{
        __kind__: "ok";
        ok: Task;
    } | {
        __kind__: "err";
        err: string;
    }>;
    uploadFile(input: FileUploadInput, blob: Uint8Array): Promise<FileId>;
    uploadFileWithStatus(input: FileUploadInput, blob: Uint8Array): Promise<{
        __kind__: "ok";
        ok: {
            id: FileId;
            status: string;
        };
    } | {
        __kind__: "err";
        err: string;
    }>;
}
