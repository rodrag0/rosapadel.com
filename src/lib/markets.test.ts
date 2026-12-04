import { describe, expect, it } from "vitest";
import { getEnquiryMarket, getMarketPage, marketPages, INVICTO_PREVIEW, withMarketContext } from "./markets";
import { getPageMetadata, getPageStructuredData, publicPagePaths, siteOrigin } from "./seo";
import { getSectionHref } from "./siteLinks";
import { enquirySource } from "./enquiryEvents";

describe("market routes", () => {
  it.each(marketPages)("has local metadata, proof and reciprocal variants for $code", market => {
    expect(getMarketPage(market.path + "/?source=test")).toBe(market);
    expect(publicPagePaths).toContain(market.path);
    const meta = getPageMetadata(market.path, "en");
    expect(meta).toMatchObject({ title: market.title, description: market.description, canonical: siteOrigin + market.path, language: market.locale });
    expect(meta.alternates).toEqual(marketPages.map(page => ({ locale: page.locale, href: siteOrigin + page.path })));
    expect(JSON.stringify(getPageStructuredData(market.path))).toContain(market.locale);
    expect(market.faqs).toHaveLength(4);
    expect(market.steps).toHaveLength(3);
    expect(getSectionHref(market.path, "contact")).toBe("#contact");
    expect(getSectionHref(market.path, "how-it-works")).toBe("#how-it-works");
    expect(INVICTO_PREVIEW).toContain("/invicto-20261025/");
  });
  it("keeps metadata and canonical absent on unknown routes", () => {
    expect(getMarketPage("/es/unknown-city")).toBeUndefined();
    expect(getPageMetadata("/es/unknown-city")).toMatchObject({ canonical: null, robots: "noindex, nofollow" });
  });
  it("carries explicit country context through feature links without storage", () => {
    const market = marketPages[0];
    const link = withMarketContext("/products/vision#analysis", market);
    expect(link).toBe("/products/vision?market=MX&locale=es-MX#analysis");
    expect(getEnquiryMarket(link)).toBe(market);
    expect(getEnquiryMarket("/products/vision?market=MX&locale=de-DE")).toBeUndefined();
    expect(getSectionHref("/products/vision", "contact", "?market=MX&locale=es-MX")).toBe("#contact");
    expect(withMarketContext("https://cloud.rosapadel.com/watch?grant=public", market)).toBe("https://cloud.rosapadel.com/watch?grant=public");
  });
  it("uses only coarse, verified search referrers", () => {
    expect(enquirySource("https://www.google.com/search?q=private")).toBe("search_referral");
    expect(enquirySource("https://www.google.com.mx/")).toBe("search_referral");
    expect(enquirySource("https://www.google.com/", "https://www.rosapadel.com/es/mexico?gclid=ad")).toBe("unknown");
    expect(enquirySource("https://www.google.com/", "https://www.rosapadel.com/es/mexico?utm_medium=cpc")).toBe("unknown");
    for (const ref of ["", "not a URL", "https://google.com.example.org", "https://www.rosapadel.com/"]) expect(enquirySource(ref)).toBe("unknown");
  });
});
