# Agent rules

Hand-written portfolio site: React + Vite + TypeScript, GSAP for motion, Lenis for scroll.
No UI framework and no CSS framework — reach for neither. [`README.md`](README.md) has the
section-by-section map of both designs.

## Two directions in one tree

`src/` is the shipped design. `src/v2/` is a second direction ("The Layer") being built
beside it, served at `/?v=2`. **Work on one direction stays inside it**: a v2 request never
edits `src/components/`, a fix to the live site never edits `src/v2/`. When it is ambiguous
which one a request means, ask before editing.

Both read [`src/data/content.ts`](src/data/content.ts), which is the single source for every
piece of copy, project, stat and link. Content changes go there, not into a component.

## Conventions

- **GSAP** is imported from [`src/lib/gsap.ts`](src/lib/gsap.ts), which registers the plugins
  once and exports `prefersReducedMotion`. Register nothing anywhere else.
- Every animation runs inside `useGSAP` with a `scope` ref so it cleans itself up.
- **Reduced motion** is a first-class path, not an afterthought: under
  `prefersReducedMotion()` the component renders its final state directly. An animation whose
  reduced-motion branch skips the tween but leaves a `from` state applied ships an invisible
  section — check the end state, not just that the tween was skipped.
- **Scrolling** goes through the single Lenis instance in
  [`src/lib/smoothScroll.ts`](src/lib/smoothScroll.ts) — use `scrollToSection`, and `stopScroll`
  / `startScroll` for overlays.
- **CSS** is one stylesheet per component, sitting next to it and imported by it. v1 tokens
  are in `src/styles/tokens.css`; v2 tokens are scoped to `.v2` in `src/v2/layer.css` and stay
  independent of v1.
- **Comments explain why.** The reasoning ones already in the tree — the lerp derivation in
  `smoothScroll.ts`, the StrictMode note in `LayerApp.tsx` — are the register to match. Skip
  comments that restate the line below them.

## Gotchas

- **SplitText + StrictMode**: resolve `document.fonts.ready` in a plain effect and set state,
  then build the split synchronously in `useGSAP` keyed on that state. Awaiting inside the
  GSAP context lets StrictMode revert and rebuild it before the promise lands, leaving `from`
  states applied with no live trigger to clear them. See
  [`src/v2/LayerApp.tsx`](src/v2/LayerApp.tsx).
- **v1 navigation is breakpoint-split**: the `Rail` owns desktop and the top bar is hidden
  there; below 68rem the bar and its sheet take over. Both need checking after a nav change.
- Sections make room for the rail with the `--rail-offset` token, never a wrapper element —
  their backgrounds have to keep running edge to edge behind it.
- `ScrollTrigger.refresh()` after anything that changes layout height post-mount.

## Before calling it done

```bash
npm run lint
npm run build
```

Visual changes get verified in the browser at the URL that renders them — `/` for the shipped
design, `/?v=2` for The Layer — including one pass at a mobile width.
