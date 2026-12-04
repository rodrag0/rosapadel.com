import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server.js";
import { AppProviders, SiteRoutes } from "./App";
import { normalizePagePath } from "./lib/seo";
import { getMarketPage } from "./lib/markets";

export { getPageMetadata, getPageStructuredData, publicPagePaths, extraPagePaths, routeAliases, organizationData, siteOrigin } from "./lib/seo";
export { marketPages } from "./lib/markets";

// Pre-render the existing pages, not an independent SEO-only copy of the site.
export function render(url: string) {
  return renderToString(<AppProviders initialLanguage={getMarketPage(url)?.language}><StaticRouter location={normalizePagePath(url)}><SiteRoutes /></StaticRouter></AppProviders>);
}
