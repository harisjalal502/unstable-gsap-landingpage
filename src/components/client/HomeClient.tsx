"use client";

import { useEffect, useState } from "react";

import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import { Draggable } from "gsap/Draggable";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

import { setScrollSmoother } from "@/src/utilities/scrollSmoother";

gsap.registerPlugin(
  Flip,
  useGSAP,
  SplitText,
  Draggable,
  ScrollTrigger,
  InertiaPlugin,
  ScrollSmoother,
  ScrollToPlugin
);

function safeAppendChild(
  parent: HTMLElement | Element | null,
  child: HTMLElement | Element | null
) {
  if (!parent || !child) return;
  try {
    if (!parent.contains(child)) {
      parent.appendChild(child);
    }
  } catch (e) {
    console.warn("safeAppendChild error", e);
  }
}

function findClosest(arr: number[], target: number): number | undefined {
  if (!arr || arr.length === 0) {
    return undefined; // Handle empty or invalid array
  }

  let closest = arr[0];
  let minDiff = Math.abs(target - closest);

  for (let i = 1; i < arr.length; i++) {
    const currentDiff = Math.abs(target - arr[i]);
    if (currentDiff < minDiff) {
      minDiff = currentDiff;
      closest = arr[i];
    }
  }
  return closest;
}

function waitForVideoToLoad(
  video: HTMLVideoElement,
  callback?: () => void
): Promise<void> {
  return new Promise((resolve) => {
    if (video.readyState >= 3) {
      callback?.();
      resolve();
    } else {
      video.addEventListener(
        "loadeddata",
        () => {
          setTimeout(() => {
            callback?.();
            resolve();
          }, 50);
        },
        { once: true }
      );
    }
  });
}

async function loadItem(
  item: HTMLVideoElement | HTMLImageElement,
  autoplay?: boolean
): Promise<void> {
  const src = item.getAttribute("data-media-src");
  const isVideo = item instanceof HTMLVideoElement;

  if (src) {
    console.log(src);

    item.src = src;
    item.removeAttribute("data-media-src");

    if (isVideo) {
      item.load();

      if (autoplay) {
        await waitForVideoToLoad(item, () => {
          videosPlaying(item);
        });
      }
    }
  } else {
    if (isVideo && autoplay) await videosPlaying(item);
  }
}

async function videosPlaying(
  item: NodeListOf<HTMLDivElement> | HTMLVideoElement | HTMLImageElement,
  pause?: boolean,
  mediaType?: string | null,
  notMute?: boolean
) {
  const currentContentType = document.body.getAttribute("data-media-content");

  async function playItem(
    media: HTMLVideoElement | HTMLImageElement,
    type?: string | null
  ): Promise<void> {
    if (!media) return;

    const src = media.src;

    if (!src) {
      if (!type || (type && type === currentContentType)) {
        await loadItem(media, true);
        return;
      }
    }

    const isVideo = media instanceof HTMLVideoElement;

    if (!isVideo) return;

    const video = media as HTMLVideoElement;

    if (!notMute) {
      video.muted = true;
      video.setAttribute("data-muted", "true");
    }

    if (pause) {
      video.pause();
    } else {
      if (type) {
        if (type == currentContentType && video.readyState >= 3) {
          await video.play();
        } else {
          video.pause();
        }
      } else if (video.readyState >= 3) {
        await video.play();
      }
    }
  }

  if (item instanceof NodeList) {
    for (const wrapper of item) {
      if (pause) {
        wrapper.setAttribute("data-on-viewport", "false");
      } else {
        wrapper.setAttribute("data-on-viewport", "true");
      }

      const mediaType = wrapper.getAttribute("data-media");
      const media: HTMLVideoElement | HTMLImageElement =
        wrapper.querySelector(".media-element")!;

      await playItem(media, mediaType);
    }
  } else {
    await playItem(item, mediaType);
  }
}

async function mediaLoading(
  mediaWrappers: NodeListOf<HTMLDivElement>,
  autoplay?: boolean
) {
  const currentContentType = document.body.getAttribute("data-media-content");

  for (const wrapper of mediaWrappers) {
    wrapper.setAttribute("data-on-viewport", "true");

    const mediaContentType = wrapper.getAttribute("data-media");

    if (mediaContentType && currentContentType !== mediaContentType) continue;

    const media: HTMLVideoElement | HTMLImageElement =
      wrapper.querySelector(".media-element")!;

    await loadItem(media, autoplay);
  }
}

