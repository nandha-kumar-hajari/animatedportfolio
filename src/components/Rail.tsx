import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "../lib/gsap";
import { useMerge } from "../lib/useMerge";
import { scrollToSection } from "../lib/smoothScroll";
import { profile, agents, impact } from "../data/content";
import "./rail.css";

const MERGE_PAIRS = [
  { card: '[data-rail="blurb"]', slot: ".hero__slot--blurb" },
  { card: '[data-rail="stats"]', slot: ".hero__slot--stats" },
];

const sections = [
  { id: "#fanout", label: "dxai", icon: "▸" },
  { id: "#impact", label: "Impact", icon: "▪" },
  { id: "#trajectory", label: "Trajectory", icon: "◆" },
  { id: "#work", label: "Work", icon: "▪" },
  { id: "#capabilities", label: "Capabilities", icon: "▪" },
  { id: "#credentials", label: "Credentials", icon: "▪" },
  { id: "#contact", label: "Contact", icon: "▸" },
];

/**
 * Desktop companion rail. Everything a recruiter scans for — who, proof,
 * where they are in the page, and how to reach him — stays on screen.
 */
export default function Rail() {
  const [active, setActive] = useState("#fanout");
  const [visible, setVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<number | undefined>(undefined);

  // The blurb and the stat plate exist in the hero first; the rail versions
  // travel out of them as the hero scrolls away.
  useMerge(MERGE_PAIRS, true);

  useEffect(() => {
    // Pair each id with its element before filtering — filtering first and then
    // indexing by position mislabels every section after a missing one.
    const triggers = sections
      .map((s) => ({ id: s.id, el: document.querySelector<HTMLElement>(s.id) }))
      .filter((s): s is { id: string; el: HTMLElement } => Boolean(s.el))
      .map(({ id, el }) =>
        ScrollTrigger.create({
          trigger: el,
          start: "top 45%",
          end: "bottom 45%",
          onToggle: (self) => self.isActive && setActive(id),
        }),
      );

    // The hero owns the full width; the rail takes over once it is gone.
    const hero = document.querySelector("#top");
    if (hero) {
      triggers.push(
        ScrollTrigger.create({
          trigger: hero as HTMLElement,
          start: "bottom 82%",
          end: 99999,
          onToggle: (self) => setVisible(self.isActive),
        }),
      );
    }

    return () => triggers.forEach((t) => t.kill());
  }, []);

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      copyTimer.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <aside
      className={`rail${visible ? " is-visible" : ""}`}
      aria-label="Profile and section navigation"
    >
      <div className="rail__card rail__late rail__id">
        <a className="rail__mark" href="#top" onClick={(e) => { e.preventDefault(); scrollToSection("#top"); }}>
          NKH<sup>®</sup>
        </a>
        <div className="rail__socials">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" data-cursor="github">
            <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
              <path
                fill="currentColor"
                d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.42 7.42 0 0 1 2-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
              />
            </svg>
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" data-cursor="linkedin">
            <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
              <path
                fill="currentColor"
                d="M3.6 5.3H.9V15h2.7V5.3ZM2.25 1A1.55 1.55 0 1 0 2.25 4.1 1.55 1.55 0 0 0 2.25 1ZM15 9.4c0-2.6-1.4-3.8-3.2-3.8-1.5 0-2.2.8-2.5 1.4V5.3H6.6c.04.76 0 9.7 0 9.7h2.7V9.6c0-.25.02-.5.09-.67.2-.48.64-.99 1.4-.99 1 0 1.4.75 1.4 1.85V15H15V9.4Z"
              />
            </svg>
          </a>
        </div>
      </div>

      <p className="rail__card rail__blurb" data-rail="blurb">
        {profile.railBlurb}
      </p>

      <div className="rail__card rail__stats" data-rail="stats">
        {impact.slice(0, 2).map((s) => (
          <div key={s.label}>
            <span className="rail__stat-v">
              {s.value}
              <i>{s.suffix}</i>
            </span>
            <span className="rail__stat-l">{s.railLabel}</span>
          </div>
        ))}
      </div>

      <nav className="rail__card rail__late rail__nav" aria-label="Sections">
        {sections.map((s) => (
          <a
            key={s.id}
            href={s.id}
            className={`rail__link${active === s.id ? " is-active" : ""}`}
            onClick={(e) => {
              e.preventDefault();
              scrollToSection(s.id);
            }}
            aria-current={active === s.id ? "true" : undefined}
          >
            <span className="rail__link-icon" aria-hidden="true">
              {s.icon}
            </span>
            {s.label}
          </a>
        ))}
      </nav>

      <div className="rail__card rail__late rail__agents" aria-hidden="true">
        <div className="rail__agents-mask">
          <div className="rail__agents-track">
            {[...agents, ...agents].map((a, i) => (
              <span key={`${a}-${i}`}>{a}</span>
            ))}
          </div>
        </div>
      </div>

      <button className="rail__card rail__late rail__email" onClick={copyEmail} data-cursor={copied ? "copied" : "copy"}>
        <span>{copied ? "Copied to clipboard" : profile.email}</span>
        <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
          {copied ? (
            <path fill="none" stroke="currentColor" strokeWidth="1.6" d="m3 8.5 3.2 3.2L13 5" />
          ) : (
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
              d="M5.5 5.5V2.8h7.7v7.7h-2.7M2.8 5.5h7.7v7.7H2.8z"
            />
          )}
        </svg>
      </button>

      <a className="rail__cta rail__late" href={profile.resume} download data-cursor="download">
        Download résumé
      </a>
    </aside>
  );
}
