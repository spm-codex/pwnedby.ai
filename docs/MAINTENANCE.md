# Maintaining pwnedby.ai

## Scope and file locations

This is a manually maintained research snapshot, initially reviewed on **December 3, 2026** and updated to **version 1.7.0 on December 8, 2026 (Eastern)**. This edition implements the approved newcomer overview and transition tracker. It does not poll sources, ingest news, or update its conclusions automatically. The separate research task proposes updates; publication remains a manual upload. The approved monitoring schedule is twice daily at 9 a.m. and 5 p.m. America/New_York, with notifications only for material developments and proposed website changes. A scheduled research run does not publish the site.

Paths below refer to the ZIP's `public/` directory, which is also the authoritative source for this release. A local preview may use a temporary `dist/` copy; synchronize that copy after edits and package `public/`. Editing the static files is sufficient; there is no compilation or build pipeline.

## Content and evidence

Edit the briefing directly in `index.html`. The overview, transition comparisons, operational schedule, evidence ledger, external-events timeline, citations, source list and visible change record are HTML. `sources.json`, `updates.json` and `transitions.json` are separate downloadable records: changing them does **not** update the page, and changing the page does not update the JSON files. Keep the visible content and all three data files consistent.

Keep these editorial distinctions visible:

- **On record:** an attributable publication or statement. A source's published claim is not automatically an independently established mathematical fact.
- **Assessment:** an interpretation, with its author or the site's own role identified.
- **Unverified:** the reviewed evidence does not establish the claim. This does not prove that the claim is false.

