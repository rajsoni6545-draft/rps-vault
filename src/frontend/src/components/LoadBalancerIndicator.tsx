/**
 * LoadBalancerIndicator — Header indicator for the global operation queue.
 * Shows a spinning dot with queue count when heavy operations are active.
 * Lightweight — no polling loops, purely reactive to queue state.
 * Wrapped in SectionErrorBoundary — failure does not affect vault.
 */

import { Cpu } from "lucide-react";
import { useLoadBalancer } from "../hooks/useLoadBalancer";
import { SectionErrorBoundary } from "./SectionErrorBoundary";

interface Props {
  /** Externally controlled queue length (from shared loadBalancer instance) */
  queueLength?: number;
  isProcessing?: boolean;
}

function IndicatorContent({ queueLength = 0, isProcessing = false }: Props) {
  if (!isProcessing && queueLength === 0) return null;

  return (
    <div
      className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-primary/10 border border-primary/20 text-primary text-xs"
      title={`${queueLength} operation${queueLength !== 1 ? "s" : ""} queued`}
      data-ocid="loadbalancer.indicator"
    >
      <Cpu className="w-3 h-3 animate-pulse" />
      <span className="font-mono">{queueLength}</span>
    </div>
  );
}

/** Self-contained version — creates its own useLoadBalancer instance.
 * Use when you don't have a shared balancer instance. */
export function LoadBalancerIndicatorSelf() {
  return (
    <SectionErrorBoundary>
      <LoadBalancerIndicatorSelfInner />
    </SectionErrorBoundary>
  );
}

function LoadBalancerIndicatorSelfInner() {
  const { queueLength, isProcessing } = useLoadBalancer();
  return (
    <IndicatorContent queueLength={queueLength} isProcessing={isProcessing} />
  );
}

/** Props-driven version — use when sharing a loadBalancer instance across
 * components for a single global queue. */
export function LoadBalancerIndicator(props: Props) {
  return (
    <SectionErrorBoundary>
      <IndicatorContent {...props} />
    </SectionErrorBoundary>
  );
}
