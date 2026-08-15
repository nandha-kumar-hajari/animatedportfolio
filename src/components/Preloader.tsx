import { useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/gsap";
import { profile } from "../data/content";
import "./preloader.css";

type Props = { onDone: () => void };

/**
 * Boot sequence: the site loads the way a CLI does — a status line, then a
 * handoff. Kept deliberately short: frame-by-frame capture of the reference
 * showed its hero fully readable at 0.5s, so a long intro reads as a wait,
 * not as craft.
 */
export default function Preloader({ onDone }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [gone, setGone] = useState(false);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        setCount(100);
        onDone();
        setGone(true);
        return;
      }

      document.body.classList.add("is-locked");
      const counter = { v: 0 };

      const tl = gsap.timeline({
        onComplete: () => {
          document.body.classList.remove("is-locked");
          setGone(true);
        },
      });

      tl.from(".pre__line", {
        yPercent: 110,
        duration: 0.45,
        stagger: 0.04,
        ease: "power3.out",
      })
        .to(
          counter,
          {
            v: 100,
            duration: 0.62,
            ease: "power2.inOut",
            onUpdate: () => setCount(Math.round(counter.v)),
          },
          0.1,
        )
        .to(".pre__bar span", { scaleX: 1, duration: 0.62, ease: "power2.inOut" }, 0.1)
        .to(".pre__line", { yPercent: -110, duration: 0.35, stagger: 0.03, ease: "power3.in" }, "+=0.02")
        .add(onDone, "-=0.15")
        .to(
          root.current,
          { clipPath: "inset(0% 0% 100% 0%)", duration: 0.62, ease: "expo.inOut" },
          "-=0.28",
        );
    },
    { scope: root, dependencies: [] },
  );

  if (gone) return null;

  return (
    <div className="pre" ref={root} aria-hidden="true">
      <div className="pre__inner">
        <div className="pre__row">
          <span className="line-mask">
            <span className="pre__line pre__label">{profile.fullName}</span>
          </span>
          <span className="line-mask">
            <span className="pre__line pre__label pre__label--right">{profile.location}</span>
          </span>
        </div>

        <div className="pre__row pre__row--main">
          <span className="line-mask">
            <span className="pre__line pre__cmd">initializing agents</span>
          </span>
          <span className="line-mask">
            <span className="pre__line pre__count">{String(count).padStart(3, "0")}</span>
          </span>
        </div>

        <div className="pre__bar">
          <span />
        </div>
      </div>
    </div>
  );
}
