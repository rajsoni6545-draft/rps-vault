import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { createActor } from "../backend";
import type { ChatBanStatus, ChatMessage } from "../types";

// ── Abuse filter ──────────────────────────────────────────────────────────────

const BLOCKED_WORDS = [
  "shit",
  "fuck",
  "bitch",
  "bastard",
  "asshole",
  "ass",
  "crap",
  "damn",
  "hell",
  "cunt",
  "dick",
  "piss",
  "cock",
  "slut",
  "whore",
  "nigger",
  "nigga",
  "faggot",
  "retard",
  "idiot",
  "stupid",
];

const BLOCKED_REGEX = new RegExp(
  `\\b(${BLOCKED_WORDS.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`,
  "gi",
);

export interface FilterResult {
  censored: string;
  violationCount: number;
}

export function filterMessage(text: string): FilterResult {
  let violationCount = 0;
  const seen = new Set<string>();
  const censored = text.replace(BLOCKED_REGEX, (match) => {
    const lower = match.toLowerCase();
    if (!seen.has(lower)) {
      seen.add(lower);
      violationCount++;
    }
    return "****";
  });
  return { censored, violationCount };
}

// ── Adapt backend ChatMessage → frontend ChatMessage ──────────────────────────

function adaptMessage(m: {
  id: bigint;
  senderName: string;
  content: string;
  isBlocked: boolean;
  timestamp: bigint;
  isDeleted: boolean;
  isEdited: boolean;
  editedAt?: bigint;
  replyToId?: bigint;
  replyToContent?: string;
  replyToSender?: string;
  isForwarded: boolean;
  isPinned: boolean;
  messageType: string;
  fileName?: string;
  fileUrl?: string;
  fileSize?: bigint;
  fileType?: string;
  deliveredTo: string[];
}): ChatMessage {
  return {
    id: m.id.toString(),
    senderName: m.senderName,
    content: m.content,
    isBlocked: m.isBlocked,
    timestamp: m.timestamp,
    isDeleted: m.isDeleted,
    isEdited: m.isEdited,
    editedAt: m.editedAt,
    replyToId: m.replyToId != null ? m.replyToId.toString() : undefined,
    replyToContent: m.replyToContent,
    replyToSender: m.replyToSender,
    isForwarded: m.isForwarded,
    isPinned: m.isPinned,
    messageType: m.messageType,
    fileName: m.fileName,
    fileUrl: m.fileUrl,
    fileSize: m.fileSize,
    fileType: m.fileType,
    deliveredTo: m.deliveredTo,
  };
}

// ── Connection status ─────────────────────────────────────────────────────────

export type ChatConnectionStatus =
  | "connecting"
  | "connected"
  | "reconnecting"
  | "failed"
  | "offline";

// Backoff delays in ms: 1s → 2s → 4s → 6s
// Backoff delays in ms: 1s → 2s → 4s
const BACKOFF_DELAYS = [1000, 2000, 4000];
// Max reconnect attempts before marking as failed
// Max reconnect attempts before marking as failed (not offline)
const MAX_RECONNECT_ATTEMPTS = 3;

/**
 * Returns the real connection status of the chat actor.
 *
 * KEY FIX: performs a real health check (getMessages call) after actor becomes
 * non-null before declaring 'connected'. Increments reconnectKey only as a
 * force-remount mechanism — capped at MAX_RECONNECT_ATTEMPTS. After max
 * failures, falls back to offline mode (localStorage only).
 */
