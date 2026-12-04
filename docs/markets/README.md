# Four-market search preview

4 December 2026. Branch `codex/markets-preview-20261204`, based on approved production `75f2e49`. Preview only; no main merge, DNS, Cloud or court deployment. The November detail-page redesign remains a separate unmerged preview.

Current review links, test results, changed files and exact release limits: [verification handoff](VERIFICATION.md).

## Baseline And Research

The fresh public receipt in [baseline-20261204.json](baseline-20261204.json) confirms nine sitemap URLs and HTTP 404 for all four proposed country paths. Existing product, clubs, tournament and imprint routes return 200. Shared product pages currently use stored/browser EN/ES/DE preferences rather than language-specific URLs. The existing demo/referral processor is FormSubmit at the ROSA contact inbox; there is no configured analytics collector, non-essential tracking by default or prior confirmed-demo event in this repository.

AI Padel's [country directory](https://aispadel.com/countries/) routes to country/city pages; each reviewed country page connects local buying questions, five FAQs and feature links to a demo request on the common home contact section. Raw HTML has a self-canonical and no hreflang annotations in the captured response. Country pages state that local installation is not yet available as a reference. Their camera-led scoring and line-calling claims are competitor claims, not evidence for ROSA. ROSA's implementation is original and keeps player-entered scoring, player-requested replay and spectator viewing distinct. No city pages or competitor content/media were copied.

Benchmark pages: [Mexico](https://aispadel.com/es/mexico/), [Germany](https://aispadel.com/de/deutschland/), [Spain](https://aispadel.com/es/espana/), [Argentina](https://aispadel.com/es/argentina/). Localization implementation follows [Google's alternate-language guidance](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Evidence Matrix

All queries below are hypotheses until Search Console data is available. There are no volume, rank or conversion assertions.

| Market / buyer | Primary query / supporting intents | Local wording and buying question | Proof / demo CTA | Facts still needed |
| --- | --- | --- | --- | --- |
| Mexico / club operator | marcador para canchas de pádel; marcador LED, repetición en TV, transmisión de pádel | cancha, video; what equipment and connectivity are needed in my city? | Approved retained Invicto Pádel, Mexico recording; Solicitar una demo para mi club | Price, delivery, installation and support for the specific club: Rodrigo / commercial team; technical fit: MAIN |
| Germany / Club or Padelanlage operator | digitale Anzeigetafel für Padelplätze; Padel-Spielstand, Videoaufzeichnung, Replay | Spielstand, Padelanlage; what must be planned for screen, camera, power and network? | Explicitly attributed Mexico demonstration; Heilbronn provider address is not installation proof; Demo für meine Anlage anfragen | German installation reference, local fulfilment/support and final configuration: commercial owner to confirm |
| Spain / club or academy manager | marcador para pistas de pádel; repetición en pista, vídeo de partidos, streaming | pista, vídeo; how do players request replay on an enabled court? | Explicitly attributed Invicto, Mexico sample; Solicitar una demo para mi club | Spanish reference, installation/delivery/support terms: commercial owner to confirm |
| Argentina / club owner | marcador para canchas de pádel; marcador electrónico, video de partidos, equipamiento | cancha, video, Pedí una demo; what information is needed for an equipment proposal? | Explicitly attributed Mexico sample; Pedí una demo para tu club | Import/delivery, currency/tax, installation and support arrangements: commercial owner to confirm |

## Product And Media Boundaries

- Vision is the principal system, in pre-sale, with integrated analysis/coaching subject to eligible recordings, processing, calibration and player identification. Portable is the offline LED-scoring alternative, not a camera/video/event system.
- Players enter points through pads or authorized controls; no autonomous camera officiating is promised. Gesture replay availability depends on the installed court. Gesture-to-close is not promoted from its staged state.
- Public/shared spectator viewing gives no court-control rights. The live score overlay shows the latest court score, not a score synchronized to camera capture time. Livestream with VAR alone does not necessarily retain a full recording.
- The approved 27.04-second Invicto preview and poster are separately retained public assets, not the expired original full-match grant. The 4 December bounded public range checks both return 206. MAIN reconfirmed marketing approval and Mexico attribution. The clip shows recorded play; the separate installation photograph shows the scoreboard. Neither is presented as proof of a pad press, VAR gesture or a currently live broadcast.
- The Heilbronn address on [the imprint](https://www.rosapadel.com/imprint) establishes provider contact only. No German, Spanish or Argentine installation is invented. No public prices or universal shipping, installation or support promises are added.

## Implementation And Release

`src/lib/markets.ts` holds independently editable local buying cases. `MarketLanding.tsx` and `markets.css` share the existing approved Courtside world. `/for-clubs` links to the country pages. Language/market links use stable locale URLs; the generic English path stays available. A country route wins over a saved language preference and is rendered in its locale in the initial HTML.

The existing contact component defaults to a demo on country pages without advertising the referral reward in unconfirmed markets. It adds editable club country, city and optional court count, localized labels/validation/confirmation, a submission ID, locale and source-page metadata. Country feature links and shared navigation/footer carry explicit whitelisted `market`/`locale` URL parameters into the existing product enquiry form, without adding storage. It preserves the existing inbox, reply-to, privacy agreement and failure handling. A synchronous in-flight guard prevents duplicate concurrent requests; retries preserve their submission ID. Only a processor-confirmed success emits `rosa:demo-confirmed`; the event contains no name, email or free-text contact data. The confirmation receives focus and is scrolled below the fixed navigation.

No analytics service or non-essential cookie is added. `search_referral` is a coarse source hint, not proof of organic attribution; known ad click IDs/non-organic UTM media are excluded. Existing cross-page attribution is not invented. Measurement and access gaps are recorded in [MEASUREMENT.md](MEASUREMENT.md).

The build produces full localized HTML, self-canonicals, one H1, reciprocal alternates among implemented equivalent country pages and candidate sitemap entries. These become live only after a separately approved main release. The markets preview branch is blocked from a production-environment build. Existing comparison drafts remain noindex and outside the public sitemap.

Verification commands:

```text
npm test
node node_modules/typescript/bin/tsc --project tsconfig.app.json --noEmit
npm run build
npm run check:seo
node scripts/check-markets.mjs
```

The browser check uses an intercepted test destination implementing the processor confirmation contract. It does not send test mail to the live inbox and does not prove external inbox deliverability. It verifies successful/error UI, field context, metadata, 404 handling, keyboard controls, responsive layout, links and one event per confirmed request. Screenshots and non-contact test receipts remain local.

The existing AI Padel structural watch remains the owner of later competitor monitoring; no duplicate automation was created. After approved release, update its existing ROSA route baseline from 404 to 200 rather than treating a private preview as a launch.
