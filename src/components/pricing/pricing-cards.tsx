"use client";

import { useState } from "react";
import Button from "@/src/components/Button";

function formatAmount(amount: number, discount?: boolean) {
  if (amount == 0) {
    return 0;
  }

  const price = discount ? amount - amount * 0.2 : amount;
  const monthly = price / 12;

  if (monthly % 1 === 0) {
    return monthly.toFixed(0);
  } else {
    return monthly.toFixed(2);
  }
}

const cardList = [
  {
    name: "Free",
    amount: 0,
    currency: "usd",
    features: [
      "45 credits for 24 hours",
      "15 credits per day",
      "~50 images per day",
      "~1 video per day",
    ],
  },
  {
    name: "Lite",
    amount: 120,
    currency: "usd",
    features: [
      "765 credits per month",
      "~2550 images per month",
      "~51 videos per month",
      "2 generations concurrently",
      "Removed watermark",
    ],
  },

  {
    name: "Standard",
    amount: 420,
    currency: "usd",
    features: [
      "2600 credits per month",
      "~8667 images per month",
      "~173 videos per month",
      "5 generations concurrently",
      "Removed watermark",
      "Priority queues",
    ],
  },

  {
    name: "Pro",
    amount: 720,
    currency: "usd",
    features: [
      "4500 credits per month",
      "~15000 images per month",
      "~300 videos per month",
      "10 generations concurrently",
      "Removed watermark",
      "Highest priority queues",
    ],
  },
];

const planGradients: Record<string, string> = {
  Lite: "[background:linear-gradient(to_bottom,_#000000_0%,_#000000_15%,_#1ed760_85%,_#065c0c_100%)]",
  Standard:
    "[background:linear-gradient(to_bottom,_#000000_0%,_#000000_15%,_#4fd1ff_85%,_#00334e_100%)]",
  Pro: "[background:linear-gradient(to_bottom,_#000000_0%,_#000000_15%,_#e15cff_85%,_#6b184e_100%)]",
};

