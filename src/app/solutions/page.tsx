import type { Metadata } from "next";
import { SolutionsHero } from "@/components/solutions/SolutionsHero";
import { DecisionCycle } from "@/components/solutions/DecisionCycle";
import { SolutionsAccordion } from "@/components/solutions/SolutionsAccordion";
import { Methods } from "@/components/solutions/Methods";
import { WaysToEngage } from "@/components/solutions/WaysToEngage";
import { Contact } from "@/components/home/Contact";
import { SiteFooter } from "@/components/home/SiteFooter";
import { LivingBackground } from "@/components/background/LivingBackground";

export const metadata: Metadata = {
  title: "Solutions · Bitrock",
  description:
    "Six solutions across one decision cycle: market research, data and analytics, corporate strategy, growth and go-to-market, operations, and business transformation.",
};

export default function SolutionsPage() {
  return (
    <>
      <LivingBackground />
      <main className="overflow-x-clip">
        <SolutionsHero />
        <DecisionCycle />
        <SolutionsAccordion />
        <Methods />
        <WaysToEngage />
        <Contact index="05" />
      </main>
      <SiteFooter />
    </>
  );
}
