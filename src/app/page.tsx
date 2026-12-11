import { Hero } from "@/components/home/Hero";
import { Statement } from "@/components/home/Statement";
import { Capabilities } from "@/components/home/Capabilities";
import { WhyBitrock } from "@/components/home/WhyBitrock";
import { Process } from "@/components/home/Process";
import { CaseStudies } from "@/components/home/CaseStudies";
import { Coverage } from "@/components/home/Coverage";
import { Insights } from "@/components/home/Insights";
import { Contact } from "@/components/home/Contact";
import { SiteFooter } from "@/components/home/SiteFooter";

export default function Home() {
  return (
    <>
      <main className="overflow-x-clip">
        <Hero />
        <Statement />
        <Capabilities />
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
