import { useEffect } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "./gsap";

type Pair = { card: string; slot: string };

/**
 * Scroll-scrubbed merge: a rail card is rendered once, starts the page sitting
 * on its slot in the hero, and travels to its own place in the rail as the hero
 * scrolls away. One element, one instance — no duplicate to cross-fade.
 *
 * Only translation is used. The card and its slot are sized alike, so scaling
 * would buy nothing and would smear the text while it moved.
 */
export function useMerge(pairs: Pair[], enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    if (prefersReducedMotion()) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 68rem)", () => {
      const hero = document.querySelector<HTMLElement>("#top");
      if (!hero) return;

      pairs.forEach(({ card, slot }) => {
        const el = document.querySelector<HTMLElement>(card);
        const target = document.querySelector<HTMLElement>(slot);
        if (!el || !target) return;

        // Measure from the untransformed position, or each refresh would
        // compound the offset already applied by the tween.
        const delta = () => {
          const saved = { x: gsap.getProperty(el, "x"), y: gsap.getProperty(el, "y") };
          gsap.set(el, { x: 0, y: 0 });
          const a = el.getBoundingClientRect();
          const b = target.getBoundingClientRect();
          gsap.set(el, saved);
          return {
            dx: b.left - a.left + (b.width - a.width) / 2,
            dy: b.top - a.top + (b.height - a.height) / 2,
          };
        };

        gsap.fromTo(
          el,
          { x: () => delta().dx, y: () => delta().dy },
          {
            x: 0,
            y: 0,
            ease: "none",
            immediateRender: true,
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom 20%",
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          },
        );
      });

      ScrollTrigger.refresh();
    });

    return () => mm.revert();
  }, [pairs, enabled]);
}
