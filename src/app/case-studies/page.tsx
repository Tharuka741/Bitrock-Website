import type { Metadata } from "next";
import { CaseStudiesHero } from "@/components/case-studies/CaseStudiesHero";
import { CaseGrid } from "@/components/case-studies/CaseGrid";
import { Contact } from "@/components/home/Contact";
import { SiteFooter } from "@/components/home/SiteFooter";
import { LivingBackground } from "@/components/background/LivingBackground";

export const metadata: Metadata = {
  title: "Case Studies · Bitrock",
  description:
    "Research, analytics and strategy engagements by Bitrock: each one started with a real business decision and ended with a plan.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <LivingBackground />
      <main className="overflow-x-clip">
        <CaseStudiesHero />
        <CaseGrid />
        <Contact index="02" />
      </main>
      <SiteFooter />
    </>
  );
}
