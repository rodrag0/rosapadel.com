# Country-page measurement

Status: preview, not launched. No ranking or enquiry uplift is measured.

## Baseline

Requested reference window: 5 September through 3 December 2026, the 90 complete calendar days before the 4 December review. Use Search Console's report dates and account for reporting lag when exporting.

| Country | Proposed page | Impressions | Clicks | Queries | Confirmed organic demo enquiries |
| --- | --- | --- | --- | --- | --- |
| Mexico | /es/mexico | Unknown | Unknown | Unknown | Unknown |
| Germany | /de/deutschland | Unknown | Unknown | Unknown | Unknown |
| Spain | /es/espana | Unknown | Unknown | Unknown | Unknown |
| Argentina | /es/argentina | Unknown | Unknown | Unknown | Unknown |

The proposed pages return 404 on the baseline date, but that does not establish zero site-wide country demand. Country/query Search Console data and aggregate lead data are not connected in this chat. Rodrigo offered access; browser control timed out twice, and an export was requested. Keep unavailable metrics unknown, not zero. Keyword ideas in the evidence matrix are hypotheses.

## After Launch

Set T0 to the first full Search Console reporting day after an approved production release. Period A is T0 through T0+27 inclusive; Period B is T0+28 through T0+55 inclusive. Compare only after both full periods are available. No launch date is assumed and no monitoring job is created for this one-time rollout.

For each market export impressions, clicks, queries and page/country filters for both periods. Also retain country totals across the existing product pages, since traffic may move between URLs. Keep the two scopes separate. Record absolute change; report percentage change only when the earlier nonzero denominator is meaningful. Search Console clicks are not a substitute for sessions.

A completed demo enquiry is a processor-confirmed `requestType=demo` submission, deduplicated by `submissionId`, not a button click or validation attempt. Report requested market and originating page separately when a visitor corrects the club country. Do not mix referrals or investor enquiries into the demo count. Real inbox delivery/qualification is a separate commercial check.

The browser exposes one `rosa:demo-confirmed` integration event per confirmed submission. It is not sent to an analytics server, and no existing consent is extended into marketing-tracking consent. Before central analytics collection, the website owner must approve a collector and any required consent-policy change. Never send names, email, phone, club/city free text or full referrer/query strings to analytics. The email processor retains the consented enquiry context; `search_referral` is a coarse hint, not verified organic medium. Search Console plus an approved organic-attribution source is needed for the requested organic enquiry metric.

## Open Owners

- Rodrigo / website owner: read-only Search Console access or country/query exports and the approved analytics/consent approach.
- Commercial team, owner to confirm: aggregate deduplicated confirmed enquiries and later qualification by requested market; a safe external test inbox if end-to-end email-delivery testing is required.
- Website chat: route, metadata and local event implementation; attach preview/test receipts and production date only when actually released.
