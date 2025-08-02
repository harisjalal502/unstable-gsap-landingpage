import { Metadata } from "next";

import Pricing from "@/src/components/pricing";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Take your creativity to new heights with faster and more generations",
};

export default function PricingPage() {
  return (
    <>
      <Pricing />
    </>
  );
}
