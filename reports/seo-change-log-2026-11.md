# SEO and visibility change log

## 2026-11-29

- **Repository verification:** Replaced the pnpm workspace's unresolved install-script prompts with explicit decisions: block `msw`'s unnecessary install script, allow `sharp` for Next image optimization, and allow `unrs-resolver` for its native resolver. No application dependency versions or lockfile changed.
- **Analytics consent code quality:** Removed an unused type import and changed the Meta queue variable to `const`. Reworked consent settings checkboxes to derive their initial values from the consent snapshot instead of synchronously setting state in an effect. This preserves saved-consent behavior and removes the lint violation.
- **Launch verifier:** Updated three stale assertions to reflect the current website-service title, the verified Nov 29 service-page sitemap date, and the verified Nov 29 pricing-guide modified date. No website content or SEO metadata changed.
- **Verification:** `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm test:lead-tracking`, `pnpm build`, and local `pnpm verify:launch` passed. The lead test used mocked providers and sent no email or Analytics event.

## 2026-11-24

- **Website:** Corrected only two sitemap `lastmod` dates to match verified substantial content updates: website service page (Nov 21) and Google Business Profile optimization guide (Nov 7). No page copy, design, pricing, routes, canonical metadata, schema, tracking, or service configuration changed.
- **Google Search Console:** Inspected `/hu/weboldal-felujitas/`. The URL is discovered through the submitted sitemap and is live-test available/indexable, but currently reported as “Discovered – currently not indexed.” Sent one indexing request on 2026-11-24; this is a request, not confirmation of indexing.
- **GA4:** Confirmed `generate_lead` is configured as a key event. No event data was visible for the preceding 28 days. Did not send a test form submission; code inspection confirms the event is sent only after a successful form response when analytics consent is present.
- **Screaming Frog:** Completed a 64-URL crawl (26 HTML pages). Saved the title export as `screamingfrog-page-titles-2026-11-24.csv` and summarized findings and limitations in `seo-visibility-audit-2026-11-24.html`.
- **Vercel access check:** Confirmed the Production project is `tms-marketing-2`, its branch is `main`, and the deployed commit is `42686e319ac4683922550d9f8186d142be66e79a`. Bot Management shows general Bot Protection off, AI Bots allowed, no custom rules, and 7 verified OAI-SearchBot requests during the past day. The Firewall Audit Log showed no rule activity from Nov 17–24; that log is distinct from ordinary request traffic.
- **Verifier maintenance:** Updated one outdated launch-verifier assertion to match the already-published website service heading. No website content changed.
- **Image optimization:** Recompressed the two map-grid WebP source images at the same 1624 × 969 dimensions. `map-green.webp` decreased from 205.8 kB to 175.4 kB and `map-red.webp` from 213.3 kB to 177.6 kB; visual review showed no apparent degradation. The built site served 640 px mobile variants at 43.7 kB and 39.7 kB. A fresh crawler remains pending.
- **Internal-link follow-up:** Checked local production-build links from all 26 sitemap pages: 26 unique internal destinations, no redirects or broken destinations. The original Screaming Frog redirect warning still needs its source URL from a complete crawl export; no speculative link change was made.

## 2026-11-28

- **Internal links:** Search Console showed the buyer query `hogyan találhatok megbízható seo szakértőket hazai viszonylatban, akik kisvállalkozásoknak dolgoznak?` for `/hu/tudastar/legjobb-marketing-ugynokseg-kisvallalkozasoknak-magyarorszagon/` at average position 8.2, with 6 Hungary impressions and no clicks across the reporting period. Added one contextual link to this guide from `/hu/tudastar/google-terkep-rangsorolas/` and one from `/hu/tudastar/organikus-talalat-vagy-google-terkep/`. No titles, offers, prices, or other site copy changed.

## Open items (not silently treated as complete)

- Verify `generate_lead` in a safe staging/debug flow or after a genuine, consented enquiry. No production form test was sent.
- Recheck the redesign page after Google processes the indexing request.
- Export the source URL for Screaming Frog’s internal redirect before deciding whether any link should change.
- Complete the repeated six-assistant AI prompt baseline and source analysis; the available November 6 notes are partial.
- Compare competitor referring domains and review external business listings/reviews with verified sources.
- Complete mobile checks on every priority route and confirm actual served image sizes at 360/390 px.
- Own Google Business Profile and rank-grid checks do not apply to the Romanian online business as currently described. Do not create an ineligible profile.

