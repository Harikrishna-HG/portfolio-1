import { useEffect, useLayoutEffect, useRef, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { SplitText } from "gsap/SplitText";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, SplitText);
}

export const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function isMobile(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(max-width: 768px)").matches
  );
}

/**
 * Height of the fixed mobile top bar in px, read from the `--topbar-height`
 * CSS variable so JavaScript and CSS can never disagree.
 */
export function topbarHeight(): number {
  if (typeof window === "undefined") return 0;
  const value = getComputedStyle(document.documentElement).getPropertyValue(
    "--topbar-height",
  );
  return Number.parseFloat(value) || 0;
}

/** One entrance animation: `targets` (a selector inside the scope) animates from `vars`. */
export type RevealStep = { targets: string; vars: gsap.TweenVars };

/**
 * Scroll-triggered entrance animations, scoped to `scope`. Each step animates
 * its targets from `vars` once, when the scope scrolls into view. Steps whose
 * selector matches nothing are skipped, and nothing runs when the visitor
 * prefers reduced motion. Steps are read once, on mount.
 *
 * Setup is deferred to its own task after hydration. Each ScrollTrigger reads
 * layout, so creating a whole page's worth inside the hydration commit makes
 * one long main-thread task (bad for Total Blocking Time). These sections
 * are below the fold, so starting a frame later is invisible.
 */
export function useScrollReveal(
  scope: RefObject<HTMLElement | null>,
  steps: RevealStep[],
  start = "top 85%",
) {
  const stepsRef = useRef(steps);

  useEffect(() => {
    const root = scope.current;
    if (!root || prefersReducedMotion()) return;
    let ctx: gsap.Context | undefined;
    const timer = window.setTimeout(() => {
      ctx = gsap.context(() => {
        for (const { targets, vars } of stepsRef.current) {
          const elements = root.querySelectorAll(targets);
          if (elements.length === 0) continue;
          gsap.from(elements, {
            ease: "power3.out",
            ...vars,
            scrollTrigger: { trigger: root, start, once: true },
          });
        }
      }, root);
    }, 0);
    return () => {
      window.clearTimeout(timer);
      ctx?.revert();
    };
  }, [scope, start]);
}

export { gsap, ScrollTrigger, ScrollToPlugin, SplitText };
