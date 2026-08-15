import { useRef, useState } from "react";
import { gsap, useGSAP, ScrollTrigger, prefersReducedMotion } from "../lib/gsap";
import { useFitText } from "../lib/useFitText";
import { scrollToSection } from "../lib/smoothScroll";
import { profile, heroChips } from "../data/content";
import "./hero.css";

const COMMAND = "npx dxai";

const links = [
  { label: "dxai", href: "#fanout" },
  { label: "Impact", href: "#impact" },
  { label: "Trajectory", href: "#trajectory" },
  { label: "Work", href: "#work" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Contact", href: "#contact" },
];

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

      /*
       * The hero assembles rather than appearing: rule, then name, then the
       * figure resolving out of focus, then each layer of copy, then the marks
       * and the bar. Everything uses the page's shared vocabulary — masked
       * lines rise, panels grow, marks pop.
       */
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

      tl.from(".hero__meta", { scaleX: 0, transformOrigin: "0% 50%", duration: 0.6 })
        .from(".hero__name-line", { yPercent: 106, duration: 0.85, stagger: 0.06 }, 0.08)
        .from(
          ".hero__cut",
          {
            yPercent: 6,
            opacity: 0,
            scale: 1.04,
            filter: "blur(12px)",
            duration: 0.95,
            ease: "power3.out",
          },
          0.2,
        )
        .from(".hero__meta-item", { yPercent: 110, duration: 0.6, stagger: 0.04 }, 0.25)
        .from(".hero__navlink", { y: 14, opacity: 0, duration: 0.5, stagger: 0.03 }, 0.38)
        .from(".hero__thesis-line", { yPercent: 110, duration: 0.7, stagger: 0.05 }, 0.42)
        .from(
          '[data-rail="stats"], [data-rail="blurb"]',
          { scale: 0.5, opacity: 0, transformOrigin: "0% 50%", duration: 0.6, stagger: 0.05 },
          0.5,
        )
        .from(
          ".hero__chip",
          { scale: 0.3, opacity: 0, duration: 0.45, ease: "back.out(1.7)", stagger: 0.035 },
          0.56,
        )
        .from(".hero__signoff", { yPercent: 60, opacity: 0, duration: 0.55 }, 0.6)
        .from(".hero__ctas > *", { opacity: 0, y: 16, duration: 0.5, stagger: 0.05 }, 0.62)
        .from(".hero__bar", { opacity: 0, y: 18, duration: 0.55 }, 0.66)
        .to(
          { i: 0 },
          {
            i: COMMAND.length,
            duration: 0.6,
            ease: "none",
            onUpdate() {
              const o = this.targets()[0] as { i: number };
              setTyped(COMMAND.slice(0, Math.round(o.i)));
            },
          },
          0.75,
        );

      // Layers separate at different rates as the section leaves.
      const scrub = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };

      // Measured against the reference: its first scroll steps register roughly
      // half our frame-to-frame movement. Ours was doing parallax, the card
      // merge and the section recede at once, which reads as busy rather than
      // composed, so the parallax travel is halved.
      gsap.to(".hero__cut", { yPercent: 4, ease: "none", scrollTrigger: scrub });
      gsap.to(".hero__name", { yPercent: -7, ease: "none", scrollTrigger: scrub });
      ScrollTrigger.refresh();
    },
    { scope: root, dependencies: [ready] },
  );

  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero__shell shell">
        <img
          className="hero__cut"
          src="/img/portrait-cut.webp"
          alt="Nandha Kumar Hajari"
          width={1093}
          height={1150}
          fetchPriority="high"
        />

        <div className="hero__meta">
          <span className="line-mask">
            <span className="hero__meta-item">
              {profile.role}
              <span className="hero__meta-org"> — {profile.company}</span>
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

          {/* Slots only. The rail's stat and blurb cards start life here and
              travel out to the rail as the hero scrolls away. */}
          <div className="hero__slot hero__slot--stats" aria-hidden="true" />

          <nav className="hero__nav" aria-label="Sections">
            {links.map((l) => (
              <a
                key={l.href}
                className="hero__navlink"
                href={l.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(l.href);
                }}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <p className="hero__thesis">
            {profile.thesis.map((line) => (
              <span className="line-mask" key={line}>
                <span className="hero__thesis-line">{line}</span>
              </span>
            ))}
          </p>

          <ul className="hero__chips" aria-label="Focus areas">
            {heroChips.map((c) => (
              <li className="hero__chip" key={c}>
                <i aria-hidden="true" />
                {c}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__foot">
          <p className="hero__signoff">{profile.signoff}</p>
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
          <div className="hero__slot hero__slot--blurb" aria-hidden="true" />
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
