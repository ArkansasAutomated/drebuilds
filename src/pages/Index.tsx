import { useState } from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { ConversionSections } from "@/components/sections/ConversionSections";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { ScrollReactiveGrid } from "@/components/effects/ScrollReactiveGrid";
import { ExitIntentOverlay } from "@/components/effects/ExitIntentOverlay";
import { SiteNav } from "@/components/layout/SiteNav";
import { MobileCtaBar } from "@/components/layout/MobileCtaBar";
import { useExitIntent } from "@/hooks/useExitIntent";
import { usePageMeta } from "@/hooks/usePageMeta";
import { getPageMeta } from "@/lib/pageMeta";

const Index = () => {
  const [showExitIntent, setShowExitIntent] = useState(false);

  useExitIntent({
    enabled: true,
    onTrigger: () => setShowExitIntent(true),
  });

  usePageMeta(getPageMeta("/"));

  return (
    <>
      <ScrollReactiveGrid className="min-h-screen">
        <main className="relative min-h-screen bg-background pb-24 md:pb-0">
          <SiteNav />
          <HeroSection />
          <ConversionSections />
          <section id="newsletter"><NewsletterSection /></section>
          <FooterSection />
          <MobileCtaBar />
        </main>
      </ScrollReactiveGrid>

      <ExitIntentOverlay
        isOpen={showExitIntent}
        onAccept={() => {
          setShowExitIntent(false);
          window.location.assign("/quiz");
        }}
        onDismiss={() => setShowExitIntent(false)}
      />
    </>
  );
};

export default Index;
