import { AfterVisit } from "@/components/boat-wash/after-visit";
import { CtaBand } from "@/components/boat-wash/cta-band";
import { Differentiators } from "@/components/boat-wash/differentiators";
import { FaqSection } from "@/components/boat-wash/faq-section";
import { Hero } from "@/components/boat-wash/hero";
import { OurStory } from "@/components/boat-wash/our-story";
import { ProcessHow } from "@/components/boat-wash/process-how";
import { Services } from "@/components/boat-wash/services";
import { SiteFooter } from "@/components/boat-wash/site-footer";
import { SiteNav } from "@/components/boat-wash/site-nav";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <ProcessHow />
        <Services />
        <Differentiators />
        <AfterVisit />
        <OurStory />
        <FaqSection />
        <CtaBand />
      </main>
      <SiteFooter />
    </>
  );
}
