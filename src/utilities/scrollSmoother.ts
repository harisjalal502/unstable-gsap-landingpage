import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);

let smoother: ScrollSmoother | null = null;

export function setScrollSmoother() {
  const isMobile = window.matchMedia("(max-width: 767px)").matches;

  if (!smoother && !ScrollTrigger.isTouch && !isMobile) {
    smoother = ScrollSmoother.create({
      smooth: true,
      effects: true,
      normalizeScroll: true,
      smoothTouch: false,
      ignoreMobileResize: true,
      onFocusIn: () => false,
    });
  } else if (smoother && isMobile) {
    smoother.kill();
    smoother = null;
  }
}
