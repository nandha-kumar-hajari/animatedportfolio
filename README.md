# nandha.dev — personal site

Single-page portfolio for Nandha Kumar Hajari. React + Vite + TypeScript, animated with
GSAP (ScrollTrigger, SplitText) and Lenis smooth scrolling. No UI framework, no template.

## Run it

```bash
npm install
npm run dev
```

Dev server: http://localhost:5188

```bash
npm run build    # typecheck + production build into dist/
npm run preview  # serve the built site
```

## Where the content lives

All copy, projects, timeline entries, stats and links are in
[`src/data/content.ts`](src/data/content.ts). Editing that file is enough to update the
site — no component changes needed. Images and the résumé download live in `public/`.

## Structure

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

## Images

`public/img/portrait-cut.webp` is the hero figure with its background removed — generated
from the original photo with macOS Vision (`VNGenerateForegroundInstanceMaskRequest`),
cropped to the subject, then encoded to WebP (93 KB, down from 1.6 MB as PNG). To swap the
photo, run the same two steps and keep the file name.

Design tokens (palette, type scale, spacing) are in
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
