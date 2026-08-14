import { useRef, useState } from "react";
import { gsap, useGSAP, ScrollTrigger, prefersReducedMotion } from "../lib/gsap";
import { useFitText } from "../lib/useFitText";
import { scrollToSection } from "../lib/smoothScroll";
import { profile } from "../data/content";
import "./hero.css";

const COMMAND = "npx dxai";

export default function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);
  const lines = useRef<(HTMLElement | null)[]>([]);
  const [typed, setTyped] = useState("");
  const refit = useFitText(lines);

  useGSAP(
    () => {
      if (!ready) return;
      refit();

      if (prefersReducedMotion()) {
        setTyped(COMMAND);
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

      // The name expands into place: the width axis is the load's signature move.
      tl.from(".hero__name-line", {
        yPercent: 108,
        fontVariationSettings: '"wdth" 64, "wght" 700',
        duration: 1.7,
        stagger: 0.09,
      })
        .fromTo(
          ".hero__portrait",
          { clipPath: "inset(100% 0% 0% 0%)", scale: 1.16 },
          { clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: 1.5 },
          0.45,
        )
        .from(".hero__meta-item", { yPercent: 110, duration: 1, stagger: 0.07 }, 0.35)
        .from(".hero__thesis-line", { yPercent: 110, duration: 1.1, stagger: 0.08 }, 0.75)
        .from(".hero__ctas > *", { opacity: 0, y: 22, duration: 0.9, stagger: 0.08 }, 1)
        .from(".hero__bar", { opacity: 0, y: 24, duration: 0.9 }, 1.05)
        .to(
          { i: 0 },
          {
            i: COMMAND.length,
            duration: 0.85,
            ease: "none",
            onUpdate() {
              const o = this.targets()[0] as { i: number };
              setTyped(COMMAND.slice(0, Math.round(o.i)));
            },
          },
          1.25,
        );

      // Type and portrait separate as the section leaves.
      gsap.to(".hero__portrait", {
        yPercent: 12,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero__name", {
        yPercent: -10,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      ScrollTrigger.refresh();
    },
    { scope: root, dependencies: [ready] },
  );

  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero__shell shell">
        <div className="hero__meta">
          <span className="line-mask">
            <span className="hero__meta-item">
              {profile.role} — {profile.company}
            </span>
          </span>
          <span className="line-mask hero__meta-mid">
            <span className="hero__meta-item">Claude Certified Architect</span>
          </span>
          <span className="line-mask">
            <span className="hero__meta-item hero__meta-item--right">
              {profile.location} — remote to US
            </span>
          </span>
        </div>

        <div className="hero__stage">
          <h1 className="hero__name">
            <span className="sr-only">{profile.fullName}</span>
            <span className="line-mask" aria-hidden="true">
              <span
                className="hero__name-line"
                ref={(el) => {
                  lines.current[0] = el;
                }}
              >
                {profile.first}
              </span>
            </span>
            <span className="line-mask" aria-hidden="true">
              <span
                className="hero__name-line hero__name-line--outline"
                ref={(el) => {
                  lines.current[1] = el;
                }}
              >
                {profile.last}
              </span>
            </span>
          </h1>

          <figure className="hero__portrait">
            <img
              src="/img/portrait.jpg"
              alt="Nandha Kumar Hajari"
              width={900}
              height={1600}
              fetchPriority="high"
            />
            <figcaption className="hero__portrait-tag">
              <span>Hyderabad</span>
              <span>17°23′N 78°29′E</span>
            </figcaption>
          </figure>
        </div>

        <div className="hero__body">
          <p className="hero__thesis">
            {profile.thesis.map((line) => (
              <span className="line-mask" key={line}>
                <span className="hero__thesis-line">{line}</span>
              </span>
            ))}
          </p>

          <div className="hero__ctas">
            <button className="btn" onClick={() => scrollToSection("#work")} data-cursor="view">
              Selected work
              <span className="btn__arrow">↓</span>
            </button>
            <a className="btn btn--ghost" href={profile.resume} download data-cursor="download">
              Résumé
              <span className="btn__arrow">↗</span>
            </a>
          </div>
        </div>
      </div>

      <div className="hero__bar">
        <div className="shell hero__bar-inner">
          <code className="hero__cmd">
            <span className="hero__cmd-prompt">$</span> {typed}
            <span className="hero__caret" />
          </code>
          <span className="hero__bar-note">configures 7 AI coding agents in one pass</span>
          <button
            className="hero__scroll"
            onClick={() => scrollToSection("#fanout")}
            aria-label="Scroll to next section"
            data-cursor="scroll"
          >
            <span>Scroll</span>
            <svg width="10" height="34" viewBox="0 0 10 34" fill="none" aria-hidden="true">
              <path d="M5 0v30M1 26l4 4 4-4" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
