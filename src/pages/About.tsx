import { Link } from "react-router-dom";
import { PageShell } from "@/components/layout/PageShell";
import { usePageMeta } from "@/hooks/usePageMeta";

const About = () => {
  usePageMeta({
    title: "About Dre Brassfield | DREBUILDS",
    description:
      "Andre Brassfield is based in Fort Smith, Arkansas. He has about 10 years in sales, including work as a national director of sales, and is a co-founder of River Valley Insider.",
    canonical: "https://www.drebuilds.online/about",
    schema: {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Andre Brassfield",
      alternateName: "Dre",
      jobTitle: "AI automation consultant",
      url: "https://www.drebuilds.online/about",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Fort Smith",
        addressRegion: "AR",
        addressCountry: "US",
      },
    },
  });

  return (
    <PageShell>
      <main className="container mx-auto max-w-3xl px-4 py-12 md:px-6 md:py-16">
        <p className="section-label mb-4">// ABOUT_DRE</p>
        <h1 className="text-3xl font-bold md:text-5xl">Andre "Dre" Brassfield</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          Dre is based in Fort Smith, Arkansas. He sets up custom AI agents and integrations for local businesses, and he offers Grok Bot setup as an independent service.
        </p>
        <div className="mt-10 space-y-6 text-muted-foreground">
          <p>
            He has about 10 years in sales, including work as a national director of sales. That background shows up in the work: find the handoff that is costing time, make the next step obvious, and keep a person in the loop where judgment matters.
          </p>
          <p>
            Dre is a co-founder of{" "}
            <a href="https://rivervalleyinsider.com" className="text-primary hover:underline" target="_blank" rel="noreferrer">
              River Valley Insider
            </a>
            , a local newsletter covering Fort Smith, Greenwood, Van Buren, and nearby towns.
          </p>
        </div>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Sites he built</h2>
          <p className="mt-3 text-muted-foreground">
            These are public sites with planning tools a visitor can use before sharing contact information.
          </p>
          <div className="mt-6 grid gap-4">
            <a
              href="https://nwabarndobuilders.com"
              target="_blank"
              rel="noreferrer"
              className="border border-border bg-card p-6 hover:border-primary"
            >
              <h3 className="text-xl font-semibold">nwabarndobuilders.com</h3>
              <p className="mt-3 text-muted-foreground">
                A Northwest Arkansas barndominium planning site with a live cost calculator and related planning calculators. The calculator shows a planning range before any contact form.
              </p>
            </a>
            <a
              href="https://ozarksteel.co"
              target="_blank"
              rel="noreferrer"
              className="border border-border bg-card p-6 hover:border-primary"
            >
              <h3 className="text-xl font-semibold">ozarksteel.co</h3>
              <p className="mt-3 text-muted-foreground">
                A steel building planning site with a cost calculator and a short quiz that recommends a building type. Results show before contact information is requested.
              </p>
            </a>
          </div>
        </section>

        <div className="mt-12 flex flex-col gap-3 sm:flex-row">
          <Link to="/audit" className="bg-primary px-6 py-3 text-center font-semibold text-primary-foreground">
            Request a free audit
          </Link>
          <a href="tel:+14792210524" className="border border-border px-6 py-3 text-center font-semibold">
            Call 479-221-0524
          </a>
        </div>
      </main>
    </PageShell>
  );
};

export default About;
