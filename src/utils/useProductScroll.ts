import { useLayoutEffect, type RefObject } from "react";

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const ease = (value: number) => value * value * (3 - 2 * value);

/** Skip the route's temporary entry transform when measuring document position. */
function documentTop(element: HTMLElement) {
  let top = 0;
  for (let node: HTMLElement | null = element; node; node = node.offsetParent as HTMLElement | null) {
    top += node.offsetTop;
  }
  return top;
}

export function useProductScroll(stageRef: RefObject<HTMLElement>) {
  useLayoutEffect(() => {
    const stage = stageRef.current;
    const scene = stage?.querySelector<HTMLElement>(".product-stage-frame");
    if (!stage || !scene || typeof window.matchMedia !== "function") return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const supportsProjection =
      typeof CSS !== "undefined" &&
      CSS.supports("transform", "matrix3d(1,0,0,0,0,1,0,0.001,0,0,1,0,0,0,0,1)") &&
      CSS.supports("width", "1cqw");
    if (!supportsProjection) return;

    let frame = 0;
    let disposed = false;
    let needsMeasure = true;
    let range: {
      start: number;
      travel: number;
      distance: number;
      closedSlope: number;
      openSlope: number;
    } | null = null;
    let previousScroll = NaN;

    const reset = () => {
      range = null;
      stage.removeAttribute("data-scroll-active");
      stage.removeAttribute("data-lid-open");
      stage.removeAttribute("data-lid-back");
      for (const property of [
        "--lid-stretch", "--lid-perspective", "--deck-stretch", "--deck-perspective",
        "--phone-reveal", "--stage-progress", "--notebook-approach",
      ]) stage.style.removeProperty(property);
    };

    const measure = () => {
      needsMeasure = false;
      const height = window.innerHeight;
      const width = scene.clientWidth;
      if (motion.matches || height < 440 || !width) {
        reset();
        return;
      }

      const top = documentTop(scene);
      const header = document.querySelector(".site-header")?.clientHeight ?? 76;
      // Finish the opening while the whole composition is still below the header.
      const finish = Math.max(1, top - header - 44);
      const travel = Math.min(finish, Math.max(225, Math.min(360, height * 0.42)));
      const geometry = getComputedStyle(scene);
      const distance = width * Number(geometry.getPropertyValue("--perspective-ratio"));

      range = {
        start: finish - travel,
        travel,
        distance,
        closedSlope: Number(geometry.getPropertyValue("--closed-slope")),
        openSlope: Number(geometry.getPropertyValue("--open-slope")),
      };
      stage.style.setProperty("--deck-perspective", String(-1 / distance));
      stage.setAttribute("data-scroll-active", "true");
      previousScroll = NaN;
    };

    const update = () => {
      frame = 0;
      if (disposed) return;
      if (needsMeasure) measure();
      if (!range) return;

      const { start, travel, distance, closedSlope, openSlope } = range;
      const scroll = Math.max(0, Math.min(window.scrollY, start + travel));
      if (scroll === previousScroll) return;
      previousScroll = scroll;

      const progress = clamp((scroll - start) / travel);
      const approach = ease(clamp(scroll / (start + travel * 0.85)));
      const opened = ease(clamp((progress - 0.15) / 0.75));
      const angle = (opened - 1) * Math.PI / 2;
      const slope = closedSlope + opened * (openSlope - closedSlope);
      const depth = Math.sin(angle);

      // Project each surface around the same hinge. The finished lid is flat.
      const lidStretch = Math.cos(angle) + slope * depth;
      stage.style.setProperty("--lid-stretch", String(lidStretch));
      stage.style.setProperty("--lid-perspective", String(-depth / distance));
      stage.style.setProperty("--deck-stretch", String(slope));
      stage.style.setProperty("--stage-progress", String(progress));
      stage.style.setProperty("--notebook-approach", String(1 - approach));
      stage.style.setProperty("--phone-reveal", String(ease(clamp((progress - 0.7) / 0.2))));
      stage.toggleAttribute("data-lid-back", lidStretch < 0);
      stage.toggleAttribute("data-lid-open", progress >= 0.9);
    };

    const schedule = () => {
      if (!disposed && !frame) frame = requestAnimationFrame(update);
    };

    const onLayout = () => {
      needsMeasure = true;
      schedule();
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", onLayout, { passive: true });
    window.addEventListener("pageshow", onLayout);
    motion.addEventListener("change", onLayout);

    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(onLayout) : null;
    observer?.observe(scene);
    if (stage.parentElement) observer?.observe(stage.parentElement);
    document.fonts?.addEventListener("loadingdone", onLayout);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", onLayout);
      window.removeEventListener("pageshow", onLayout);
      motion.removeEventListener("change", onLayout);
      document.fonts?.removeEventListener("loadingdone", onLayout);
      reset();
    };
  }, [stageRef]);
}
