import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Optional section motion. No hidden state, scroll interception or essential animation. */
export function useScrollReveal() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof window.IntersectionObserver !== "function"
    )
      return;
    const observer = new IntersectionObserver(
      (entries, instance) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("motion-enter");
            instance.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 },
    );
    document
      .querySelectorAll(".editorial-layout, .showcase-copy, .section-top")
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);
}