export function useChatConnectionStatus(): {
  connectionStatus: ChatConnectionStatus;
  actorReady: boolean;
  reconnectKey: number;
  forceRetry: () => void;
  offlineMessages: ChatMessage[];
  sendOfflineMessage: (msg: ChatMessage) => void;
} {
  const { actor, isFetching } = useActor(createActor);
  const qc = useQueryClient();

  const [connectionStatus, setConnectionStatus] =
    useState<ChatConnectionStatus>("connecting");
  const [actorReady, setActorReady] = useState(false);
  const [reconnectKey, setReconnectKey] = useState(0);
  // offlineMessages kept for API compatibility — chat is online-only but we
  // preserve the field so callers don't break
  const [offlineMessages] = useState<ChatMessage[]>([]);

  const everConnectedRef = useRef(false);
  const retryCountRef = useRef(0);
  const retryTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isRetryingRef = useRef(false);
  const healthCheckInFlightRef = useRef(false);
  // 5-second connection timeout guard
  const connectTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearRetryTimer = useCallback(() => {
    if (retryTimerRef.current) {
      clearTimeout(retryTimerRef.current);
      retryTimerRef.current = null;
    }
  }, []);

  const clearConnectTimeout = useCallback(() => {
    if (connectTimeoutRef.current) {
      clearTimeout(connectTimeoutRef.current);
      connectTimeoutRef.current = null;
    }
  }, []);

  // Force remount of ChatInner — clears stale query cache too
  const triggerReconnect = useCallback(
    (attemptNumber: number) => {
      console.log(
        `[Chat] Retry attempt #${attemptNumber}/${MAX_RECONNECT_ATTEMPTS} — remounting ChatInner`,
      );
      setReconnectKey((k) => k + 1);
      try {
        qc.removeQueries({ queryKey: ["chat-messages"] });
        qc.removeQueries({ queryKey: ["chat-ban"] });
        qc.removeQueries({ queryKey: ["chat-online"] });
        qc.removeQueries({ queryKey: ["chat-typing"] });
        qc.removeQueries({ queryKey: ["chat-pinned"] });
      } catch {
        /* safe */
      }
    },
    [qc],
  );

  const scheduleRetry = useCallback(() => {
    if (isRetryingRef.current) return;
    isRetryingRef.current = true;

    const runNextAttempt = () => {
      // Hard cap — after MAX_RECONNECT_ATTEMPTS, mark as FAILED, never loop again
      if (retryCountRef.current >= MAX_RECONNECT_ATTEMPTS) {
        isRetryingRef.current = false;
        setActorReady(false);
        setConnectionStatus("failed");
        console.log(
          `[Chat] Failed after max retries (${MAX_RECONNECT_ATTEMPTS}) — showing failed state`,
        );
        return;
      }

      const delay =
        BACKOFF_DELAYS[retryCountRef.current] ??
        BACKOFF_DELAYS[BACKOFF_DELAYS.length - 1];
      retryCountRef.current++;

      console.log(
        `[Chat] Retry attempt #${retryCountRef.current}/${MAX_RECONNECT_ATTEMPTS} scheduled in ${delay}ms`,
      );
      setConnectionStatus("reconnecting");

      retryTimerRef.current = setTimeout(() => {
        retryTimerRef.current = null;
        // Trigger remount so useActor re-initialises — then the useEffect health
        // check will either succeed (connected) or call scheduleRetry again.
        triggerReconnect(retryCountRef.current);
        // Release the lock so the next health-check failure can re-enter.
        isRetryingRef.current = false;
      }, delay);
    };

    runNextAttempt();
  }, [triggerReconnect]);

  useEffect(() => {
    try {
      const rawReady = !!actor && !isFetching;

      if (rawReady && !healthCheckInFlightRef.current) {
        // 5-second timeout: if health check doesn't respond, treat as failed
        clearConnectTimeout();
        connectTimeoutRef.current = setTimeout(() => {
          if (healthCheckInFlightRef.current) {
            healthCheckInFlightRef.current = false;
            console.warn("[Chat] Health check timed out after 5s");
            setActorReady(false);
            setConnectionStatus(
              everConnectedRef.current ? "reconnecting" : "connecting",
            );
            if (!isRetryingRef.current) scheduleRetry();
          }
        }, 5000);

        healthCheckInFlightRef.current = true;
        console.log("[Chat] Actor available — running health check");

        actor
          .getMessages(BigInt(1))
          .then(() => {
            // Health check passed
            clearConnectTimeout();
            healthCheckInFlightRef.current = false;
            everConnectedRef.current = true;
            retryCountRef.current = 0;
            isRetryingRef.current = false;
            clearRetryTimer();
            setActorReady(true);
            setConnectionStatus("connected");
            console.log("[Chat] Connected");
          })
          .catch((err) => {
            clearConnectTimeout();
            healthCheckInFlightRef.current = false;
            console.warn("[Chat] Health check failed:", err);
            setActorReady(false);
            setConnectionStatus(
              everConnectedRef.current ? "reconnecting" : "connecting",
            );
            if (!isRetryingRef.current) scheduleRetry();
          });
      } else if (!rawReady) {
        setActorReady(false);
        if (!everConnectedRef.current) {
          setConnectionStatus("connecting");
          console.log("[Chat] Connecting");
        } else if (connectionStatus !== "failed") {
          setConnectionStatus("reconnecting");
          console.log("[Chat] Connection failed - actor is null");
        }
        if (!isRetryingRef.current && connectionStatus !== "failed") {
          scheduleRetry();
        }
      }
    } catch {
      /* isolation — never propagate */
    }

    return () => {
      // Don't clear on every render, only on unmount
    };
  }, [
    actor,
    isFetching,
    clearRetryTimer,
    clearConnectTimeout,
    scheduleRetry,
    connectionStatus,
  ]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      clearRetryTimer();
      clearConnectTimeout();
      isRetryingRef.current = false;
    };
  }, [clearRetryTimer, clearConnectTimeout]);

  const forceRetry = useCallback(() => {
    try {
      console.log("[Chat] Manual retry triggered — resetting attempt counter");
      retryCountRef.current = 0;
      isRetryingRef.current = false;
      healthCheckInFlightRef.current = false;
      clearRetryTimer();
      clearConnectTimeout();
      setConnectionStatus(
        everConnectedRef.current ? "reconnecting" : "connecting",
      );
      triggerReconnect(0);
      // Restart retry loop from scratch
      scheduleRetry();
    } catch {
      /* safe */
    }
  }, [clearRetryTimer, clearConnectTimeout, triggerReconnect, scheduleRetry]);

  const sendOfflineMessage = useCallback((_msg: ChatMessage) => {
    // Online-only chat — no offline storage. No-op kept for API compatibility.
  }, []);

  return {
    connectionStatus,
    actorReady,
    reconnectKey,
    forceRetry,
    offlineMessages,
    sendOfflineMessage,
  };
}

