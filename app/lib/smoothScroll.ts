/**
 * Cinematic ease-in-out quartic curve for anchor/href navigation:
 * gentle launch, fluid glide across sections, and a velvety soft landing.
 */
export const cinematicScrollEase = (t: number): number =>
  t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;

type SmoothScrollOptions = {
  offset?: number;
  duration?: number;
  immediate?: boolean;
};

/**
 * Ultra-smooth Lenis anchor/position scrolling with distance-aware duration
 * so both short hops and full-page jumps feel effortlessly fluid.
 */
export function smoothScrollTo(
  target: string | number | HTMLElement,
  options: SmoothScrollOptions = {}
) {
  const { offset = 0, immediate = false } = options;

  let targetY: number | null = null;
  if (typeof target === "number") {
    targetY = target + offset;
  } else if (typeof target === "string") {
    const el = document.querySelector<HTMLElement>(target);
    if (el) {
      targetY = el.getBoundingClientRect().top + window.scrollY + offset;
    }
  } else if (target instanceof HTMLElement) {
    targetY = target.getBoundingClientRect().top + window.scrollY + offset;
  }

  // Distance-aware duration: 1.25s for short hops up to 2.05s for full-page jumps
  let computedDuration = options.duration;
  if (computedDuration === undefined) {
    const dist =
      targetY !== null ? Math.abs(targetY - window.scrollY) : window.innerHeight;
    computedDuration = Math.min(2.05, Math.max(1.25, 1.1 + dist / 3200));
  }

  if (window.lenis) {
    window.lenis.resize();
    window.lenis.scrollTo(target, {
      offset,
      immediate,
      duration: immediate ? 0 : computedDuration,
      easing: cinematicScrollEase,
    });
    return;
  }

  if (targetY !== null) {
    window.scrollTo({
      top: Math.max(0, targetY),
      behavior: immediate ? "auto" : "smooth",
    });
  }
}
