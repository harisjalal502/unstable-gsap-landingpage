"use client";

import { usePathname } from "next/navigation";

export default function Button({
  size = "s",
  className,
  children,
}: {
  size?: "s" | "l";
  className?: string;
  children?: React.ReactNode;
}) {
  const pathname = usePathname();
  const href = pathname === "/creator-program" 
    ? "https://form.typeform.com/to/KyclV4sY"
    : "https://app.unstableml.com/";

  return (
    <a
      href={href}
      className={`flex items-center rounded-full border text-sm text-white/90 transition-colors duration-300 ${
        size == "s"
          ? "h-46 min-w-120 justify-center border-[#e5e7eb] bg-transparent px-32 font-bold hover:bg-white hover:text-black"
          : "h-60 max-w-500 justify-between border-[#e5e7eb]/20 bg-white/5 px-24 text-[1rem] font-medium backdrop-blur-2xl hover:bg-white/20"
      } ${className}`}
    >
      {children}
    </a>
  );
}