- 2026-12-21: /hu/tudastar/google-cegprofil-letrehozasa/ – Added an answer and Google source for editing an existing profile, prompted by Search Console queries; updated the modification date. Recheck query impressions, clicks and position after several weeks.

- 2026-12-21: /hu/weboldal-felujitas/ – Clarified the main heading to name the renovation service, based on Hungarian Search Console impressions. Monitor page queries and enquiries after deployment.

- 2026-12-21: /weboldalprototipus/ – Fixed successful lead measurement so Google Analytics consent works independently of Meta consent. Existing consent checks still control each platform. Verify consent combinations and monitor lead reports.

## 2026-12-21 — Pricing search opportunity

- Search Console, Hungary, Web, Nov 22–Dec 19 vs Oct 25–Nov 21: 217 vs 297 impressions, 3 vs 6 clicks, CTR 1.4% vs 2.0%, average position 33.7 vs 29.2. Small volumes; no causal inference.
- /hu/tudastar/weboldal-keszites-arak-2026/: “weboldal készítés árak” had 12 impressions, 0 clicks, average position 38.9, versus 0 reported impressions in the previous period. Added the confirmed package prices to the introduction.
- /hu/weboldal-keszites-budapest/: Added a contextual link from the pricing section to the detailed pricing guide. Updated only these two sitemap modification dates.
- Verify with the same Hungary-filtered query and page reports in 4–6 weeks; track clicks and genuine enquiries separately. No production form test submitted.

## 2026-12-21 — Prototype enquiry path

- /hu/weboldal-keszites-budapest/: The free-prototype CTA now opens the dedicated prototype application. The pricing guide also offers a direct prototype application link.
- GA4, Nov 23–Dec 20: 14 Organic Search sessions, zero key events for that channel. This does not establish whether every genuine enquiry was captured. No production form submission or analytics test event sent.
- Verify the live links after deployment and compare organic key events with actual enquiries over the next 28 days.

## 2026-12-21 — Website-maker enquiry path

- Hungary, Nov 22–Dec 19: “weboldal készítő cégek” generated 3 impressions, 0 clicks, average position 10.3, on /hu/tudastar/legjobb-weboldalkeszito-magyarorszagon/. The sample is too small to establish a stable rank.
- Added a direct link to the existing free prototype application in the guide hero. Preserved the exact title and H1. Updated the guide modification date and sitemap.
- Recheck the page and related commercial queries in 28 days; assess clicks and genuine enquiries separately. No production test submitted.
## 2027-01-02 — Adviser or agency question

- Added a direct answer and service link to the marketing partner guide. Hungarian Search Console showed impressions for a question comparing an SEO adviser with an agency. Review page queries, clicks and enquiries after several weeks. The reporting sample is small.


## 2026-12-22 — Contextual links from existing guides

- Hungary Web Search, Nov 23–Dec 20 vs Oct 26–Nov 22: 209 vs 303 impressions, 3 vs 6 clicks, CTR 1.4% vs 2.0%, average position 34.4 vs 28.0.
- “google cégprofil” mapped to /hu/tudastar/google-cegprofil-letrehozasa/: 17 vs 40 impressions, 0 clicks, current average position 68.9 vs 25.0. Added links from the final section to the optimization guide and Top 3 service.
- “weboldal készítés árak” mapped to /hu/tudastar/weboldal-keszites-arak-2026/: 12 impressions, 0 clicks, position 38.9. Added a contextual link to the renovation service. “weboldal felújítás” had 6 impressions and position 90.5 on /hu/weboldal-felujitas/. Its existing page already covers scope and contact, so no copy change there.
- Updated modification dates for the two edited guides and added local launch checks. TypeScript, lint, mocked lead tracking, production build and local launch verification passed. No live form was submitted.
- Review before publishing. Compare the same country, search type and page/query filters after 28 days. Small samples do not establish stable ranks or causation. Track genuine enquiries separately.
