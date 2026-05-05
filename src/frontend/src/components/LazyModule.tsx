// LazyModule: wraps a section so it only renders when first activated
// In performance mode: renders only when explicitly activated
// In normal mode: renders immediately (pass-through)
import type React from "react";
import { useEffect, useState } from "react";
import { isModuleLoaded, markModuleLoaded } from "../lib/performanceController";
import { useAppStore } from "../store";

interface LazyModuleProps {
  name: string;
  children: React.ReactNode;
  fallback?: React.ReactNode;
  autoLoad?: boolean; // if true, loads even in performance mode without explicit trigger
}

export function LazyModule({
  name,
  children,
  fallback = null,
  autoLoad = false,
}: LazyModuleProps) {
  const { performanceMode } = useAppStore();
  const [shouldRender, setShouldRender] = useState(() => {
    try {
      if (!performanceMode) return true;
      if (autoLoad) return true;
      return isModuleLoaded(name);
    } catch {
      return true; // Safe fallback
    }
  });

  useEffect(() => {
    try {
      if (!performanceMode) {
        setShouldRender(true);
        return;
      }
      if (autoLoad || isModuleLoaded(name)) {
        setShouldRender(true);
      }
    } catch {
      setShouldRender(true); // Safe fallback
    }
  }, [performanceMode, name, autoLoad]);

  if (!shouldRender) return <>{fallback}</>;
  return <>{children}</>;
}

// Hook to trigger a lazy module load
export function useActivateModule(name: string) {
  const { performanceMode } = useAppStore();
  const [isActive, setIsActive] = useState(() => {
    try {
      if (!performanceMode) return true;
      return isModuleLoaded(name);
    } catch {
      return true;
    }
  });

  const activate = () => {
    try {
      markModuleLoaded(name);
      setIsActive(true);
    } catch (e) {
      console.warn("[LazyModule] activate failed, falling back:", e);
      setIsActive(true);
    }
  };

  useEffect(() => {
    try {
      if (!performanceMode) {
        setIsActive(true);
      } else if (isModuleLoaded(name)) {
        setIsActive(true);
      }
    } catch {
      setIsActive(true);
    }
  }, [performanceMode, name]);

  return { isActive, activate };
}
