import { type CSSProperties, useEffect } from "react";

/** Position in a staggered group. */
export const order = (i: number) => ({ "--i": i }) as CSSProperties;

/** Elements marked data-reveal move into place when they are first scrolled to. */
export function useReveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, boundingClientRect, target } of entries) {
          // Anything already scrolled past counts as seen.
          if (!isIntersecting && boundingClientRect.top > 0) continue;
          target.setAttribute("data-reveal", "shown");
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    for (const element of document.querySelectorAll("[data-reveal]")) {
      if (element.getBoundingClientRect().top < innerHeight) continue;
      element.setAttribute("data-reveal", "waiting");
      observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);
}
