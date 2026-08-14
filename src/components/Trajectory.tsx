import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/gsap";
import { trajectory } from "../data/content";
import "./trajectory.css";

/** A single digit on a 0–9 reel, so the year rolls rather than swaps. */
function Reel({ digit }: { digit: string }) {
  const col = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const to = -10 * Number(digit);
    if (prefersReducedMotion()) gsap.set(col.current, { yPercent: to });
    else gsap.to(col.current, { yPercent: to, duration: 0.9, ease: "expo.out" });
  }, [digit]);

  return (
    <span className="reel" aria-hidden="true">
      <span className="reel__col" ref={col}>
        {Array.from({ length: 10 }, (_, i) => (
          <span className="reel__d" key={i}>
            {i}
          </span>
        ))}
      </span>
    </span>
  );
}

export default function Trajectory() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 62rem) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth + window.innerWidth * 0.08;

        gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              const i = Math.min(
                trajectory.length - 1,
                Math.round(self.progress * (trajectory.length - 1)),
              );
              setActive(i);
            },
          },
        });
      });

      mm.add("(max-width: 61.99rem)", () => {
        const panels = gsap.utils.toArray<HTMLElement>(".traj__panel");
        panels.forEach((panel, i) => {
          gsap.from(panel, {
            y: 48,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: panel,
              start: "top 85%",
              onEnter: () => setActive(i),
              onEnterBack: () => setActive(i),
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  const year = trajectory[active].year;

  return (
    <section className="traj" id="trajectory" ref={root}>
      <div className="traj__pin">
        <div className="traj__head shell">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-num">03</span> Trajectory
            </p>
            <h2 className="traj__title">
              Five years, <em>one direction</em>
            </h2>
          </div>

          <div className="traj__year" aria-hidden="true">
            {year.split("").map((d, i) => (
              <Reel digit={d} key={i} />
            ))}
          </div>
        </div>

        <div className="traj__viewport">
          <div className="traj__track" ref={track}>
            {trajectory.map((t, i) => (
              <article
                className={`traj__panel${i === active ? " is-active" : ""}`}
                key={t.year}
                aria-current={i === active ? "step" : undefined}
              >
                <div className="traj__panel-top">
                  <span className="traj__step">
                    {String(i + 1).padStart(2, "0")} / {String(trajectory.length).padStart(2, "0")}
                  </span>
                  <span className="traj__panel-year">{t.year}</span>
                </div>
                <h3 className="traj__headline">{t.headline}</h3>
                <p className="traj__role">
                  {t.role} <span>·</span> {t.org}
                </p>
                <p className="traj__body">{t.body}</p>
                <ul className="traj__tags">
                  {t.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div className="traj__rail shell" aria-hidden="true">
          {trajectory.map((t, i) => (
            <span className={`traj__tick${i <= active ? " is-on" : ""}`} key={t.year}>
              <i />
              {t.year}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
