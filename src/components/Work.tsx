import { useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/gsap";
import { projects } from "../data/content";
import "./work.css";

export default function Work() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<string | null>(projects[0].id);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        ".work__row",
        { y: 26, opacity: 0, filter: "blur(6px)" },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.9,
          stagger: 0.07,
          ease: "power3.out",
          scrollTrigger: { trigger: ".work__list", start: "top 82%" },
        },
      );
    },
    { scope: root },
  );

  return (
    <section className="section dark work" id="work" ref={root}>
      <div className="shell">
        <div className="section-head">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-num">04</span> Selected work
            </p>
            <h2 className="section-title">
              Things I <em>shipped</em>
            </h2>
          </div>
          <p className="section-lede">
            Six projects, six different problems: developer tooling, cloud governance, accessibility,
            commerce, telehealth, and a platform that grew past a thousand riders. Open one to read
            what it took.
          </p>
        </div>

        <ul className="work__list">
          {projects.map((p, i) => {
            const isOpen = open === p.id;
            return (
              <li
                className={`work__row${isOpen ? " is-open" : ""}`}
                key={p.id}
                onMouseEnter={() => setOpen(p.id)}
                onFocus={() => setOpen(p.id)}
              >
                <button
                  className="work__head"
                  onClick={() => setOpen(isOpen ? null : p.id)}
                  aria-expanded={isOpen}
                  aria-controls={`work-${p.id}`}
                  data-cursor={isOpen ? "close" : "open"}
                >
                  <span className="work__num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="work__name">{p.name}</span>
                  <span className="work__blurb">{p.blurb}</span>
                  <span className="work__year">{p.year}</span>
                  <span className="work__plus" aria-hidden="true" />
                </button>

                <div className="work__panel" id={`work-${p.id}`}>
                  <div className="work__panel-inner">
                    <p className="work__detail">{p.detail}</p>
                    <div className="work__meta">
                      <p className="work__role">{p.role}</p>
                      <ul className="work__tags">
                        {p.tags.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                      {p.href && (
                        <a
                          className="work__link link-u"
                          href={p.href}
                          target="_blank"
                          rel="noreferrer"
                          data-cursor="open repo"
                        >
                          {p.hrefLabel} ↗
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