// ── Queries ───────────────────────────────────────────────────────────────────

/** Poll messages every 1.5 seconds while chat is open */
export function useChatMessages(enabled: boolean) {
  const { actor, isFetching } = useActor(createActor);
  const qc = useQueryClient();

  // Track if actor has ever been non-null so we can run even after brief null blips
  const actorRef = useRef(actor);
  actorRef.current = actor;

  return useQuery<ChatMessage[]>({
    queryKey: ["chat-messages"],
    queryFn: async () => {
      try {
        // Use latest actor ref to survive brief isFetching flips
        const a = actorRef.current ?? actor;
        if (!a) return [];
        const msgs = await a.getMessages(BigInt(80));
        const result = msgs
          .map(adaptMessage)
          .sort((a, b) =>
            a.timestamp < b.timestamp ? -1 : a.timestamp > b.timestamp ? 1 : 0,
          );
        console.log(
          `[Chat] Message flow OK — ${result.length} messages loaded`,
        );
        return result;
      } catch (err) {
        if (import.meta.env.DEV) console.warn("[useChatMessages]", err);
        // On fetch failure, schedule a query invalidation to trigger reconnect
        try {
          setTimeout(
            () => qc.invalidateQueries({ queryKey: ["chat-messages"] }),
            1000,
          );
        } catch {
          /* safe */
        }
        return [];
      }
    },
    // Allow query to run if actor is available; use actorRef fallback for brief nulls
    enabled: enabled && (!!actor || !!actorRef.current) && !isFetching,
    refetchInterval: enabled ? 1500 : false,
    throwOnError: false,
  });
}

/** Poll pinned messages */
export function usePinnedMessages(enabled: boolean) {
  const { actor, isFetching } = useActor(createActor);
  const actorRef = useRef(actor);
  actorRef.current = actor;
  return useQuery<ChatMessage[]>({
    queryKey: ["chat-pinned"],
    queryFn: async () => {
      try {
        const a = actorRef.current ?? actor;
        if (!a) return [];
        const msgs = await a.getPinnedMessages();
        return msgs.map(adaptMessage);
      } catch {
        return [];
      }
    },
    enabled: enabled && (!!actor || !!actorRef.current) && !isFetching,
    refetchInterval: enabled ? 15000 : false,
    throwOnError: false,
  });
}

/** Ban status for current user, polled every 10 seconds */
export function useChatBanStatus(senderName: string, enabled: boolean) {
  const { actor, isFetching } = useActor(createActor);
  const actorRef = useRef(actor);
  actorRef.current = actor;
  return useQuery<ChatBanStatus>({
    queryKey: ["chat-ban", senderName],
    queryFn: async () => {
      try {
        const a = actorRef.current ?? actor;
        if (!a || !senderName)
          return { isBanned: false, banExpiresAt: BigInt(0) };
        const status = await a.getChatBanStatus(senderName);
        return { isBanned: status.isBanned, banExpiresAt: status.banExpiresAt };
      } catch {
        return { isBanned: false, banExpiresAt: BigInt(0) };
      }
    },
    enabled:
      enabled && (!!actor || !!actorRef.current) && !isFetching && !!senderName,
    refetchInterval: enabled ? 10000 : false,
    throwOnError: false,
  });
}

