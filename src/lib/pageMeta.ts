import { getAllPosts } from "@/lib/blog";
import { industryPages } from "@/data/industryPages";
import { locationPages, servicePages } from "@/data/seoPages";

export const SITE_HOST = "https://www.drebuilds.online";

export type PageMeta = {
  path: string;
  title: string;
  description: string;
  canonical: string;
  noindex?: boolean;
  schema?: Record<string, unknown> | Record<string, unknown>[];
};

const orgId = `${SITE_HOST}/#organization`;
const personId = `${SITE_HOST}/#person`;

export const organizationSchema = {
  "@type": "Organization",
  "@id": orgId,
  name: "DREBUILDS",
  url: `${SITE_HOST}/`,
  logo: `${SITE_HOST}/favicon.svg`,
  email: "andrebrassfield@gmail.com",
  telephone: "+1-479-221-0524",
  founder: { "@id": personId },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Fort Smith",
    addressRegion: "AR",
    addressCountry: "US",
  },
  areaServed: "Arkansas",
};

export const personSchema = {
  "@type": "Person",
  "@id": personId,
  name: "Andre Brassfield",
  alternateName: "Dre",
  jobTitle: "AI automation consultant",
  url: `${SITE_HOST}/about`,
  email: "andrebrassfield@gmail.com",
  telephone: "+1-479-221-0524",
  worksFor: { "@id": orgId },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Fort Smith",
    addressRegion: "AR",
    addressCountry: "US",
  },
};

export const serviceSchema = {
  "@type": "Service",
  "@id": `${SITE_HOST}/#service`,
  name: "Custom AI agents and integrations",
  serviceType: [
    "Custom AI agents",
    "AI integrations",
    "Grok Bot setup",
    "Monthly AI partnership",
  ],
  provider: { "@id": orgId },
  areaServed: "Arkansas",
  url: `${SITE_HOST}/`,
  description:
    "Custom AI agents, AI integrations, and Grok Bot setup for local businesses in Fort Smith and across Arkansas.",
};

const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [organizationSchema, personSchema, serviceSchema],
};

function canonicalFor(path: string) {
  return path === "/" ? `${SITE_HOST}/` : `${SITE_HOST}${path}`;
}

function page(
  path: string,
  title: string,
  description: string,
  extra: Partial<PageMeta> = {},
): PageMeta {
  return {
    path,
    title,
    description,
    canonical: canonicalFor(path),
    ...extra,
  };
}

const staticPages: PageMeta[] = [
  page(
    "/",
    "AI Automation for Arkansas Businesses | DREBUILDS",
    "Dre Brassfield sets up custom AI agents, AI integrations, and Grok Bot for local businesses in Fort Smith and across Arkansas. Start with a free audit or the workflow quiz.",
    { schema: homeSchema },
  ),
  page(
    "/audit",
    "Free Automation Audit | DREBUILDS",
    "Request a free automation audit from DREBUILDS. We map repetitive work, estimate impact, and recommend the first workflow worth automating.",
    {
      schema: {
        "@context": "https://schema.org",
        "@graph": [
          organizationSchema,
          {
            "@type": "Service",
            name: "Free automation audit",
            provider: { "@id": orgId },
            areaServed: "Arkansas",
            url: `${SITE_HOST}/audit`,
          },
        ],
      },
    },
  ),
  page(
    "/quiz",
    "Which workflow should you automate first? | DREBUILDS",
    "A short quiz for local business owners. See which workflow to automate first and a labeled estimate of staff time. No contact info required to view the result.",
    {
      schema: {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "Workflow first-step quiz",
        url: `${SITE_HOST}/quiz`,
        applicationCategory: "BusinessApplication",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
    },
  ),
  page(
    "/partnership",
    "Monthly AI partnership for local businesses | DREBUILDS",
    "Ongoing monthly help from Dre Brassfield after the first AI workflow is live. What happens each month, how it starts, and who it is for. Pricing is discussed directly.",
    {
      schema: {
        "@context": "https://schema.org",
        "@graph": [
          organizationSchema,
          {
            "@type": "Service",
            name: "Monthly AI integration partnership",
            provider: { "@id": orgId },
            areaServed: "Arkansas",
            description:
              "Ongoing monthly support for local businesses after an AI workflow is in place.",
            url: `${SITE_HOST}/partnership`,
          },
        ],
      },
    },
  ),
  page(
    "/about",
    "About Dre Brassfield | DREBUILDS",
    "Andre Brassfield is based in Fort Smith, Arkansas. He has about 10 years in sales, including work as a national director of sales, and is a co-founder of River Valley Insider.",
    {
      schema: {
        "@context": "https://schema.org",
        "@graph": [personSchema, organizationSchema],
      },
    },
  ),
  page(
    "/products",
    "Developer products | DREBUILDS",
    "Developer products from Dre Builds, including the Experience Buffer Dataset, Programmatic SEO Engine, and Cold Outreach Agent Framework.",
  ),
  page(
    "/blog",
    "Field notes | DREBUILDS",
    "Field notes from Dre Builds on automation and related technical topics.",
  ),
  page("/auth", "Login | DREBUILDS", "Admin login for DREBUILDS.", { noindex: true }),
  page("/admin", "Admin | DREBUILDS", "Admin dashboard for DREBUILDS.", { noindex: true }),
  page("/vault", "Vault | DREBUILDS", "Admin vault for DREBUILDS.", { noindex: true }),
];

function seoPageMeta(
  path: string,
  title: string,
  description: string,
  faq: { question: string; answer: string }[],
  serviceType: string,
  areaServed: string,
): PageMeta {
  return page(path, `${title} | DREBUILDS`, description, {
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        organizationSchema,
        {
          "@type": "Service",
          name: title,
          description,
          provider: { "@id": orgId },
          areaServed,
          serviceType,
          url: canonicalFor(path),
        },
        {
          "@type": "FAQPage",
          mainEntity: faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        },
      ],
    },
  });
}

export function getAllPageMeta(): PageMeta[] {
  const seo = [
    ...locationPages.map((item) =>
      seoPageMeta(
        `/arkansas/${item.slug}`,
        item.title,
        item.description,
        item.faq,
        "AI and workflow automation",
        `${item.name}, Arkansas`,
      ),
    ),
    ...servicePages.map((item) =>
      seoPageMeta(
        `/services/${item.slug}`,
        item.title,
        item.description,
        item.faq,
        item.name,
        "Arkansas",
      ),
    ),
    ...industryPages.map((item) =>
      seoPageMeta(
        `/industries/${item.slug}`,
        item.title,
        item.description,
        item.faq,
        item.name,
        "Arkansas",
      ),
    ),
  ];

  const posts = getAllPosts().map((post) =>
    page(
      `/blog/${post.meta.slug}`,
      `${post.meta.title} | DREBUILDS`,
      post.meta.description || `${post.meta.title}. Field notes from Dre Builds.`,
    ),
  );

  return [...staticPages, ...seo, ...posts];
}

export function getPageMeta(pathname: string): PageMeta {
  const path = pathname === "" ? "/" : pathname.replace(/\/$/, "") || "/";
  return (
    getAllPageMeta().find((item) => item.path === path) ?? {
      path,
      title: "Page not found | DREBUILDS",
      description: "That page does not exist on DREBUILDS.",
      canonical: `${SITE_HOST}${path === "/" ? "/" : path}`,
      noindex: true,
    }
  );
}

export function getPublicSitemapPaths(): string[] {
  return getAllPageMeta()
    .filter((item) => !item.noindex)
    .map((item) => item.path);
}
