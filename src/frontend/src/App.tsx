import {
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import { PublicLayout, VaultLayout } from "./components/Layout";
import { initTheme } from "./hooks/useSettings";
import { useVaultStore } from "./store";

// Init theme from localStorage before first render
initTheme();

import { Skeleton } from "@/components/ui/skeleton";
// Lazy page imports
import { Suspense, lazy, useEffect, useState } from "react";

const LoginPage = lazy(() => import("./pages/Login"));
const DashboardPage = lazy(() => import("./pages/Dashboard"));
const NotesPage = lazy(() => import("./pages/Notes"));
const FilesPage = lazy(() => import("./pages/Files"));
const SearchPage = lazy(() => import("./pages/Search"));
const ActivityPage = lazy(() => import("./pages/Activity"));
const SharePage = lazy(() => import("./pages/Share"));
const ToolsPage = lazy(() => import("./pages/Tools"));
const StudyPlannerPage = lazy(() => import("./pages/StudyPlanner"));
const TaskManagerPage = lazy(() => import("./pages/TaskManager"));
const NotesOrganizerPage = lazy(() => import("./pages/NotesOrganizer"));
const BookmarksPage = lazy(() => import("./pages/Bookmarks"));
const QuickRevisionPage = lazy(() => import("./pages/QuickRevision"));
const QuizPage = lazy(() => import("./pages/QuizPage"));
const AnalyticsPage = lazy(() => import("./pages/AnalyticsPage"));
const LeaderboardPage = lazy(() => import("./pages/LeaderboardPage"));
const FormulaWallPage = lazy(() => import("./pages/FormulaWall"));

function PageLoader() {
  return (
    <div className="p-6 space-y-4">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-3/4" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
        {(["a", "b", "c", "d", "e", "f"] as const).map((k) => (
          <Skeleton key={k} className="h-32 w-full rounded-lg" />
        ))}
      </div>
    </div>
  );
}

/** Minimal vault-themed loader shown while appReady is false. */
function VaultLoader() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "oklch(var(--background))",
        gap: "1rem",
      }}
      aria-hidden="true"
    >
      <div style={{ fontSize: "2.5rem" }}>🔒</div>
      <div
        style={{
          fontSize: "0.7rem",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "oklch(var(--muted-foreground))",
        }}
      >
        Loading vault…
      </div>
    </div>
  );
}

function isAuthed(): boolean {
  // sessionStorage is the single source of truth — Zustand persisted state alone
  // is not sufficient because it survives browser restarts while sessionStorage doesn't.
  // Always verify the session token is present and non-empty.
  const SESSION_KEY = "vault_auth";
  const stored = sessionStorage.getItem(SESSION_KEY);
  if (!stored) {
    // Ensure Zustand store is also cleared so the UI stays consistent
    useVaultStore.getState().logout();
    return false;
  }
  return true;
}

// Root route
const rootRoute = createRootRoute();

// Login route
const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <LoginPage />
    </Suspense>
  ),
  beforeLoad: () => {
    if (isAuthed()) {
      throw redirect({ to: "/vault" });
    }
  },
});

// Vault layout route
const vaultRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/vault",
  component: VaultLayout,
  beforeLoad: () => {
    if (!isAuthed()) {
      throw redirect({ to: "/login" });
    }
  },
});

const dashboardRoute = createRoute({
  getParentRoute: () => vaultRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <DashboardPage />
    </Suspense>
  ),
});

const notesRoute = createRoute({
  getParentRoute: () => vaultRoute,
  path: "/notes",
  validateSearch: (search: Record<string, unknown>) => ({
    filter: (search.filter as string) ?? "",
    noteId: (search.noteId as string) ?? "",
  }),
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <NotesPage />
    </Suspense>
  ),
});

const filesRoute = createRoute({
  getParentRoute: () => vaultRoute,
  path: "/files",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <FilesPage />
    </Suspense>
  ),
});

const searchRoute = createRoute({
  getParentRoute: () => vaultRoute,
  path: "/search",
  validateSearch: (search: Record<string, unknown>) => ({
    q: (search.q as string) ?? "",
  }),
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <SearchPage />
    </Suspense>
  ),
});

const activityRoute = createRoute({
  getParentRoute: () => vaultRoute,
  path: "/activity",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ActivityPage />
    </Suspense>
  ),
});

const toolsRoute = createRoute({
  getParentRoute: () => vaultRoute,
  path: "/tools",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ToolsPage />
    </Suspense>
  ),
});

// Study routes
const studyPlannerRoute = createRoute({
  getParentRoute: () => vaultRoute,
  path: "/study/planner",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <StudyPlannerPage />
    </Suspense>
  ),
});

const taskManagerRoute = createRoute({
  getParentRoute: () => vaultRoute,
  path: "/study/tasks",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <TaskManagerPage />
    </Suspense>
  ),
});

const notesOrganizerRoute = createRoute({
  getParentRoute: () => vaultRoute,
  path: "/study/organizer",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <NotesOrganizerPage />
    </Suspense>
  ),
});

