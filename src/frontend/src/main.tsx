import { InternetIdentityProvider } from "@caffeineai/core-infrastructure";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

BigInt.prototype.toJSON = function () {
  return this.toString();
};

declare global {
  interface BigInt {
    toJSON(): string;
  }
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 2, // 2 min
      // Only retry once — backend may be unavailable during initial deployment
      retry: 1,
      // CRITICAL: Never propagate query errors to React's error boundary.
      // When the backend canister is unavailable (env.json has "undefined" values),
      // queries fail silently and return undefined data — the vault stays usable.
      throwOnError: false,
    },
    mutations: {
      // Never throw mutation errors to the React tree either
      throwOnError: false,
    },
  },
});

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

/**
 * AppErrorBoundary — Last-resort safety net for true JavaScript render errors.
 *
 * STABILITY RULES:
 * - NEVER calls window.location.reload() — always offers inline recovery.
 * - Treated as recoverable: clicking "Try Again" clears hasError state so
 *   the vault renders normally without a hard reload.
 * - All query errors are prevented from reaching this boundary via
 *   throwOnError: false in QueryClient + SectionErrorBoundary in Dashboard.
 * - This boundary only fires for actual React render crashes (e.g. null
 *   dereference in JSX), never for async data errors.
 */
class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: "" };
    this.handleReset = this.handleReset.bind(this);
  }

  static getDerivedStateFromError(_error: unknown): ErrorBoundaryState {
    // Never expose raw error messages to users — always a friendly message.
    return {
      hasError: true,
      errorMessage: "Something went wrong. Please retry.",
    };
  }

  componentDidCatch(error: unknown, info: React.ErrorInfo) {
    // Log real error only in dev mode — never shown to users.
    if (import.meta.env.DEV) {
      console.warn(
        "[RPS Vault] AppErrorBoundary caught render error:",
        error,
        info,
      );
    }
  }

  handleReset() {
    // Clear error state WITHOUT reloading the page.
    // The vault re-renders from scratch with a clean state.
    try {
      this.setState({ hasError: false, errorMessage: "" });
    } catch {
      // If setState itself fails, fall back to a soft navigation to root
      // (this should never happen, but is here as an absolute last resort)
      try {
        window.location.assign("/");
      } catch {
        // silently ignore
      }
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: "#0a0a0a",
            color: "#e5e5e5",
            fontFamily: "system-ui, sans-serif",
            padding: "2rem",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🔒</div>
          <h1
            style={{
              fontSize: "1.5rem",
              fontWeight: 700,
              marginBottom: "0.5rem",
              color: "#4ade80",
            }}
          >
            RPS Digital Vault
          </h1>
          <p
            style={{
              color: "#9ca3af",
              marginBottom: "1.5rem",
              maxWidth: "400px",
            }}
          >
            {this.state.errorMessage}
          </p>

          {/* Primary: reset without reload */}
          <button
            onClick={this.handleReset}
            style={{
              background: "#16a34a",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              padding: "0.6rem 1.5rem",
              cursor: "pointer",
              fontSize: "0.9rem",
              fontWeight: 600,
              marginBottom: "0.75rem",
            }}
            type="button"
          >
            Try Again
          </button>

          {/* Secondary: go to login as a safe recovery path */}
          <button
            onClick={() => {
              try {
                sessionStorage.clear();
                window.location.href = "/login";
              } catch {
                this.handleReset();
              }
            }}
            style={{
              background: "transparent",
              color: "#6b7280",
              border: "1px solid #374151",
              borderRadius: "6px",
              padding: "0.5rem 1.25rem",
              cursor: "pointer",
              fontSize: "0.8rem",
            }}
            type="button"
          >
            Return to Login
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <AppErrorBoundary>
    <QueryClientProvider client={queryClient}>
      <InternetIdentityProvider>
        <App />
      </InternetIdentityProvider>
    </QueryClientProvider>
  </AppErrorBoundary>,
);

// Remove the pre-render loading screen and reveal the app once React has mounted.
// Runs after the synchronous render completes — no flash of old UI.
requestAnimationFrame(() => {
  try {
    const loader = document.getElementById("vault-loading");
    const root = document.getElementById("root");
    if (loader) loader.classList.add("vault-hidden");
    if (root) root.classList.add("vault-ready");
    // Clean up loader from DOM after animation
    if (loader) {
      setTimeout(() => {
        try {
          loader.remove();
        } catch {
          /* ignore */
        }
      }, 500);
    }
  } catch {
    // Never crash main app if loading screen cleanup fails
  }
});
