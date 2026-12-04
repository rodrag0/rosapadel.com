# Four-market preview verification

4 December 2026. Reviewed application snapshot `16609847bc03d768b388e1e0ddcc3c763bbd9963`, branch `codex/markets-preview-20261204`. Preview only. Production `main` remains `75f2e49648248c8c20d0ec1ec4e9e4fa507a94c4`. Later handoff/receipt-only changes do not change the application.

## Review Links

These four links use the same successful Vercel **Preview** deployment `8298797439`. Vercel sign-in is required; protection was not weakened.

- [Mexico / es-MX](https://rosapadel-kj3pgglae-rodrag0s-projects.vercel.app/es/mexico)
- [Germany / de-DE](https://rosapadel-kj3pgglae-rodrag0s-projects.vercel.app/de/deutschland)
- [Spain / es-ES](https://rosapadel-kj3pgglae-rodrag0s-projects.vercel.app/es/espana)
- [Argentina / es-AR](https://rosapadel-kj3pgglae-rodrag0s-projects.vercel.app/es/argentina)

Local review: `http://127.0.0.1:4212/for-clubs` while the development server is running.

## Sequence

| Stage | Commit | Result |
| --- | --- | --- |
| Mexico and shared template/flow | 45ec5b2 | Ready Preview, 83 tests, 4 built-browser viewport cases; posted before Germany implementation |
| Germany and enquiry refinements | 01ff445 | Ready Preview, 86 tests, 10 built-browser cases including two feature-to-demo journeys |
| Spain | 0f4c028 | Ready Preview, 12 focused tests, 15 built-browser cases |
| Argentina / all four markets | 9084635 | Ready Preview, 90 full tests, 20 built-browser cases |
| Focus-review hardening | 1660984 | Ready Preview; 90 tests and 20 browser cases rerun; 16 focus checks, minimum contrast 4.18:1 |

## Test Results

- 90 tests pass across 15 Vitest files. TypeScript passes. Targeted ESLint has zero errors and one pre-existing Fast Refresh export warning, reproduced against the unchanged production LanguageProvider source.
- Client, SSR and prerender build passes. SEO checks pass for 18 routes plus the 404 document. There are 13 candidate public sitemap URLs; the five existing showcase/editorial extras stay outside it.
- Four market deep links return 200 from the local built server; an unknown country path returns 404. Vercel configuration retains explicit rewrites and no catch-all that would mask 404s.
- Initial HTML has the page locale, original localized buying copy, one H1, distinct title/description, a self-referencing production canonical, WebPage/breadcrumb schema and reciprocal hreflang among all four equivalent market pages.
- Sixteen layout cases cover 1440, 820, 390 and 320 pixels in light/dark themes. Checks include image decoding, heading bounds, overflow, the direct enquiry anchor, native FAQ keyboard activation, internal links and locale switching.
- Four additional phone journeys follow country -> Vision -> localized demo confirmation, preserving country and locale through explicit URL context. The visitor can correct the requested country independently.
- Eight intercepted test enquiries are confirmed: four on country pages and four after visiting Vision. Each request has a submission ID, market, locale and source-page context. Confirmed-only events contain no contact fields. Rapid duplicate submission and failed/invalid processor-response retries are covered by unit tests; retries preserve their ID.
- Confirmation receives focus and is scrolled below the fixed navigation, verified by viewport assertions and fresh screenshots.
- Primary demo-link focus is exercised with Tab/Shift+Tab in all 16 layout cases. The visible 2px semantic ring has 4.79:1 contrast on light surfaces and 4.18:1 on dark surfaces; screenshots and computed-color receipts corroborate the fix.
- The retained Invicto video plays at 1280x720 for about 27 seconds. Native controls are available. The clip is recorded play from Mexico; the separate installation photograph shows the scoreboard. It is not labelled as a current livestream or proof of local installations elsewhere.
- A production-environment build of the markets preview branch is rejected by the preview-only guard. Main and the approved homepage source/styles are unchanged.

The built-browser test is `node scripts/check-markets.mjs`. It uses a controlled intercepted destination implementing the existing processor's confirmation contract. **No test mail reached the live inbox. External inbox deliverability is not verified.** Local receipt and captures: `C:/Users/Rodrigo/AppData/Local/Temp/rosa-market-preview-20261204/report-4.json` and adjacent PNGs. These are local built-artifact checks, not authenticated browser tests of the protected Vercel deployment. Browser-control services timed out; GitHub/Vercel deployment receipts establish Ready Preview status.

## Review

An independent Mexico review found two material issues: mobile confirmation had scrolled offscreen, and the product label split/re-typeset the ROSA mark. Both were fixed and independently scored resolved after fresh captures. A fresh four-market review found one additional low-contrast keyboard-focus issue; its correction was also scored resolved against the new captures and 16 contrast measurements. All recorded material findings are resolved at those review scopes. A nonblocking receipt-label caveat was corrected by keeping viewportWidth separate from outline thickness. No detector ran. Protected hosted UI was not inspected; this is not production or full accessibility certification.

## Changed Files

```text
docs/markets/MEASUREMENT.md
docs/markets/README.md
docs/markets/VERIFICATION.md
docs/markets/baseline-20261204.json
public/sitemap.xml
scripts/check-markets.mjs
scripts/prerender.mjs
src/App.tsx
src/components/rosa/ContactCTA.tsx
src/components/rosa/Footer.tsx
src/components/rosa/LanguageProvider.tsx
src/components/rosa/LanguageSwitcher.tsx
src/components/rosa/MarketContact.test.tsx
src/components/rosa/MarketLinks.tsx
src/components/rosa/Navbar.tsx
src/components/rosa/PageMetadata.tsx
src/entry-server.tsx
src/lib/enquiryEvents.ts
src/lib/markets.test.ts
src/lib/markets.ts
src/lib/seo.ts
src/lib/siteLinks.ts
src/main.tsx
src/markets.css
src/pages/ForClubs.tsx
src/pages/MarketLanding.tsx
vercel.json
```

## Open Facts And Next Gate

The [evidence matrix](README.md#evidence-matrix) names each buyer, query hypothesis, supporting intent, wording, proof and demo CTA. Local installation references outside Mexico and country-specific commercial terms remain unconfirmed. Rodrigo / the commercial team must approve price, currency/tax, delivery, installation and support for actual club proposals. MAIN owns technical-fit confirmation; no Cloud or court changes were made.

[Measurement](MEASUREMENT.md) records unknown 90-day Search Console/organic-enquiry baselines and the comparison of two complete 28-day periods after an approved launch. A local `search_referral` hint is not certified organic attribution and is not sent to an analytics collector. Read-only Search Console exports and an approved attribution/consent approach are still needed.

Rodrigo's approval remains the production gate. No main merge, domain/DNS change, Cloud deployment, grant/retention change, paid job or new monitoring automation was performed. The existing AI Padel structural watch is retained.
