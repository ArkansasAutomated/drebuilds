import { Link } from "react-router-dom";
import { PageShell } from "@/components/layout/PageShell";
import { usePageMeta } from "@/hooks/usePageMeta";

const monthlyWork = [
  "Watch the live workflow for failed runs, missed alerts, and steps people are skipping.",
  "Fix breaks when a form, inbox, calendar, or connected tool changes.",
  "Tighten the first workflow after the team has used it for a few weeks.",
  "Map the next workflow only when the current one is stable.",
  "Keep a short monthly note of what changed, what broke, and what is worth doing next.",
];

const Partnership = () => {
  usePageMeta({
    title: "Monthly AI partnership for local businesses | DREBUILDS",
    description:
      "Ongoing monthly help from Dre Brassfield after the first AI workflow is live. What happens each month, how it starts, and who it is for. Pricing is discussed directly.",
    canonical: "https://www.drebuilds.online/partnership",
    schema: {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Monthly AI integration partnership",
      provider: { "@type": "ProfessionalService", name: "DREBUILDS" },
      areaServed: "Arkansas",
      description:
        "Ongoing monthly support for local businesses after an AI workflow is in place.",
    },
  });

  return (
    <PageShell>
      <main className="container mx-auto max-w-3xl px-4 py-12 md:px-6 md:py-16">
        <p className="section-label mb-4">// MONTHLY_PARTNERSHIP</p>
        <h1 className="text-3xl font-bold md:text-5xl">A monthly partnership after the first workflow is live</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          Most local businesses do not need a one-time demo. They need someone who keeps the system working as the phones, forms, and staff routines change. That is the monthly partnership.
        </p>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Who it is for</h2>
          <ul className="mt-4 space-y-3 text-muted-foreground">
            <li>Owners who already have one workflow worth keeping, such as lead reply, scheduling, or intake.</li>
            <li>Teams that want a person to call when a connection breaks, without hiring an in-house automation role.</li>
            <li>Shops and offices that would rather improve one process each month than start a large software project.</li>
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold">How it starts</h2>
          <ol className="mt-4 space-y-4 text-muted-foreground">
            <li>1. Start with the free audit or the workflow quiz so the first process is clear.</li>
            <li>2. Build that first workflow and put it in daily use.</li>
            <li>3. If it is useful, move to a monthly partnership. Scope and price are discussed directly. Nothing is listed here as a public rate.</li>
          </ol>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold">What Dre does each month</h2>
          <ul className="mt-4 space-y-3 text-muted-foreground">
            {monthlyWork.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="mt-12 border border-border bg-card p-6">
          <h2 className="text-xl font-semibold">What this is not</h2>
          <p className="mt-3 text-muted-foreground">
            It is not an unlimited build queue, a promise of a set number of hours saved, or a replacement for the people who run the business. New work is chosen after the current workflow is stable.
          </p>
        </section>

        <div className="mt-12 flex flex-col gap-3 sm:flex-row">
          <Link to="/audit" className="bg-primary px-6 py-3 text-center font-semibold text-primary-foreground">
            Start with the free audit
          </Link>
          <Link to="/quiz" className="border border-border px-6 py-3 text-center font-semibold">
            Take the workflow quiz
          </Link>
        </div>
      </main>
    </PageShell>
  );
};

export default Partnership;
