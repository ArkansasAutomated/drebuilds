import { PageShell } from "@/components/layout/PageShell";
import { StorefrontSection } from "@/components/sections/StorefrontSection";
import { usePageMeta } from "@/hooks/usePageMeta";

const Products = () => {
  usePageMeta({
    title: "Developer products | DREBUILDS",
    description:
      "Developer products from Dre Builds, including the Experience Buffer Dataset, Programmatic SEO Engine, and Cold Outreach Agent Framework.",
    canonical: "https://www.drebuilds.online/products",
  });

  return (
    <PageShell>
      <main>
        <header className="border-b border-border py-16">
          <div className="container mx-auto max-w-4xl px-4 md:px-6">
            <p className="section-label mb-4">// DEVELOPER_PRODUCTS</p>
            <h1 className="text-4xl font-bold">Developer products</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              These products are for builders and operators who want packaged tools. Local business owners looking for setup help should start with the audit or the workflow quiz.
            </p>
          </div>
        </header>
        <StorefrontSection />
      </main>
    </PageShell>
  );
};

export default Products;
