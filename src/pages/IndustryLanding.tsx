import { Link, Navigate, useParams } from "react-router-dom";
import { PageShell } from "@/components/layout/PageShell";
import { industryPages } from "@/data/industryPages";
import { usePageMeta } from "@/hooks/usePageMeta";

const IndustryLanding = () => {
  const { slug } = useParams();
  const page = industryPages.find((item) => item.slug === slug);

  if (!page) return <Navigate to="/404" replace />;
  return <IndustryContent page={page} />;
};

function IndustryContent({ page }: { page: (typeof industryPages)[number] }) {
  const canonical = `https://www.drebuilds.online/industries/${page.slug}`;

  usePageMeta({
    title: `${page.title} | DREBUILDS`,
    description: page.description,
    canonical,
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: page.title,
        url: canonical,
        description: page.description,
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: page.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  });

  return (
    <PageShell>
      <main>
        <header className="border-b border-border py-16 md:py-24">
          <div className="container mx-auto max-w-4xl px-4 md:px-6">
            <p className="font-mono text-sm text-primary">{page.eyebrow}</p>
            <h1 className="mt-4 text-4xl font-bold md:text-5xl">{page.title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{page.intro}</p>
            <p className="mt-4 text-sm text-muted-foreground">
              The workflows on this page are examples. They are not reports of client results.
            </p>
            {page.caution && (
              <p className="mt-6 border border-primary/30 bg-primary/10 p-4 text-sm leading-relaxed">
                {page.caution}
              </p>
            )}
          </div>
        </header>

        <section className="py-16">
          <div className="container mx-auto max-w-4xl px-4 md:px-6">
            <h2 className="text-3xl font-bold">Example workflows</h2>
            <div className="mt-8 grid gap-4">
              {page.examples.map((example) => (
                <article key={example.title} className="border border-border bg-card p-6">
                  <h3 className="text-xl font-semibold">{example.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{example.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-card/30 py-16">
          <div className="container mx-auto max-w-4xl px-4 md:px-6">
            <h2 className="text-2xl font-semibold">What not to start with</h2>
            <ul className="mt-4 space-y-3 text-muted-foreground">
              {page.notAFit.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto max-w-4xl px-4 md:px-6">
            <h2 className="text-2xl font-semibold">Questions</h2>
            <div className="mt-6 divide-y divide-border border-y border-border">
              {page.faq.map((item) => (
                <article key={item.question} className="py-5">
                  <h3 className="font-semibold">{item.question}</h3>
                  <p className="mt-2 text-muted-foreground">{item.answer}</p>
                </article>
              ))}
            </div>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link to="/quiz" className="bg-primary px-6 py-3 text-center font-semibold text-primary-foreground">
                Take the workflow quiz
              </Link>
              <Link to="/audit" className="border border-border px-6 py-3 text-center font-semibold">
                Request a free audit
              </Link>
            </div>
          </div>
        </section>
      </main>
    </PageShell>
  );
}

export default IndustryLanding;
