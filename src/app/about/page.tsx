import type { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";
import { WhoWeAre } from "@/components/about/WhoWeAre";
import { VisionMission } from "@/components/about/VisionMission";
import { Values } from "@/components/about/Values";
import { AboutStats } from "@/components/about/AboutStats";
import { Contact } from "@/components/home/Contact";
import { SiteFooter } from "@/components/home/SiteFooter";
import { LivingBackground } from "@/components/background/LivingBackground";

export const metadata: Metadata = {
  title: "About · Bitrock",
  description:
    "Bitrock is a market research and corporate strategy firm based in Colombo, helping businesses across South Asia decide with confidence.",
};

export default function About() {
  return (
    <>
      <LivingBackground />
      <main className="overflow-x-clip">
        <AboutHero />
        <WhoWeAre />
        <VisionMission />
        <Values />
        <AboutStats />
        <Contact index="05" />
      </main>
      <SiteFooter />
    </>
  );
}
