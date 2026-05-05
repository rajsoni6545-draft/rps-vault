/**
 * TapPressureHandler — Long-press / tap-pressure detection utilities.
 *
 * Exports:
 * - useLongPress(callback, options?) → event handlers to spread on any element
 * - TapPressureProvider + useTapPressure() → global press-state context
 *
 * No visual output — purely event / state management.
 *
 * @example
 * ```tsx
 * const handlers = useLongPress(() => openFilePreview(file), { threshold: 500 })
 * return <div {...handlers} onClick={() => downloadFile(file)}>...</div>
 * ```
 */

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";

// ── Types ─────────────────────────────────────────────────────────────────────

export interface LongPressOptions {
  /** Duration in ms before long-press fires. Default: 500 */
  threshold?: number;
}

export interface LongPressHandlers {
  onMouseDown: React.MouseEventHandler;
  onMouseUp: React.MouseEventHandler;
  onMouseLeave: React.MouseEventHandler;
  onTouchStart: React.TouchEventHandler;
  onTouchEnd: React.TouchEventHandler;
}

export interface TapPressureState {
  isLongPress: boolean;
  pressStartTime: number | null;
}

// ── Context ───────────────────────────────────────────────────────────────────

const TapPressureContext = createContext<{
  state: TapPressureState;
  setIsLongPress: (v: boolean) => void;
  setPressStartTime: (v: number | null) => void;
}>({
  state: { isLongPress: false, pressStartTime: null },
  setIsLongPress: () => {},
  setPressStartTime: () => {},
});

/**
 * TapPressureProvider — wrap your app (or a section) to share press state globally.
 * Optional — useLongPress works without it.
 */
export function TapPressureProvider({
  children,
}: { children: React.ReactNode }) {
  const [isLongPress, setIsLongPress] = useState(false);
  const [pressStartTime, setPressStartTime] = useState<number | null>(null);

  const value = useMemo(
    () => ({
      state: { isLongPress, pressStartTime },
      setIsLongPress,
      setPressStartTime,
    }),
    [isLongPress, pressStartTime],
  );

  return (
    <TapPressureContext.Provider value={value}>
      {children}
    </TapPressureContext.Provider>
  );
}

/**
 * useTapPressure — read global press state (requires TapPressureProvider ancestor).
 */
export function useTapPressure(): TapPressureState {
  return useContext(TapPressureContext).state;
}

// ── useLongPress ──────────────────────────────────────────────────────────────

/**
 * useLongPress — returns event handlers to attach to any element.
 * When the element is held for `threshold` ms, `callback` is fired.
 * A normal tap/click (released before threshold) proceeds as usual.
 *
 * @param callback - Function called on long press
 * @param options  - { threshold?: number } (default 500ms)
 */
export function useLongPress(
  callback: () => void,
  options: LongPressOptions = {},
): LongPressHandlers {
  const { threshold = 500 } = options;
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const firedRef = useRef(false);

  // Always call the context hook (safe without provider — default context has no-op setters)
  const ctx = useContext(TapPressureContext);
  const ctxSetIsLongPress = ctx.setIsLongPress;
  const ctxSetPressStartTime = ctx.setPressStartTime;

  const start = useCallback(() => {
    firedRef.current = false;
    const startTime = Date.now();
    ctxSetPressStartTime(startTime);
    timerRef.current = setTimeout(() => {
      firedRef.current = true;
      ctxSetIsLongPress(true);
      try {
        callback();
      } catch {
        // swallow errors from caller
      }
    }, threshold);
  }, [callback, threshold, ctxSetIsLongPress, ctxSetPressStartTime]);

  const cancel = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    ctxSetIsLongPress(false);
    ctxSetPressStartTime(null);
  }, [ctxSetIsLongPress, ctxSetPressStartTime]);

  const onMouseDown: React.MouseEventHandler = useCallback(
    (e) => {
      // Only primary button
      if (e.button !== 0) return;
      start();
    },
    [start],
  );

  const onMouseUp: React.MouseEventHandler = useCallback(() => {
    cancel();
  }, [cancel]);

  const onMouseLeave: React.MouseEventHandler = useCallback(() => {
    cancel();
  }, [cancel]);

  const onTouchStart: React.TouchEventHandler = useCallback(() => {
    start();
  }, [start]);

  const onTouchEnd: React.TouchEventHandler = useCallback(
    (e) => {
      // Prevent ghost click from firing onClick after long press
      if (firedRef.current) e.preventDefault();
      cancel();
    },
    [cancel],
  );

  return { onMouseDown, onMouseUp, onMouseLeave, onTouchStart, onTouchEnd };
}
