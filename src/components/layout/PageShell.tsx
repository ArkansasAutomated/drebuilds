import { ReactNode } from "react";
import { FooterSection } from "@/components/sections/FooterSection";
import { MobileCtaBar } from "@/components/layout/MobileCtaBar";
import { SiteNav } from "@/components/layout/SiteNav";

export const PageShell = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen bg-background pb-24 md:pb-0">
    <SiteNav />
    {children}
    <FooterSection />
    <MobileCtaBar />
  </div>
);
