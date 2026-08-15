import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "./gsap";

let instance: Lenis | null = null;

/** Scroll to a section, routed through Lenis so easing stays consistent. */
export function scrollToSection(target: string) {
  const el = document.querySelector(target);
  if (!el) return;
  if (instance) instance.scrollTo(el as HTMLElement, { offset: 0, duration: 1.3 });
  else el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

export function stopScroll() {
  instance?.stop();
}

export function startScroll() {
  instance?.start();
}

export function useSmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    /*
     * lerp measured against the reference: sampling its scroll response to a
     * 600px wheel gives 353px at 50ms, 508 at 100ms, 585 at 200ms, settled by
     * 307ms — a curve that fits lerp 0.27 at every checkpoint. At our previous
     * 0.09 the same gesture took over a second to settle and felt like drag.
     */
    const lenis = new Lenis({
      lerp: 0.27,
      wheelMultiplier: 1,
      touchMultiplier: 1.6,
      smoothWheel: true,
    });
    instance = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      instance = null;
    };
  }, []);
}
