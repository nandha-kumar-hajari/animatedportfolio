import { useEffect, useState } from "react";
import { scrollToSection } from "../lib/smoothScroll";
import { profile } from "../data/content";
import "./footer.css";

export default function Footer() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: profile.timezone,
        }).format(new Date()),
      );
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="footer">
      <div className="shell footer__inner">
        <span className="footer__unit">
          © {new Date().getFullYear()} {profile.fullName}
        </span>
        <span className="footer__unit">
          Hyderabad <b>{time}</b> IST
        </span>
        <span className="footer__unit footer__built">Built with React, GSAP and no template</span>
        <button className="footer__top" onClick={() => scrollToSection("#top")} data-cursor="top">
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
