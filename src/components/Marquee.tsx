import { useRef } from "react";
import { gsap, useGSAP, ScrollTrigger, prefersReducedMotion } from "../lib/gsap";
import { marquee } from "../data/content";
import "./marquee.css";

/** Credential strip. Scroll direction steers it, so the page feels like one object. */
export default function Marquee() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const tween = gsap.to(".marquee__track", {
        xPercent: -50,
        duration: 34,
        ease: "none",
        repeat: -1,
      });

      const st = ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const dir = self.direction;
          gsap.to(tween, { timeScale: dir, duration: 0.4, overwrite: true });
        },
      });

      return () => {
        tween.kill();
        st.kill();
      };
    },
    { scope: root },
  );

  const items = [...marquee, ...marquee];

  return (
    <div className="marquee" ref={root} aria-hidden="true">
      <div className="marquee__track">
        {items.map((item, i) => (
          <span className="marquee__item" key={`${item}-${i}`}>
            {item}
            <svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true">
              <path d="M6.5 0v13M0 6.5h13" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}
