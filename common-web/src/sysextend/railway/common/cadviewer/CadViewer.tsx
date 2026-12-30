import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  loadEngine,
  loadChineseFont,
  needsChineseFont,
  readSource,
  sourceName,
  type CadSource,
  type CanvasEngine,
  type ViewerModule,
} from "./viewer-engine";
import "./CadViewer.css";

export type { CadSource } from "./viewer-engine";
export interface CadViewerProps {
  file: CadSource | null;
  fileName?: string;
  /** Generated JS module, with its sibling WASM file. */
  wasmUrl?: string;
  /** Loaded once, only when the drawing needs non-ASCII text. */
  fontUrl?: string | false;
  className?: string;
  style?: CSSProperties;
  onLoad?: (drawing: { name: string; entities: number }) => void;
  onError?: (error: Error) => void;
}

interface ReadyEngine {
  module: ViewerModule;
  viewer: CanvasEngine;
}
interface Point {
  x: number;
  y: number;
}
// StrictMode and quick remounts must not configure the same GPU surface concurrently.
const initializations = new WeakMap<HTMLCanvasElement, Promise<void>>();

/** Direct WASM + wgpu; no iframe, postMessage, editor UI or selection API. */
export function CadViewer({
  file,
  fileName,
  wasmUrl = "/wasm/cadcraft_viewer.js",
  fontUrl = "/local-fonts/simsun.ttc",
  className = "",
  style,
  onLoad,
  onError,
}: CadViewerProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const viewer = useRef<CanvasEngine | null>(null);
  const frame = useRef(0);
  const request = useRef(0);
  const pointers = useRef(new Map<number, Point>());
  const callbacks = useRef({ onLoad, onError });
  callbacks.current = { onLoad, onError };
  const [engine, setEngine] = useState<ReadyEngine | null>(null);
  const [bootError, setBootError] = useState("");
  const [status, setStatus] = useState(file ? "正在启动查看器…" : "");
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);

  function report(reason: unknown) {
    const failure =
      reason instanceof Error ? reason : new Error(String(reason));
    setStatus("");
    setError(failure.message);
    callbacks.current.onError?.(failure);
  }

  function drawSoon() {
    if (frame.current) return;
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      try {
        viewer.current?.render();
      } catch (reason) {
        report(reason);
      }
    });
  }

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    let disposed = false;
    let owned: CanvasEngine | null = null;
    let observer: ResizeObserver | null = null;
    setEngine(null);
    setBootError("");
    function resize() {
      if (disposed) return;
      const rect = element!.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        try {
          owned?.resize(rect.width, rect.height, window.devicePixelRatio || 1);
        } catch (reason) {
          report(reason);
        }
      }
    }
    function wheel(event: WheelEvent) {
      if (disposed || !viewer.current) return;
      event.preventDefault();
      const rect = element!.getBoundingClientRect();
      const delta =
        event.deltaY *
        (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? rect.height : 1);
      try {
        viewer.current.zoom(
          Math.exp(Math.max(-2, Math.min(2, -delta * 0.0015))),
          event.clientX - rect.left,
          event.clientY - rect.top,
        );
        drawSoon();
      } catch (reason) {
        report(reason);
      }
    }
    const initialization = (initializations.get(element) ?? Promise.resolve())
      .catch(() => {})
      .then(async () => {
        if (disposed) return;
        const module = await loadEngine(wasmUrl);
        if (disposed) return;
        const created = await module.CadCanvas.create(element);
        if (disposed) {
          created.free();
          return;
        }
        owned = created;
        element.dataset.renderer = owned.backend();
        viewer.current = owned;
        resize();
        observer = new ResizeObserver(resize);
        observer.observe(element);
        window.addEventListener("resize", resize);
        element.addEventListener("wheel", wheel, { passive: false });
        setEngine({ module, viewer: owned });
      })
      .catch((reason) => {
        if (!disposed) {
          setBootError(String(reason));
          report(reason);
        }
      });
    initializations.set(element, initialization);
    return () => {
      disposed = true;
      request.current++;
      observer?.disconnect();
      window.removeEventListener("resize", resize);
      element.removeEventListener("wheel", wheel);
      cancelAnimationFrame(frame.current);
      frame.current = 0;
      pointers.current.clear();
      if (viewer.current === owned) viewer.current = null;
      owned?.free();
      owned = null;
    };
  }, [wasmUrl]);

  useEffect(() => {
    const id = ++request.current;
    const controller = new AbortController();
    setError("");
    if (bootError) {
      setStatus("");
      setError(bootError);
      return;
    }
    if (!file) {
      setStatus("");
      if (engine && viewer.current === engine.viewer) {
        try {
          engine.viewer.clear();
        } catch (reason) {
          report(reason);
        }
      }
      return;
    }
    if (!engine || viewer.current !== engine.viewer) {
      setStatus("正在启动查看器…");
      return;
    }
    setStatus("正在加载图纸…");
    (async () => {
      const name = sourceName(file, fileName);
      if (/\.dwg$/i.test(name))
        throw new Error("当前精简查看器支持 DXF，DWG 请先转换为 DXF。");
      if (!/\.dxf$/i.test(name)) throw new Error("仅支持 DXF 图纸");
      const bytes = await readSource(file, controller.signal);
      if (fontUrl && needsChineseFont(bytes)) {
        if (request.current === id) setStatus("正在加载宋体…");
        await loadChineseFont(engine.module, fontUrl);
      }
      if (
        controller.signal.aborted ||
        request.current !== id ||
        viewer.current !== engine.viewer
      )
        return;
      const entities = engine.viewer.load(bytes, name);
      setStatus("");
      setError("");
      callbacks.current.onLoad?.({ name, entities });
    })().catch((reason) => {
      if (!controller.signal.aborted && request.current === id) report(reason);
    });
    return () => {
      controller.abort();
      if (request.current === id) request.current++;
    };
  }, [file, fileName, fontUrl, engine, bootError]);

  function point(event: ReactPointerEvent<HTMLCanvasElement>): Point {
    const rect = event.currentTarget.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  function metrics() {
    const [a, b] = Array.from(pointers.current.values());
    if (!a) return null;
    return b
      ? {
          x: (a.x + b.x) / 2,
          y: (a.y + b.y) / 2,
          distance: Math.hypot(a.x - b.x, a.y - b.y),
        }
      : { ...a, distance: 0 };
  }

  function move(event: ReactPointerEvent<HTMLCanvasElement>) {
    if (!pointers.current.has(event.pointerId) || !viewer.current) return;
    const before = metrics();
    pointers.current.set(event.pointerId, point(event));
    const after = metrics();
    if (!before || !after) return;
    try {
      viewer.current.pan(after.x - before.x, after.y - before.y);
      if (before.distance > 0 && after.distance > 0)
        viewer.current.zoom(after.distance / before.distance, after.x, after.y);
      drawSoon();
    } catch (reason) {
      report(reason);
    }
  }

  function release(event: ReactPointerEvent<HTMLCanvasElement>) {
    pointers.current.delete(event.pointerId);
    if (event.currentTarget.hasPointerCapture(event.pointerId))
      event.currentTarget.releasePointerCapture(event.pointerId);
    setDragging(pointers.current.size > 0);
  }

  return (
    <div
      className={`cad-viewer ${className}`}
      style={style}
      aria-label="只读 CAD 图纸查看器"
      aria-busy={Boolean(status)}
    >
      <canvas
        ref={canvas}
        className={`cad-viewer__canvas${dragging ? " is-dragging" : ""}`}
        tabIndex={0}
        role="img"
        aria-label="CAD 图纸，拖动平移，滚轮或双指缩放；方向键平移，加减键缩放，Home 适应窗口"
        onContextMenu={(event) => event.preventDefault()}
        onPointerDown={(event) => {
          if (event.button !== 0 && event.button !== 1) return;
          event.preventDefault();
          event.currentTarget.focus({ preventScroll: true });
          event.currentTarget.setPointerCapture(event.pointerId);
          pointers.current.set(event.pointerId, point(event));
          setDragging(true);
        }}
        onPointerMove={move}
        onPointerUp={release}
        onPointerCancel={release}
        onLostPointerCapture={release}
        onKeyDown={(event) => {
          const active = viewer.current;
          if (!active) return;
          try {
            const directions: Record<string, [number, number]> = {
              ArrowLeft: [40, 0],
              ArrowRight: [-40, 0],
              ArrowUp: [0, 40],
              ArrowDown: [0, -40],
            };
            const delta = directions[event.key];
            if (delta) active.pan(...delta);
            else if (event.key === "+" || event.key === "=")
              active.zoom(
                1.2,
                event.currentTarget.clientWidth / 2,
                event.currentTarget.clientHeight / 2,
              );
            else if (event.key === "-")
              active.zoom(
                1 / 1.2,
                event.currentTarget.clientWidth / 2,
                event.currentTarget.clientHeight / 2,
              );
            else if (event.key === "Home") active.fit();
            else return;
            event.preventDefault();
            drawSoon();
          } catch (reason) {
            report(reason);
          }
        }}
      >
        此浏览器需要支持 WebGPU 或 WebGL2，以及 WebAssembly。
      </canvas>
      {(status || error) && (
        <div className="cad-viewer__message" role={error ? "alert" : "status"}>
          {error || status}
        </div>
      )}
    </div>
  );
}
