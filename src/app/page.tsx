import { Hero } from "@/components/home/Hero";
import { Statement } from "@/components/home/Statement";
import { SolutionsOverview } from "@/components/home/SolutionsOverview";
import { WhyBitrock } from "@/components/home/WhyBitrock";
import { Process } from "@/components/home/Process";
import { CaseStudies } from "@/components/home/CaseStudies";
import { Coverage } from "@/components/home/Coverage";
import { Insights } from "@/components/home/Insights";
import { Contact } from "@/components/home/Contact";
import { SiteFooter } from "@/components/home/SiteFooter";
import { LivingBackground } from "@/components/background/LivingBackground";

export default function Home() {
  return (
    <>
      <LivingBackground />
      <main className="overflow-x-clip">
        <Hero />
        <Statement />
        <SolutionsOverview />
        <WhyBitrock />
        <Process />
        <CaseStudies />
        <Coverage />
        <Insights />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
