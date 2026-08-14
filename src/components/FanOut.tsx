import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/gsap";
import "./fanout.css";

/** Each target and the config format dxai writes for it — the actual work. */
const targets = [
  { name: "Claude Code", fmt: "claude mcp add" },
  { name: "Cursor", fmt: "mcp.json + rules" },
  { name: "Codex CLI", fmt: "config.toml" },
  { name: "Gemini CLI", fmt: "settings.json" },
  { name: "Copilot", fmt: "vscode mcp.json" },
  { name: "Windsurf", fmt: "mcp_config.json" },
  { name: "Antigravity", fmt: "mcp.json" },
];

/**
 * Wide: one source fanning right into seven endpoints.
 * Narrow: the same idea as a trunk with branches — a sideways fan would
 * compress seven labels into a few hundred pixels.
 */
function geometry(narrow: boolean) {
  if (narrow) {
    const vb = { w: 420, h: 600 };
    const trunkX = 34;
    const nodeX = 66;
    const rows = targets.map((t, i) => {
      const y = 112 + i * 74;
      return {
        ...t,
        y,
        nodeX,
        labelX: nodeX + 18,
        d: `M ${trunkX} 52 V ${y - 20} Q ${trunkX} ${y} ${trunkX + 18} ${y} H ${nodeX}`,
      };
    });
    return { vb, rows, card: { x: 6, y: 6, w: 168, h: 44, textX: 24, textY: 34 } };
  }

  const vb = { w: 900, h: 440 };
  const src = { x: 176, y: vb.h / 2 };
  const col = 470;
  const top = 28;
  const gap = (vb.h - top * 2) / (targets.length - 1);
  const rows = targets.map((t, i) => {
    const y = top + gap * i;
    return {
      ...t,
      y,
      nodeX: col,
      labelX: col + 22,
      d: `M ${src.x} ${src.y} C ${src.x + 150} ${src.y}, ${col - 150} ${y}, ${col} ${y}`,
    };
  });
  return {
    vb,
    rows,
    card: { x: 16, y: src.y - 26, w: 152, h: 52, textX: 36, textY: src.y + 6 },
  };
}

export default function FanOut() {
  const root = useRef<HTMLElement>(null);
  const [narrow, setNarrow] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(max-width: 47.99rem)").matches,
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 47.99rem)");
    const onChange = () => setNarrow(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const { vb, rows, card } = geometry(narrow);

  useGSAP(
    () => {
      const paths = gsap.utils.toArray<SVGPathElement>(".fan__path");
      if (prefersReducedMotion()) {
        gsap.set(paths, { strokeDashoffset: 0 });
        gsap.set(".fan__node, .fan__row-text", { opacity: 1 });
        return;
      }

      paths.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".fan__diagram",
          start: "top 78%",
          end: "bottom 62%",
          scrub: 0.6,
        },
      });

      tl.from(".fan__source", { scale: 0.86, opacity: 0, duration: 0.5, ease: "back.out(2)" })
        .to(paths, { strokeDashoffset: 0, duration: 1.6, stagger: 0.16, ease: "power2.inOut" }, 0.2)
        .to(".fan__node", { opacity: 1, duration: 0.3, stagger: 0.16 }, 0.85)
        .to(".fan__row-text", { opacity: 1, duration: 0.4, stagger: 0.16 }, 0.9);
    },
    { scope: root, dependencies: [narrow] },
  );

  return (
    <section className="section fan" id="fanout" ref={root}>
      <div className="shell">
        <div className="section-head">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-num">01</span> The work, in one diagram
            </p>
            <h2 className="section-title">
              One command,
              <br />
              every <em>agent</em>
            </h2>
          </div>
          <div className="fan__lede">
            <p className="section-lede">
              Every team I saw was solving the same setup problem by hand, per developer, slightly
              differently, badly. <strong>dxai</strong> asks once, then writes MCP servers, agent
              skills, editor rules and instruction files in the format each tool actually expects.
            </p>
            <ul className="fan__facts">
              <li>
                <span>Install</span>npx dxai
              </li>
              <li>
                <span>License</span>MIT — open source
              </li>
              <li>
                <span>Safety</span>every write reversible
              </li>
            </ul>
            <a
              className="btn fan__cta"
              href="https://github.com/nandha-kumar-hajari/dxai"
              target="_blank"
              rel="noreferrer"
              data-cursor="github"
            >
              Read the source
              <span className="btn__arrow">↗</span>
            </a>
          </div>
        </div>

        <div className={`fan__diagram${narrow ? " is-narrow" : ""}`}>
          <svg viewBox={`0 0 ${vb.w} ${vb.h}`} role="img" aria-labelledby="fan-title">
            <title id="fan-title">
              One dxai command writing configuration for seven AI coding tools
            </title>

            {rows.map((r) => (
              <g key={r.name}>
                <path className="fan__path" d={r.d} />
                <circle className="fan__node" cx={r.nodeX} cy={r.y} r="4.5" />
                {/* Positioned with x/y attributes, never a group transform —
                    GSAP writes SVG transforms and would overwrite it. */}
                <g className="fan__row-text">
                  <text className="fan__row-name" x={r.labelX} y={r.y - 1}>
                    {r.name}
                  </text>
                  <text className="fan__row-fmt" x={r.labelX} y={r.y + 16}>
                    {r.fmt}
                  </text>
                </g>
              </g>
            ))}

            <g className="fan__source">
              <rect x={card.x} y={card.y} width={card.w} height={card.h} rx="2" />
              <text className="fan__source-text" x={card.textX} y={card.textY}>
                <tspan className="fan__source-prompt">$</tspan> npx dxai
              </text>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
