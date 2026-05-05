/**
 * SectionErrorBoundary — Isolates individual dashboard sections so that a
 * failure in one section does not crash the entire vault page.
 *
 * STABILITY RULES:
 * - When a section throws (e.g. a backend hook fails during render), this
 *   boundary shows a minimal inline fallback — never the full crash screen.
 * - Includes a "Try again" reset button so sections self-recover without
 *   requiring a page reload.
 * - NEVER calls window.location.reload() or propagates errors upward.
 */

import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  /** Optional fallback to show instead of the default one */
  fallback?: ReactNode;
  /** Whether to show a reset button in the default fallback (default: true) */
  showReset?: boolean;
}

interface State {
  hasError: boolean;
}

export class SectionErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
    this.handleReset = this.handleReset.bind(this);
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: unknown, info: ErrorInfo) {
    if (import.meta.env.DEV) {
      console.warn("[SectionErrorBoundary] Section render error:", error, info);
    }
  }

  handleReset() {
    try {
      this.setState({ hasError: false });
    } catch {
      // silently ignore — never crash the parent
    }
  }

  render() {
    if (this.state.hasError) {
      // Use provided fallback if supplied
      if (this.props.fallback) return this.props.fallback;

      const showReset = this.props.showReset !== false;

      return (
        <div
          className="flex flex-col items-center justify-center py-8 text-center gap-3"
          data-ocid="section-error-state"
        >
          <p className="text-xs text-muted-foreground">
            This section is temporarily unavailable.
          </p>
          {showReset && (
            <button
              type="button"
              onClick={this.handleReset}
              className="text-xs text-primary hover:underline transition-colors"
              data-ocid="section-error-retry-btn"
            >
              Try again
            </button>
          )}
        </div>
      );
    }
    return this.props.children;
  }
}
