import React, { useEffect, useRef } from "react";
import { createShaderProgram } from "../visual/shaderProgram";

interface ShaderCanvasProps {
  fragmentSource: string;
  poster: { src: string; width: number; height: number };
}

const clamp = (value: number) => Math.max(-1, Math.min(1, value));

export function ShaderCanvas({ fragmentSource, poster }: ShaderCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvasRef.current;
    const surface = element?.parentElement;
    if (!element || !surface || typeof IntersectionObserver !== "function")
      return;
    const canvas = element;
    const art = surface;

    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = matchMedia("(pointer: coarse)");
    const connection = (
      navigator as Navigator & {
        connection?: { saveData?: boolean };
      }
    ).connection;
    const limitedDevice =
      coarse.matches &&
      navigator.hardwareConcurrency > 0 &&
      navigator.hardwareConcurrency <= 4;
    const staticOnly = connection?.saveData || limitedDevice;

    let gl: WebGL2RenderingContext | null = null;
    let shader: ReturnType<typeof createShaderProgram> = null;
    let visible = false;
    let scrolling = false;
    let lost = false;
    let unavailable = false;
    let frame: number | null = null;
    let lastDraw = 0;
    let activeTime = 0;
    let needsResize = true;
    let slowFrames = 0;
    let quality = 1;
    let targetX = 0;
    let targetY = 0;
    let pointerX = 0;
    let pointerY = 0;

    function canAnimate() {
      return (
        visible &&
        !scrolling &&
        !document.hidden &&
        !motion.matches &&
        !staticOnly &&
        !lost &&
        !unavailable
      );
    }

    function stop() {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      lastDraw = 0;
      slowFrames = 0;
    }

    function showPoster() {
      delete canvas.dataset.ready;
    }

    function start() {
      if (frame !== null || !canAnimate()) return;
      if (!shader) {
        try {
          gl ??= canvas.getContext("webgl2", {
            alpha: false,
            antialias: false,
            depth: false,
            stencil: false,
            powerPreference: "low-power",
          });
          shader = gl && createShaderProgram(gl, fragmentSource);
        } catch {
          shader = null;
        }
        if (!shader) {
          unavailable = true;
          return;
        }
      }
      frame = requestAnimationFrame(draw);
    }

    function draw(now: number) {
      frame = null;
      if (!canAnimate()) {
        sync();
        return;
      }
      if (!gl || !shader) return;

      const interval = coarse.matches ? 1000 / 24 : 1000 / 40;
      const elapsed = lastDraw ? now - lastDraw : interval;
      if (elapsed >= interval - 1) {
        if (elapsed > interval * 2.2 && lastDraw) slowFrames++;
        else slowFrames = Math.max(0, slowFrames - 1);
        if (slowFrames >= 16 && quality === 1) {
          quality = 0.65;
          slowFrames = 0;
          needsResize = true;
        } else if (slowFrames >= 24) {
          unavailable = true;
          showPoster();
          return;
        }
        lastDraw = now;
        activeTime += Math.min(elapsed, 64) / 1000;
        if (needsResize) {
          const width = art.clientWidth;
          const height = art.clientHeight;
          const budget = coarse.matches ? 100_000 : 320_000;
          const ratio =
            Math.min(
              devicePixelRatio || 1,
              coarse.matches ? 1 : 1.25,
              Math.sqrt(budget / Math.max(1, width * height)),
            ) * quality;
          canvas.width = Math.max(1, Math.round(width * ratio));
          canvas.height = Math.max(1, Math.round(height * ratio));
          gl.viewport(0, 0, canvas.width, canvas.height);
          needsResize = false;
        }
        const smoothing = 1 - Math.exp(-Math.min(elapsed, 64) / 185);
        pointerX += (targetX - pointerX) * smoothing;
        pointerY += (targetY - pointerY) * smoothing;

        gl.useProgram(shader.program);
        gl.uniform2f(shader.resolution, canvas.width, canvas.height);
        gl.uniform2f(shader.pointer, pointerX, pointerY);
        gl.uniform1f(shader.time, activeTime);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        if (!canvas.dataset.ready) canvas.dataset.ready = "true";
      }
      frame = requestAnimationFrame(draw);
    }

    function sync() {
      if (motion.matches) showPoster();
      if (!canAnimate()) stop();
      else start();
    }

    const viewport = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    viewport.observe(canvas);

    function onScroll() {
      if (scrolling) return;
      scrolling = true;
      stop();
    }

    function onScrollEnd() {
      scrolling = false;
      sync();
    }

    if ("onscrollend" in document) {
      window.addEventListener("scroll", onScroll, { passive: true });
      document.addEventListener("scrollend", onScrollEnd);
    }

    const resize = () => {
      needsResize = true;
    };
    const sizeObserver =
      typeof ResizeObserver === "function" ? new ResizeObserver(resize) : null;
    sizeObserver?.observe(art);
    window.addEventListener("resize", resize);

    function onPointerMove(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !canAnimate()) return;
      const bounds = art.getBoundingClientRect();
      targetX = clamp(((event.clientX - bounds.left) / bounds.width) * 2 - 1);
      targetY = clamp(1 - ((event.clientY - bounds.top) / bounds.height) * 2);
    }

    function resetPointer() {
      targetX = 0;
      targetY = 0;
    }

    function onContextLost(event: Event) {
      event.preventDefault();
      lost = true;
      shader = null;
      showPoster();
      stop();
    }

    function onContextRestored() {
      lost = false;
      needsResize = true;
      sync();
    }

    art.addEventListener("pointermove", onPointerMove, { passive: true });
    art.addEventListener("pointerleave", resetPointer, { passive: true });
    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);

    return () => {
      stop();
      viewport.disconnect();
      sizeObserver?.disconnect();
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("scrollend", onScrollEnd);
      window.removeEventListener("resize", resize);
      art.removeEventListener("pointermove", onPointerMove);
      art.removeEventListener("pointerleave", resetPointer);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
      if (gl && shader) gl.deleteProgram(shader.program);
      showPoster();
    };
  }, [fragmentSource]);

  return (
    <div className="shader-surface" aria-hidden="true">
      <img className="shader-poster" {...poster} alt="" />
      <canvas ref={canvasRef} className="shader-canvas" />
    </div>
  );
}
