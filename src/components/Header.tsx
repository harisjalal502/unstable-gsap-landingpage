"use client";

import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollToPlugin);

import Link from "next/link";
import { usePathname } from "next/navigation";

import Button from "@/src/components/Button";
import { useEffect, useState } from "react";

export default function Header() {
  const pathname = usePathname();

  const [showHeader, setShowHeader] = useState(false);

  useEffect(() => {
    if (pathname != "/") {
      setShowHeader(true);
    } else {
      setShowHeader(false);
    }

    gsap.to(window, {
      scrollTo: 0,
      duration: 0.01,
    });
  }, [pathname]);

  return (
    <header
      className={`header group fixed inset-x-16 top-16 isolate z-1 flex justify-center opacity-0 mix-blend-difference max-md:inset-x-20 ${
        showHeader ? "opacity-100" : "pointer-events-none blur-md"
      }`}
    >
      {/* Nav Bar */}
      <nav
        className={`flex w-full items-center justify-between rounded-full px-44 py-14 transition-all duration-700 max-md:px-0 max-md:py-0`}
      >
        {/* Left: Logo */}
        <Link href={"/"} className="flex items-center gap-4">
          <img
            src="/logo.webp"
            alt="UnstableML"
            className="block h-32 w-auto object-contain"
          />
        </Link>

        <div className={"flex items-center gap-24 max-md:gap-12"}>
          <Link
            className={
              "font-bold text-white transition-opacity duration-300 hover:opacity-80 max-md:text-[0.75rem]"
            }
            href={"/creator-program"}
          >
            Creator Program
          </Link>
          <Link
            className={
              "font-bold text-white transition-opacity duration-300 hover:opacity-80 max-md:text-[0.75rem]"
            }
            href={"/pricing"}
          >
            Pricing
          </Link>
          <Button
            className={
              "max-md:h-32 max-md:min-w-auto max-md:px-16 max-md:text-[0.75rem]"
            }
          >
            Try Now
          </Button>
        </div>
      </nav>
    </header>
  );
}
