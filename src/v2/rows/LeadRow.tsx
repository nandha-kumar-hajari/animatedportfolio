import { useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../../lib/gsap";

type Props = {
  profile: { thesis: string[]; role: string; company: string };
  agents: string[];
};

/** What each agent actually wants written, in its own dialect. */
const DIALECTS = [
  { agent: "Claude Code", file: "$ claude mcp add", body: "add reviewer --scope project", hue: "--d-claude" },
  { agent: "Cursor", file: ".cursor/mcp.json", body: '{ "mcpServers": { "reviewer": { … } } }', hue: "--d-cursor" },
  { agent: "Codex CLI", file: "~/.codex/config.toml", body: "[mcp_servers.reviewer]", hue: "--d-codex" },
  { agent: "Gemini CLI", file: ".gemini/settings.json", body: '{ "mcpServers": { "reviewer": { … } } }', hue: "--d-gemini" },
  { agent: "Copilot", file: ".vscode/mcp.json", body: '{ "servers": { "reviewer": { … } } }', hue: "--d-copilot" },
  { agent: "Windsurf", file: "mcp_config.json", body: '{ "mcpServers": { "reviewer": { … } } }', hue: "--d-windsurf" },
  { agent: "Antigravity", file: ".antigravity/mcp.json", body: '{ "mcpServers": { "reviewer": { … } } }', hue: "--d-antigravity" },
];

/**
 * The thesis, and the thesis executing. One sentence of human intent on the
 * left; the seven files that intent turns into on the right.
 */
export default function LeadRow({ profile, agents }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [typed, setTyped] = useState("");
  const INTENT = "give every agent the same review server";

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        setTyped(INTENT);
        gsap.set(".dial", { opacity: 1, x: 0 });
        return;
      }

      const tl = gsap.timeline({ delay: 0.15 });

      tl.to(
        { i: 0 },
        {
          i: INTENT.length,
          duration: 1.1,
          ease: "none",
          onUpdate() {
            const o = this.targets()[0] as { i: number };
            setTyped(INTENT.slice(0, Math.round(o.i)));
          },
        },
      )
        // Each dialect lands in turn — the fan-out happening, not illustrated.
        .from(
          ".dial",
          { opacity: 0, x: -14, duration: 0.5, ease: "expo.out", stagger: 0.075 },
          "-=0.25",
        )
        .from(".lead__count", { opacity: 0, duration: 0.5 }, "-=0.2");
    },
    { scope: root },
  );

  return (
    <section className="row row--lead" ref={root}>
      <div className="row__human">
        <span className="eyebrow-2">The layer</span>
        <h1 className="h-lead">
          {profile.thesis.map((l) => (
            <span key={l} style={{ display: "block" }}>
              {l}
            </span>
          ))}
        </h1>
        <p className="prose">
          Seven coding agents, seven config formats, one team that needs them to behave the
          same way. <strong>I own that gap</strong> — the servers, the standards and the
          tooling that keep 20+ engineers writing production code with agents.
        </p>
        <dl className="lead__facts">
          <div>
            <dt>Adoption</dt>
            <dd>95% of code, company-wide</dd>
          </div>
          <div>
            <dt>Scale</dt>
            <dd>20+ engineers, 3 US clients</dd>
          </div>
        </dl>
      </div>

      <div className="row__agent">
        <span className="eyebrow-2">Same intent, seven dialects</span>

        <p className="lead__intent">
          <span className="lead__prompt">intent</span>
          <span className="lead__typed">{typed}</span>
          <span className="lead__caret" />
        </p>

        <ul className="lead__dialects">
          {DIALECTS.map((d) => (
            <li className="dial" key={d.agent}>
              <span className="dial__dot" style={{ background: `var(${d.hue})` }} />
              <span className="dial__agent">{d.agent}</span>
              <code className="dial__file">{d.file}</code>
              <code className="dial__body">{d.body}</code>
            </li>
          ))}
        </ul>

        <p className="lead__count">
          <code>
            ✓ {agents.length} agents configured · one command · reversible
          </code>
        </p>
      </div>
    </section>
  );
}
