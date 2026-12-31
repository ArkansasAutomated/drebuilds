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

const Index = () => {
  const [showExitIntent, setShowExitIntent] = useState(false);

  useExitIntent({
    enabled: true,
    onTrigger: () => setShowExitIntent(true),
  });

  usePageMeta({
    title: "AI Automation for Arkansas Businesses | DREBUILDS",
    description:
      "Dre Brassfield sets up custom AI agents, AI integrations, and Grok Bot for local businesses in Fort Smith and across Arkansas. Start with a free audit or the workflow quiz.",
    canonical: "https://www.drebuilds.online/",
    schema: {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: "DREBUILDS",
      url: "https://www.drebuilds.online/",
      telephone: "+1-479-221-0524",
      email: "andrebrassfield@gmail.com",
      areaServed: "Arkansas",
      founder: "Andre Brassfield",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Fort Smith",
        addressRegion: "AR",
        addressCountry: "US",
      },
      serviceType: [
        "Custom AI agents",
        "AI integrations",
        "Grok Bot setup",
        "Monthly AI partnership",
      ],
    },
  });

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
