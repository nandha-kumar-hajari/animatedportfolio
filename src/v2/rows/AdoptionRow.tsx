import { useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../../lib/gsap";

type Impact = { value: number; suffix: string; label: string; note: string };

/**
 * The transformation, stated plainly on the human side and instrumented on the
 * machine side. The bar chart is adoption over time — the actual shape of the
 * change he led, not a decorative stat row.
 */
const SERIES = [
  { q: "2024 Q3", v: 8 },
  { q: "2024 Q4", v: 19 },
  { q: "2025 Q1", v: 37 },
  { q: "2025 Q2", v: 58 },
  { q: "2025 Q3", v: 74 },
  { q: "2025 Q4", v: 88 },
  { q: "2026 Q1", v: 95 },
];

export default function AdoptionRow({ impact }: { impact: Impact[] }) {
  const root = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(prefersReducedMotion() ? 95 : 0);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const o = { v: 0 };
      gsap.to(o, {
        v: 95,
        duration: 1.6,
        ease: "power3.out",
        onUpdate: () => setShown(Math.round(o.v)),
        scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
      });
      gsap.from(".bar__fill", {
        scaleY: 0,
        transformOrigin: "50% 100%",
        duration: 0.9,
        ease: "expo.out",
        stagger: 0.06,
        scrollTrigger: { trigger: ".bars", start: "top 82%", once: true },
      });
    },
    { scope: root },
  );

  return (
    <section className="row" ref={root}>
      <div className="row__human">
        <span className="eyebrow-2">What changed</span>
        <h2 className="h-sect">Adoption is a delivery problem, not a tooling one.</h2>
        <p className="prose">
          Everyone can install an agent. Getting a whole company to trust one with production
          code is a different job: review standards, usage guidelines, and a workflow people
          keep using on a bad Thursday. <strong>That is the part I built.</strong>
        </p>
        <ul className="facts">
          {impact.slice(1).map((i) => (
            <li key={i.label}>
              <span className="facts__v">
                {i.value}
                <i>{i.suffix}</i>
              </span>
              <span className="facts__l">{i.label}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="row__agent">
        <span className="eyebrow-2">Share of code written with agents</span>
        <div className="gauge">
          <span className="gauge__v">{shown}</span>
          <span className="gauge__u">%</span>
        </div>
        <div className="bars">
          {SERIES.map((s) => (
            <div className="bar" key={s.q}>
              <div className="bar__track">
                <div className="bar__fill" style={{ height: `${s.v}%` }} />
              </div>
              <span className="bar__q">{s.q.slice(5)}</span>
            </div>
          ))}
        </div>
        <p className="bars__note">
          <code>2024 Q3 → 2026 Q1 · no quality regressions · ~60% faster delivery</code>
        </p>
      </div>
    </section>
  );
}
