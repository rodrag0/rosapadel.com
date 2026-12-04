export type DemoConfirmation = {
  submissionId: string; market: string; locale: string; page: string;
  source: "search_referral" | "unknown";
};

export function enquirySource(referrer: string, pageUrl = "") {
  try {
    const query = new URL(pageUrl || "https://www.rosapadel.com").searchParams;
    if (["gclid", "gclsrc", "dclid", "wbraid", "gbraid", "msclkid"].some(key => query.has(key))) return "unknown" as const;
    if (query.has("utm_medium") && query.get("utm_medium") !== "organic") return "unknown" as const;
    const host = new URL(referrer).hostname;
    const searchHosts = new Set(["google.com", "www.google.com", "google.com.mx", "www.google.com.mx", "google.de", "www.google.de", "google.es", "www.google.es", "google.com.ar", "www.google.com.ar", "bing.com", "www.bing.com", "duckduckgo.com", "search.yahoo.com", "search.brave.com"]);
    return searchHosts.has(host) ? "search_referral" as const : "unknown" as const;
  } catch { return "unknown" as const; }
}

// In-page integration hook only: no cookies, storage or analytics network calls.
// An analytics consumer must apply its own approved consent policy.
export function confirmDemo(detail: DemoConfirmation) {
  window.dispatchEvent(new CustomEvent<DemoConfirmation>("rosa:demo-confirmed", { detail }));
}
