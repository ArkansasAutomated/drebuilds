import { CornerAccent } from "@/components/decorative/CornerAccent";
import { NewsletterCapture } from "@/components/NewsletterCapture";
import { Mail } from "lucide-react";

export const NewsletterSection = () => {
  return (
    <section className="relative py-24 md:py-32 bg-surface-elevated/30">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      
      <div className="container mx-auto px-6 max-w-3xl relative z-10">
        {/* Section Label */}
        <div className="section-label mb-4">
          // ALPHA_CHANNEL
        </div>

        {/* Content Card */}
        <div
          className="relative p-8 md:p-12 bg-card border border-border rounded-sm"
        >
          {/* Corner Accents */}
          <CornerAccent position="tl" size={28} />
          <CornerAccent position="br" size={28} />

          <div className="text-center">
            {/* Icon */}
            <div
              className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-sm mb-6"
            >
              <Mail className="w-8 h-8 text-primary" />
            </div>

            {/* Header */}
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Test the <span className="text-primary glow-amber">Waters</span>
            </h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Get exclusive builds, automation breakdowns, and early access to new systems. 
              No spam, just signal.
            </p>

            <NewsletterCapture listSlug="drebuilds_main" />

            {/* Privacy Note */}
            <p className="mt-6 text-xs text-muted-foreground">
              <span className="font-mono text-primary/60">$</span> We respect your privacy. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
