import { useEffect, useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/gsap";
import { useFitText } from "../lib/useFitText";
import { profile } from "../data/content";
import "./contact.css";

/** Pull toward the pointer — the one hover in the page that has weight. */
function useMagnet(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !window.matchMedia("(pointer: fine)").matches) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });

    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * 0.22);
      yTo((e.clientY - (r.top + r.height / 2)) * 0.35);
    };
    const reset = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", reset);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", reset);
    };
  }, [ref]);
}

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const lines = useRef<(HTMLElement | null)[]>([]);
  const magnet = useRef<HTMLAnchorElement>(null);
  useFitText(lines);
  useMagnet(magnet);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from(".contact__line", {
        yPercent: 105,
        duration: 1.2,
        stagger: 0.08,
        ease: "expo.out",
        scrollTrigger: { trigger: ".contact__type", start: "top 85%" },
      });
      gsap.from(".contact__col", {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: ".contact__grid", start: "top 88%" },
      });
    },
    { scope: root },
  );

  return (
    <section className="section contact" id="contact" ref={root}>
      <div className="shell">
        <div className="contact__top">
          <p className="eyebrow">
            <span className="eyebrow-num">07</span> Contact
          </p>
          <p className="contact__status">
            <span className="contact__dot" /> Open to agent engineering and lead roles
          </p>
        </div>

        <a
          className="contact__type"
          href={`mailto:${profile.email}`}
          data-cursor="write to me"
          aria-label={`Email ${profile.fullName}`}
        >
          <span className="line-mask">
            <span
              className="contact__line"
              ref={(el) => {
                lines.current[0] = el;
              }}
            >
              LET&rsquo;S BUILD
            </span>
          </span>
          <span className="line-mask">
            <span
              className="contact__line contact__line--outline"
              ref={(el) => {
                lines.current[1] = el;
              }}
            >
              SOMETHING
            </span>
          </span>
        </a>

        <div className="contact__grid">
          <div className="contact__col">
            <h3>Email</h3>
            <a className="link-u" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </div>
          <div className="contact__col">
            <h3>Elsewhere</h3>
            <a className="link-u" href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            <a className="link-u" href={profile.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          </div>
          <div className="contact__col">
            <h3>Based in</h3>
            <p>{profile.location}</p>
            <p className="contact__muted">Working remote with US teams since 2023</p>
          </div>
          <div className="contact__col contact__col--cta">
            <a className="btn contact__magnet" href={profile.resume} download ref={magnet}>
              Download résumé
              <span className="btn__arrow">↓</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
