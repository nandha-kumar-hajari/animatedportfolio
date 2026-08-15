import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, ScrollTrigger } from "../lib/gsap";
import { scrollToSection, startScroll, stopScroll } from "../lib/smoothScroll";
import { profile } from "../data/content";
import "./nav.css";

const links = [
  { label: "Impact", href: "#impact" },
  { label: "Trajectory", href: "#trajectory" },
  { label: "Work", href: "#work" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Contact", href: "#contact" },
];

export default function Nav({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [condensed, setCondensed] = useState(false);
  const [onDark, setOnDark] = useState(false);

  useGSAP(
    () => {
      if (!ready) return;
      gsap.from(".nav__reveal", {
        yPercent: 120,
        duration: 0.9,
        stagger: 0.05,
        ease: "power3.out",
        delay: 0.15,
      });

      const st = ScrollTrigger.create({
        start: "top -80",
        end: 99999,
        onUpdate: (self) => setCondensed(self.scroll() > 80),
        onToggle: (self) => setCondensed(self.isActive),
      });

      return () => st.kill();
    },
    { scope: root, dependencies: [ready] },
  );

  // The bar sits over both palettes, so it swaps contrast with the section beneath it.
  useEffect(() => {
    if (!ready) return;
    const triggers = Array.from(document.querySelectorAll<HTMLElement>(".dark")).map((section) =>
      ScrollTrigger.create({
        trigger: section,
        start: "top 64px",
        end: "bottom 64px",
        onToggle: (self) => setOnDark(self.isActive),
      }),
    );
    return () => triggers.forEach((t) => t.kill());
  }, [ready]);

  useEffect(() => {
    if (open) {
      stopScroll();
      document.body.classList.add("is-locked");
    } else {
      startScroll();
      document.body.classList.remove("is-locked");
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    requestAnimationFrame(() => scrollToSection(href));
  };

  return (
    <header
      className={`nav${condensed ? " is-condensed" : ""}${onDark && !open ? " is-dark" : ""}`}
      ref={root}
    >
      <div className="nav__bar">
        <a
          className="nav__mark"
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            go("#top");
          }}
          data-cursor="top"
        >
          <span className="line-mask">
            <span className="nav__reveal">NKH</span>
          </span>
          <span className="nav__mark-dot" />
        </a>

        <nav className="nav__links" aria-label="Sections">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="nav__link"
              onClick={(e) => {
                e.preventDefault();
                go(l.href);
              }}
            >
              <span className="line-mask">
                <span className="nav__reveal">{l.label}</span>
              </span>
            </a>
          ))}
        </nav>

        <div className="nav__end">
          <a
            className="nav__resume"
            href={profile.resume}
            download
            data-cursor="download"
          >
            <span className="line-mask">
              <span className="nav__reveal">Résumé</span>
            </span>
          </a>
          <button
            className={`nav__toggle${open ? " is-open" : ""}`}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className={`nav__sheet${open ? " is-open" : ""}`}>
        <ul>
          {links.map((l, i) => (
            <li key={l.href} style={{ transitionDelay: `${0.06 * i + 0.1}s` }}>
              <a
                href={l.href}
                onClick={(e) => {
                  e.preventDefault();
                  go(l.href);
                }}
              >
                <span className="nav__sheet-num">{String(i + 1).padStart(2, "0")}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="nav__sheet-foot">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
    </header>
  );
}
