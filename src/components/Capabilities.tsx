import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/gsap";
import { capabilities, stack } from "../data/content";
import "./capabilities.css";

export default function Capabilities() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from(".cap__item", {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: ".cap__list", start: "top 82%" },
      });

      gsap.from(".cap__group", {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.07,
        ease: "power3.out",
        scrollTrigger: { trigger: ".cap__stack", start: "top 86%" },
      });
    },
    { scope: root },
  );

  return (
    <section className="section invert cap" id="capabilities" ref={root}>
      <div className="shell cap__shell">
        <div className="cap__aside">
          <p className="eyebrow">
            <span className="eyebrow-num">05</span> Capabilities
          </p>
          <h2 className="section-title">
            What I <em>own</em>
          </h2>
          <p className="section-lede">
            Half of this job is engineering and half is making sure the work lands: scoped,
            estimated, reviewed, and out the door on the date I gave the client.
          </p>
        </div>

        <div className="cap__list">
          {capabilities.map((c, i) => (
            <article className="cap__item" key={c.k}>
              <span className="cap__index">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="cap__k">{c.k}</h3>
              <p className="cap__v">{c.v}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="shell cap__stack">
        <p className="eyebrow cap__stack-label">Tools I reach for</p>
        <div className="cap__groups">
          {stack.map((g) => (
            <div className="cap__group" key={g.group}>
              <h3>{g.group}</h3>
              <ul>
                {g.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
