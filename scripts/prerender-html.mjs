import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const HOST = "https://www.drebuilds.online";

export function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function parseSeoPages(source) {
  const pages = [];
  const blocks = [
    { marker: "export const locationPages", prefix: "/arkansas/" },
    { marker: "export const servicePages", prefix: "/services/" },
  ];
  for (const { marker, prefix } of blocks) {
    const start = source.indexOf(marker);
    if (start < 0) throw new Error(`missing ${marker}`);
    const slice = source.slice(start, source.indexOf("];", start) + 2);
    const re =
      /slug:\s*"([^"]+)"[\s\S]*?title:\s*"([^"]+)"[\s\S]*?description:\s*"([^"]+)"[\s\S]*?intro:\s*"([^"]+)"/g;
    let match;
    while ((match = re.exec(slice))) {
      pages.push({
        path: `${prefix}${match[1]}`,
        title: match[2],
        description: match[3],
        intro: match[4],
      });
    }
  }
  return pages;
}

export function parseIndustryPages(source) {
  const pages = [];
  const start = source.indexOf("export const industryPages");
  if (start < 0) return pages;
  const slice = source.slice(start);
  const re =
    /slug:\s*"([^"]+)"[\s\S]*?title:\s*"([^"]+)"[\s\S]*?description:\s*"([^"]+)"[\s\S]*?intro:\s*"([^"]+)"/g;
  let match;
  while ((match = re.exec(slice))) {
    pages.push({
      path: `/industries/${match[1]}`,
      title: match[2],
      description: match[3],
      intro: match[4],
    });
  }
  return pages;
}

export function parseBlogPosts(blogDir, readFile, listFiles) {
  return listFiles(blogDir)
    .filter((name) => name.endsWith(".md"))
    .map((name) => {
      const raw = readFile(`${blogDir}/${name}`);
      const title = raw.match(/^title:\s*"([^"]+)"/m)?.[1] || name.replace(/\.md$/, "");
      const slug = name.replace(/\.md$/, "");
      return {
        path: `/blog/${slug}`,
        title: `${title} | DREBUILDS`,
        description: `${title}. Field notes from Dre Builds.`,
        intro: title,
        h1: title,
      };
    });
}

export function publicRoutes(seoPages, industryPages = [], blogPosts = []) {
  return [
    {
      path: "/",
      title: "AI Automation for Arkansas Businesses | DREBUILDS",
      description:
        "Dre Brassfield sets up custom AI agents, AI integrations, and Grok Bot for local businesses in Fort Smith and across Arkansas.",
      intro:
        "Dre sets up custom AI agents and integrations for local businesses in Fort Smith and across Arkansas.",
      h1: "Put AI to work for your business",
    },
    {
      path: "/audit",
      title: "Free Automation Audit | DREBUILDS",
      description:
        "Request a free automation audit from DREBUILDS. We map repetitive work, estimate impact, and recommend the first workflow worth automating.",
      intro:
        "Start with a free automation audit. DREBUILDS maps the handoffs slowing your Arkansas business down and recommends the first workflow worth automating.",
      h1: "Free Automation Audit",
    },
    {
      path: "/quiz",
      title: "Which workflow should you automate first? | DREBUILDS",
      description:
        "A short quiz for local business owners. See which workflow to automate first and a labeled estimate of staff time.",
      intro:
        "Answer six questions and see which workflow to automate first. Contact information is not required to view the result.",
      h1: "Which workflow should you automate first?",
    },
    {
      path: "/partnership",
      title: "Monthly AI partnership for local businesses | DREBUILDS",
      description:
        "Ongoing monthly help from Dre Brassfield after the first AI workflow is live. Pricing is discussed directly.",
      intro:
        "A monthly partnership for local businesses after the first workflow is live.",
      h1: "A monthly partnership after the first workflow is live",
    },
    {
      path: "/about",
      title: "About Dre Brassfield | DREBUILDS",
      description:
        "Andre Brassfield is based in Fort Smith, Arkansas. He has about 10 years in sales and is a co-founder of River Valley Insider.",
      intro:
        "Andre Brassfield is based in Fort Smith, Arkansas, and sets up AI agents and integrations for local businesses.",
      h1: "Andre Dre Brassfield",
    },
    {
      path: "/products",
      title: "Developer products | DREBUILDS",
      description:
        "Developer products from Dre Builds, including the Experience Buffer Dataset, Programmatic SEO Engine, and Cold Outreach Agent Framework.",
      intro:
        "Developer products for builders. Local business owners should start with the audit or the workflow quiz.",
      h1: "Developer products",
    },
    {
      path: "/blog",
      title: "Field notes | DREBUILDS",
      description: "Field notes from Dre Builds on automation and related technical topics.",
      intro: "Field notes from Dre Builds.",
      h1: "Blog",
    },
    {
      path: "/auth",
      title: "Login | DREBUILDS",
      description: "Admin login for DREBUILDS.",
      intro: "Admin login.",
      h1: "Login",
      noindex: true,
    },
    {
      path: "/admin",
      title: "Admin | DREBUILDS",
      description: "Admin dashboard for DREBUILDS.",
      intro: "Admin dashboard.",
      h1: "Admin",
      noindex: true,
    },
    {
      path: "/vault",
      title: "Vault | DREBUILDS",
      description: "Admin vault for DREBUILDS.",
      intro: "Admin vault.",
      h1: "Vault",
      noindex: true,
    },
    ...seoPages.map((page) => ({
      ...page,
      h1: page.title,
    })),
    ...industryPages.map((page) => ({
      ...page,
      h1: page.title,
    })),
    ...blogPosts,
  ];
}

