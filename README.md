# pwnedby.ai

A static, source-backed briefing on the December 2026 AI and cryptography disclosures. It distinguishes published research, official statements, attributed assessments, and claims that the reviewed evidence does not establish.

**Version 1.7.0 · Overview and transition plans: December 8, 2026 (Eastern).** This is an editorial snapshot, not a live threat feed. See [docs/CHANGELOG.md](docs/CHANGELOG.md) for the update record and [docs/MAINTENANCE.md](docs/MAINTENANCE.md) for editing guidance.

## What changed in this release

- Added a short **Start here** overview and three attributed excerpts directly below the hero. Edition history now follows the main briefing.
- Added a separate **Transition plans** section: eight core company and government comparisons, three expandable regional schedules, and eight upcoming operational milestones. Earlier commitments, current responses, scope, announcement dates and target windows remain distinct.
- Added twelve baseline and scope sources (74–85) against v1.6.0, bringing the index to **85 sources**. All 73 prior source IDs, 35 ledger claims, 19 external events and earlier release records are retained.
- Added `transitions.json`, mobile card layouts for the comparison tables, and links between related announcements and implementation milestones. The full content remains readable without JavaScript.
- Source 28 now records the observed December 5 UTC GTS update footer, preserving the earlier December 4 observation. This is metadata only; no exact publisher content diff is established.
- This package implements the approved overview and transition proposal using the preceding December 8 source review. It does not claim a fresh technical reassessment of every retained source. Publication remains a manual upload.

## Upload to pwnedby.ai

1. Extract the ZIP.
2. Copy **the contents of `public/`** into the web server's document root for `pwnedby.ai`. Put `index.html` directly at that root; do not upload `public/` as an extra URL directory.
3. Enable HTTPS for `https://pwnedby.ai/`. The site's canonical address, share button, social preview metadata, and sitemap already use this address.
4. If your host supports a custom error page, configure missing URLs to serve `/404.html` with HTTP status **404**. The included file does not configure the server automatically.
5. Upload the complete `public/` contents together, including `sources.json`, `updates.json`, `transitions.json`, and the assets. Refresh or invalidate host/CDN caches if the previous page, styles, or sharing image remain visible.

There is no build step, npm installation, application backend, database, or API key. The files can be served by an ordinary static web host. `README.md` and `docs/` are handover documentation and do not need to be uploaded.

## Preview before uploading

Open `public/index.html` for a quick local review, or serve `public/` with your preferred static HTTP server. The copy-link control always uses the intended public address, `https://pwnedby.ai/`.

## Included files

| Path in the ZIP | Purpose |
| --- | --- |
| `public/index.html` | Complete briefing, newcomer overview, transition comparisons, operational schedule, evidence ledger, external-events timeline, source history and citations. |
| `public/assets/styles.css` | Responsive layout, typography, and print styles. |
| `public/assets/site.js` | Search, evidence filters, sharing, reading progress, and print enhancements. |
| `public/assets/*.woff` | Locally bundled fonts. |
| `public/assets/FONT-LICENSE.txt` | License for the bundled fonts; retain it with the assets. |
| `public/assets/favicon.svg` | Browser icon. |
| `public/assets/social-card-current.png` | Current date-free social sharing image. Earlier image assets are retained for older links. |
| `public/sources.json` | Downloadable source index with review metadata, provenance, and source limitations. |
| `public/updates.json` | Downloadable editorial update history, source changes, and refutation/retraction record. |
| `public/transitions.json` | Downloadable transition comparisons, regional schedules, operational milestones and retained target history. |
| `public/robots.txt`, `public/sitemap.xml` | Crawler directives and canonical page location. |
| `public/404.html` | Optional custom missing-page response. |
| `docs/MAINTENANCE.md` | Editing guidance and source-access notes. |
| `docs/CHANGELOG.md` | Human-readable release and research-change history. |
| `docs/VALIDATION.md` | Checks actually performed on this package and their limits. |

## Reader interactions

Readers can filter or search the evidence ledger, expand claims and technical notes, follow numbered citations, and link directly to a claim or transition entry. Links into expandable regional or historical material reveal their enclosing disclosures. Transition tables become labeled organization cards on narrow screens. The page also includes reading progress, a copy-link button with a manual-copy fallback, and a print button that expands the briefing's details for printing.

The full briefing and source links are present in the HTML and remain readable with JavaScript disabled. Fonts, styles, scripts, and images are bundled locally. No external asset service, analytics, or tracking code is included. External research sources open only when a reader follows their links.

After uploading, check the home page, asset loading, source links, share button, print layout, and any host-level 404 configuration. Social platforms may retain an older preview until their cache refreshes.

## Validation and deployment checks

The comparison baseline is the retained **v1.6.0** archive. See [docs/VALIDATION.md](docs/VALIDATION.md) for the checks actually performed and their limits. The December 8 source review informed the approved proposal; assembly is not an additional full research audit.

After upload, verify the public home page, all three JSON downloads, asset loading, source links, and any host-level 404 configuration. The package requires no build step or new dependencies and does not configure or deploy the public host.
