"use client";

import { useEffect, useState } from "react";

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollSmoother);

export default function CreatorProgramClient() {
  const [gsapKey, setGsapKey] = useState<number>(0);
  const [initiated, setInitiated] = useState<boolean>(false);

  useEffect(() => {
    let prevWidth = window.innerWidth;
    let resizeTimeout: ReturnType<typeof setTimeout> | null = null;

    function resize() {
      if (resizeTimeout) clearTimeout(resizeTimeout);

      const currentWidth = window.innerWidth;
      if (currentWidth == prevWidth) return;
      prevWidth = currentWidth;

      resizeTimeout = setTimeout(() => {
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());

        if (ScrollSmoother.get()) {
          ScrollSmoother.get()?.kill();
        }

        setGsapKey((prev) => ++prev);

        requestAnimationFrame(() => {
          ScrollTrigger.refresh();
          ScrollTrigger.update();
          ScrollSmoother.refresh();
        });
      }, 200);
    }

    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
    };
  }, []);

  useGSAP(() => {
    if (initiated) {
      gsap.set("[data-video-container]", {
        clearProps: "all",
      });
    }

    let pinTl: gsap.core.Timeline | null = null;

    gsap.matchMedia().add("(min-width:769px)", () => {
      pinTl = gsap.timeline({
        scrollTrigger: {
          trigger: "[data-container]",
          end: "2000s",
          pin: true,
          pinSpacing: true,
          scrub: 1.5,
        },
      });

      pinTl.to(
        "[data-video-container]",
        {
          x: () => {
            const container = document.querySelector("[data-container]")!;
            const box = document.querySelector("[data-video-container]")!;

            const containerWidth = container.clientWidth;
            const boxWidth = box.clientWidth;

            return -(containerWidth - boxWidth);
          },
          duration: 1,
          ease: "power1.inOut",
        },
        0
      );

      // pinTl.to(
      //   "[data-video='1']",
      //   {
      //     duration: 0.2,
      //     opacity: 0,
      //   },
      //   0.5
      // );
      //
      // pinTl.to(
      //   "[data-video='2']",
      //   {
      //     duration: 0.2,
      //     opacity: 1,
      //   },
      //   0.5
      // );

      pinTl.to(
        "[data-creator-content='1']",
        {
          opacity: 0,
          filter: "blur(10px)",
          duration: 0.2,
        },
        0.1
      );

      pinTl.fromTo(
        "[data-creator-content='2']",
        {
          opacity: 0,
          filter: "blur(10px)",
        },
        {
          duration: 0.2,
          opacity: 1,
          filter: "blur(0px)",
        },
        0.7
      );

      pinTl.to(
        "[data-video-container]",
        {
          duration: 0.3,
        },
        1
      );

      setInitiated(true);
    });

    return () => {
      if (pinTl) pinTl.kill();
    };
  }, [gsapKey]);

  return null;
}
