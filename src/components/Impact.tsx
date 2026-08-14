import { useRef, useState } from "react";
import { gsap, useGSAP, SplitText, prefersReducedMotion } from "../lib/gsap";
import { impact, profile } from "../data/content";
import "./impact.css";

function Stat({ value, suffix }: { value: number; suffix: string }) {
  const el = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(0);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        setShown(value);
        return;
      }
      const obj = { v: 0 };
      gsap.to(obj, {
        v: value,
        duration: 1.9,
        ease: "power3.out",
        onUpdate: () => setShown(Math.round(obj.v)),
        scrollTrigger: { trigger: el.current, start: "top 84%" },
      });
    },
    { scope: el },
  );

  return (
    <span className="impact__value" ref={el}>
      {shown}
      <span className="impact__suffix">{suffix}</span>
    </span>
  );
}

export default function Impact() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const split = new SplitText(".impact__intro", { type: "lines", linesClass: "split-line" });
      gsap.from(split.lines, {
        yPercent: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: { trigger: ".impact__intro", start: "top 82%" },
      });

      gsap.from(".impact__item", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.09,
        ease: "power3.out",
        scrollTrigger: { trigger: ".impact__grid", start: "top 82%" },
      });

      return () => split.revert();
    },
    { scope: root },
  );

  return (
    <section className="section invert impact" id="impact" ref={root}>
      <div className="shell">
        <div className="section-head">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-num">02</span> What changed
            </p>
            <h2 className="section-title">
              Adoption is a<br />
              <em>delivery</em> problem
            </h2>
          </div>
          <p className="impact__intro">{profile.intro}</p>
        </div>

        <div className="impact__grid">
          {impact.map((s, i) => (
            <article className="impact__item" key={s.label}>
              <span className="impact__index">{String(i + 1).padStart(2, "0")}</span>
              <Stat value={s.value} suffix={s.suffix} />
              <h3 className="impact__label">{s.label}</h3>
              <p className="impact__note">{s.note}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
