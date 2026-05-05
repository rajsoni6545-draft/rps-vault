/**
 * ResourceMonitorWidget — compact widget showing estimated CPU (FPS), memory,
 * and battery. Starts monitoring when opened, stops when closed.
 * Designed for Settings → Advanced. Isolated in SectionErrorBoundary.
 */

import { SectionErrorBoundary } from "@/components/SectionErrorBoundary";
import { useResourceMonitor } from "@/hooks/useResourceMonitor";
import {
  Activity,
  Battery,
  BatteryCharging,
  Cpu,
  MemoryStick,
} from "lucide-react";
import { useEffect, useState } from "react";

function fpsColor(fps: number): string {
  if (fps >= 50) return "text-green-500";
  if (fps >= 30) return "text-yellow-500";
  return "text-destructive";
}

function memoryColor(mb: number | null): string {
  if (mb === null) return "text-muted-foreground";
  if (mb < 50) return "text-green-500";
  if (mb < 150) return "text-yellow-500";
  return "text-destructive";
}

function batteryColor(level: number | null): string {
  if (level === null) return "text-muted-foreground";
  if (level > 50) return "text-green-500";
  if (level > 20) return "text-yellow-500";
  return "text-destructive";
}

interface MetricRowProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  valueClass?: string;
  subtext?: string;
}

function MetricRow({
  icon,
  label,
  value,
  valueClass,
  subtext,
}: MetricRowProps) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-border last:border-0">
      <div className="flex items-center gap-2 text-muted-foreground">
        {icon}
        <span className="text-xs">{label}</span>
      </div>
      <div className="text-right">
        <span
          className={`text-sm font-semibold font-mono tabular-nums ${valueClass ?? "text-foreground"}`}
        >
          {value}
        </span>
        {subtext && (
          <p className="text-[10px] text-muted-foreground">{subtext}</p>
        )}
      </div>
    </div>
  );
}

function Inner() {
  const [open, setOpen] = useState(false);
  const {
    fps,
    memoryEstimateMB,
    batteryLevel,
    batteryCharging,
    startMonitoring,
    stopMonitoring,
  } = useResourceMonitor();

  useEffect(() => {
    if (open) {
      void startMonitoring();
    } else {
      stopMonitoring();
    }
    return () => {
      stopMonitoring();
    };
  }, [open, startMonitoring, stopMonitoring]);

  const BatteryIcon = batteryCharging ? BatteryCharging : Battery;

  return (
    <div data-ocid="resource-monitor.panel">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
        data-ocid="resource-monitor.toggle_button"
      >
        <Activity className="w-4 h-4 text-primary" />
        <span className="font-medium">Resource Monitor</span>
        <span className="ml-auto text-[10px] bg-muted rounded px-1.5 py-0.5">
          {open ? "Close" : "Open"}
        </span>
      </button>

      {open && (
        <div className="mt-3 rounded-xl border border-border bg-muted/10 p-4 flex flex-col gap-0">
          <MetricRow
            icon={<Cpu className="w-3.5 h-3.5" />}
            label="CPU Load (FPS)"
            value={`${fps} fps`}
            valueClass={fpsColor(fps)}
            subtext={
              fps >= 50 ? "Smooth" : fps >= 30 ? "Moderate load" : "High load"
            }
          />
          <MetricRow
            icon={<MemoryStick className="w-3.5 h-3.5" />}
            label="Memory"
            value={
              memoryEstimateMB !== null
                ? `~${memoryEstimateMB} MB`
                : "Unavailable"
            }
            valueClass={memoryColor(memoryEstimateMB)}
            subtext={
              memoryEstimateMB !== null ? "Used JS heap" : "API not available"
            }
          />
          <MetricRow
            icon={<BatteryIcon className="w-3.5 h-3.5" />}
            label={batteryCharging ? "Battery (Charging)" : "Battery"}
            value={batteryLevel !== null ? `${batteryLevel}%` : "N/A"}
            valueClass={batteryColor(batteryLevel)}
            subtext={batteryLevel === null ? "API not supported" : undefined}
          />

          <p className="text-[10px] text-muted-foreground mt-3 text-center">
            Updates every 2 seconds · Stops when closed
          </p>
        </div>
      )}
    </div>
  );
}

export function ResourceMonitorWidget() {
  return (
    <SectionErrorBoundary>
      <Inner />
    </SectionErrorBoundary>
  );
}
