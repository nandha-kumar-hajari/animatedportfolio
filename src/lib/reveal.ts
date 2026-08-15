import { gsap, ScrollTrigger, SplitText, prefersReducedMotion } from "./gsap";

/**
 * The page's shared motion vocabulary. Every text block, panel and mark on the
 * site enters through one of these three, so the whole page reads as one
 * choreography rather than a set of separately-animated components.
 *
 * Timings are deliberately uniform: lines rise over 1.05s on expo.out with a
 * 70ms stagger, panels scale up over 0.9s, marks pop over 0.6s.
 */

const EASE = "expo.out";

/** Text: split to lines, mask each one, rise from below its own baseline. */
export function revealLines(targets: gsap.DOMTarget, opts: { start?: string; stagger?: number } = {}) {
  if (prefersReducedMotion()) return;

  const elements = gsap.utils.toArray<HTMLElement>(targets);
  if (!elements.length) return;

  elements.forEach((el) => {
    SplitText.create(el, {
      type: "lines",
      mask: "lines",
      linesClass: "reveal-line",
      autoSplit: true,
      // Returning the tween lets SplitText swap it out cleanly when a resize
      // forces a re-split, instead of stacking a new one on every reflow.
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 108,
          duration: 1.05,
          ease: EASE,
          stagger: opts.stagger ?? 0.07,
          scrollTrigger: {
            trigger: el,
            start: opts.start ?? "top 88%",
            once: true,
          },
        }),
    });
  });
}

/** Surfaces: grow into place from a smaller, softer version of themselves. */
export function revealPanels(targets: gsap.DOMTarget, opts: { start?: string; stagger?: number } = {}) {
  if (prefersReducedMotion()) return;

  const elements = gsap.utils.toArray<HTMLElement>(targets);
  if (!elements.length) return;

  gsap.from(elements, {
    scale: 0.86,
    opacity: 0,
    filter: "blur(8px)",
    duration: 0.9,
    ease: EASE,
    stagger: opts.stagger ?? 0.08,
    scrollTrigger: {
      trigger: elements[0],
      start: opts.start ?? "top 88%",
      once: true,
    },
  });
}

/** Small marks — icons, chips, dots — pop rather than slide. */
export function revealMarks(targets: gsap.DOMTarget, opts: { start?: string } = {}) {
  if (prefersReducedMotion()) return;

  const elements = gsap.utils.toArray<HTMLElement>(targets);
  if (!elements.length) return;

  gsap.from(elements, {
    scale: 0.3,
    opacity: 0,
    duration: 0.6,
    ease: "back.out(1.7)",
    stagger: 0.05,
    scrollTrigger: {
      trigger: elements[0],
      start: opts.start ?? "top 92%",
      once: true,
    },
  });
}

/**
 * Sections settle back slightly as they leave, so consecutive sections read as
 * a stack with depth. Deliberately no opacity fade: measuring the reference
 * frame by frame showed its outgoing sections stay at full strength and are
 * simply covered by the next one — fading them dims copy that is still being
 * read.
 *
 * The hero is excluded — its layers already separate at their own rates, and
 * scaling it would move the slots the rail cards are measured against.
 */
export function sectionDepth() {
  if (prefersReducedMotion()) return;

  gsap.utils.toArray<HTMLElement>("main > section:not(.hero)").forEach((section) => {
    gsap.to(section, {
      scale: 0.975,
      ease: "none",
      transformOrigin: "50% 0%",
      scrollTrigger: {
        trigger: section,
        start: "bottom 55%",
        end: "bottom top",
        scrub: 0.6,
      },
    });
  });
}

/**
 * Applies the vocabulary across the page in one pass. Text that already has a
 * hand-built reveal (the hero, the preloader) is deliberately excluded.
 */
export function applyPageMotion() {
  if (prefersReducedMotion()) return;

  revealLines(
    [
      ".section-title",
      ".section-lede",
      ".fan__lede p",
      ".traj__title",
      ".cap__k",
      ".cap__v",
      ".cred__title",
      ".cred__note",
      ".impact__label",
      ".impact__note",
      ".impact__intro",
    ].join(", "),
  );

  revealPanels(".eyebrow", { stagger: 0 });
  revealMarks(".hero__chip");
  sectionDepth();

  ScrollTrigger.refresh();
}
