// Global performance controller
// Controls lazy loading, idle detection, and module lifecycle

export type ModuleName =
  | "files"
  | "notes"
  | "ai-chat"
  | "storage"
  | "dashboard"
  | "tools"
  | "search"
  | "activity";

let _performanceMode = false;
let _loadedModules = new Set<string>();

export function setGlobalPerformanceMode(enabled: boolean): void {
  try {
    _performanceMode = enabled;
    if (!enabled) {
      // When turning off, clear loaded set so everything re-enables
      _loadedModules = new Set();
    }
  } catch (e) {
    console.warn("[PerformanceMode] setGlobalPerformanceMode failed:", e);
  }
}

export function renderModule(name: ModuleName, load: () => void): void {
  try {
    if (!_performanceMode) {
      load();
      return;
    }
    if (!_loadedModules.has(name)) {
      _loadedModules.add(name);
      load();
    }
  } catch (e) {
    // Safe fallback: always run load even if performance system fails
    console.warn("[PerformanceMode] renderModule failed, falling back:", e);
    try {
      load();
    } catch {
      // intentionally swallowed — safe fallback
    }
  }
}

export function markModuleLoaded(name: string): void {
  try {
    _loadedModules.add(name);
  } catch (e) {
    console.warn("[PerformanceMode] markModuleLoaded failed:", e);
  }
}

export function isModuleLoaded(name: string): boolean {
  try {
    if (!_performanceMode) return true;
    return _loadedModules.has(name);
  } catch {
    return true; // Safe fallback
  }
}

export function isPerformanceModeActive(): boolean {
  return _performanceMode;
}
