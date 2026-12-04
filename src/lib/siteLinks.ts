export const tournamentManagementHref = "/tournament-management";

export function getSectionHref(pathname: string, id: string) {
  return pathname === "/" || (getMarketPage(pathname) && ["contact", "how-it-works"].includes(id)) ? `#${id}` : `/#${id}`;
}

import { getMarketPage } from "./markets";

