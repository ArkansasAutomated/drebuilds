import { TextSwapButton } from "@/components/ui/TextSwapButton";
import { BlinkingCursor } from "@/components/ui/BlinkingCursor";
import { StatusDot } from "@/components/ui/StatusDot";
import { CornerAccent } from "@/components/decorative/CornerAccent";
import { Sparkles } from "lucide-react";

export const AuditHero = () => {
  const scrollToForm = () => {
    const form = document.getElementById("audit-form");
    form?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden pt-24 pb-16">
      {/* Background layers (matches site aesthetic) */}
      <div className="absolute inset-0 bg-grid" />
      <div className="absolute inset-0 bg-noise" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background" />

      <div className="relative z-10 container mx-auto px-6 max-w-4xl">
        <div className="flex flex-col items-center text-center">
          {/* Status pill */}
          <div className="mb-8">
            <StatusDot status="available" label="free_audit.open_for_intake" />
          </div>

          {/* Section label */}
          <div className="font-mono text-primary glow-amber text-lg mb-6">
            &gt;_ ai_automation.audit()
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
            Free AI{" "}
            <span className="text-primary glow-amber">Automation Audit</span>
            <BlinkingCursor className="hidden md:inline-block" />
          </h1>

          {/* Subtext */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10">
            Dre will look at the repetitive work in your business and recommend the first workflow worth automating.
          </p>

          {/* CTA */}
          <div>
            <TextSwapButton
              defaultText="Start My Free Audit"
              hoverText="/exec_audit_form"
              variant="primary"
              size="lg"
              icon={<Sparkles size={20} />}
              onClick={scrollToForm}
            />
          </div>

          {/* Trust strip */}
          <p className="mt-8 font-mono text-xs text-muted-foreground">
            <span className="text-primary/60">$</span> 3-step form &middot; no credit card &middot; Dre follows up using the contact method you pick
          </p>
        </div>

        {/* Corner accents (matches site) */}
        <CornerAccent position="tl" size={32} className="opacity-40" />
        <CornerAccent position="tr" size={32} className="opacity-40" />
        <CornerAccent position="bl" size={32} className="opacity-40" />
        <CornerAccent position="br" size={32} className="opacity-40" />
      </div>
    </section>
  );
};
