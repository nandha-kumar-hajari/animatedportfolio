import { useEffect, useState } from "react";
import { ScrollTrigger } from "./lib/gsap";
import { useSmoothScroll } from "./lib/smoothScroll";
import { applyPageMotion } from "./lib/reveal";
import Cursor from "./components/Cursor";
import Nav from "./components/Nav";
import Rail from "./components/Rail";
import Hero from "./components/Hero";
import FanOut from "./components/FanOut";
import Marquee from "./components/Marquee";
import Impact from "./components/Impact";
import Trajectory from "./components/Trajectory";
import Work from "./components/Work";
import Capabilities from "./components/Capabilities";
import Credentials from "./components/Credentials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  /*
   * No preloader. Frame-by-frame capture of the reference showed its hero fully
   * readable at 0.5s with no intro gate at all; anything we put in front of the
   * content reads as a wait rather than as craft. The hero animates from first
   * paint instead.
   */
  const [ready, setReady] = useState(false);
  useSmoothScroll();

  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  /**
   * Trigger positions are measured at mount, before webfonts swap in and the
   * name block is re-fitted. Without these refreshes the pinned timeline starts
   * a few hundred pixels early.
   */
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);
    const settle = setTimeout(refresh, 1400);
    return () => {
      window.removeEventListener("load", refresh);
      clearTimeout(settle);
    };
  }, [ready]);

  /**
   * One motion pass over the whole page. Splitting has to wait for the webfonts,
   * or SplitText measures line breaks against the fallback face and the masks
   * end up cutting through the wrong words.
   */
  useEffect(() => {
    if (!ready) return;
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) applyPageMotion();
    });
    return () => {
      cancelled = true;
    };
  }, [ready]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Cursor />
      <Nav ready={ready} />
      <Rail />
      <main id="main">
        <Hero ready={ready} />
        <FanOut />
        <Marquee />
        <Impact />
        <Trajectory />
        <Work />
        <Capabilities />
        <Credentials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
