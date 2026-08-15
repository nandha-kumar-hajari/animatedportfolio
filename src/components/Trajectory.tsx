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

/**
 * The wire that carries the eye from one card to the next. Endpoints sit at
 * 26% and 74% of the width — the centres of the alternating cards.
 */
function Connector({ toRight }: { toRight: boolean }) {
  const from = toRight ? 52 : 148;
  const to = toRight ? 148 : 52;
  return (
    <div className={`traj__link${toRight ? " to-right" : ""}`} aria-hidden="true">
      {/* Uniform scaling — a stretched viewBox makes the draw-on dash uneven. */}
      <svg className="traj__wire" viewBox="0 0 1000 150" fill="none">
        <path
          className="traj__wire-path"
          d={`M ${from * 5} 0 C ${from * 5} 74, ${to * 5} 62, ${to * 5} 150`}
        />
      </svg>
      {/* Nodes are DOM, not SVG: the stretched viewBox would flatten circles. */}
      <span className="traj__node traj__node--from" />
      <span className="traj__node traj__node--to" />
    </div>
  );
}

export default function Trajectory() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const cards = gsap.utils.toArray<HTMLElement>(".traj__card");
      cards.forEach((card, i) => {
        // Cards resolve out of focus on the way in and soften again on the way
        // out, so only the card you are reading is fully sharp.
        gsap.fromTo(
          card,
          { filter: "blur(9px)", opacity: 0.25, y: 44 },
          {
            filter: "blur(0px)",
            opacity: 1,
            y: 0,
            ease: "none",
            scrollTrigger: { trigger: card, start: "top 92%", end: "top 58%", scrub: 0.6 },
          },
        );
        gsap.to(card, {
          filter: "blur(7px)",
          opacity: 0.3,
          ease: "none",
          scrollTrigger: { trigger: card, start: "bottom 46%", end: "bottom 8%", scrub: 0.6 },
        });
        gsap.to(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 62%",
            end: "bottom 42%",
            onToggle: (self) => self.isActive && setActive(i),
          },
        });
      });

      // The wire extends with the scroll itself, so the line grows under the
      // reader rather than playing an animation at them.
      gsap.utils.toArray<SVGPathElement>(".traj__wire-path").forEach((p) => {
        const len = p.getTotalLength();
        gsap.fromTo(
          p,
          { strokeDasharray: len, strokeDashoffset: len },
          {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: p.closest(".traj__link"),
              start: "top 92%",
              end: "bottom 62%",
              scrub: 0.5,
            },
          },
        );
      });
    },
    { scope: root },
  );

  const year = trajectory[active].year;

  return (
    <section className="section traj" id="trajectory" ref={root}>
      <div className="shell">
        <div className="traj__head">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-num">03</span> Trajectory
            </p>
            <h2 className="traj__title">
              Five years, <em>one direction</em>
            </h2>
          </div>

          <div className="traj__year" aria-hidden="true">
            <span className="traj__year-tick">Now reading</span>
            <span className="traj__year-reels">
              {year.split("").map((d, i) => (
                <Reel digit={d} key={i} />
              ))}
            </span>
          </div>
        </div>

        <ol className="traj__list">
          {trajectory.map((t, i) => (
            <li className={`traj__row${i % 2 ? " is-right" : ""}`} key={t.year}>
              <article className={`traj__card${i === active ? " is-active" : ""}`}>
                <div className="traj__card-top">
                  <span className="traj__step">
                    {String(i + 1).padStart(2, "0")} / {String(trajectory.length).padStart(2, "0")}
                  </span>
                  <span className="traj__card-year">{t.year}</span>
                </div>
                <span className="traj__ghost" aria-hidden="true">
                  &rsquo;{t.year.slice(2)}
                </span>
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

              {i < trajectory.length - 1 && <Connector toRight={i % 2 === 0} />}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
