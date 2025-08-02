"use client";

import { useState } from "react";

const plans = ["Free", "Lite", "Standard", "Pro"] as const;
type Plan = (typeof plans)[number];

interface FeatureLimit {
  name: string;
  limits: Record<Plan, string>;
}

const imageGeneration: FeatureLimit[] = [
  {
    name: "ChatGPT Image",
    limits: { Free: "13", Lite: "695", Standard: "2363", Pro: "4090" },
  },
  {
    name: "Flux",
    limits: { Free: "50", Lite: "2550", Standard: "8666", Pro: "15000" },
  },
  {
    name: "Flux 1.1 Pro",
    limits: { Free: "3", Lite: "191", Standard: "650", Pro: "1125" },
  },
  {
    name: "Flux 1.1 Pro Ultra",
    limits: { Free: "2", Lite: "127", Standard: "433", Pro: "750" },
  },
  {
    name: "Flux Kontext",
    limits: { Free: "3", Lite: "191", Standard: "650", Pro: "1125" },
  },
  {
    name: "Ideogram",
    limits: { Free: "1", Lite: "95", Standard: "325", Pro: "562" },
  },
  {
    name: "Hailuo",
    limits: { Free: "42", Lite: "2185", Standard: "7428", Pro: "12857" },
  },
  {
    name: "Photon",
    limits: { Free: "37", Lite: "1912", Standard: "6500", Pro: "11250" },
  },
  {
    name: "Tryon",
    limits: { Free: "2", Lite: "102", Standard: "346", Pro: "600" },
  },
  {
    name: "Imagen",
    limits: { Free: "6", Lite: "306", Standard: "1040", Pro: "1800" },
  },
  {
    name: "Recraft",
    limits: { Free: "3", Lite: "191", Standard: "650", Pro: "1125" },
  },
];

const videoGeneration: FeatureLimit[] = [
  {
    name: "Kling 1.0",
    limits: { Free: "1", Lite: "51", Standard: "173", Pro: "300" },
  },
  {
    name: "Kling 1.6",
    limits: { Free: "1", Lite: "51", Standard: "173", Pro: "300" },
  },
  {
    name: "Kling 2.0",
    limits: { Free: "-", Lite: "5", Standard: "18", Pro: "32" },
  },
  {
    name: "Kling 2.1",
    limits: { Free: "-", Lite: "6", Standard: "20", Pro: "36" },
  },
  {
    name: "Luma",
    limits: { Free: "-", Lite: "19", Standard: "65", Pro: "112" },
  },
  {
    name: "Ray 2",
    limits: { Free: "-", Lite: "15", Standard: "52", Pro: "90" },
  },
  {
    name: "Hailou",
    limits: { Free: "-", Lite: "34", Standard: "115", Pro: "200" },
  },
  {
    name: "Dream",
    limits: { Free: "-", Lite: "19", Standard: "65", Pro: "112" },
  },
  {
    name: "Runway",
    limits: { Free: "-", Lite: "30", Standard: "104", Pro: "180" },
  },
  {
    name: "Pixverse",
    limits: { Free: "-", Lite: "25", Standard: "86", Pro: "150" },
  },
  {
    name: "Veo 2",
    limits: { Free: "-", Lite: "3", Standard: "10", Pro: "18" },
  },
  { name: "Veo 3", limits: { Free: "-", Lite: "1", Standard: "4", Pro: "7" } },
  {
    name: "Pika",
    limits: { Free: "-", Lite: "38", Standard: "130", Pro: "225" },
  },
  {
    name: "Wan",
    limits: { Free: "-", Lite: "19", Standard: "65", Pro: "112" },
  },
];

const otherFeatures: FeatureLimit[] = [
  {
    name: "Enhancer",
    limits: { Free: "3", Lite: "153", Standard: "520", Pro: "900" },
  },
  {
    name: "UGC",
    limits: { Free: "-", Lite: "25", Standard: "86", Pro: "150" },
  },
];