export function applyRouteToHtml(html, route) {
  const title = escapeHtml(route.title);
  const description = escapeHtml(route.description);
  const canonical = `${HOST}${route.path === "/" ? "/" : route.path}`;
  const h1 = escapeHtml(route.h1 || route.title);
  const intro = escapeHtml(route.intro);
  let next = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`);
  if (route.noindex) {
    next = next.replace(
      "<head>",
      '<head>\n    <meta name="robots" content="noindex, nofollow" />',
    );
  }
  next = next.replace(
    /(<link rel="canonical" href=")[^"]*(")/i,
    `$1${canonical}$2`,
  );
  next = next.replace(
    /(<meta property="og:title" content=")[^"]*(")/i,
    `$1${title}$2`,
  );
  next = next.replace(
    /(<meta property="og:description" content=")[^"]*(")/i,
    `$1${description}$2`,
  );
  next = next.replace(
    /(<meta property="og:url" content=")[^"]*(")/i,
    `$1${canonical}$2`,
  );
  next = next.replace(
    /(<meta name="twitter:title" content=")[^"]*(")/i,
    `$1${title}$2`,
  );
  next = next.replace(
    /(<meta name="twitter:description" content=")[^"]*(")/i,
    `$1${description}$2`,
  );
  next = next.replace(
    /(<meta name="description" content=")[^"]*(")/i,
    `$1${description}$2`,
  );
  const ssr = `<div id="root"><main><h1>${h1}</h1><p>${intro}</p></main></div>`;
  next = next.replace(/<div id="root"><\/div>/i, ssr);
  return next;
}

export function notFoundHtml(html) {
  return applyRouteToHtml(html, {
    path: "/404",
    title: "Page not found | DREBUILDS",
    description: "That page does not exist on DREBUILDS.",
    intro: "The page you requested is not a public DREBUILDS route.",
    h1: "404",
  }).replace(
    "<head>",
    '<head>\n    <meta name="robots" content="noindex, nofollow" />',
  );
}

export function writePrerenderedRoutes({
  distDir,
  seoSource,
  industrySource = "",
  blogPosts = [],
  indexHtml,
}) {
  const routes = publicRoutes(
    parseSeoPages(seoSource),
    industrySource ? parseIndustryPages(industrySource) : [],
    blogPosts,
  );
  const written = [];
  for (const route of routes) {
    const html = applyRouteToHtml(indexHtml, route);
    const outFile =
      route.path === "/"
        ? path.join(distDir, "index.html")
        : path.join(distDir, route.path.replace(/^\//, ""), "index.html");
    mkdirSync(path.dirname(outFile), { recursive: true });
    writeFileSync(outFile, html);
    written.push(route.path);
  }
  writeFileSync(path.join(distDir, "404.html"), notFoundHtml(indexHtml));
  return written;
}

function isMain() {
  const entry = process.argv[1] ? path.resolve(process.argv[1]) : "";
  return entry.endsWith(`${path.sep}prerender-html.mjs`);
}

if (isMain()) {
  const root = process.cwd();
  const distDir = path.join(root, "dist");
  const indexHtml = readFileSync(path.join(distDir, "index.html"), "utf8");
  const seoSource = readFileSync(path.join(root, "src/data/seoPages.ts"), "utf8");
  const industrySource = readFileSync(path.join(root, "src/data/industryPages.ts"), "utf8");
  const blogDir = path.join(root, "src/content/blog");
  const blogPosts = parseBlogPosts(
    blogDir,
    (file) => readFileSync(file, "utf8"),
    (dir) => readdirSync(dir),
  );
  const written = writePrerenderedRoutes({
    distDir,
    seoSource,
    industrySource,
    blogPosts,
    indexHtml,
  });
  console.log(`prerendered ${written.length} routes`);
}
