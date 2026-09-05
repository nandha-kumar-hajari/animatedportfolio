import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, ScrollTrigger, SplitText, prefersReducedMotion } from "../lib/gsap";
import { useSmoothScroll } from "../lib/smoothScroll";
import { profile, impact, agents, trajectory, projects, capabilities } from "../data/content";
import Seam from "./Seam";
import Masthead from "./Masthead";
import LeadRow from "./rows/LeadRow";
import AdoptionRow from "./rows/AdoptionRow";
import DialectRow from "./rows/DialectRow";
import TrajectoryRow from "./rows/TrajectoryRow";
import WorkRow from "./rows/WorkRow";
import OwnRow from "./rows/OwnRow";
import ContactRow from "./rows/ContactRow";
import "./layer.css";

export default function LayerApp() {
  const root = useRef<HTMLDivElement>(null);
  const [fontsReady, setFontsReady] = useState(false);
  useSmoothScroll();

  /*
   * Splitting has to wait for the webfonts, but the wait cannot happen inside
   * the GSAP context: under StrictMode the context is reverted and rebuilt
   * before a promise resolves, which leaves `from` start states applied with no
   * live trigger to clear them — panes stuck invisible. Resolve first, then
   * build every animation synchronously.
   */
  useEffect(() => {
    let alive = true;
    document.fonts?.ready.then(() => alive && setFontsReady(true));
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.add("v2-root");
    return () => document.documentElement.classList.remove("v2-root");
  }, []);

  useGSAP(
    () => {
      if (!fontsReady || prefersReducedMotion()) return;

      // Human-side copy rises out of masks; machine-side surfaces resolve as if
      // a process just finished writing them.
      {
        gsap.utils.toArray<HTMLElement>(".row__human .h-lead, .row__human .h-sect, .row__human .prose").forEach(
          (el) => {
            SplitText.create(el, {
              type: "lines",
              mask: "lines",
              autoSplit: true,
              onSplit: (self) =>
                gsap.from(self.lines, {
                  yPercent: 106,
                  duration: 0.9,
                  ease: "expo.out",
                  stagger: 0.06,
                  scrollTrigger: { trigger: el, start: "top 88%", once: true },
                }),
            });
          },
        );

        gsap.utils.toArray<HTMLElement>(".pane").forEach((pane) => {
          gsap.from(pane, {
            opacity: 0,
            y: 18,
            filter: "blur(6px)",
            duration: 0.75,
            ease: "expo.out",
            scrollTrigger: { trigger: pane, start: "top 86%", once: true },
          });
        });

        ScrollTrigger.refresh();
      }
    },
    { scope: root, dependencies: [fontsReady] },
  );

  return (
    <div className="v2 v2--shell" ref={root}>
      <Seam />
      <Masthead />
      <main className="lay">
        <LeadRow profile={profile} agents={agents} />
        <AdoptionRow impact={impact} />
        <DialectRow />
        <TrajectoryRow items={trajectory} />
        <WorkRow items={projects} />
        <OwnRow items={capabilities} />
        <ContactRow profile={profile} />
      </main>
    </div>
  );
}