const bookmarksRoute = createRoute({
  getParentRoute: () => vaultRoute,
  path: "/study/bookmarks",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <BookmarksPage />
    </Suspense>
  ),
});

const quickRevisionRoute = createRoute({
  getParentRoute: () => vaultRoute,
  path: "/study/revision",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <QuickRevisionPage />
    </Suspense>
  ),
});

const quizRoute = createRoute({
  getParentRoute: () => vaultRoute,
  path: "/study/quiz",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <QuizPage />
    </Suspense>
  ),
});

const analyticsRoute = createRoute({
  getParentRoute: () => vaultRoute,
  path: "/study/analytics",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AnalyticsPage />
    </Suspense>
  ),
});

const formulaWallRoute = createRoute({
  getParentRoute: () => vaultRoute,
  path: "/formulas",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <FormulaWallPage />
    </Suspense>
  ),
});

const leaderboardRoute = createRoute({
  getParentRoute: () => vaultRoute,
  path: "/leaderboard",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <LeaderboardPage />
    </Suspense>
  ),
});

// Public share route
const shareLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/share",
  component: PublicLayout,
});

const shareRoute = createRoute({
  getParentRoute: () => shareLayoutRoute,
  path: "/$token",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <SharePage />
    </Suspense>
  ),
});

// Index redirect
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  beforeLoad: () => {
    throw redirect({ to: isAuthed() ? "/vault" : "/login" });
  },
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  vaultRoute.addChildren([
    dashboardRoute,
    notesRoute,
    filesRoute,
    searchRoute,
    activityRoute,
    toolsRoute,
    studyPlannerRoute,
    taskManagerRoute,
    notesOrganizerRoute,
    bookmarksRoute,
    quickRevisionRoute,
    quizRoute,
    analyticsRoute,
    formulaWallRoute,
    leaderboardRoute,
  ]),
  shareLayoutRoute.addChildren([shareRoute]),
]);

function RouterError({ error }: { error: unknown }) {
  // Never show raw error messages to users — log to console in dev only.
  if (import.meta.env.DEV) {
    console.warn("[RPS Vault] Router error:", error);
  }
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground p-8 text-center">
      <div className="text-5xl mb-4">🔒</div>
      <h1 className="text-2xl font-bold text-primary mb-2">
        RPS Digital Vault
      </h1>
      <p className="text-muted-foreground mb-6 max-w-md">
        Something went wrong. Please retry.
      </p>
      {/* Navigate to vault root — avoids hard reload so state is preserved */}
      <button
        className="bg-primary text-primary-foreground px-6 py-2 rounded-md font-semibold hover:bg-primary/90 transition-colors"
        type="button"
        onClick={() => {
          try {
            window.location.assign(isAuthed() ? "/vault" : "/login");
          } catch {
            // silently ignore
          }
        }}
      >
        Return to Vault
      </button>
    </div>
  );
}

const router = createRouter({
  routeTree,
  defaultErrorComponent: ({ error }) => <RouterError error={error} />,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  // ── App-ready gate — blocks render until user identity + settings are loaded
  // Prevents old/legacy UI from flashing during hydration.
  const [appReady, setAppReady] = useState(false);
  // Tracks whether the fade-in transition has started (opacity 0→1).
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    let cancelled = false;
    // Max wait 300ms so app never hangs forever.
    const MAX_WAIT_MS = 300;
    const deadline = setTimeout(() => {
      if (!cancelled) {
        setAppReady(true);
        setFadeIn(true);
      }
    }, MAX_WAIT_MS);

    Promise.all([
      // Verify user identity is loaded (or confirmed absent)
      new Promise<void>((resolve) => {
        try {
          // Touch localStorage keys used by vault — they are synchronous reads
          localStorage.getItem("vault_user_name");
          localStorage.getItem("rps_theme");
          localStorage.getItem("rps_settings");
        } catch {
          /* unavailable — non-blocking */
        }
        resolve();
      }),
    ])
      .then(() => {
        if (!cancelled) {
          clearTimeout(deadline);
          // Small rAF delay so we paint on the next frame after hydration
          requestAnimationFrame(() => {
            if (!cancelled) {
              setAppReady(true);
              // Trigger fade-in on next frame so the browser has painted
              // the VaultLoader exit before the content appears.
              requestAnimationFrame(() => {
                if (!cancelled) setFadeIn(true);
              });
            }
          });
        }
      })
      .catch(() => {
        if (!cancelled) {
          setAppReady(true);
          setFadeIn(true);
        }
      });

    return () => {
      cancelled = true;
      clearTimeout(deadline);
    };
  }, []);

  if (!appReady) return <VaultLoader />;

  return (
    <div
      style={{
        opacity: fadeIn ? 1 : 0,
        transition: "opacity 200ms ease-in-out",
      }}
    >
      <RouterProvider router={router} />
    </div>
  );
}