The [December 3 NCSC briefing, reported by The Record](https://therecord.media/uk-cryptography-cyber-encryption), distinguishes the discovery behind the government warning from Anthropic's published lattice work. Preserve that attribution: the public technical method and costs of the private discovery remain unavailable. An impractical attack in the published research does not settle the capabilities behind the private disclosures. Likewise, an official acknowledgement does not supply a reproducible attack or its cost.

Mozilla's classical-cryptanalysis characterization must remain attributed to Mozilla, which says the nature of the discoveries has not been disclosed to it. Its state-actor scenario is a working assumption. Algorithm-specific policy changes are evidence of concern and operational consequences; they do not independently verify an attack. Do not extend P-256-specific announcements into a claim about every similarly sized elliptic curve.

Preserve qualifications such as “in the public sources reviewed.” Treat the `2^1000` figure as CIRG's estimate of quantum operations for the disclosed attack, not a qubit count, a lower bound on all possible attacks, or a security-level measurement. Keep formal-proof claims limited to their documented statements and verification scope. Public theoretical attack algorithms exist; the unresolved issue is a practical method identified and independently validated as the capability behind the private warning.

## Editorial selection rules

The direct laboratory attribution [39] underpins the central discovery assessment. Preserve its evidentiary status: a laboratory statement is stronger attribution than inference from policy, while independent technical validation remains a separate question. Include contrary assessments when they materially dispute that proposition or a clearly identified narrower claim. Do not count complaints about secrecy, reporting quality, or insufficient public disclosure as contradictory evidence.

A statement limiting immediate danger or excluding a particular algorithm can constrain scope without opposing the central assessment. Apply this distinction to the Financial Times reporting [22]. Joyce's alternative emphasis [21] remains attributable disagreement about the threat's character; it does not establish that no relevant discovery occurred. Preserve substantive disconfirming evidence when it appears, and state the exact proposition it challenges.

Omit speculative attack-cost scenarios until their provenance, assumptions, and applicability can be assessed. This rule leaves documented research estimates, including CIRG's analysis [3] and the specified-method analysis [41], in scope. Do not replace an unsupported numerical scenario with an equally unsupported qualitative cost conclusion.

Separate an on-record report of an allegation from verification of its underlying mathematics or practical consequences. Keep migration targets distinct from completed changes, and do not treat several responses to a shared warning as independent technical reproductions. A denial of a specific alleged result does not resolve every narrower cryptanalytic possibility. Preserve the scope of the P = BQP denial [34]–[36]; it is not a technical refutation of the central discovery assessment.

## Historical comparisons, provenance, and measurements

Historical policy establishes an agency's published requirements at that time. Preserve its system and classification scope; an algorithm's removal from one suite does not establish a universal ban. A later similar choice does not show that the same attack, weakness, or knowledge existed earlier. Keep proposals in contemporary expert commentary labelled as hypotheses unless later evidence resolves them.

The curve-seed work [52]–[53] concerns public domain parameters. Do not describe those seeds as users' secret keys or signing nonces, and do not translate recoverable parameter-generation state into recoverable private keys. Distinguish a reproduced value from discovery timing, historical intent, complete parameter provenance, or a proof of cryptographic security.

For certificate measurements [54], preserve the population, reporting interval, denominator, and chain/key scope. A fraction of issued certificates is not automatically the same fraction of sites, traffic, users, or deployed keys. Keep initial publication, later update metadata, and verified content changes separate.

Audit social posts and quoted posts independently. Cite original documents for supported statements and identify the precise proposition contradicted by counterevidence. An analyst repeating an announcement is not another independent witness to the underlying attack. For new reporting, preserve attribution and distinguish private briefings from publicly reproduced technical evidence.

## Story timeline and site history

The story timeline contains only relevant external events: research publications, attributable disclosures, substantive guidance changes, development milestones, and verified deployment events. Keep site launches, editorial releases, source audits, source-count changes, and our review dates in the visible change history, `updates.json`, and `docs/CHANGELOG.md`.

Use the date of the external event, not the date we added its source. Distinguish a research paper's receipt and approval dates, a code change's author and portable-import dates, and a pull request's merge date. An undated addendum must not inherit the original article's date without evidence. A source revision timestamp with no verified substantive change belongs in source metadata, not the story timeline. Future targets must be explicitly labelled as planned and must not read as completed events.

Removing a site-update row from the story timeline does not remove its release history. Preserve prior versions and stable source IDs. Describe a consolidated package against the last approved deliverable; do not invent intervening releases from research proposals.

## Transition tracker and milestone history

The **external-events timeline** records when a publication, disclosure or other external event occurred. The **transition tracker** records what an organization plans to change, for which systems, and by when. Link related entries without turning an announced future target into a completed external event.

Maintain the following fields separately in HTML and `transitions.json`:

- **Announcement or source date:** when the commitment or guidance was published. If a date is a last-reviewed or update-footer observation, label that meaning explicitly.
- **Target window:** preserve the source's precision, including first-half, quarter-end, year-end and exact-date language. Do not assign an exact date where the source supplies only a window.
- **Review date:** when the public evidence was checked. A new page edition is not a fresh source review by itself.
- **Milestone kind and scope:** distinguish capability support, testing availability, enablement by default, policy enforcement, organization-wide migration and retirement of legacy alternatives. Keep the covered systems, national jurisdictions and customer responsibilities visible.
- **Completion status:** an announced target remains announced until a later dated source supports completion. The passage of its target date alone does not set `completion_verified` to true. Record delays, partial completion and scope changes explicitly.

Keep the latest relevant pre-disclosure commitment as the immediate baseline. Preserve older targets and their announcement dates in history instead of overwriting them. Microsoft's 2033-to-2029 change predates the December disclosures; Google's 2029 target also predates them. Do not attribute a timeline revision to the disclosures unless the issuer makes that connection.

Use the status labels precisely: **earlier target published**, **revision announced; dates pending**, **action accelerated**, **schedule reaffirmed**, and **no revised date located**. The last label describes the reviewed public record, not undisclosed internal plans. Unknown endpoints remain **Not announced**. Agency guidance for covered systems and companies' promises about their own systems belong in separate groups.

The initial v1.7.0 tracker contains eight core comparisons, three regional schedules and eight operational milestones. Its `source_ids` refer to the stable source index. Keep JSON anchors aligned with HTML IDs, preserve existing deep links, and add a new dated history record when a commitment changes. `transitions.json` is a downloadable snapshot; the browser does not load or render it dynamically.

## Source changes, disputes, and refutations

Track the following separately in the visible update record, `sources.json`, and `updates.json`:

- **New to this briefing:** a newly indexed source, even if it was published earlier. Retain its original publication date rather than presenting the addition date as an event date.
- **Publisher revision:** an identifiable source revision. Record the revision date and the actual change only when verified. A version-history entry alone does not establish what changed.
- **Reassessed:** a source's contribution to the site's assessment changed. This is not a claim that its publisher edited the source.
- **Superseded site statement:** newer evidence resolves or replaces an earlier site formulation. Preserve the old formulation and the reason for replacement in the change history.
- **Disputed:** attributable sources disagree. Identify each side and what the public evidence cannot resolve.
- **Refuted:** a particular claim has been shown false by identified evidence. Name the precise claim, the refuting evidence, and the scope; do not label an entire source refuted because one claim failed.
- **Retracted:** a publisher or author has withdrawn a source or result. Record the withdrawal notice and date separately from technical refutation.

No technical research refutation or publisher retraction was established in the December 4–6 reviews. The December 5 edition separately records an attributed denial. The December 6 evening edition records a specific Google-silence claim contradicted by public statements [08], [17]; keep this claim-level correction distinct from a wholesale source refutation. Empty technical-refutation and retraction records mean none was identified in that review, not that every included claim was verified. An unverified practical-break claim, a contrary expert assessment, or an absence of a public demonstration is not itself a refutation.

Avoid numerical confidence displays without a defensible calibration. The earlier research alert's percentage-width bars were not part of the original website and are not carried into this release.

## Updating a snapshot

1. Read the relevant original sources and record what changed. Distinguish an announcement date, a private disclosure date, and the date you reviewed the evidence.
2. Update affected prose, evidence categories, timeline entries, and source notes in `index.html`. Keep `source-01`-style IDs and citation links consistent; preserve existing IDs when possible so shared links continue to work.
3. Make matching updates in `sources.json`, including `evidence_reviewed`, source titles, URLs, provenance, limitations, notes, and the version value. Preserve stable IDs; this release uses `source-01` through `source-85`. Keep transition changes synchronized in `transitions.json`. Source change labels refer to the current release; historical release entries retain their original meaning. Append an entry to `updates.json` and `docs/CHANGELOG.md` describing new sources, revised publications, changed site interpretations, retained findings, and any refuted or retracted claims. All three JSON files must remain valid.
4. Update visible review dates, edition labels, and their `<time datetime>` values in `index.html`. Use America/New_York for user-facing edition times; distinguish morning, afternoon, and evening editions on the same date. Check the footer, social-image alternative text, description, and other metadata for dated or superseded wording. Do not advance the evidence-review date for a styling-only change.
5. Update `sitemap.xml`'s `lastmod` to reflect a substantive page update. Keep historical event dates in the timeline unchanged unless correcting an error, and apply the external-event-only selection rule above.
6. Keep the date-free social image referenced by the Open Graph/Twitter metadata consistent with the headline and assessment (currently `assets/social-card-current.png`). Verify its dimensions and alternative text when changing it. A review-date-only change need not replace a date-free image; still update dated HTML metadata. The image is a separate static asset and is not generated from the HTML. Retain earlier image assets for older links.
7. Preview the changed page and publish the updated files together. Refresh or invalidate host caches if older content or assets remain visible.

## Interactions and layout

`assets/styles.css` controls appearance and print presentation. `assets/site.js` progressively adds search, filtering, sharing, navigation state, and printing behavior. There are no application data requests.

Evidence entries use `<details class="claim">`, stable IDs, and a `data-kind` value of `record`, `assessment`, or `unverified`. The script searches each claim's text and applies these categories. Preserve these hooks when editing entries. New categories require corresponding changes to the controls and script.

Keep the substantive briefing in HTML so it remains available without JavaScript. Preserve descriptive headings, citation labels, keyboard-operable controls, and the bundled font license when changing the presentation.

The newcomer overview belongs immediately below the hero, with the short quotations attributed by issuer, date and subject. Keep editorial explanations outside quotation marks. Put edition accounting after the main briefing, so it does not interrupt the introduction.

Comparison tables use semantic table elements and explicit roles. At widths of 760 pixels or less, CSS renders each row as a labeled card; keep the `data-label` attributes on data cells and preserve table headers for assistive technologies. Transition status labels must remain textual, not color-only. The existing hash handler reveals enclosing `<details>` elements for links into regional or historical entries.

## Domain, metadata, and hosting

The intended public address is **https://pwnedby.ai/** at the domain root. If it changes, update all of the following:

- Canonical, Open Graph, and social-image URLs in `index.html`.
- The share-dialog value in `index.html` and `publicUrl` in `assets/site.js`.
- The `site` field in `sources.json`.
- The site address in `updates.json` where present.
- The page URL in `sitemap.xml` and sitemap URL in `robots.txt`.
- Root-relative home and asset links in `404.html` if moving to a subdirectory.

Use HTTPS. The copy-link enhancement uses the browser clipboard when available and otherwise presents the address for manual copying. A custom `/404.html` response and its HTTP status are host configuration, not application behavior.

After substantive edits, check desktop and narrow layouts, keyboard access, search and category filters, claim deep links, citations, sharing, and printing. Check that the JSON downloads and that assets resolve from the deployed domain. These are maintenance checks to perform, not a claim that every future deployment is verified.

## Source-access and verification notes

- **Source [11], Matthew Prince:** direct retrieval of the original X post was unavailable during preparation; its text was reviewed through indexed copies. The site retains the original post URL. It is evidence of a reported briefing, not a published attack. Recheck an accessible original or an attributable company statement before extending the claim.
- **Source [14], NSA advisory:** the document was read through a mirrored copy when direct retrieval from the original host was unavailable. The site links to the canonical NSA-hosted PDF. Confirm the original document and revision when using its guidance for a later update.
- **Source [16], NCSC briefing:** The Record supplies firsthand reporting of a named official's statements. Attribute the statements to the official and reporting; this is not an independently reproduced cryptanalytic result.
- **Source [22], Financial Times:** the December 4 audit could inspect indexed article text while direct reading was paywalled. Several claims rely on unnamed sources, and the underlying private evidence remains unavailable.
- **Source [23], IACR ePrint 2026/3020:** the archive records receipt on November 24 and a December 3 revision. The exact revision diff was not verified. Do not describe the entire result or formalization claim as first disclosed on December 3.
- **Sources [24] and [25], formalization documentation:** the review inspected published scope statements and visible hypotheses; it did not independently rebuild and audit the full proof developments. A platform badge or a checked reduction does not by itself verify a practical solver or its total running time.
- **Sources [27]–[31], afternoon additions:** consult the [version 1.2.0 change entry](CHANGELOG.md) and source index for provenance notes. Preserve the recorded distinction between publication, metadata, and addition dates, and between announced plans and completed changes.
- **Sources [34]–[36], scoped denial:** original X retrieval was unavailable; the recorded wording was reviewed indirectly, with Aaronson's comment as corroborating context. Source [36] is a December 4 comment on an older article. The metadata note for [35] concerns an edit, not a verified publication time; preserve the Eastern/UTC date distinction.
- **Source [38], Binance:** the original announcement was indexed but direct retrieval redirected to the general announcement page. A readable verified Binance official-account recap supplied the announcement detail. Retain both the canonical link and the access qualification; do not describe an announced measure as verified completion.
- **Source [39], joint laboratory statement:** retain the direct attribution and the distinction between the statement and independent validation. Do not fill undisclosed technical details with a forecast or a reported allegation from another source.
- **Source [41], published-method resource analysis:** the complete paper was read through its [Open Cryptology mirror](https://opencryptology.org/2026/3145.pdf). Apply its conclusions to the specified method, model, and cited version. Its reference is the November 23 LZR version; applicability to the December 3 revision [23] was not verified. Do not generalize it to every DLP algorithm or the private discovery.
- **Sources [42]–[45], OpenSSH:** distinguish upstream author dates from portable-import dates, development code from published release status, and an added option from a default-enabled feature. Record these dates separately rather than collapsing them into one release event.
- **Sources [46]–[47], OWASP:** the cheat sheet is implementation guidance. Its risk assumptions and cited reports do not independently verify an attack. PR [3122](https://github.com/OWASP/CheatSheetSeries/pull/3122) is a pull request, not an issue; its merge metadata and diff were inspected through GitHub's API despite the web reader's failure. Preserve the Eastern/UTC date distinction.
- **Sources [48]–[51], historical background:** preserved documents and contemporary analysis establish the policy record and hypotheses being discussed. Mirror access is recorded separately from authorship. Do not backdate a present attack allegation from historical similarities.
- **Sources [52]–[53], curve provenance:** preserve the limited scope of the computation and the authors' interpretations. A check of one reproduced seed is not a complete independent research replication. The original reports contain remaining provenance questions.
- **Source [54], certificate measurement:** retain the metric's stated population and time window. Later page-update dates do not establish an exact content diff.
- **Sources [55]–[56], social-media claims:** original X retrieval was unavailable; readable copies were used. Keep the outer post and quoted post distinct and retain the canonical links. The narrow Google-silence contradiction is documented against [08] and [17].
- **Source [08], industry statement:** the evening review corrects our signatory count to nine, including Meta. Do not label that correction a verified change by the publisher.
- **Current package comparison:** December 8 v1.7.0 compares with the retained December 7 morning v1.6.0 archive. It implements the approved overview and transition proposal. This assembly does not imply a new technical audit of every retained source or a live-host byte comparison.
- **Earlier package comparison:** December 7 morning v1.6.0 compares with approved December 6 evening v1.5.0, recovered from the original ZIP. No live byte comparison is implied.
- **Previous package comparison:** the December 6 evening edition, version 1.5.0, compares with the approved morning package, version 1.4.0. No live-host byte comparison is implied.
- **Package comparison:** the December 6 morning edition consolidates changes against the approved December 5 afternoon package, version 1.3.0. No intervening v1.3.1 package was delivered. Earlier comparisons remain documented in their release entries. Package comparison does not establish that the public host serves identical bytes.

Keep these access limitations in mind when revising the source record. A successful link check establishes availability, not authenticity, technical correctness, or continued relevance.

### December 7 source handling

Treat owner-supplied leads as research pointers, not independent evidence. Distinguish author-controlled records, organizer-hosted originals, indexed original text and third-party mirrors. Preserve attribution boundaries and do not equate copies with independent witnesses. Source [59] was transcript-assisted; [63] production leaderboard status is unresolved; [64] has displayed update metadata but no verified diff; [68] is reported compilation, not a full independent comparator run; [69] was previously recovered from a third-party mirror and inaccessible on recheck. Sources [70–73] preserve historical recommendations, distinct signature/key-agreement contexts and proof assumptions. Maintain the manual publication and external-only timeline rules.


### December 8 source handling

Sources [74–85] supply earlier roadmaps and scope for the approved transition comparison. Preserve their original publication dates; addition to this edition is not evidence of a newly announced plan. The source-28 publisher-footer observation is December 5 UTC, with the earlier December 4 observation retained and no verified content diff. The overview and tracker use the preceding December 8 source review; this assembly does not represent a fresh audit of all 85 sources.
