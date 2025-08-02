import PricingHeader from "@/src/components/pricing/pricing-header";
import PricingCards from "@/src/components/pricing/pricing-cards";
import FeatureCards from "@/src/components/pricing/feature-cards";
import FaqsModule from "@/src/components/pricing/faqs";
import Container from "@/src/components/Container";

import { faqsData } from "./content";

export default function Pricing() {
  return (
    <div className={"pt-120 pb-200 max-md:pb-120"}>
      <Container>
        <PricingHeader />
        <PricingCards />
        <FeatureCards />
        <FaqsModule data={faqsData} />
      </Container>
    </div>
  );
}
