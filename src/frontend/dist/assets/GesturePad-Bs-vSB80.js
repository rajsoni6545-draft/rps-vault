import { aF as useGestureSystem, r as reactExports, j as jsxRuntimeExports, A as AnimatePresence, m as motion, aG as Settings, T as Trash2, X } from "./index-DejwtqRQ.js";
import { P as PenLine } from "./pen-line-CpDxpTMU.js";
const NUM_POINTS = 64;
const SQUARE_SIZE = 250;
const ORIGIN = { x: 0, y: 0 };
function resample(rawPoints, n) {
  if (rawPoints.length < 2) return rawPoints;
  const I = pathLength(rawPoints) / (n - 1);
  let D = 0;
  const newPoints = [rawPoints[0]];
  let pts = rawPoints.slice();
  for (let i = 1; i < pts.length; i++) {
    const d = dist(pts[i - 1], pts[i]);
    if (D + d >= I) {
      const qx = pts[i - 1].x + (I - D) / d * (pts[i].x - pts[i - 1].x);
      const qy = pts[i - 1].y + (I - D) / d * (pts[i].y - pts[i - 1].y);
      newPoints.push({ x: qx, y: qy });
      pts = [{ x: qx, y: qy }, ...pts.slice(i)];
      i = 0;
      D = 0;
    } else {
      D += d;
    }
  }
  if (newPoints.length < n) newPoints.push(pts[pts.length - 1]);
  return newPoints;
}
function pathLength(points) {
  let d = 0;
  for (let i = 1; i < points.length; i++) d += dist(points[i - 1], points[i]);
  return d;
}
function dist(a, b) {
  return Math.sqrt((b.x - a.x) ** 2 + (b.y - a.y) ** 2);
}
function indicativeAngle(points) {
  const c = centroid(points);
  return Math.atan2(c.y - points[0].y, c.x - points[0].x);
}
function rotateBy(points, radians) {
  const c = centroid(points);
  return points.map((p) => ({
    x: (p.x - c.x) * Math.cos(radians) - (p.y - c.y) * Math.sin(radians) + c.x,
    y: (p.x - c.x) * Math.sin(radians) + (p.y - c.y) * Math.cos(radians) + c.y
  }));
}
function scaleTo(points, size) {
  const b = boundingBox(points);
  const w = b.maxX - b.minX || 1;
  const h = b.maxY - b.minY || 1;
  return points.map((p) => ({
    x: p.x * (size / w),
    y: p.y * (size / h)
  }));
}
function translateTo(points, to) {
  const c = centroid(points);
  return points.map((p) => ({ x: p.x + to.x - c.x, y: p.y + to.y - c.y }));
}
function centroid(points) {
  return {
    x: points.reduce((s, p) => s + p.x, 0) / points.length,
    y: points.reduce((s, p) => s + p.y, 0) / points.length
  };
}
function boundingBox(points) {
  return {
    minX: Math.min(...points.map((p) => p.x)),
    maxX: Math.max(...points.map((p) => p.x)),
    minY: Math.min(...points.map((p) => p.y)),
    maxY: Math.max(...points.map((p) => p.y))
  };
}
function pathDistance(a, b) {
  let d = 0;
  for (let i = 0; i < a.length; i++) d += dist(a[i], b[i]);
  return d / a.length;
}
function normalize(points) {
  let pts = resample(points, NUM_POINTS);
  const angle = indicativeAngle(pts);
  pts = rotateBy(pts, -angle);
  pts = scaleTo(pts, SQUARE_SIZE);
  pts = translateTo(pts, ORIGIN);
  return pts;
}
function recognizeStroke(points, templates, sensitivity) {
  if (points.length < 8 || templates.length === 0) return null;
  try {
    const candidate = normalize(points);
    const scores = [];
    for (const tmpl of templates) {
      const d = pathDistance(candidate, tmpl.pts);
      const maxD = SQUARE_SIZE * 0.5;
      const score = Math.max(0, 1 - d / maxD);
      scores.push({ name: tmpl.name, score });
    }
    scores.sort((a, b) => b.score - a.score);
    const best = scores[0];
    if (best.score >= sensitivity) {
      return {
        name: best.name,
        score: best.score,
        secondBest: scores[1]
      };
    }
    return {
      name: best.name,
      score: best.score,
      secondBest: scores[1]
    };
  } catch {
    return null;
  }
}
function recognizeLive(points, templates) {
  if (points.length < 10 || templates.length === 0) return null;
  try {
    const candidate = normalize(points);
    let bestScore = Number.POSITIVE_INFINITY;
    let bestName = "";
    for (const tmpl of templates) {
      const d = pathDistance(candidate, tmpl.pts);
      if (d < bestScore) {
        bestScore = d;
        bestName = tmpl.name;
      }
    }
    const maxD = SQUARE_SIZE * 0.5;
    const score = Math.max(0, 1 - bestScore / maxD);
    return { name: bestName, score };
  } catch {
    return null;
  }
}
function makeCircleTemplate() {
  const pts = [];
  const steps = NUM_POINTS;
  for (let i = 0; i < steps; i++) {
    const a = 2 * Math.PI * i / steps;
    pts.push({ x: 100 * Math.cos(a), y: 100 * Math.sin(a) });
  }
  return pts;
}
function makeSwipeRightTemplate() {
  return Array.from({ length: NUM_POINTS }, (_, i) => ({
    x: i / (NUM_POINTS - 1) * 200 - 100,
    y: 0
  }));
}
function makeSwipeLeftTemplate() {
  return Array.from({ length: NUM_POINTS }, (_, i) => ({
    x: 100 - i / (NUM_POINTS - 1) * 200,
    y: 0
  }));
}
function makeLetterR() {
  const pts = [];
  const seg = Math.floor(NUM_POINTS / 3);
  for (let i = 0; i < seg; i++) pts.push({ x: 0, y: i / seg * 100 });
  for (let i = 0; i < seg; i++) {
    const t = i / seg;
    pts.push({ x: 40 * Math.sin(Math.PI * t), y: 50 * t });
  }
  for (let i = 0; i < seg; i++)
    pts.push({ x: i / seg * 60, y: 50 + i / seg * 50 });
  while (pts.length < NUM_POINTS) pts.push(pts[pts.length - 1]);
  return pts.slice(0, NUM_POINTS);
}
function makeLetterQ() {
  const pts = [];
  const circPts = Math.floor(NUM_POINTS * 0.75);
  const tailPts = NUM_POINTS - circPts;
  for (let i = 0; i < circPts; i++) {
    const a = 2 * Math.PI * i / circPts;
    pts.push({ x: 80 * Math.cos(a), y: 80 * Math.sin(a) });
  }
  for (let i = 0; i < tailPts; i++) {
    pts.push({ x: 60 + i / tailPts * 40, y: 60 + i / tailPts * 40 });
  }
  return pts.slice(0, NUM_POINTS);
}
function makeLetterA() {
  const pts = [];
  const seg = Math.floor(NUM_POINTS / 3);
  for (let i = 0; i < seg; i++) {
    const t = i / seg;
    pts.push({ x: -50 + t * 50, y: 50 - t * 100 });
  }
  for (let i = 0; i < seg; i++) {
    const t = i / seg;
    pts.push({ x: t * 50, y: -50 + t * 100 });
  }
  for (let i = 0; i < seg; i++) {
    pts.push({ x: -25 + i / seg * 50, y: 0 });
  }
  while (pts.length < NUM_POINTS) pts.push(pts[pts.length - 1]);
  return pts.slice(0, NUM_POINTS);
}
function makeLetterZ() {
  const pts = [];
  const seg = Math.floor(NUM_POINTS / 3);
  for (let i = 0; i < seg; i++) pts.push({ x: -60 + i / seg * 120, y: -60 });
  for (let i = 0; i < seg; i++) {
    const t = i / seg;
    pts.push({ x: 60 - t * 120, y: -60 + t * 120 });
  }
  for (let i = 0; i < seg; i++) pts.push({ x: -60 + i / seg * 120, y: 60 });
  while (pts.length < NUM_POINTS) pts.push(pts[pts.length - 1]);
  return pts.slice(0, NUM_POINTS);
}
const BUILT_IN_TEMPLATES = [
  { name: "Circle", pts: normalize(makeCircleTemplate()) },
  { name: "SwipeRight", pts: normalize(makeSwipeRightTemplate()) },
  { name: "SwipeLeft", pts: normalize(makeSwipeLeftTemplate()) },
  { name: "R", pts: normalize(makeLetterR()) },
  { name: "Q", pts: normalize(makeLetterQ()) },
  { name: "A", pts: normalize(makeLetterA()) },
  { name: "Z", pts: normalize(makeLetterZ()) }
];
function GesturePad({ onGestureDetected }) {
  const {
    settings,
    updateSettings,
    isPadOpen,
    openPad,
    closePad,
    setLastGesture,
    addCustomGesture,
    removeCustomGesture
  } = useGestureSystem();
  const canvasRef = reactExports.useRef(null);
  const isDrawingRef = reactExports.useRef(false);
  const strokePointsRef = reactExports.useRef([]);
  const clearTimerRef = reactExports.useRef(null);
  const lastLiveFeedbackRef = reactExports.useRef(0);
  const [detectedName, setDetectedName] = reactExports.useState(null);
  const [detectedScore, setDetectedScore] = reactExports.useState(0);
  const [isCanvasEmpty, setIsCanvasEmpty] = reactExports.useState(true);
  const [newGestureName, setNewGestureName] = reactExports.useState("");
  const [liveFeedback, setLiveFeedback] = reactExports.useState(null);
  const [didYouMean, setDidYouMean] = reactExports.useState(null);
  const allTemplates = reactExports.useMemo(
    () => [
      ...BUILT_IN_TEMPLATES,
      ...settings.customGestures.map((g) => ({
        name: g.name,
        pts: normalize(g.points)
      }))
    ],
    [settings.customGestures]
  );
  const allTemplatesRef = reactExports.useRef(allTemplates);
  const sensitivityRef = reactExports.useRef(settings.sensitivity);
  reactExports.useEffect(() => {
    allTemplatesRef.current = allTemplates;
  }, [allTemplates]);
  reactExports.useEffect(() => {
    sensitivityRef.current = settings.sensitivity;
  }, [settings.sensitivity]);
  const getCanvasPoint = reactExports.useCallback((e) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const src = "touches" in e ? e.touches[0] : e;
    return {
      x: src.clientX - rect.left,
      y: src.clientY - rect.top
    };
  }, []);
  const drawPoint = reactExports.useCallback((pt, prev) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.strokeStyle = "#22c55e";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    if (prev) {
      ctx.beginPath();
      ctx.moveTo(prev.x, prev.y);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 2, 0, Math.PI * 2);
      ctx.fillStyle = "#22c55e";
      ctx.fill();
    }
  }, []);
  const clearCanvas = reactExports.useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setIsCanvasEmpty(true);
    setDetectedName(null);
    setDetectedScore(0);
    setLiveFeedback(null);
    setDidYouMean(null);
    strokePointsRef.current = [];
  }, []);
  const scheduleAutoClear = reactExports.useCallback(() => {
    if (clearTimerRef.current) clearTimeout(clearTimerRef.current);
    clearTimerRef.current = setTimeout(() => {
      clearCanvas();
    }, 2500);
  }, [clearCanvas]);
  const onStart = reactExports.useCallback(
    (e) => {
      e.preventDefault();
      if (clearTimerRef.current) clearTimeout(clearTimerRef.current);
      isDrawingRef.current = true;
      strokePointsRef.current = [];
      setIsCanvasEmpty(false);
      setDetectedName(null);
      setLiveFeedback(null);
      setDidYouMean(null);
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext("2d");
        ctx == null ? void 0 : ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
      const pt = getCanvasPoint(e);
      strokePointsRef.current.push(pt);
      drawPoint(pt, null);
    },
    [getCanvasPoint, drawPoint]
  );
  const onMove = reactExports.useCallback(
    (e) => {
      e.preventDefault();
      if (!isDrawingRef.current) return;
      const pt = getCanvasPoint(e);
      const prev = strokePointsRef.current[strokePointsRef.current.length - 1] ?? null;
      strokePointsRef.current.push(pt);
      drawPoint(pt, prev);
      const now = Date.now();
      if (now - lastLiveFeedbackRef.current > 80) {
        lastLiveFeedbackRef.current = now;
        const liveResult = recognizeLive(
          strokePointsRef.current,
          allTemplatesRef.current
        );
        if (liveResult && liveResult.score > 0.3) {
          setLiveFeedback(liveResult.name);
        }
      }
    },
    [getCanvasPoint, drawPoint]
  );
  const onEnd = reactExports.useCallback(
    (e) => {
      e.preventDefault();
      if (!isDrawingRef.current) return;
      isDrawingRef.current = false;
      setLiveFeedback(null);
      const points = strokePointsRef.current;
      if (points.length >= 8) {
        try {
          const result = recognizeStroke(
            points,
            allTemplatesRef.current,
            sensitivityRef.current
          );
          if (result) {
            if (result.score >= sensitivityRef.current) {
              setDetectedName(result.name);
              setDetectedScore(result.score);
              setLastGesture({ name: result.name, confidence: result.score });
              onGestureDetected(result.name, result.score);
              setDidYouMean(null);
            } else {
              setDetectedName(null);
              setDetectedScore(0);
              if (result.score > 0.25) {
                setDidYouMean({ name: result.name, score: result.score });
              }
            }
          } else {
            setDetectedName(null);
            setDetectedScore(0);
          }
        } catch (err) {
        }
      }
      scheduleAutoClear();
    },
    [setLastGesture, onGestureDetected, scheduleAutoClear]
  );
  reactExports.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !isPadOpen) return;
    canvas.addEventListener("mousedown", onStart);
    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseup", onEnd);
    canvas.addEventListener("touchstart", onStart, { passive: false });
    canvas.addEventListener("touchmove", onMove, { passive: false });
    canvas.addEventListener("touchend", onEnd, { passive: false });
    return () => {
      canvas.removeEventListener("mousedown", onStart);
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseup", onEnd);
      canvas.removeEventListener("touchstart", onStart);
      canvas.removeEventListener("touchmove", onMove);
      canvas.removeEventListener("touchend", onEnd);
    };
  }, [isPadOpen, onStart, onMove, onEnd]);
  reactExports.useEffect(() => {
    return () => {
      if (clearTimerRef.current) clearTimeout(clearTimerRef.current);
    };
  }, []);
  const handleSaveGesture = reactExports.useCallback(() => {
    const trimmed = newGestureName.trim();
    if (!trimmed || strokePointsRef.current.length < 8) return;
    addCustomGesture(trimmed, [...strokePointsRef.current]);
    setNewGestureName("");
    clearCanvas();
  }, [newGestureName, addCustomGesture, clearCanvas]);
  const sensitivityLabel = (v) => {
    if (v <= 0.35) return "Low";
    if (v <= 0.65) return "Medium";
    return "High";
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => isPadOpen ? closePad() : openPad(),
        className: "fixed bottom-20 left-4 z-[9997] w-12 h-12 rounded-full bg-gradient-to-br from-green-600 to-green-800 hover:from-green-500 hover:to-green-700 shadow-lg shadow-green-900/40 flex items-center justify-center transition-all active:scale-95",
        title: "Gesture Pad",
        "aria-label": "Toggle Gesture Pad",
        "data-ocid": "gesture_pad.toggle",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { size: 18, className: "text-white" }),
          settings.enabled && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-zinc-900" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: isPadOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20, scale: 0.96 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: 16, scale: 0.97 },
        transition: { type: "spring", damping: 26, stiffness: 300 },
        className: "fixed bottom-36 left-4 z-[9998] w-[320px] bg-zinc-900/95 backdrop-blur-xl border border-green-500/30 rounded-2xl shadow-2xl overflow-hidden",
        "data-ocid": "gesture_pad.panel",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3 border-b border-zinc-700/50", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { size: 15, className: "text-green-400" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-zinc-200", children: "Gesture Pad" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => updateSettings({ trainingMode: !settings.trainingMode }),
                  className: `px-2 py-1 rounded text-xs transition-colors ${settings.trainingMode ? "text-yellow-400 bg-yellow-400/10 border border-yellow-400/20" : "text-zinc-500 hover:text-zinc-300 border border-transparent"}`,
                  title: "Training Mode",
                  "aria-label": "Toggle training mode",
                  "data-ocid": "gesture_pad.training_toggle",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { size: 12, className: "inline mr-1" }),
                    "Train"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: clearCanvas,
                  disabled: isCanvasEmpty,
                  className: "px-2 py-1 rounded text-xs text-zinc-500 hover:text-red-400 disabled:opacity-30 transition-colors border border-transparent hover:border-red-400/20",
                  "aria-label": "Clear drawing",
                  "data-ocid": "gesture_pad.clear_button",
                  title: "Clear drawing",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 12, className: "inline mr-1" }),
                    "Clear"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: closePad,
                  className: "text-zinc-500 hover:text-zinc-200 transition-colors p-1 rounded",
                  "aria-label": "Close gesture pad",
                  "data-ocid": "gesture_pad.close_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 16 })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-4 mt-3 mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "canvas",
              {
                ref: canvasRef,
                width: 288,
                height: 200,
                className: "w-full rounded-xl border-2 border-dashed border-zinc-600/50 bg-zinc-800/40 touch-none cursor-crosshair",
                style: { display: "block" },
                "data-ocid": "gesture_pad.canvas_target"
              }
            ),
            isCanvasEmpty && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center pointer-events-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-zinc-600 select-none", children: "Draw a gesture..." }) }),
            liveFeedback && isDrawingRef.current === false ? null : liveFeedback && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-2 right-2 pointer-events-none", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs bg-zinc-800/80 text-green-300 px-2 py-1 rounded-lg border border-green-500/20", children: [
              liveFeedback,
              "?"
            ] }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 mb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-zinc-800/50 rounded-xl px-3 py-2 space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-zinc-500", children: "Detected:" }),
                detectedName ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "text-sm font-bold text-green-400",
                    style: { textShadow: "0 0 8px #22c55e60" },
                    children: detectedName
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-zinc-600", children: "—" })
              ] }),
              detectedName && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 w-16 bg-zinc-700 rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "h-full bg-green-500 rounded-full transition-all duration-300",
                    style: { width: `${detectedScore * 100}%` }
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-green-400 font-mono", children: [
                  Math.round(detectedScore * 100),
                  "%"
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: didYouMean && !detectedName && /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, height: 0 },
                animate: { opacity: 1, height: "auto" },
                exit: { opacity: 0, height: 0 },
                className: "flex items-center justify-between pt-1 border-t border-zinc-700/40",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-zinc-500", children: [
                  "Did you mean",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      className: "text-yellow-400 font-semibold hover:underline",
                      onClick: () => {
                        if (didYouMean) {
                          setDetectedName(didYouMean.name);
                          setDetectedScore(didYouMean.score);
                          setLastGesture({
                            name: didYouMean.name,
                            confidence: didYouMean.score
                          });
                          onGestureDetected(
                            didYouMean.name,
                            didYouMean.score
                          );
                          setDidYouMean(null);
                        }
                      },
                      "data-ocid": "gesture_pad.did_you_mean_button",
                      children: didYouMean.name
                    }
                  ),
                  "?",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-zinc-600", children: [
                    "(",
                    Math.round(didYouMean.score * 100),
                    "% match)"
                  ] })
                ] })
              }
            ) })
          ] }) }),
          settings.trainingMode && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pb-3 border-t border-zinc-700/30 pt-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-yellow-400 font-semibold", children: "Training Mode" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-zinc-500 bg-zinc-800 px-1.5 py-0.5 rounded", children: "3 steps" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("ol", { className: "space-y-1 mb-3 list-none", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2 text-[11px] text-zinc-400", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 rounded-full bg-zinc-700 text-zinc-300 text-[9px] flex items-center justify-center shrink-0 mt-0.5", children: "1" }),
                "Draw your gesture on the canvas above"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2 text-[11px] text-zinc-400", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 rounded-full bg-zinc-700 text-zinc-300 text-[9px] flex items-center justify-center shrink-0 mt-0.5", children: "2" }),
                "Type a name for it below"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2 text-[11px] text-zinc-400", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 rounded-full bg-zinc-700 text-zinc-300 text-[9px] flex items-center justify-center shrink-0 mt-0.5", children: "3" }),
                "Press Save to add it"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "text",
                  value: newGestureName,
                  onChange: (e) => setNewGestureName(e.target.value),
                  placeholder: "Gesture name (e.g. 'B')",
                  className: "flex-1 text-xs bg-zinc-800 border border-zinc-700/50 rounded-lg px-2.5 py-1.5 text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-green-500/50",
                  onKeyDown: (e) => {
                    if (e.key === "Enter") handleSaveGesture();
                  },
                  "data-ocid": "gesture_pad.gesture_name_input"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: handleSaveGesture,
                  disabled: !newGestureName.trim() || isCanvasEmpty,
                  className: "px-3 py-1.5 text-xs bg-green-600 hover:bg-green-500 disabled:opacity-40 text-white rounded-lg transition-colors font-medium",
                  "data-ocid": "gesture_pad.save_gesture_button",
                  children: "Save"
                }
              )
            ] }),
            settings.customGestures.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 max-h-24 overflow-y-auto", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-zinc-500 mb-1", children: [
                "Custom gestures (",
                settings.customGestures.length,
                "):"
              ] }),
              settings.customGestures.map((g) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center justify-between bg-zinc-800/40 rounded-lg px-2.5 py-1.5",
                  "data-ocid": `gesture_pad.custom_gesture.${g.name}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-zinc-300", children: g.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => removeCustomGesture(g.name),
                        className: "text-zinc-600 hover:text-red-400 transition-colors",
                        "aria-label": `Delete custom gesture ${g.name}`,
                        "data-ocid": `gesture_pad.delete_gesture.${g.name}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 12 })
                      }
                    )
                  ]
                },
                g.name
              ))
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-zinc-500", children: "Sensitivity" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-green-400 font-medium", children: sensitivityLabel(settings.sensitivity) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-zinc-600 font-mono", children: settings.sensitivity.toFixed(2) })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "range",
                min: 0.1,
                max: 1,
                step: 0.05,
                value: settings.sensitivity,
                onChange: (e) => updateSettings({
                  sensitivity: Number.parseFloat(e.target.value)
                }),
                className: "w-full h-1.5 accent-green-500 cursor-pointer",
                "aria-label": "Gesture sensitivity",
                "data-ocid": "gesture_pad.sensitivity_slider"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-[9px] text-zinc-600 mt-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Low (Loose)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "High (Strict)" })
            ] })
          ] }),
          !settings.trainingMode && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-zinc-600 mb-1.5", children: "Quick reference:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-1", children: [
              ["R", "Revision"],
              ["Q", "Quiz"],
              ["A", "Analytics"],
              ["Circle", "Dashboard"],
              ["→", "Focus"],
              ["←", "Back"]
            ].map(([key, label]) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "bg-zinc-800/40 rounded px-1.5 py-1 text-center",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[9px] font-mono text-green-400/80", children: key }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[8px] text-zinc-600 leading-tight", children: label })
                ]
              },
              key
            )) })
          ] })
        ]
      },
      "gesture-pad"
    ) })
  ] });
}
export {
  GesturePad,
  GesturePad as default
};