export default function PricingCards() {
  const [isMonthly, setIsMonthly] = useState<boolean>(true);

  const featMapper = (feat: string, index: number, name: string) => {
    const hasCredits = /credits/i.test(feat); // check if "credits" is mentioned

    return (
      <div
        className="flex items-center gap-10"
        key={`pricing-card-feature-${index + 1}`}
      >
        <div className="w-14 min-w-14">
          {hasCredits ? (
            <svg
              className={"size-14"}
              width="11"
              height="11"
              viewBox="0 0 11 11"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="5.5" cy="5.5" r="5" stroke="white"></circle>
              <path
                d="M5.49935 6.88872C5.19669 6.34401 4.77343 5.95978 4.38083 5.6982C4.26763 5.62279 4.15605 5.55687 4.04926 5.49949C4.14532 5.44786 4.24546 5.38922 4.34732 5.32282C4.74922 5.06085 5.18815 4.67042 5.49945 4.11008C5.8021 4.65479 6.22537 5.03902 6.61797 5.3006C6.73116 5.37601 6.84275 5.44193 6.94954 5.49931C6.85348 5.55094 6.75334 5.60958 6.65148 5.67598C6.24958 5.93794 5.81065 6.32837 5.49935 6.88872Z"
                stroke="white"
              ></path>
            </svg>
          ) : name === "Free" ? (
            <svg
              className={"size-14"}
              width="21"
              height="21"
              viewBox="0 0 21 21"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clipPath="url(#clip0_3705_2639)">
                <path
                  d="M10.2554 20.5109C15.9195 20.5109 20.5109 15.9195 20.5109 10.2554C20.5109 4.59136 15.9195 0 10.2554 0C4.59136 0 0 4.59136 0 10.2554C0 15.9195 4.59136 20.5109 10.2554 20.5109Z"
                  fill="#1C1C1C"
                />
                <path
                  d="M5.61328 10.9185L8.26535 13.5706L14.8955 6.94043"
                  stroke="white"
                  strokeWidth="1.57776"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_3705_2639">
                  <rect width="20.5109" height="20.5109" fill="currentColor" />
                </clipPath>
              </defs>
            </svg>
          ) : (
            <svg
              className={"size-14"}
              width="21"
              height="21"
              viewBox="0 0 21 21"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clipPath="url(#clip0_3705_4694)">
                <path
                  d="M10.2554 20.5109C15.9195 20.5109 20.5109 15.9195 20.5109 10.2554C20.5109 4.59136 15.9195 0 10.2554 0C4.59136 0 0 4.59136 0 10.2554C0 15.9195 4.59136 20.5109 10.2554 20.5109Z"
                  fill="white"
                />
                <path
                  d="M5.61328 10.9185L8.26535 13.5706L14.8955 6.94043"
                  stroke="#12247B"
                  strokeWidth="1.57776"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_3705_4694">
                  <rect width="20.5109" height="20.5109" fill="currentColor" />
                </clipPath>
              </defs>
            </svg>
          )}
        </div>
        <span className="text-[0.95rem] font-semibold opacity-80">{feat}</span>
      </div>
    );
  };

  return (
    <article className={"mt-80"}>
      <div className="text-body-m flex items-center justify-center gap-16 font-semibold">
        <span>Monthly</span>

        <button
          className={`relative inline-flex h-22 w-38 cursor-pointer items-center rounded-full transition-colors focus:outline-none ${
            !isMonthly ? "bg-[#2757C7]" : "bg-[#494949]"
          }`}
          onClick={() => setIsMonthly((prev) => !prev)}
          role="switch"
          aria-checked={!isMonthly}
        >
          <span className="sr-only">Toggle switch</span>
          <span
            className={`${
              !isMonthly ? "translate-x-19" : "translate-x-3"
            } inline-block aspect-square w-16 transform rounded-full bg-white transition-transform`}
          />
        </button>

        <div className="relative">
          <span className="absolute bottom-3/4 left-4/5 flex h-26 w-fit items-center justify-center rounded-md bg-gradient-to-br from-[#121770] to-[#1488CC] px-6 text-[1rem] font-semibold">
            -20%
          </span>
          <span>Yearly</span>
        </div>
      </div>

      <div
        className={
          "mt-48 flex items-stretch justify-between gap-12 max-md:flex-col"
        }
      >
        {cardList.map(({ name, currency, features, amount }, index) => (
          <div
            key={`pricing-card-${name}`}
            className={`relative flex w-full flex-col rounded-2xl border border-[#434343] bg-gradient-to-br p-20 pb-30 outline-0 outline-transparent duration-300 hover:outline-5 hover:outline-[#767676da] ${
              planGradients[name] ||
              "from-[#000000] to-[#151515] hover:to-[#282828]"
            }`}
          >
            {/* Tag for Standard and Pro */}
            {(name === "Standard" || name === "Pro") && (
              <span className="absolute top-16 right-16 z-1 flex h-26 items-center justify-center rounded-full bg-white/85 px-8 text-[0.8rem] font-[500] font-medium text-black/100 shadow-md">
                {name === "Standard" ? "Most Popular" : "Most Value"}
              </span>
            )}
            <h4 className="header-fancy text-[2.5rem] font-[600]">{name}</h4>
            <div className="mt-16 flex flex-col">
              <div className="flex items-center gap-6">
                {!isMonthly && (
                  <span
                    className={`text-[1.4rem] font-medium line-through ${
                      index > 2 ? "text-[#A7B7CF]" : "text-[#666666]"
                    }`}
                  >
                    {currency === "usd" && "$"}
                    {formatAmount(amount)}
                  </span>
                )}
                <span className="header-fancy text-body-xl font-medium">
                  {currency === "usd" && "$"}
                  {formatAmount(amount, !isMonthly ? true : false)}
                </span>
                <small className="mt-5 ml-1 self-start text-[0.8rem] font-medium text-[#bfc6d1]">
                  <em>/month</em>
                </small>
              </div>
              <span
                className={`mt-6 text-[0.75rem] font-medium text-[#bfc6d1]`}
              >
                {name === "Free"
                  ? "billed monthly"
                  : isMonthly
                    ? "billed monthly"
                    : "billed yearly"}
              </span>
            </div>
            <div className="mt-24 flex flex-col gap-12 sm:pr-16">
              {features.map((feat: string, featIndex: number) =>
                featMapper(feat, featIndex, name)
              )}
            </div>
            <div className="mt-auto">
              <Button className={"mt-48 backdrop-blur-md"}>
                {name === "Free" ? "Free" : "Choose Plan"}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}
