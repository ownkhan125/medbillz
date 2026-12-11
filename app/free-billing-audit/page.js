import StackDeck from "@/components/animations/StackDeck";
import HeaderGlass from "@/components/layout/HeaderGlass";
import AuditRequestSection from "@/components/sections/free-billing-audit/AuditRequestSection";
import FreeAuditHeroSection from "@/components/sections/free-billing-audit/FreeAuditHeroSection";
import WhatWeCheckSection from "@/components/sections/free-billing-audit/WhatWeCheckSection";
import WhatYouGetSection from "@/components/sections/free-billing-audit/WhatYouGetSection";

export const metadata = {
  title: "Free Medical Billing Audit in 2 Business Days | Medbillz",
  description:
    "Think your billing is fine? Get a free audit of your A/R, denials and rejections in about 2 business days, with real numbers and a recovery plan.",
};

export default function FreeBillingAuditPage() {
  return (
    <StackDeck>
      <HeaderGlass />
      <FreeAuditHeroSection />
      <WhatWeCheckSection />
      <WhatYouGetSection />
      <AuditRequestSection />
    </StackDeck>
  );
}
