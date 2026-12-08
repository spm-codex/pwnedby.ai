# v1.7.0 assembly validation — December 8, 2026

## Scope

The baseline is the retained v1.6.0 static ZIP. The approved December 8 overview and transition proposal is the content specification. Assembly did not repeat the preceding research or conduct a new full technical audit of all sources. This package is prepared for the owner's manual upload; the live host has not been changed or verified.

## Content and package integrity

Passed against the baseline:

- 218 unique HTML IDs; every prior ID remains. All 443 HTML `href` and `src` references resolve when they refer to local files or internal fragments.
- All 35 evidence claims retain their normalized text. All 19 external timeline events retain their titles and order; the December 3 entry adds links to the transition comparison and enforcement milestone.
- All 85 source IDs, titles and canonical URLs agree between HTML and `sources.json`. Exactly 12 sources were added, numbered 74–85; the 73 prior sources retain their titles and canonical URLs.
- All seven prior release records are preserved as parsed JSON values in `updates.json`; the v1.7.0 entry is appended to the release history.
- `transitions.json` contains 8 core comparisons, 3 regional schedules and 8 operational milestones. Its anchors and source IDs resolve. Orphan citation labels were removed from plain-text descriptions. All milestone statuses remain announced and `completion_verified` remains false.
- All three JSON files parse. The JavaScript passes the Node syntax check.
- Bundled fonts, images, icons and license files remain unchanged. CSS and JavaScript are the only modified baseline assets.
- The release ZIP contains only `README.md`, `docs/` and `public/`. Preview copies, hosting helpers and the temporary responsive test page are excluded. ZIP integrity, local file references and required files were checked after packaging.

## Served-browser checks

The actual static files were served through the local preview and inspected in Chromium.

- Desktop: the opening, newcomer summary and transition comparison render correctly; the five-section navigation reaches its targets; there is no document-wide horizontal overflow.
- Narrow layouts: the page was rendered in 390px and 320px embedded browsing contexts. Their available content widths were 375px and 305px because desktop scrollbars occupy space. Both fit without document-wide horizontal overflow. The transition table renders as labeled cards, the navigation wraps, and the excerpt cards stack with visible attribution and context.
- A pre-existing long “Implementation considerations” label produced a small overflow at the narrowest width. The label now wraps; the repeated measurement passes.
- Scripts disabled: a sandboxed 320px browsing context retains all 35 claims and all 11 comparison rows, fits without horizontal overflow, and leaves script-dependent evidence controls hidden. The substantive content is present in HTML.
- Search for “Independent compilation” returns 1 of 35 claims. Applying the Unverified filter returns the expected empty state. Following the claim fragment clears the filter and search, restores all 35 claims, and opens the requested claim.
- A direct fragment link to Singapore opens its enclosing regional disclosure and reveals the row.

## Limits

The narrow-screen checks use real CSS media queries in embedded browsing contexts; they are not physical-device tests or a formal accessibility audit. The browser checks did not exercise printing, social-platform preview caches, the clipboard, or host-level error-page configuration. External source retrieval was performed for the approved proposal, not repeated for every link during assembly. Internal link integrity does not establish continuing external availability or technical correctness. Per-source access and verification limitations remain in the source index and maintenance notes.
