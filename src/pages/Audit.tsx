import { useAuditLeadSubmission } from "@/hooks/useAuditLeadSubmission";
import { AuditHero } from "@/components/audit/AuditHero";
import { AuditForm } from "@/components/audit/AuditForm";
import { AuditSuccess } from "@/components/audit/AuditSuccess";
import { BlinkingCursor } from "@/components/ui/BlinkingCursor";
import { SiteNav } from "@/components/layout/SiteNav";
import { MobileCtaBar } from "@/components/layout/MobileCtaBar";
import { usePageMeta } from "@/hooks/usePageMeta";
import { getPageMeta } from "@/lib/pageMeta";

const Audit = () => {
  const { status, errorMessage, submit, reset } = useAuditLeadSubmission();
  usePageMeta(getPageMeta("/audit"));

  return (
    <main className="relative min-h-screen bg-background bg-grid bg-noise pb-24 md:pb-0">
      <SiteNav />
      <div className="relative z-10">
        {status !== "success" ? (
          <>
            <AuditHero />
            <section id="audit-form" className="py-16 md:py-24">
              <div className="container mx-auto px-6 max-w-3xl">
                <AuditForm onSubmit={submit} status={status} errorMessage={errorMessage} />
              </div>
            </section>
          </>
        ) : (
          <AuditSuccess onReset={reset} />
        )}

        {/* Footer hint */}
        <div className="container mx-auto px-6 max-w-3xl pb-12">
          <p className="font-mono text-xs text-muted-foreground text-center">
            <span className="text-primary/60">$</span> DREBUILDS Arkansas AI Automation
            <BlinkingCursor className="align-middle" />
          </p>
        </div>
      </div>
      <MobileCtaBar />
    </main>
  );
};

export default Audit;