/**
 * useTaskQueue — global background task queue.
 * Tasks registered here appear in the TaskQueueDrawer.
 * Context-based so any component can add/update tasks.
 */

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
} from "react";

export type TaskStatus = "pending" | "running" | "complete" | "failed";

export interface QueueTask {
  id: string;
  name: string;
  type: string;
  progress: number; // 0–100
  status: TaskStatus;
  cancellable: boolean;
  createdAt: number;
  completedAt?: number;
}

interface TaskQueueContextValue {
  tasks: QueueTask[];
  addTask: (
    name: string,
    type: string,
    options?: { cancellable?: boolean },
  ) => string;
  updateTask: (
    id: string,
    patch: Partial<Pick<QueueTask, "progress" | "status">>,
  ) => void;
  removeTask: (id: string) => void;
  cancelTask: (id: string) => void;
}

export const TaskQueueContext = createContext<TaskQueueContextValue | null>(
  null,
);

export function useTaskQueue(): TaskQueueContextValue {
  const ctx = useContext(TaskQueueContext);
  if (!ctx) {
    // Fallback so components outside provider don't crash
    return {
      tasks: [],
      addTask: () => "",
      updateTask: () => {},
      removeTask: () => {},
      cancelTask: () => {},
    };
  }
  return ctx;
}

/**
 * useTaskQueueProvider — call once at a high level to create the context value.
 */
export function useTaskQueueProvider(): TaskQueueContextValue {
  const [tasks, setTasks] = useState<QueueTask[]>([]);
  const counterRef = useRef(0);
  // Auto-dismiss completed tasks after 5s
  const dismissTimers = useRef<Map<string, ReturnType<typeof setTimeout>>>(
    new Map(),
  );

  const scheduleDismiss = useCallback((id: string) => {
    // Clear any existing timer for this task
    const existing = dismissTimers.current.get(id);
    if (existing) clearTimeout(existing);
    const timer = setTimeout(() => {
      setTasks((prev) => prev.filter((t) => t.id !== id));
      dismissTimers.current.delete(id);
    }, 5000);
    dismissTimers.current.set(id, timer);
  }, []);

  const addTask = useCallback(
    (
      name: string,
      type: string,
      options?: { cancellable?: boolean },
    ): string => {
      try {
        const id = `task-${++counterRef.current}-${Date.now()}`;
        const task: QueueTask = {
          id,
          name,
          type,
          progress: 0,
          status: "pending",
          cancellable: options?.cancellable ?? false,
          createdAt: Date.now(),
        };
        setTasks((prev) => [task, ...prev]);
        return id;
      } catch {
        return "";
      }
    },
    [],
  );

  const updateTask = useCallback(
    (id: string, patch: Partial<Pick<QueueTask, "progress" | "status">>) => {
      try {
        setTasks((prev) =>
          prev.map((t) => {
            if (t.id !== id) return t;
            const updated: QueueTask = { ...t, ...patch };
            if (patch.status === "complete" || patch.status === "failed") {
              updated.completedAt = Date.now();
              if (patch.status === "complete") scheduleDismiss(id);
            }
            return updated;
          }),
        );
      } catch {
        // silently ignore
      }
    },
    [scheduleDismiss],
  );

  const removeTask = useCallback((id: string) => {
    try {
      const timer = dismissTimers.current.get(id);
      if (timer) {
        clearTimeout(timer);
        dismissTimers.current.delete(id);
      }
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch {
      // silently ignore
    }
  }, []);

  const cancelTask = useCallback(
    (id: string) => {
      updateTask(id, { status: "failed", progress: 0 });
    },
    [updateTask],
  );

  return { tasks, addTask, updateTask, removeTask, cancelTask };
}
