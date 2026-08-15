import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/gsap";
import { credentials } from "../data/content";
import "./credentials.css";

export default function Credentials() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from(".cred__row", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: ".cred__list", start: "top 84%" },
      });
      gsap.from(".cred__card", {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".cred__card", start: "top 88%" },
      });
    },
    { scope: root },
  );

  return (
    <section className="section cred" id="credentials" ref={root}>
      <div className="shell cred__shell">
        <div className="cred__main">
          <p className="eyebrow">
            <span className="eyebrow-num">06</span> Credentials
          </p>
          <h2 className="section-title">On the record</h2>

          <ul className="cred__list">
            {credentials.map((c) => (
              <li className="cred__row" key={c.title}>
                <span className="cred__year">{c.year}</span>
                <span className="cred__body">
                  <strong>{c.title}</strong>
                  <span className="cred__issuer">{c.issuer}</span>
                  <span className="cred__note">{c.note}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <figure className="cred__card">
          <img
            src="/img/claude-cert.png"
            alt="Anthropic Claude Certified Architect, Foundations certificate"
            width={604}
            height={604}
            loading="lazy"
          />
          <figcaption>
            <span>Anthropic</span>
            Claude Certified Architect — Foundations
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
