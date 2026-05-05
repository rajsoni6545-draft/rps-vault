import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { Bookmark, StudySession, Task } from "../backend.d";

// ─── Study Sessions ──────────────────────────────────────────────────────────

export function useStudySessions() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<StudySession[]>({
    queryKey: ["study-sessions"],
    queryFn: async () => {
      try {
        if (!actor) return [];
        return await actor.getStudySessions();
      } catch (err) {
        if (import.meta.env.DEV) console.warn("[useStudySessions]", err);
        return [];
      }
    },
    enabled: !!actor && !isFetching,
    throwOnError: false,
  });
}

export function useAddStudySession() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args: {
      title: string;
      description: string;
      scheduledAt: number;
      durationMinutes: number;
    }) => {
      if (!actor) throw new Error("Backend not ready");
      return actor.addStudySession(
        args.title,
        args.description,
        BigInt(args.scheduledAt),
        BigInt(args.durationMinutes),
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["study-sessions"] }),
    onError: (err) => {
      if (import.meta.env.DEV) console.warn("[useAddStudySession]", err);
    },
  });
}

export function useMarkSessionComplete() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Backend not ready");
      const result = await actor.markSessionComplete(id);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["study-sessions"] }),
    onError: (err) => {
      if (import.meta.env.DEV) console.warn("[useMarkSessionComplete]", err);
    },
  });
}

export function useDeleteStudySession() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Backend not ready");
      return actor.deleteStudySession(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["study-sessions"] }),
    onError: (err) => {
      if (import.meta.env.DEV) console.warn("[useDeleteStudySession]", err);
    },
  });
}

// ─── Tasks ───────────────────────────────────────────────────────────────────

export function useTasks() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Task[]>({
    queryKey: ["tasks"],
    queryFn: async () => {
      try {
        if (!actor) return [];
        return await actor.getTasks();
      } catch (err) {
        if (import.meta.env.DEV) console.warn("[useTasks]", err);
        return [];
      }
    },
    enabled: !!actor && !isFetching,
    throwOnError: false,
  });
}

export function useAddTask() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args: {
      title: string;
      description: string;
      dueDate: number;
      priority: string;
    }) => {
      if (!actor) throw new Error("Backend not ready");
      return actor.addTask(
        args.title,
        args.description,
        BigInt(args.dueDate),
        args.priority,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tasks"] }),
    onError: (err) => {
      if (import.meta.env.DEV) console.warn("[useAddTask]", err);
    },
  });
}

export function useToggleTaskComplete() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Backend not ready");
      const result = await actor.toggleTaskComplete(id);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tasks"] }),
    onError: (err) => {
      if (import.meta.env.DEV) console.warn("[useToggleTaskComplete]", err);
    },
  });
}

export function useDeleteTask() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Backend not ready");
      return actor.deleteTask(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tasks"] }),
    onError: (err) => {
      if (import.meta.env.DEV) console.warn("[useDeleteTask]", err);
    },
  });
}

// ─── Bookmarks ───────────────────────────────────────────────────────────────

export function useBookmarks() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Bookmark[]>({
    queryKey: ["bookmarks"],
    queryFn: async () => {
      try {
        if (!actor) return [];
        return await actor.getBookmarks();
      } catch (err) {
        if (import.meta.env.DEV) console.warn("[useBookmarks]", err);
        return [];
      }
    },
    enabled: !!actor && !isFetching,
    throwOnError: false,
  });
}

export function useAddBookmark() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args: {
      targetId: bigint;
      targetType: string;
      bookmarkLabel: string;
    }) => {
      if (!actor) throw new Error("Backend not ready");
      return actor.addBookmark(
        args.targetId,
        args.targetType,
        args.bookmarkLabel,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["bookmarks"] }),
    onError: (err) => {
      if (import.meta.env.DEV) console.warn("[useAddBookmark]", err);
    },
  });
}

export function useRemoveBookmark() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Backend not ready");
      return actor.removeBookmark(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["bookmarks"] }),
    onError: (err) => {
      if (import.meta.env.DEV) console.warn("[useRemoveBookmark]", err);
    },
  });
}

export function useIsBookmarked(targetId: bigint, targetType: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<boolean>({
    queryKey: ["bookmarked", targetId.toString(), targetType],
    queryFn: async () => {
      try {
        if (!actor) return false;
        return await actor.isBookmarked(targetId, targetType);
      } catch {
        return false;
      }
    },
    enabled: !!actor && !isFetching,
    throwOnError: false,
  });
}
