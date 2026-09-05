import { useRef, useState } from "react";
import { agents } from "../../data/content";

/**
 * The interactive proof of the thesis: pick an agent and read the exact file
 * dxai writes for it. Same intent, different dialect — the visitor performs the
 * translation instead of being told about it.
 */
const FILES: Record<string, { path: string; lang: string; lines: [string, string][] }> = {
  "Claude Code": {
    path: "shell",
    lang: "sh",
    lines: [
      ["cmt", "# registered through the CLI, project scope"],
      ["fn", "claude mcp add reviewer \\"],
      ["str", "  --scope project \\"],
      ["str", "  -- npx -y @nkh/reviewer"],
    ],
  },
  Cursor: {
    path: ".cursor/mcp.json",
    lang: "json",
    lines: [
      ["key", '{ "mcpServers": {'],
      ["key", '    "reviewer": {'],
      ["str", '      "command": "npx",'],
      ["str", '      "args": ["-y", "@nkh/reviewer"]'],
      ["key", "    } } }"],
    ],
  },
  "Codex CLI": {
    path: "~/.codex/config.toml",
    lang: "toml",
    lines: [
      ["cmt", "# TOML, not JSON — the whole reason dxai exists"],
      ["key", "[mcp_servers.reviewer]"],
      ["str", 'command = "npx"'],
      ["str", 'args = ["-y", "@nkh/reviewer"]'],
    ],
  },
  "Gemini CLI": {
    path: ".gemini/settings.json",
    lang: "json",
    lines: [
      ["key", '{ "mcpServers": {'],
      ["key", '    "reviewer": {'],
      ["str", '      "command": "npx",'],
      ["str", '      "args": ["-y", "@nkh/reviewer"]'],
      ["key", "    } } }"],
    ],
  },
  Copilot: {
    path: ".vscode/mcp.json",
    lang: "json",
    lines: [
      ["cmt", "// servers, not mcpServers — different key again"],
      ["key", '{ "servers": {'],
      ["key", '    "reviewer": { "command": "npx",'],
      ["str", '      "args": ["-y", "@nkh/reviewer"] }'],
      ["key", "  } }"],
    ],
  },
  Windsurf: {
    path: "~/.codeium/windsurf/mcp_config.json",
    lang: "json",
    lines: [
      ["key", '{ "mcpServers": {'],
      ["key", '    "reviewer": {'],
      ["str", '      "command": "npx",'],
      ["str", '      "args": ["-y", "@nkh/reviewer"]'],
      ["key", "    } } }"],
    ],
  },
  Antigravity: {
    path: ".antigravity/mcp.json",
    lang: "json",
    lines: [
      ["key", '{ "mcpServers": {'],
      ["key", '    "reviewer": { "command": "npx",'],
      ["str", '      "args": ["-y", "@nkh/reviewer"] }'],
      ["key", "  } }"],
    ],
  },
};

const HUE: Record<string, string> = {
  "Claude Code": "--d-claude",
  Cursor: "--d-cursor",
  "Codex CLI": "--d-codex",
  "Gemini CLI": "--d-gemini",
  Copilot: "--d-copilot",
  Windsurf: "--d-windsurf",
  Antigravity: "--d-antigravity",
};

export default function DialectRow() {
  const [active, setActive] = useState("Codex CLI");
  const root = useRef<HTMLElement>(null);
  const file = FILES[active];

  return (
    <section className="row" ref={root} id="dxai">
      <div className="row__human">
        <span className="eyebrow-2">dxai — open source</span>
        <h2 className="h-sect">One command. Every agent. No hand-editing.</h2>
        <p className="prose">
          Every tool wants the same capability described a different way — JSON here, TOML
          there, a CLI call somewhere else, and one that renames the top-level key just to keep
          you honest. <strong>dxai writes all of them from a single answer.</strong>
        </p>
        <p className="prose">
          Demoed at the Codex Hyderabad Meetup; contribution interest followed from engineers
          at OpenAI, Oracle and Qualcomm.
        </p>
        <a className="btn-2" href="https://github.com/nandha-kumar-hajari/dxai" target="_blank" rel="noreferrer">
          Read the source ↗
        </a>
      </div>

      <div className="row__agent">
        <span className="eyebrow-2">Pick an agent — the file it needs</span>
        <div className="switch" role="tablist" aria-label="Coding agents">
          {agents.map((a) => (
            <button
              key={a}
              role="tab"
              aria-selected={a === active}
              className={`switch__b${a === active ? " is-on" : ""}`}
              style={{ ["--hue" as string]: `var(${HUE[a] ?? "--ochre"})` }}
              onClick={() => setActive(a)}
            >
              {a}
            </button>
          ))}
        </div>

        <div className="pane">
          <div className="pane__bar">
            <span>{file.path}</span>
            <span>{file.lang}</span>
          </div>
          <pre className="pane__body">
            {file.lines.map(([tok, text], i) => (
              <div key={i} className={`tok-${tok}`}>
                {text}
              </div>
            ))}
          </pre>
        </div>
        <p className="bars__note">
          <code>same server · {agents.length} formats · written and reversible</code>
        </p>
      </div>
    </section>
  );
}