const cardData = [
  {
    title: "Image Generation",
    icon: (
      <svg
        className={"aspect-square h-full"}
        stroke="currentColor"
        fill="currentColor"
        strokeWidth="0"
        viewBox="0 0 512 512"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M0 96C0 60.7 28.7 32 64 32l384 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM323.8 202.5c-4.5-6.6-11.9-10.5-19.8-10.5s-15.4 3.9-19.8 10.5l-87 127.6L170.7 297c-4.6-5.7-11.5-9-18.7-9s-14.2 3.3-18.7 9l-64 80c-5.8 7.2-6.9 17.1-2.9 25.4s12.4 13.6 21.6 13.6l96 0 32 0 208 0c8.9 0 17.1-4.9 21.2-12.8s3.6-17.4-1.4-24.7l-120-176zM112 192a48 48 0 1 0 0-96 48 48 0 1 0 0 96z"></path>
      </svg>
    ),
    items: imageGeneration,
  },
  {
    title: "Video Generation",
    icon: (
      <svg
        className={"aspect-square h-full"}
        stroke="currentColor"
        fill="currentColor"
        strokeWidth="0"
        viewBox="0 0 576 512"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M0 128C0 92.7 28.7 64 64 64l256 0c35.3 0 64 28.7 64 64l0 256c0 35.3-28.7 64-64 64L64 448c-35.3 0-64-28.7-64-64L0 128zM559.1 99.8c10.4 5.6 16.9 16.4 16.9 28.2l0 256c0 11.8-6.5 22.6-16.9 28.2s-23 5-32.9-1.6l-96-64L416 337.1l0-17.1 0-128 0-17.1 14.2-9.5 96-64c9.8-6.5 22.4-7.2 32.9-1.6z"></path>
      </svg>
    ),
    items: videoGeneration,
  },
  {
    title: "Other Features",
    icon: (
      <span className="flex h-full items-center gap-4">
        <svg
          className={"aspect-square h-full"}
          stroke="currentColor"
          fill="currentColor"
          strokeWidth="0"
          viewBox="0 0 576 512"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M234.7 42.7L197 56.8c-3 1.1-5 4-5 7.2s2 6.1 5 7.2l37.7 14.1L248.8 123c1.1 3 4 5 7.2 5s6.1-2 7.2-5l14.1-37.7L315 71.2c3-1.1 5-4 5-7.2s-2-6.1-5-7.2L277.3 42.7 263.2 5c-1.1-3-4-5-7.2-5s-6.1 2-7.2 5L234.7 42.7zM46.1 395.4c-18.7 18.7-18.7 49.1 0 67.9l34.6 34.6c18.7 18.7 49.1 18.7 67.9 0L529.9 116.5c18.7-18.7 18.7-49.1 0-67.9L495.3 14.1c-18.7-18.7-49.1-18.7-67.9 0L46.1 395.4zM484.6 82.6l-105 105-23.3-23.3 105-105 23.3 23.3zM7.5 117.2C3 118.9 0 123.2 0 128s3 9.1 7.5 10.8L64 160l21.2 56.5c1.7 4.5 6 7.5 10.8 7.5s9.1-3 10.8-7.5L128 160l56.5-21.2c4.5-1.7 7.5-6 7.5-10.8s-3-9.1-7.5-10.8L128 96 106.8 39.5C105.1 35 100.8 32 96 32s-9.1 3-10.8 7.5L64 96 7.5 117.2zm352 256c-4.5 1.7-7.5 6-7.5 10.8s3 9.1 7.5 10.8L416 416l21.2 56.5c1.7 4.5 6 7.5 10.8 7.5s9.1-3 10.8-7.5L480 416l56.5-21.2c4.5-1.7 7.5-6 7.5-10.8s-3-9.1-7.5-10.8L480 352l-21.2-56.5c-1.7-4.5-6-7.5-10.8-7.5s-9.1 3-10.8 7.5L416 352l-56.5 21.2z"></path>
        </svg>
        <svg
          className={"aspect-square h-full"}
          stroke="currentColor"
          fill="currentColor"
          strokeWidth="0"
          viewBox="0 0 512 512"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M256 288A144 144 0 1 0 256 0a144 144 0 1 0 0 288zm-94.7 32C72.2 320 0 392.2 0 481.3c0 17 13.8 30.7 30.7 30.7l450.6 0c17 0 30.7-13.8 30.7-30.7C512 392.2 439.8 320 350.7 320l-189.4 0z"></path>
        </svg>
      </span>
    ),
    items: otherFeatures,
  },
];

const FeatureCards = () => {
  const [selectedPlan, setSelectedPlan] = useState<Plan>("Standard");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <article className="mt-80">
      <div className="text-body-l max-md:text-body-m flex items-center justify-center gap-12 font-semibold text-white">
        <div className="relative">
          <button
            className="flex h-32 w-full min-w-130 items-center justify-between gap-16 rounded-lg border border-white/20 bg-[#181818] px-10 focus:outline-none max-md:min-w-100"
            type="button"
            tabIndex={0}
            onClick={() => setDropdownOpen((open) => !open)}
          >
            <span>{selectedPlan}</span>
            <svg
              className={`size-14 transition-transform ${dropdownOpen ? "rotate-180" : ""}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          {dropdownOpen && (
            <div className="absolute z-10 mt-4 w-full rounded-lg border border-white/20 bg-[#181818] shadow-lg">
              {plans.map((plan) => (
                <div
                  key={plan}
                  className={`cursor-pointer px-10 py-5 text-left text-[0.9rem] leading-[1.5em] hover:bg-white/10 ${selectedPlan === plan ? "font-bold text-white" : "text-white/80"}`}
                  onClick={() => {
                    setSelectedPlan(plan);
                    setDropdownOpen(false);
                  }}
                >
                  {plan}{" "}
                  {selectedPlan === plan && (
                    <span className="float-right">✓</span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
        <span className="lowercase">
          plan {selectedPlan === "Free" ? "daily" : "monthly"} generations
        </span>
      </div>
      <div className="mt-48 flex w-full items-stretch justify-between gap-24 max-md:mt-32 max-md:flex-col max-md:gap-16">
        {cardData.map((card) => (
          <div
            key={card.title}
            className="flex-1 rounded-2xl bg-[#181818] p-24 shadow-lg max-md:p-20"
          >
            <div className="flex items-center gap-12">
              <span className="h-20">{card.icon}</span>
              <h2 className="text-[1.1rem] font-bold text-white">
                {card.title}
              </h2>
            </div>
            <ul className="mt-24">
              {card.items.map((item) => (
                <li
                  key={item.name}
                  className="flex justify-between border-b border-white/10 py-8 text-white last:border-b-0"
                >
                  <span className="text-md font-medium text-white">
                    {item.name}
                  </span>
                  <span className="font-mono text-sm font-semibold text-white">
                    {!item.limits[selectedPlan] ||
                    item.limits[selectedPlan] === "0" ||
                    item.limits[selectedPlan] === "-"
                      ? "-"
                      : card.title === "Video Generation"
                        ? `${item.limits[selectedPlan]} videos`
                        : item.name === "UGC"
                          ? `${item.limits[selectedPlan]} videos`
                          : `${item.limits[selectedPlan]} images`}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </article>
  );
};

export default FeatureCards;