/** Online users, polled every 5 seconds */
export function useOnlineUsers(enabled: boolean) {
  const { actor, isFetching } = useActor(createActor);
  const actorRef = useRef(actor);
  actorRef.current = actor;
  return useQuery<string[]>({
    queryKey: ["chat-online"],
    queryFn: async () => {
      try {
        const a = actorRef.current ?? actor;
        if (!a) return [];
        return await a.getOnlineUsers();
      } catch {
        return [];
      }
    },
    enabled: enabled && (!!actor || !!actorRef.current) && !isFetching,
    refetchInterval: enabled ? 5000 : false,
    throwOnError: false,
  });
}

/** Typing users, polled every 2 seconds */
export function useTypingUsers(enabled: boolean) {
  const { actor, isFetching } = useActor(createActor);
  const actorRef = useRef(actor);
  actorRef.current = actor;
  return useQuery<string[]>({
    queryKey: ["chat-typing"],
    queryFn: async () => {
      try {
        const a = actorRef.current ?? actor;
        if (!a) return [];
        return await a.getTypingUsers();
      } catch {
        return [];
      }
    },
    enabled: enabled && (!!actor || !!actorRef.current) && !isFetching,
    refetchInterval: enabled ? 2000 : false,
    throwOnError: false,
  });
}

// ── Mutations ─────────────────────────────────────────────────────────────────

/** Send a text message */
export function useSendMessage() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async ({
      senderName,
      content,
      replyToId,
    }: { senderName: string; content: string; replyToId?: string }) => {
      if (!actor) {
        throw new Error("Chat is reconnecting, please wait a moment");
      }

      const { censored, violationCount } = filterMessage(content);

      if (violationCount > 0) {
        try {
          const totalViolations = await actor.reportViolation(senderName);
          toast.warning("Your message contained inappropriate content.", {
            duration: 4000,
          });
          if (Number(totalViolations) >= 5) {
            await actor.banUser(senderName, BigInt(15));
            qc.invalidateQueries({ queryKey: ["chat-ban", senderName] });
            throw new Error("BANNED");
          }
        } catch (err) {
          if (err instanceof Error && err.message === "BANNED") throw err;
          if (import.meta.env.DEV)
            console.warn("[useSendMessage] reportViolation failed:", err);
        }
      }

      const replyId = replyToId != null ? BigInt(replyToId) : null;
      const result = await actor.sendMessage(senderName, censored, replyId);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["chat-messages"] });
    },
    onError: (err) => {
      if (err instanceof Error && err.message === "BANNED") return;
      console.warn("[Chat] sendMessage failed:", err);
    },
    throwOnError: false,
  });
}

/** Edit an existing message */
export function useEditMessage() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async ({
      messageId,
      senderName,
      newContent,
    }: { messageId: string; senderName: string; newContent: string }) => {
      if (!actor) throw new Error("Backend not ready");
      const { censored } = filterMessage(newContent);
      const result = await actor.editMessage(
        BigInt(messageId),
        senderName,
        censored,
      );
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["chat-messages"] });
    },
    throwOnError: false,
  });
}

/** Delete a message (soft-delete) */
export function useDeleteMessage() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async ({
      messageId,
      senderName,
    }: { messageId: string; senderName: string }) => {
      if (!actor) throw new Error("Backend not ready");
      const result = await actor.deleteMessage(BigInt(messageId), senderName);
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["chat-messages"] });
    },
    throwOnError: false,
  });
}

/** Forward a message */
export function useForwardMessage() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async ({
      originalMessageId,
      senderName,
    }: { originalMessageId: string; senderName: string }) => {
      if (!actor) throw new Error("Backend not ready");
      const result = await actor.forwardMessage(
        BigInt(originalMessageId),
        senderName,
      );
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["chat-messages"] });
    },
    throwOnError: false,
  });
}

