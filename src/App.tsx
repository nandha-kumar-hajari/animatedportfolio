import { useEffect, useState } from "react";
import { ScrollTrigger } from "./lib/gsap";
import { useSmoothScroll } from "./lib/smoothScroll";
import Preloader from "./components/Preloader";
import Cursor from "./components/Cursor";
import Nav from "./components/Nav";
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
  const [ready, setReady] = useState(false);
  useSmoothScroll();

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

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Preloader onDone={() => setReady(true)} />
      <Cursor />
      <Nav ready={ready} />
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
