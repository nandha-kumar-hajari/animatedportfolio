import { useEffect, useRef, useState } from "react";
import { gsap } from "../lib/gsap";
import "./cursor.css";

/**
 * Pointer follower. Elements opt in with data-cursor="label" to state what
 * the interaction does — the label is the affordance, not decoration.
 */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced || !ring.current) return;

    const el = ring.current;
    const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3" });

    const move = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-cursor], a, button",
      );
      if (!target) {
        setActive(false);
        setLabel("");
        return;
      }
      setActive(true);
      setLabel(target.dataset.cursor ?? "");
    };

    const leave = () => {
      visibleRef.current = false;
      setVisible(false);
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, []);

  const visibleRef = useRef(false);

  return (
    <div
      ref={ring}
      className={`cursor${active ? " is-active" : ""}${label ? " has-label" : ""}${
        visible ? " is-visible" : ""
      }`}
      aria-hidden="true"
    >
      <span className="cursor__dot" />
      <span className="cursor__label">{label}</span>
    </div>
  );
}