export default function HomeClient() {
  const [gsapKey, setGsapKey] = useState(0);
  const [initiatedTimeline, setInitiatedTimeline] = useState(false);
  const [initiatedSlider, setInitiatedSlider] = useState(false);

  useEffect(() => {
    const mediaContentButton = document.querySelectorAll(
      "[data-set-media-content]"
    );

    mediaContentButton.forEach((button, _, array) => {
      button.addEventListener("click", () => {
        const attr: string = button.getAttribute("data-set-media-content")!;
        document.body.setAttribute("data-media-content", attr || "");

        const videoWrappers = document.querySelectorAll(".media-wrapper");

        videoWrappers.forEach((wrapper) => {
          const mediaContentType = wrapper.getAttribute("data-media");
          const videoAttr = wrapper.getAttribute("data-on-viewport");

          if (videoAttr && videoAttr == "true") {
            videosPlaying(
              wrapper.querySelector(".media-element") as
                | HTMLVideoElement
                | HTMLImageElement,
              false,
              mediaContentType ?? null
            );
          }
        });
      });
    });

    setScrollSmoother();

    // Resize

    let prevWidth = window.innerWidth;
    let resizeTimeout: ReturnType<typeof setTimeout> | null = null;

    function resize() {
      if (resizeTimeout) clearTimeout(resizeTimeout);

      const currentWidth = window.innerWidth;
      if (currentWidth == prevWidth) return;
      prevWidth = currentWidth;

      resizeTimeout = setTimeout(() => {
        document.documentElement.classList.add("no-loaded");

        gsap.set(window, {
          scrollTo: 0,
        });

        document.querySelectorAll("[data-content-step]").forEach((el) => {
          el.setAttribute("data-content-step", "1");
        });

        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());

        setGsapKey((prev) => prev + 1);

        requestAnimationFrame(() => {
          ScrollTrigger.refresh();
          ScrollTrigger.update();
          ScrollSmoother.refresh();

          document.documentElement.classList.remove("no-loaded");
        });
      }, 200);
    }

    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      gsap.globalTimeline.clear();
    };
  }, []);

  useEffect(() => {
    gsap.set('[data-frames-video="2"]', {
      clearProps: "all",
    });

    if (initiatedTimeline) {
      // Hero

      const flipHeroInitContainer = document.querySelector(
        '[data-flip-hero="init-container"]'
      );
      const flipHeroItem = document.querySelector('[data-flip-hero="item"]');

      gsap.set(flipHeroItem, {
        clearProps: "all",
      });
      safeAppendChild(flipHeroInitContainer, flipHeroItem);

      // Nav

      const flipNavInitContainer = document.querySelector(
        '[data-flip-nav="init-container"]'
      );
      const flipNavItem = document.querySelector('[data-flip-nav="item"]');

      gsap.set(flipNavItem, {
        clearProps: "all",
      });
      safeAppendChild(flipNavInitContainer, flipNavItem);

      // Description

      const flipSecondInitContainer = document.querySelector(
        '[data-flip-second="init-container"]'
      );
      const flipSecondItem = document.querySelector(
        '[data-flip-second="item"]'
      );

      gsap.set(flipSecondItem, {
        clearProps: "all",
      });
      safeAppendChild(flipSecondInitContainer, flipSecondItem);

      setInitiatedTimeline(false);
    }

    //#region Prompt animation

    const prompts = document.querySelectorAll('[data-gsap-prompt="item"]');
    const promptsMedia: HTMLElement[] = gsap.utils.toArray(
      '[data-video-list="item"]'
    );

    promptsMedia.forEach((el, i) => {
      gsap.set(el, {
        x: i * 10,
        y: -i * 10,
        opacity: getOpacity(i),
        zIndex: 100 - i,
      });
    });

    let currentIndex = 0;

    function getOpacity(index: number) {
      if (index === 0) return 1;
      if (index === 1) return 0.3;
      if (index === 2) return 0.05;
      return 0;
    }

    function layoutCards() {
      const total = promptsMedia.length;

      promptsMedia.forEach((el, i) => {
        const logicalIndex = (i - currentIndex + total) % total;

        gsap.to(el, {
          x: logicalIndex * 10,
          y: -logicalIndex * 10,
          opacity: getOpacity(logicalIndex),
          zIndex: 100 - logicalIndex,
          duration: 0.5,
        });
      });
    }

    function shiftForward() {
      const total = promptsMedia.length;
      const outgoing = promptsMedia[currentIndex];

      gsap.to(outgoing, {
        x: -10,
        y: 10,
        opacity: 0,
        duration: 0.5,
        onComplete: () => {
          currentIndex = (currentIndex + 1) % total;
          layoutCards();
        },
      });
    }

    const promptsTl = gsap.timeline({ repeat: -1 });

    prompts.forEach((prompt) => {
      prompt.setAttribute("data-init-text", prompt.textContent!);

      const { words } = SplitText.create(prompt, {
        type: "words",
      });

      promptsTl.fromTo(
        words,
        {
          display: "none",
          opacity: 0,
        },
        {
          display: "inline-block",
          opacity: 1,
          stagger: 0.05,
        },
        "+=1"
      );

      promptsTl.to([...words].reverse(), {
        display: "none",
        opacity: 0,
        stagger: 0.05,
        delay: 2,
        onComplete: () => shiftForward(),
      });
    });

    //#endregion

    const heroSection = document.querySelector('[data-flip-hero="section"]');
    const secondSection = document.querySelector('[data-section="second"]');
    const sliderSection = document.querySelector('[data-section="slider"]');
    const descriptionSection = document.querySelector(
      '[data-section="description"]'
    );

    const flipHeroContainer = document.querySelector(
      "[data-flip-hero='container']"
    );
    const flipHeroItem = document.querySelector("[data-flip-hero='item']");
    const flipHeroHideElements = document.querySelectorAll(
      "[data-flip-hero='hide-el']"
    );
    const flipHeroSecHideElements = document.querySelectorAll(
      '[data-flip-hero="second-item"]'
    );
    const flipHeroBg = flipHeroItem?.querySelector("[data-flip-hero='bg']");

    const flipNavContainer = document.querySelector(
      "[data-flip-nav='container']"
    );
    const flipNavItem = document.querySelector("[data-flip-nav='item']");

    const flipSecondContainer = document.querySelector(
      "[data-flip-second='container']"
    );
    const flipSecondItem = document.querySelector("[data-flip-second='item']");

    const descriptionSectionContent = document.querySelectorAll(
      '[data-section-content="description"]'
    );

    const pinTl = gsap.timeline({
      scrollTrigger: {
        trigger: '[data-gsap="container"]',
        end: window.innerWidth <= 1024 ? "10000s" : "25000s",
        pinSpacing: true,
        pin: true,
        scrub: true,
      },
    });

    //#region Hero section transition

    pinTl.to(
      flipHeroBg || null,
      {
        opacity: 1,
        filter: "brightness(1)",
        borderRadius: 0,
      },
      0
    );

    pinTl.fromTo(
      flipHeroBg?.querySelectorAll(".mute-button") || null,
      {
        transitionDuration: 0,
        opacity: 0,
      },
      {
        opacity: 1,
      },
      0
    );

    let heroSectionReversed = false;

    pinTl.to(
      heroSection,
      {
        opacity: 0,
        duration: 0.2,
        onComplete: () => {
          const heroMediaWrapper: NodeListOf<HTMLDivElement> = document
            .querySelector('[data-video-list="container"]')!
            .querySelectorAll(".media-wrapper");

          if (heroMediaWrapper.length > 0)
            videosPlaying(heroMediaWrapper, true);
          heroSectionReversed = true;
        },
        onUpdate: () => {
          if (heroSectionReversed) return;

          const heroMediaWrapper: NodeListOf<HTMLDivElement> = document
            .querySelector('[data-video-list="container"]')!
            .querySelectorAll(".media-wrapper");

          if (heroMediaWrapper.length > 0) videosPlaying(heroMediaWrapper);
          heroSectionReversed = true;
        },
        onReverseComplete: () => {
          const heroMediaWrapper: NodeListOf<HTMLDivElement> = document
            .querySelector('[data-video-list="container"]')!
            .querySelectorAll(".media-wrapper");

          if (heroMediaWrapper.length > 0) videosPlaying(heroMediaWrapper);
        },
      },
      0.01
    );

    pinTl.fromTo(
      flipHeroSecHideElements,
      {
        filter: "blur(10px)",
        opacity: 0,
      },
      {
        filter: "blur(0px)",
        opacity: 1,
        duration: 0.4,
      },
      0.1
    );

    pinTl.to(
      flipHeroHideElements || null,
      {
        opacity: 0,
        filter: "blur(10px)",
        duration: 0.2,
        pointerEvents: "none",
      },
      0
    );

    pinTl.to(
      '[data-flip-hero="section"]',
      {
        pointerEvents: "none",
      },
      0.1
    );

    pinTl.to(
      secondSection,
      {
        pointerEvents: "auto",
        onStart: () => {
          const secondSectionMediaWrappers:
            | NodeListOf<HTMLDivElement>
            | undefined = secondSection?.querySelectorAll(".media-wrapper");

          const secondFlipMediaWrappers:
            | NodeListOf<HTMLDivElement>
            | undefined = document
            .querySelector('[data-flip-second="item"]')
            ?.querySelectorAll(".media-wrapper");

          if (
            secondSectionMediaWrappers &&
            secondSectionMediaWrappers.length > 0
          ) {
            gsap.set('[data-flip-second="item"]', { pointerEvents: "auto" });
            mediaLoading(secondSectionMediaWrappers, true);
          }

          if (secondFlipMediaWrappers && secondFlipMediaWrappers.length > 0) {
            mediaLoading(secondFlipMediaWrappers, true);
          }
        },
        onReverseComplete: () => {
          const secondSectionItems = secondSection?.querySelectorAll(
            '[data-flip-hero="second-item"]'
          );

          if (secondSectionItems && secondSectionItems.length > 0) {
            secondSectionItems.forEach((item) => {
              const secondSectionMediaWrappers: NodeListOf<HTMLDivElement> =
                item.querySelectorAll(".media-wrapper")!;
              videosPlaying(secondSectionMediaWrappers, true);
            });
          }

          const secondFlipMediaWrappers:
            | NodeListOf<HTMLDivElement>
            | undefined = document
            .querySelector('[data-flip-second="item"]')
            ?.querySelectorAll(".media-wrapper");

          if (secondFlipMediaWrappers && secondFlipMediaWrappers.length > 0) {
            videosPlaying(secondFlipMediaWrappers, true);
          }
        },
      },
      0.1
    );

    pinTl.to(
      ".header",
      {
        opacity: 1,
        filter: "blur(0px)",
        pointerEvents: "auto",
        duration: 0.2,
      },
      0.1
    );

    pinTl.to(
      "[data-gradient]",
      {
        opacity: 1,
      },
      0
    );

    //#endregion

    //#region Transition descriptions content

    let secondTransitionReversed = false;

    pinTl.to(
      secondSection,
      {
        opacity: 0,
        filter: "blur(10px)",
        onComplete: () => {
          const descriptionVideoWrappers:
            | NodeListOf<HTMLDivElement>
            | undefined =
            descriptionSection!.querySelectorAll(".media-wrapper");

          if (descriptionVideoWrappers && descriptionVideoWrappers.length > 0) {
            mediaLoading(descriptionVideoWrappers);
          }

          const secondSectionMediaWrappers:
            | NodeListOf<HTMLDivElement>
            | undefined = secondSection?.querySelectorAll(".media-wrapper");

          if (
            secondSectionMediaWrappers &&
            secondSectionMediaWrappers.length > 0
          ) {
            videosPlaying(secondSectionMediaWrappers, true);
          }

          secondTransitionReversed = false;
        },
        onUpdate: () => {
          if (secondTransitionReversed) return;

          const secondSectionMediaWrappers:
            | NodeListOf<HTMLDivElement>
            | undefined = secondSection?.querySelectorAll(".media-wrapper");

          if (
            secondSectionMediaWrappers &&
            secondSectionMediaWrappers.length > 0
          ) {
            videosPlaying(secondSectionMediaWrappers);
          }

          secondTransitionReversed = true;
        },
      },
      1
    );

    pinTl.to(
      descriptionSection,
      {
        pointerEvents: "auto",
      },
      1
    );

    //#endregion

    //#region Content step changes

    pinTl.to(
      descriptionSectionContent,
      {
        opacity: 1,
        filter: "blur(0px)",
      },
      1
    );

    const steps = ["1", "2", "3"];

    steps.forEach((step, i) => {
      const prev = i === 0 ? "1" : steps[i - 1];

      pinTl.to(
        descriptionSection,
        {
          duration: 0.7,
          onUpdate: () => {
            descriptionSection!.setAttribute("data-content-step", step);

            const stepWrappers =
              descriptionSection!.querySelectorAll(`[data-step]`);

            stepWrappers.forEach((wrapper) => {
              const attr = wrapper.getAttribute("data-step");
              const mediaWrappers: NodeListOf<HTMLDivElement> =
                wrapper.querySelectorAll(".media-wrapper");

              if (mediaWrappers.length > 0) {
                if (attr && attr.includes(step)) {
                  videosPlaying(mediaWrappers, false, undefined, true);
                } else {
                  videosPlaying(mediaWrappers, true);
                }
              }
            });
          },
          onReverseComplete: () => {
            if (!prev) return;

            descriptionSection!.setAttribute("data-content-step", prev);
          },
        },
        `frame${i + 1}`
      );
    });

    pinTl.to(
      '[data-frames-video="1"]',
      {
        transformOrigin: "top center",
        height: window.innerWidth <= 767 ? 150 : 300,
      },
      "frame2"
    );

    pinTl.from(
      '[data-frames-video="2"]',
      {
        transformOrigin: "top center",
        height: 0,
        onReverseComplete: () => {
          const videoFrames = document.querySelectorAll(
            '[data-frames-video="2"]'
          );

          videoFrames.forEach((videoFrame) => {
            const mediaWrappers: NodeListOf<HTMLDivElement> =
              videoFrame.querySelectorAll(".media-wrapper");
            videosPlaying(mediaWrappers, true);
          });
        },
      },
      "frame2"
    );

    //#endregion

    //#region Slider section transition

    pinTl.to(
      '[data-flip-nav="container"]',
      {
        opacity: 0,
        filter: "blur(10px)",
      },
      "slider"
    );

    pinTl.to(
      '[data-section="description"]',
      {
        opacity: 0,
        filter: "blur(10px)",
      },
      "slider"
    );

    pinTl.to(
      sliderSection,
      {
        opacity: 0.9,
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        onStart: () => {
          const mediaSliderSection: NodeListOf<HTMLDivElement> | undefined =
            sliderSection?.querySelectorAll(".media-wrapper");

          if (mediaSliderSection && mediaSliderSection.length > 0) {
            mediaLoading(mediaSliderSection, true);
          }
        },
        onComplete: () => {
          videosPlaying(
            descriptionSection!.querySelectorAll(".media-wrapper"),
            true
          );
        },
        onReverseComplete: () => {
          const mediaSliderSection: NodeListOf<HTMLDivElement> | undefined =
            sliderSection?.querySelectorAll(".media-wrapper");

          if (mediaSliderSection && mediaSliderSection.length > 0) {
            mediaLoading(mediaSliderSection, true);
          }
        },
      },
      "slider"
    );

    pinTl.fromTo(
      "[data-slider-content]",
      {
        yPercent: 25,
      },
      {
        yPercent: 0,
      },
      "slider"
    );

    pinTl.to(
      "[data-gradient]",
      {
        opacity: 0,
      },
      "slider"
    );

    //#endregion

    //#region Flip - Hero

    const flipHeroBgState = Flip.getState(flipHeroItem, {
      props: "transform",
    });

    safeAppendChild(flipHeroContainer, flipHeroItem);

    const flipHero = Flip.from(flipHeroBgState, {
      borderRadius: "1rem",
    });

    pinTl.add(flipHero, 0);

    //#endregion

    //#region Flip - Navigation

    const flipNavState = Flip.getState(flipNavItem, {
      props: "transform",
    });

    safeAppendChild(flipNavContainer, flipNavItem);

    const flipNav = Flip.from(flipNavState, {
      borderRadius: "1rem",
      duration: 0.5,
    });

    pinTl.add(flipNav, 1);

    //#endregion

    //#region Flip - To Description

    const flipSecondState = Flip.getState(flipSecondItem);

    safeAppendChild(flipSecondContainer, flipSecondItem);

    const flipSecond = Flip.from(flipSecondState, {
      props: "transform",
    }).to(flipSecondItem, {
      opacity: 1,
      filter: "blur(0)",
    });

    pinTl.add(flipSecond, 1);

    //#endregion

    setInitiatedTimeline(true);

    return () => {
      gsap.set(".header", {
        clearProps: "all",
      });

      prompts.forEach((prompt) => {
        prompt.textContent = prompt.getAttribute("data-init-text");
      });

      promptsTl.kill();
      pinTl.kill();
    };
  }, [gsapKey]);

  useEffect(() => {
    if (initiatedSlider) {
      gsap.set(".carousel-track", {
        clearProps: "all",
      });

      gsap.set(".slide", {
        clearProps: "all",
      });

      setInitiatedSlider(false);
    }

    const track = document.querySelector(".carousel-track");
    const slides = gsap.utils.toArray<HTMLElement>(".slide");

    const slideWidth = slides[0].offsetWidth + 20;
    const totalWidth = slides.length * slideWidth;
    const screenCenter = window.innerWidth / 2;

    const firstSlideOffset =
      slides[0].offsetLeft + slideWidth / 2 - screenCenter;
    const lastSlideOffset =
      slides[slides.length - 1].offsetLeft + slideWidth / 2 - screenCenter;

    gsap.set(track, { width: totalWidth });

    let animationFrame: number | null = null;

    const draggable = Draggable.create(track, {
      type: "x",
      inertia: true,
      bounds: {
        minX: -lastSlideOffset,
        maxX: -firstSlideOffset,
      },
      cursor: "none",
      snap: (endValue) => {
        const slideCenters = slides.map(
          (slide) => screenCenter - (slide.offsetLeft + slide.offsetWidth / 2)
        );

        const closest = findClosest(slideCenters, endValue);

        return closest!;
      },
      onRelease() {
        cancelAnimationFrame(animationFrame!);
        animationFrame = null;
      },
      onMove: updateSlides,
      onThrowUpdate: updateSlides,
    })[0];

    const centerOffset = screenCenter - (slides[0].offsetLeft + slideWidth / 2);
    gsap.set(track, { x: centerOffset });

    animate();

    function animate() {
      updateSlides();
      animationFrame = requestAnimationFrame(animate);
    }

    function updateSlides() {
      const trackX = gsap.getProperty(track, "x");

      slides.forEach((slide) => {
        const slideCenterX =
          slide.getBoundingClientRect().left + slide.offsetWidth / 2;
        const offsetFromCenter = slideCenterX - screenCenter;
        const norm = Math.min(Math.abs(offsetFromCenter) / screenCenter, 1);

        const scale = gsap.utils.interpolate(0.5, 1, 1 - norm);
        const opacity = gsap.utils.interpolate(0.4, 1, 1 - norm);
        const y =
          offsetFromCenter > 0
            ? gsap.utils.interpolate(80, 0, 1 - norm)
            : gsap.utils.interpolate(-80, 0, 1 - norm);

        gsap.set(slide, {
          scale,
          y,
          opacity,
          transformOrigin: offsetFromCenter > 0 ? "bottom left" : "top right",
        });
      });

      // 🆕 Додано:
      const slideCenters = slides.map(
        (slide) => slide.getBoundingClientRect().left + slide.offsetWidth / 2
      );

      const distances = slideCenters.map((centerX) =>
        Math.abs(centerX - screenCenter)
      );

      const closestIndex = distances.indexOf(Math.min(...distances));
      const container = document.querySelector("[data-carousel-current-step]");
      if (container) {
        container.setAttribute(
          "data-carousel-current-step",
          (closestIndex + 1).toString()
        );
      }
    }

    setInitiatedSlider(true);

    return () => {
      draggable.kill();
    };
  }, [gsapKey]);

  return null;
}