/** Pin / unpin a message */
export function usePinMessage() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async ({
      messageId,
      isPinned,
    }: { messageId: string; isPinned: boolean }) => {
      if (!actor) throw new Error("Backend not ready");
      const result = isPinned
        ? await actor.unpinMessage(BigInt(messageId))
        : await actor.pinMessage(BigInt(messageId));
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["chat-messages"] });
      qc.invalidateQueries({ queryKey: ["chat-pinned"] });
    },
    throwOnError: false,
  });
}

/** Send a file message */
export function useSendFileMessage() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async ({
      senderName,
      fileName,
      fileUrl,
      fileSize,
      fileType,
      replyToId,
    }: {
      senderName: string;
      fileName: string;
      fileUrl: string;
      fileSize: number;
      fileType: string;
      replyToId?: string;
    }) => {
      if (!actor) throw new Error("Backend not ready");
      const replyId = replyToId != null ? BigInt(replyToId) : null;
      const result = await actor.sendFileMessage(
        senderName,
        fileName,
        fileUrl,
        BigInt(fileSize),
        fileType,
        replyId,
      );
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["chat-messages"] });
    },
    throwOnError: false,
  });
}

/** Update presence (call every 20s) */
export function useUpdatePresence() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async (senderName: string) => {
      try {
        if (!actor || !senderName) return;
        await actor.updatePresence(senderName);
      } catch {
        /* silent */
      }
    },
    throwOnError: false,
  });
}

/** Set typing status */
export function useSetTyping() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async ({
      senderName,
      isTyping,
    }: { senderName: string; isTyping: boolean }) => {
      try {
        if (!actor || !senderName) return;
        await actor.setTyping(senderName, isTyping);
      } catch {
        /* silent */
      }
    },
    throwOnError: false,
  });
}

/** Mark messages as read */
export function useMarkMessagesRead() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async ({
      senderName,
      upToMessageId,
    }: { senderName: string; upToMessageId: string }) => {
      try {
        if (!actor || !senderName) return;
        await actor.markMessagesRead(senderName, BigInt(upToMessageId));
      } catch {
        /* silent */
      }
    },
    throwOnError: false,
  });
}

/** Fetch read receipts for a specific message */
export function useReadReceipts(messageId: string | null, enabled: boolean) {
  const { actor, isFetching } = useActor(createActor);
  const actorRef = useRef(actor);
  actorRef.current = actor;
  return useQuery<string[]>({
    queryKey: ["chat-read-receipts", messageId],
    queryFn: async () => {
      try {
        const a = actorRef.current ?? actor;
        if (!a || !messageId) return [];
        return await a.getReadReceipts(BigInt(messageId));
      } catch {
        return [];
      }
    },
    enabled:
      enabled && (!!actor || !!actorRef.current) && !isFetching && !!messageId,
    refetchInterval: enabled ? 5000 : false,
    throwOnError: false,
  });
}

/** Mark message as delivered */
export function useMarkDelivered() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async ({
      senderName,
      upToMessageId,
    }: { senderName: string; upToMessageId: string }) => {
      try {
        if (!actor || !senderName) return;
        await actor.markDelivered(senderName, BigInt(upToMessageId));
      } catch {
        /* silent */
      }
    },
    throwOnError: false,
  });
}

// ── Formatters ────────────────────────────────────────────────────────────────

export function formatRelativeTime(timestamp: bigint): string {
  try {
    const ms = Number(timestamp / BigInt(1_000_000));
    const now = Date.now();
    const diff = now - ms;
    if (diff < 60_000) return "just now";
    if (diff < 3_600_000) return `${Math.floor(diff / 60_000)}m ago`;
    if (diff < 86_400_000) return `${Math.floor(diff / 3_600_000)}h ago`;
    return `${Math.floor(diff / 86_400_000)}d ago`;
  } catch {
    return "";
  }
}

export function formatBanCountdown(banExpiresAt: bigint): string {
  try {
    const expiresMs = Number(banExpiresAt / BigInt(1_000_000));
    const remainMs = expiresMs - Date.now();
    if (remainMs <= 0) return "0 minutes";
    const minutes = Math.ceil(remainMs / 60_000);
    return `${minutes} minute${minutes === 1 ? "" : "s"}`;
  } catch {
    return "a few minutes";
  }
}

export function formatFileSize(bytes?: bigint): string {
  try {
    if (bytes == null) return "";
    const n = Number(bytes);
    if (n < 1024) return `${n} B`;
    if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
    return `${(n / (1024 * 1024)).toFixed(1)} MB`;
  } catch {
    return "";
  }
}
