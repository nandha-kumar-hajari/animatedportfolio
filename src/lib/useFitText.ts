import { useCallback, useEffect, type RefObject } from "react";

/**
 * Sets each line's font-size so the text spans its container exactly.
 * Type that touches both edges is the point of the name block — a clamp()
 * can only ever approximate it, and only at one viewport width.
 */
export function useFitText(refs: RefObject<(HTMLElement | null)[]>) {
  const fit = useCallback(() => {
    const nodes = refs.current;
    if (!nodes) return;
    for (const el of nodes) {
      if (!el) continue;
      const parent = el.parentElement?.parentElement;
      if (!parent) continue;
      const target = parent.clientWidth;
      if (!target) continue;
      el.style.fontSize = "100px";
      const natural = el.scrollWidth;
      if (!natural) continue;
      el.style.fontSize = `${(target / natural) * 100}px`;
    }
  }, [refs]);

  useEffect(() => {
    fit();
    const ro = new ResizeObserver(fit);
    if (refs.current?.[0]?.parentElement?.parentElement) {
      ro.observe(refs.current[0].parentElement.parentElement);
    }
    document.fonts?.ready.then(fit);
    window.addEventListener("resize", fit);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, [fit, refs]);

  return fit;
}
