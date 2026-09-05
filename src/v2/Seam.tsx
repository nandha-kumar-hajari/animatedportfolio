import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/gsap";

/**
 * The signature element. A single hairline between the human and machine
 * registers, with a cursor that tracks scroll progress down it — the live edge
 * of the layer he works in. Everything else on the page is quiet so this can
 * be the thing you remember.
 */
export default function Seam() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.to(".seam__cursor", {
        top: "100%",
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.35 },
      });
    },
    { scope: root },
  );

  return (
    <div className="seam" ref={root} aria-hidden="true">
      <span className="seam__line" />
      <span className="seam__cursor" />
    </div>
  );
}
