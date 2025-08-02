"use client";

import { useEffect } from "react";
import { Cursor } from "@/src/utilities/magneticCircle";
import { setScrollSmoother } from "@/src/utilities/scrollSmoother";

export default function Client() {
  useEffect(() => {
    document.documentElement.classList.remove("no-loaded");
    new Cursor(document.querySelector(".drag-button")!);

    setScrollSmoother();

    window.addEventListener("resize", setScrollSmoother);

    return () => {
      window.removeEventListener("resize", setScrollSmoother);
    };
  }, []);

  return null;
}
