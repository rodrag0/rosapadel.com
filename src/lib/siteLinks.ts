import { getEnquiryMarket, getMarketPage, withMarketContext } from "./markets";

export const tournamentManagementHref = "/tournament-management";

export function getSectionHref(pathname: string, id: string, search = "") {
  const market = getEnquiryMarket(pathname + search);
  if (pathname === "/" || (getMarketPage(pathname) && ["contact", "how-it-works"].includes(id))) return `#${id}`;
  if (market && id === "contact" && ["/products/vision", "/products/portable", "/for-clubs", "/tournament-management"].includes(pathname)) return "#contact";
  return withMarketContext(`/#${id}`, market);
}

