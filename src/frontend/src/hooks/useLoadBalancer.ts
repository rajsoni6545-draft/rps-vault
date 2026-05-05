/**
 * useLoadBalancer — Monitors and queues concurrent heavy operations.
 * Max 3 concurrent heavy operations. Light operations proceed immediately.
 * ISOLATED: failure never affects vault or other features.
 * No infinite loops — queue is processed only when tasks are added.
 */

import { useCallback, useRef, useState } from "react";

const MAX_CONCURRENT = 3;

export type TaskPriority = "light" | "heavy";

interface Task {
  id: string;
  fn: () => Promise<void>;
  priority: TaskPriority;
}

export function useLoadBalancer() {
  const [queueLength, setQueueLength] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const activeCountRef = useRef(0);
  const queueRef = useRef<Task[]>([]);

  const runNext = useCallback(() => {
    try {
      while (
        activeCountRef.current < MAX_CONCURRENT &&
        queueRef.current.length > 0
      ) {
        const task = queueRef.current.shift();
        if (!task) break;
        activeCountRef.current += 1;
        setQueueLength(queueRef.current.length);
        if (activeCountRef.current > 0) setIsProcessing(true);

        task
          .fn()
          .catch(() => {
            // Task failure is isolated — don't propagate
          })
          .finally(() => {
            try {
              activeCountRef.current = Math.max(0, activeCountRef.current - 1);
              if (
                activeCountRef.current === 0 &&
                queueRef.current.length === 0
              ) {
                setIsProcessing(false);
              }
              setQueueLength(queueRef.current.length);
              runNext();
            } catch {
              // isolated
            }
          });
      }
    } catch {
      // isolated
    }
  }, []);

  const enqueue = useCallback(
    (fn: () => Promise<void>, priority: TaskPriority = "heavy"): string => {
      const id = `task-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      try {
        if (priority === "light") {
          // Light operations always run immediately — no queuing
          fn().catch(() => {
            // isolated
          });
          return id;
        }

        const task: Task = { id, fn, priority };
        queueRef.current.push(task);
        setQueueLength(queueRef.current.length);
        setIsProcessing(true);
        runNext();
      } catch {
        // isolated
      }
      return id;
    },
    [runNext],
  );

  const clearQueue = useCallback(() => {
    try {
      queueRef.current = [];
      setQueueLength(0);
      if (activeCountRef.current === 0) setIsProcessing(false);
    } catch {
      // isolated
    }
  }, []);

  return {
    enqueue,
    queueLength,
    isProcessing,
    activeCount: activeCountRef.current,
    clearQueue,
  };
}
