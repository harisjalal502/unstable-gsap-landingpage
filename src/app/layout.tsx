import { Inter } from "next/font/google";
import type { Metadata } from "next";
import { unstable_ViewTransition as ViewTransition } from "react";

import "@/src/styles/tailwind.css";
import "@/src/styles/global.css";

import Header from "@/src/components/Header";
import Client from "@/src/components/client/Client";
import Footer from "@/src/components/Footer";
import CTA from "@/src/components/sections/CTA";

const InterFont = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "UnstableML - %s",
    default: "Free AI Video and Image Generator",
  },
  description:
    "Generate UGC, stock footage, viral AI videos, and even movies with our free AI video and image generator.",
  keywords:
    "AI video generator, AI image generator, UGC, stock footage, viral videos, movie generation, artificial intelligence",
  openGraph: {
    title: "UnstableML - Free AI Video and Image Generator",
    description:
      "Generate UGC, stock footage, viral AI videos, and even movies with our free AI video and image generator.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "UnstableML - Free AI Video and Image Generator",
    description:
      "Generate UGC, stock footage, viral AI videos, and even movies with our free AI video and image generator.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${InterFont.variable} no-loaded`}>
      <head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0, user-scalable=0, minimum-scale=1.0, maximum-scale=1.0"
        />
        <meta name="theme-color" content="#0a0a0a" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
      </head>
      <body data-media-content="ugc">
        <div
          className={`antialiased [&:has(.carousel-track:active)_.drag-button]:bg-gray-300`}
        >
          <Header />

          <div id="smooth-wrapper">
            <div id="smooth-content">
              <main className={"duration-700"}>
                <ViewTransition>{children}</ViewTransition>
              </main>

              <Footer />
            </div>
          </div>

          <div className="drag-button text-body-m pointer-events-none fixed flex h-64 items-center justify-center gap-8 rounded-full border-3 border-transparent bg-white px-16 font-bold text-black italic opacity-0 transition-colors duration-300">
            <svg
              className={"size-16 min-w-16 rotate-180"}
              width="48"
              height="41"
              viewBox="0 0 48 41"
              fill="black"
              xmlns="http://www.w3.org/2000/svg"
              strokeWidth={3}
            >
              <path d="M27.3778 40.9997L24.696 38.3406L40.5142 22.5452H0.96875V18.727H40.5142L24.696 2.93155L27.3778 0.272461L47.7415 20.6361L27.3778 40.9997Z" />
            </svg>
            DRAG
            <svg
              className={"size-16 min-w-16"}
              width="48"
              height="41"
              viewBox="0 0 48 41"
              fill="black"
              xmlns="http://www.w3.org/2000/svg"
              strokeWidth={3}
            >
              <path d="M27.3778 40.9997L24.696 38.3406L40.5142 22.5452H0.96875V18.727H40.5142L24.696 2.93155L27.3778 0.272461L47.7415 20.6361L27.3778 40.9997Z" />
            </svg>
          </div>
        </div>

        <Client />
      </body>
    </html>
  );
}
