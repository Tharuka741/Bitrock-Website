import type { Metadata } from "next";
import { InsightsHero } from "@/components/insights/InsightsHero";
import { ArticleGrid } from "@/components/insights/ArticleGrid";
import { Contact } from "@/components/home/Contact";
import { SiteFooter } from "@/components/home/SiteFooter";
import { LivingBackground } from "@/components/background/LivingBackground";

export const metadata: Metadata = {
  title: "Insights · Bitrock",
  description:
    "Essays, briefs and industry notes from Bitrock's research, analytics and strategy work across South Asia and beyond.",
};

export default function InsightsPage() {
  return (
    <>
      <LivingBackground />
      <main className="overflow-x-clip">
        <InsightsHero />
        <ArticleGrid />
        <Contact index="02" />
      </main>
      <SiteFooter />
    </>
  );
}
