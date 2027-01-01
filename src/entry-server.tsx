import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { App } from "./App";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { getPageMeta } from "./lib/pageMeta";

export function render(url: string) {
  const html = renderToString(
    <ErrorBoundary>
      <App Router={StaticRouter} routerProps={{ location: url }} />
    </ErrorBoundary>,
  );
  return {
    html,
    meta: getPageMeta(url.split("?")[0] || "/"),
  };
}

export { getAllPageMeta, getPageMeta, getPublicSitemapPaths } from "./lib/pageMeta";
