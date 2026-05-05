import { j as jsxRuntimeExports, d as cn, ay as useActor, az as useQuery, aA as useQueryClient, aB as useMutation, aC as createActor } from "./index-DejwtqRQ.js";
function Card({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card",
      className: cn(
        "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm",
        className
      ),
      ...props
    }
  );
}
function CardHeader({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card-header",
      className: cn(
        "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6",
        className
      ),
      ...props
    }
  );
}
function CardContent({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card-content",
      className: cn("px-6", className),
      ...props
    }
  );
}
function useStudySessions() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["study-sessions"],
    queryFn: async () => {
      try {
        if (!actor) return [];
        return await actor.getStudySessions();
      } catch (err) {
        return [];
      }
    },
    enabled: !!actor && !isFetching,
    throwOnError: false
  });
}
function useAddStudySession() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args) => {
      if (!actor) throw new Error("Backend not ready");
      return actor.addStudySession(
        args.title,
        args.description,
        BigInt(args.scheduledAt),
        BigInt(args.durationMinutes)
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["study-sessions"] }),
    onError: (err) => {
    }
  });
}
function useMarkSessionComplete() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Backend not ready");
      const result = await actor.markSessionComplete(id);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["study-sessions"] }),
    onError: (err) => {
    }
  });
}
function useDeleteStudySession() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Backend not ready");
      return actor.deleteStudySession(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["study-sessions"] }),
    onError: (err) => {
    }
  });
}
function useTasks() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["tasks"],
    queryFn: async () => {
      try {
        if (!actor) return [];
        return await actor.getTasks();
      } catch (err) {
        return [];
      }
    },
    enabled: !!actor && !isFetching,
    throwOnError: false
  });
}
function useAddTask() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args) => {
      if (!actor) throw new Error("Backend not ready");
      return actor.addTask(
        args.title,
        args.description,
        BigInt(args.dueDate),
        args.priority
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tasks"] }),
    onError: (err) => {
    }
  });
}
function useToggleTaskComplete() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Backend not ready");
      const result = await actor.toggleTaskComplete(id);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tasks"] }),
    onError: (err) => {
    }
  });
}
function useDeleteTask() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Backend not ready");
      return actor.deleteTask(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tasks"] }),
    onError: (err) => {
    }
  });
}
function useBookmarks() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["bookmarks"],
    queryFn: async () => {
      try {
        if (!actor) return [];
        return await actor.getBookmarks();
      } catch (err) {
        return [];
      }
    },
    enabled: !!actor && !isFetching,
    throwOnError: false
  });
}
function useAddBookmark() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args) => {
      if (!actor) throw new Error("Backend not ready");
      return actor.addBookmark(
        args.targetId,
        args.targetType,
        args.bookmarkLabel
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["bookmarks"] }),
    onError: (err) => {
    }
  });
}
function useRemoveBookmark() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Backend not ready");
      return actor.removeBookmark(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["bookmarks"] }),
    onError: (err) => {
    }
  });
}
export {
  Card as C,
  useMarkSessionComplete as a,
  useDeleteStudySession as b,
  CardHeader as c,
  CardContent as d,
  useAddStudySession as e,
  useTasks as f,
  useAddTask as g,
  useToggleTaskComplete as h,
  useDeleteTask as i,
  useBookmarks as j,
  useAddBookmark as k,
  useRemoveBookmark as l,
  useStudySessions as u
};
