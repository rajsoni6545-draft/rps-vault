interface OptimizingOverlayProps {
  show: boolean;
}

export function OptimizingOverlay({ show }: OptimizingOverlayProps) {
  if (!show) return null;
  return (
    <div
      className="optimizing-overlay"
      aria-label="Optimizing system"
      data-ocid="performance.optimizing_overlay"
    >
      <div style={{ textAlign: "center" }}>
        <p className="optimizing-text">⚡ Optimizing system…</p>
        <div className="optimizing-bar">
          <div className="optimizing-bar-fill" />
        </div>
      </div>
    </div>
  );
}
