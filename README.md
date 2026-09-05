# nandha.dev — personal site

Single-page portfolio for Nandha Kumar Hajari. React + Vite + TypeScript, animated with
GSAP (ScrollTrigger, SplitText) and Lenis smooth scrolling. No UI framework, no template.

## Run it

```bash
npm install
npm run dev      # Vite prints the URL; the agent preview config pins port 5188
```

```bash
npm run lint     # oxlint
npm run build    # typecheck + production build into dist/
npm run preview  # serve the built site
```

## Two directions

The shipped design lives in `src/`. A second direction, **The Layer**, is being built beside
it in `src/v2/` and renders at `/?v=2` — [`src/main.tsx`](src/main.tsx) reads the flag and
picks one. Neither can break the other, and both read the same data, so a copy change lands
in both at once.

## Where the content lives

All copy, projects, timeline entries, stats and links are in
[`src/data/content.ts`](src/data/content.ts). Editing that file is enough to update the
site — no component changes needed. Images and the résumé download live in `public/`.

## Structure — shipped direction (`src/`)

| Section | Component | Notes |
| --- | --- | --- |
| Boot sequence | `Preloader` | Counter to 100, then a clip-path handoff to the hero |
| Hero | `Hero` | Name fitted edge to edge by measurement; cut-out portrait layered in front of it; floating proof plates |
| Companion rail | `Rail` | Fixed desktop sidebar: identity, stats, live section state, copy-email, résumé. Fades in once the hero leaves |
| One command, every agent | `FanOut` | SVG diagram; fan on desktop, trunk-and-branch on mobile |
| Credential strip | `Marquee` | Scroll direction steers the loop |
| What changed | `Impact` | Counters run on scroll into view |
| Trajectory | `Trajectory` | Alternating cards joined by wires that draw on scroll, digit-reel year readout |
| Selected work | `Work` | Accordion rows, open on hover or click |
| Capabilities + stack | `Capabilities` | Sticky column beside the list |
| Credentials | `Credentials` | Includes the Anthropic certificate |
| Contact | `Contact` | Fitted type, magnetic download button |

Navigation splits by breakpoint: the rail owns it on desktop (the top bar is hidden
there), while below 68rem the fixed top bar and its sheet take over. Sections leave room
for the rail through the `--rail-offset` token rather than a wrapper, so their backgrounds
still run edge to edge behind it.

## Structure — The Layer (`src/v2/`, at `/?v=2`)

Every row is split into two registers: human language on the left (paper, intent,
consequences), machine language on the right (ink, configs, agent output). The page is the
seam between them.

| Element | Component | Notes |
| --- | --- | --- |
| Seam | `Seam` | The hairline between registers, with a cursor scrubbing down it on scroll |
| Masthead | `Masthead` | Deliberately quiet — the name is a caption, not a mural |
| Thesis | `rows/LeadRow` | One typed line of intent on the left; the seven agent config files it becomes on the right |
| Adoption | `rows/AdoptionRow` | Quarterly bar chart of the rollout, counter tied to it |
| Dialect | `rows/DialectRow` | Pick an agent, read the exact file dxai writes for it |
| Trajectory | `rows/TrajectoryRow` | The one numbered list — the order is the argument |
| Selected work | `rows/WorkRow` | Problem on the left, what shipped on the right |
| What I own | `rows/OwnRow` | A set, not a sequence |
| Contact | `rows/ContactRow` | Human ask on the left, machine-readable endpoints on the right |

Its palette, type and spacing are scoped to `.v2` at the top of
[`src/v2/layer.css`](src/v2/layer.css) — separate from the v1 tokens on purpose. Display and
code are mono (Martian Mono, JetBrains Mono); Instrument Sans carries the human column. All
four families are requested in `index.html`.

## Images

`public/img/portrait-cut.webp` is the hero figure with its background removed — generated
from the original photo with macOS Vision (`VNGenerateForegroundInstanceMaskRequest`),
cropped to the subject, then encoded to WebP (93 KB, down from 1.6 MB as PNG). To swap the
photo, run the same two steps and keep the file name.

Design tokens for the shipped direction (palette, type scale, spacing) are in
[`src/styles/tokens.css`](src/styles/tokens.css). The `.invert` class flips any section to
the paper palette; the nav detects those sections and swaps its own contrast.

## Accessibility and motion

- Every animation is skipped under `prefers-reduced-motion: reduce`, including the pinned
  timeline, which falls back to a wrapped grid.
- Skip link, visible focus rings, real `<button aria-expanded>` accordions, `sr-only` full
  name behind the display type.
- The custom cursor is disabled for coarse pointers and reduced motion.

## Deploying

Static output in `dist/`. Netlify config is in `netlify.toml`; for Vercel, use build
command `npm run build` and output directory `dist`.

To point a custom domain at it, deploy first, then add the domain in the host's dashboard
and update `<link rel="canonical">` in `index.html`.
