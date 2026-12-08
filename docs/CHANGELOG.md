# pwnedby.ai change history

This record distinguishes changes to the briefing from changes made by source publishers. Source numbers refer to the stable IDs in `public/sources.json` and the website's source list. The current package's deployable source is `public/`; a `dist/` directory, if present, is a temporary preview copy. Earlier entries preserve the assessments and terminology used at the time; later corrections appear in the newer release entry.

## 1.7.0 — December 8, 2026 · Overview and transition plans

**Comparison baseline:** retained December 7 morning v1.6.0 archive. This release implements the owner-approved overview and transition proposal, informed by the preceding December 8 source review. Publication remains a manual upload.

### Reader-facing changes

- Add a short **Start here** introduction beneath the hero, followed by three brief quotations with original-source links, dates and scope explanations.
- Add a separate **Transition plans** section with eight core company/government comparisons, three expandable regional schedules and eight upcoming operational milestones.
- Keep the latest relevant earlier commitment alongside the December response. Separate an organization's own delivery target from guidance for other organizations, and separate availability, policy enforcement and completion milestones.
- Retain Microsoft's older 2033 target and June 2026 move to 2029 in an expandable history, without attributing that acceleration to the December disclosures.
- Move edition and source-change accounting below the main briefing. Preserve all 19 external events, all 35 evidence-ledger claims and every earlier HTML ID.
- Add responsive organization cards, links between announcement and implementation dates, and downloadable `transitions.json`. No new runtime dependencies or external assets are required.

### Source records

Twelve records are added as [74–85], bringing the index to **85**. All 73 prior source IDs, canonical URLs and titles are retained. Fourteen reused proposal sources have December 8 content-review dates. No substantive reassessment is claimed by this assembly.

| ID | Source | Role |
| --- | --- | --- |
| [74] | [Cloudflare’s earlier 2029 full-PQC target](https://blog.cloudflare.com/post-quantum-roadmap/) | Pre-December baseline includes authentication and the full product suite. |
| [75] | [Google sets a 2029 PQC migration target](https://blog.google/innovation-and-ai/technology/safety-security/cryptography-migration-timeline/) | Establishes that Google’s accelerated 2029 target predates the December disclosures. |
| [76] | [Google Cloud’s detailed PQC roadmap and scope](https://cloud.google.com/blog/products/identity-security/pqc-in-plaintext-google-clouds-post-quantum-cryptography-roadmap) | Separates confidentiality, authentication, key management and hardware milestones; some physical components may extend beyond 2029. |
| [77] | [Google reiterates 2029 and accelerates parts of its migration](https://cloud.google.com/blog/products/identity-security/moving-to-post-quantum-cryptography-how-enterprises-can-prepare-now) | December response refers back to the already-announced 2029 target while accelerating portions of the work. |
| [78] | [Microsoft’s earlier 2033 transition target](https://www.microsoft.com/en-us/security/blog/2025/08/20/quantum-safe-security-progress-towards-next-generation-cryptography/) | Historical roadmap aimed at completion by 2033, with early adoption by 2029. |
| [79] | [Microsoft brings its Quantum Safe Program target to 2029](https://www.microsoft.com/en-us/security/blog/2026/06/30/microsoft-advances-quantum-safe-security-as-the-risk-timeline-shifts/) | Documents a pre-December acceleration of the products-and-services transition goal. |
| [80] | [NSA’s pre-December commercial NSS requirements](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/article/4615285/nsa-announces-post-quantum-cryptography-measures-to-safeguard-national-security/) | New commercial National Security Systems must support quantum-resistant algorithms from 2027; incapable legacy systems phased out by 2030. |
| [81] | [NIST IR 8547 final publication record](https://csrc.nist.gov/pubs/ir/8547/final) | Confirms the final October 2026 report and distinguishes it from the November 2024 draft. |
| [82] | [NIST IR 8547: Transition to Post-Quantum Cryptography Standards](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf) | Records general deprecation after 2030 and disallowance after 2035, plus earlier federal high-value and high-impact key-establishment and signature requirements. |
| [83] | [NCSC’s original 2028, 2031 and 2035 migration milestones](https://www.ncsc.gov.uk/guidance/pqc-migration-timelines) | Establishes planning, highest-priority activity and full-migration milestones before the December response. |
| [84] | [EU coordinated PQC migration roadmap](https://digital-strategy.ec.europa.eu/en/policies/post-quantum-cryptography) | Member States should begin transition by end-2026 and migrate high-risk uses by end-2030. |
| [85] | [Canada’s federal PQC migration requirements](https://www.canada.ca/en/government/system/digital-government/policies-standards/spin/migrating-government-canada-post-quantum-cryptography.html) | Applicable government organizations begin transition by April 1, 2028; high-priority systems complete by end-2031 and remaining systems by end-2035. |

### Publisher metadata and retained assessments

Source [28], the GTS roadmap, displayed a December 5 UTC last-updated footer during the December 8 review. Its earlier December 4 metadata observation is preserved. No exact publisher content diff is established; this is not recorded as a changed substantive claim.

The central technical assessment, prior scoped contradiction and denial, and earlier source-access qualifications remain in place. An organization's revised timetable is evidence of its response, not independent verification of an attack's mechanism or cost. This package does not claim a fresh technical reassessment of every retained source.

### Delivery and validation

The release is a complete static package for manual upload of the contents of `public/`, including all three JSON files. See [VALIDATION.md](VALIDATION.md) for the checks actually performed on this assembly and their limits. Earlier validation and access notes below describe their respective releases. Package assembly does not upload to or configure the live host.

## 1.6.0 — December 7, 2026 · Morning

**Comparison baseline:** approved December 6 evening v1.5.0 archive. Owner approved the morning report; manual publication only.

### New source records

16 additions, 3 reassessments ([14], [39], [57]), 54 retained; total 73. Five new ledger claims (35 total) and three dated external events (19 total).

| ID | Source | Role |
| --- | --- | --- |
| [58] | [Reuters investigation](https://www.reuters.com/world/us-nsa-weighing-restrictions-ai-powered-cryptography-work-2026-12-06/) | See the attributed reporting section. |
| [59] | [Sam Altman on Why The Future is Getting Harder to Predict](https://www.youtube.com/watch?v=oXqDllZfe5g) | Executive perspective on research and disclosure coordination. |
| [60] | [Acting now on post-quantum cryptography](https://www.cyber.gov.au/blog/acting-now-on-post-quantum-cryptography) | AI is an additional migration driver; start with critical systems. |
| [61] | [Planning for post-quantum cryptography](https://www.cyber.gov.au/publication/planning-for-post-quantum-cryptography) | Historical comparison: refined plan in 2026, commence by end-2028, complete by end-2030. |
| [62] | [Preparing for Post-Quantum Cryptography](https://www.ncsc.govt.nz/news/preparing-for-post-quantum-cryptography/) | Continued preparation; no urgent-action advice at that stage. |
| [63] | [ECDLP Live challenge infrastructure](https://github.com/grittygrease/ecdlp.live) | Public-randomness challenge generation and signature verification. |
| [64] | [The security of 2048-bit RSA keys](https://littlemaninmyhead.wordpress.com/2026/12/06/the-security-of-2048-bit-rsa-keys/) | Historical NSS policy interpretation only; the broader speculative conclusions are not adopted. |
| [65] | [SP 800-131A Revision 3 Initial Public Draft](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-131Ar3.ipd.pdf) | Proposed transition for 112-bit-strength RSA signature generation after 2030; verification treated separately. |
| [66] | [Mozilla Root Store Policy](https://www.mozilla.org/en-US/about/governance/policies/security-group/certs/policy/) | RSA modulus minimum of 2048 bits, subject to other requirements. |
| [67] | [Resolution of singularities: anonymous Lean development](https://www.math.ias.edu/~bhatt/resolutions/) | Hosts report compilation; accompanying explanatory PDFs explicitly attributed to an LLM. |
| [68] | [Independent resolution theorem verification](https://github.com/CBirkbeck/resolutionOfSingularities) | Maintainer reports compiling a direct connection to the positive-characteristic Formal Conjectures result. |
| [69] | [Bernstein on longstanding hybrid advice](https://x.com/hashbreaker/status/2129549613887545415) | Previously recovered public mirror states that faster ECC attacks were already considered in his advice. |
| [70] | [PQCrypto 2016 hybrid signature examples](https://pqcrypto2016.jp/data/Bernstein-slides-djb-20160224-4x3.pdf) | Ed25519+SPHINCS-256 is a documented historical example. |
| [71] | [Bernstein on SSH signatures](https://mailarchive.ietf.org/arch/msg/ssh/Y53j0uQOK6a7a-79OxFrHcIwPWo/) | Context-specific preference for Ed25519 with SLH-DSA-SHAKE-256f. |
| [72] | [Bernstein on hybrid TLS key agreement](https://mailarchive.ietf.org/arch/msg/tls/uo424jFayyVCYHYEqMW8NgCpSzY/) | X25519/X448 hybrid considerations and implementation maturity. |
| [73] | [s2n-bignum proof assumptions](https://github.com/awslabs/s2n-bignum/blob/main/SOUNDNESS.md) | Machine-code proof soundness and assumptions. |

### Assessment and source changes

- Add two national guidance statements with distinct urgency and scope.
- Add reporting and firsthand executive context; specific proposed rules not confirmed.
- NSS history, draft transition proposal and browser policy do not establish new factoring.
- Add challenge monitoring with signature, scalar and resource distinctions.
- Add reported direct theorem connection; full comparator and relevance unresolved.
- Add longstanding hybrid recommendations and implementation limits.
- Core assessment unchanged. No new technical refutation or publisher retraction; prior precise contradiction and denial retained. No verified publisher diff; source [64] displays December 7 update metadata only.
- Source provenance distinguishes original documents, conference-hosted records, transcript-assisted review and earlier independently retrieved third-party mirrors. The satire candidate is excluded; the previously circulating private attack-cost scenarios remain excluded.
- External timeline adds ASD (Dec. 3), New Zealand NCSC (Dec. 4) and Reuters/interview (Dec. 6); no site-edit event, undated monitoring launch or unrelated mathematics event added.

### Verification limitations

- Live site endpoints were inaccessible in the research review; approved v1.5.0 package recovered for assembly.
- Reuters underlying informants not independently authenticated; interview transcript-assisted rather than independently listened to.
- ECDLP production leaderboard status not established.
- RSA article update metadata visible; exact diff unverified.
- IAS full verification build not independently executed; exact commit timestamp unavailable.
- Bernstein third-party social-post mirror previously retrieved, inaccessible on recheck.
- OpenSSH development commit feed stale; no assurance of complete current coverage.

Assembly uses the approved research report; it is not a new independent source verification run.

## 1.5.0 — December 6, 2026 · Evening

**Research review date:** December 6, 2026 (Eastern). **Comparison baseline:** approved December 6 morning package, version 1.4.0. Publication remains the owner's manual upload.

### New sources in the briefing

Ten additions expand the index from 47 to 57. Sources [08], [17], and [39] are reassessed; the remaining 44 existing entries are retained. The ledger adds five entries for a total of 30. Older publications retain their original dates.

| ID | Source | Role in the update |
| --- | --- | --- |
| [48] | [CNSS Advisory Memo 02-15](https://cryptome.org/2015/08/CNSS_Advisory_Memo_02-15.pdf) | Historical policy document. |
| [49] | [CNSA and quantum-computing FAQ](https://cryptome.org/2016/01/CNSA-Suite-and-Quantum-Computing-FAQ.pdf) | Historical scope and rationale. |
| [50] | [Koblitz and Menezes, ePrint 2015/1018](https://eprint.iacr.org/2015/1018) | Contemporary hypothesis analysis. |
| [51] | [Matthew Green's October 2015 discussion](https://blog.cryptographyengineering.com/2015/10/22/a-riddle-wrapped-in-curve/) | Attributed expert interpretation. |
| [52] | [Anthropic's curve-origin report](https://www.anthropic.com/research/ecdsa-curve-origins) | Parameter-provenance research. |
| [53] | [Valsorda's bounty and reproduction account](https://words.filippo.io/seeds-solved/) | Corroborating computation. |
| [54] | [Certificate Transparency analysis](https://ctlogs.dev/blog/post-quantum-tls-certificates) | Measurement scope. |
| [55] | [Aakash Gupta's post](https://x.com/aakashgupta/status/2129513177012654239) | Claims audited. |
| [56] | [Quoted post](https://x.com/dummerspast39/status/2129280006518149286) | Separate claim audit. |
| [57] | [Axios](https://www.axios.com/2026/12/06/ai-encryption-nsa-slow-down-models) | |

### Changed assessments and presentation

- Add historical context without turning similarity between policy choices into evidence that the same secret attack was known earlier.
- Keep national-security-system policy distinct from a universal internet prohibition. Keep contemporary speculation attributable to its authors.
- Explain public-parameter provenance separately from private-key generation and general curve security. Preserve the difference between reproducible computations and inferred historical intent.
- Give the certificate statistic its measurement population and reporting period. Do not translate an issuance/chain metric into a percentage of websites, users, or internet traffic.
- Audit the social-media post and its quoted material separately. They are sources of claims to check, not additional independent attack confirmations.
- Correct source [08]'s description from eight companies to nine, including Meta. This corrects our count; no publisher edit was established.
- Reassess sources [17] and [39] in the expanded record while preserving their original publication identities and technical limits.
- Add three external events to the timeline for a total of 16. Retain all earlier release history and source IDs. The site-update milestones remain outside the story timeline.

### Date and access qualifications

Historical documents [48]–[49] were read through preserved copies; [50] also has an [author-hosted copy](https://www.math.uwaterloo.ca/~ajmeneze/publications/pqc.pdf). They establish what those documents said, not a presently disclosed attack.

For [52]–[53], distinguish the publication and bounty dates, reported discovery speed, and reproducible parameter computation. The small reconstruction check does not independently verify the complete research process or security interpretation.

Source [54] carries a December 3 publication date and later update metadata; the exact revision changes were not established. Its addition to this edition does not date every displayed claim to the evening review.

Sources [55]–[56] retain their original X links and separate access notes for the readable copies used. A quotation and the surrounding post must not be assigned the same authorship or evidentiary status.

### Contradicted claims, refutations, and retractions

**The specific claim that Google had been silent is contradicted by its public participation and announcement [08], [17].** This is a correction of that claim, not a refutation of an entire post, a mathematical result, or the central discovery assessment.

No technical research refutation or publisher retraction was established in this review. Earlier attributed denials remain separately recorded.

### Delivery and verification limits

The complete package is prepared for manual upload and compared with the approved v1.4.0 files. The release delivery reports the checks actually performed on the finished package; earlier validation records remain historical. The update does not independently verify private attacks, historical agency knowledge, or the deployed host's contents.

## 1.4.0 — December 6, 2026 · Morning

**Research review date:** December 6, 2026 (Eastern). **Comparison baseline:** approved December 5 afternoon package, version 1.3.0. This is a consolidated release; no v1.3.1 package was delivered. Publication remains the owner's manual upload.

### New sources in the briefing

Eight additions expand the index from 39 to 47. Sources [23] and [27] are reassessed; the remaining 37 existing entries are retained. The ledger adds four entries for a total of 25. These are briefing changes, not new publication dates.

| ID | Source | Role in the update |
| --- | --- | --- |
| [40] | [ANSSI advisory](https://cyber.gouv.fr/actualites/avis-de-lanssi-sur-avancees-permises-par-lia-et-leur-impact-sur-la-cryptographie/) | National guidance. |
| [41] | [Saroha, ePrint 2026/3145](https://eprint.iacr.org/2026/3145) | Specified-method resource analysis. |
| [42] | [OpenSSH commit 5b63da2](https://github.com/openssh/openssh-portable/commit/5b63da24d393ec5f08ec4371e09b692fc86587a8) | Development record. |
| [43] | [OpenSSH commit 310181f](https://github.com/openssh/openssh-portable/commit/310181f85313f5c12ce7feb506fba3bd6d4880ee) | Development record. |
| [44] | [OpenSSH commit fc6f265](https://github.com/openssh/openssh-portable/commit/fc6f265302adcbf88c5b4273e9cc9f4e5f81ab94) | Development record. |
| [45] | [OpenSSH release notes](https://www.openssh.org/releasenotes.html) | Published-release boundary. |
| [46] | [OWASP PQC Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Post_Quantum_Cryptography_Cheat_Sheet.html) | Published implementation guidance. |
| [47] | [OWASP pull request 3122](https://github.com/OWASP/CheatSheetSeries/pull/3122) | Verified merge and change provenance. |

### Changed assessments and presentation

- Add a dedicated published-research section for the identified public method and its resource model. Preserve the distinction between that analysis, other possible algorithms, and the private discovery.
- Reassess source [23] in the light of the documented analysis and its version limits. Reassess source [27] as a report reused by later guidance, without upgrading that reuse to independent attack verification.
- Keep development changes, published release status, and operational advice separate. An added composite option is not automatically a default-enabled feature or a shipped portable release.
- Remove three site-only events from the story timeline: the initial briefing publication, the December 4 morning audit, and the December 4 afternoon update. Retain their editorial history here and in `updates.json`.
- Remove the metadata-only DLP revision row from the story timeline while retaining its source-history record. Rephrase the December 5 laboratory row as an external publication, and date added story events by their external occurrence.
- Preserve the central account, prior scope qualifications, source IDs, and all earlier release history. Unsupported cost scenarios remain excluded; documented resource analysis is retained with its model and applicability limits.

### Date, version, and access qualifications

Source [40] is dated December 4. For source [41], receipt and approval are different dates; its cited LZR version and the unverified later-revision scope are recorded separately. The full paper was read through a mirror.

OpenSSH authoring, portable import, and published-release dates are distinct records. The current release boundary is preserved; development imports do not establish a new published version.

OWASP PR [47] was merged on **December 4 at 11:05 p.m. Eastern** (**December 5 at 04:05:03 UTC**). GitHub metadata and the diff were verified despite failed web-reader access. This is merge provenance, not independent cryptanalytic confirmation. Consult the source index for complete timestamps and access details.

### Refuted or retracted sources

**No technical refutation or publisher retraction was established in this review.** A bound on a specified method does not refute every possible attack; a policy assumption does not verify its underlying allegation. The existing scoped-denial record remains separate.

### Delivery and verification limits

The complete package is prepared for manual upload and compared with the approved v1.3.0 files. The release delivery reports validation of the finished package; prior validation records remain historical. Neither the private capability nor the deployed host's contents are independently verified by this package update.

## 1.3.0 — December 5, 2026 · Afternoon

**Research review date:** December 5, 2026 (Eastern). **Comparison baseline:** approved December 4 afternoon package, version 1.2.0. Publication remains the owner's manual upload.

### New sources in the briefing

Eight additions expand the source index from 31 to 39. Addition dates do not replace publication dates or establish when an edited passage first appeared.

| ID | Source | Role in the update |
| --- | --- | --- |
| [32] | [Microsoft Edge Team](https://blogs.windows.com/msedgedev/2026/12/04/post-quantum-certificate-changes-coming-to-microsoft-edge/) | Expanded browser/runtime policy scope. |
| [33] | [Singapore Cyber Security Agency](https://www.csa.gov.sg/alerts-and-advisories/advisories/ad-2026-020/) | National guidance and scope qualification. |
| [34] | [Dan Roberts](https://x.com/danintheory/status/2128996152158904401) | Reported denial of a specific allegation. |
| [35] | [Mark Chen](https://x.com/markchen90/status/2129032404861907422) | Further attributed denial. |
| [36] | [Scott Aaronson, comment 122](https://scottaaronson.blog/?p=10430) | Corroborating context for the denial. |
| [37] | [Cloud Security Alliance](https://cloudsecurityalliance.org/accelerating-pqc) | Industry implementation guidance. |
| [38] | [Binance](https://www.binance.com/en/support/announcement/detail/b22b2ee7892c40daa7033f7c9298955a) | Announced operational response and funding. |
| [39] | [Joint OpenAI and Anthropic statement](https://openai.com/index/joint-statement-recent-advances-cryptography/) | Direct laboratory attribution. |

### Changed assessments and presentation

- Lead with source [39], which strengthens the attribution behind the central assessment. Distinguish that public statement from independent technical validation and retain uncertainty about undisclosed details.
- Expand the policy and implementation record without treating operational responses as independent attack reproductions.
- Classify the P = BQP denial narrowly. It concerns one alleged explanation and does not refute the central discovery assessment.
- Preserve the user's editorial selection rules and the complete prior release history. No speculative attack-cost scenario is introduced.
- Use a date-free current sharing image and retain earlier image assets.
- Change the approved monitor schedule to 9 a.m. and 5 p.m. America/New_York; retain material-development-only notifications and manual publication.

### Publication metadata and access qualifications

Sources [32], [33], and [37] are dated December 4; [38] and [39] are dated December 5. Source [36] is a December 4 comment on a December 2 article. Source [35]'s recorded edit metadata crosses a UTC date boundary while remaining December 4 Eastern; it does not establish the original publication time. Consult the source index for exact metadata and review dates.

Original X posts [34]–[35] could not be directly retrieved. Their wording was reviewed through indirect copies and contextual corroboration. The Binance original was indexed; its readable official-account recap supplied detail. These access limits remain visible in the source record.

### Denied, refuted, and retracted claims

**An attributed denial is recorded; no technical refutation or publisher retraction was established in this review.** The denied allegation and the central discovery assessment have different scopes. Future refutations must identify the precise claim and counterevidence; retractions require a withdrawal notice.

### Delivery and verification limits

The complete package is prepared for manual upload and compared with the approved v1.2.0 files. Private technical evidence remains unavailable. The release delivery reports validation of the finished package; earlier release checks remain historical. This update does not verify the deployed host's contents.

## 1.2.0 — December 4, 2026 · Afternoon

**Research review date:** December 4, 2026 (Eastern). **Comparison baseline:** approved morning package, version 1.1.0. Publication remains the owner's manual upload.

### New sources in the briefing

Five primary sources expand the index from 26 to 31. Each original publication is dated December 3. These are additions since the morning package, not a claim that all were published afterward.

| ID | Source | Role in the update |
| --- | --- | --- |
| [27] | [Schneier's post and addendum](https://www.schneier.com/blog/archives/2026/12/nsa-urging-transition-to-post-quantum-cryptography.html) | Specific P-256 allegation. |
| [28] | [Google Trust Services roadmap](https://developers.google.com/public-key-infrastructure/updates/december2026-issuing-ca-defaults) | Issuing-intermediate changes and migration plans. |
| [29] | [Google Trust Services status notice](https://status.pki.goog/incidents/VSQyEJ7pzBoGYGBAkbUG) | Complementary certificate-chain migration notice. |
| [30] | [Let's Encrypt's algorithm plans](https://letsencrypt.org/2026/12/03/crypto-algorithms.html) | CA response and conditional deployment targets. |
| [31] | [Nine Bitcoin developers' joint statement](https://delvingbitcoin.org/t/joint-statement-on-post-quantum-signature-prioritization/3166) | Individual signers' migration response, not independent attack confirmation. |

### Changed site assessments and presentation

- Refine evidence categories for specificity, attribution, and practical consequences. An on-record report does not by itself verify the underlying claim.
- Add operational plans with their scopes and announcement status intact. A target date is not evidence of completed deployment or a deadline until which an algorithm is guaranteed safe.
- Reframe the discussion of competing interpretations. Joyce [21] offers a materially different characterization; the FT's RSA reporting [22] constrains alleged scope. Neither is treated as a refutation of the central discovery assessment.
- Apply the agreed editorial threshold: exclude unsupported cost scenarios and reporting or disclosure complaints. Preserve documented research estimates and substantive disconfirming evidence.
- Preserve the morning's research and policy findings, stable source IDs [1]–[26], and historical update entries.

### Publisher metadata and source changes

Source [27]'s addendum is undated. Source [28]'s December 4 update footer has no verified content diff. Preserve these metadata limits separately from our reassessments; do not infer a substantive publisher correction from a timestamp alone.

### Refuted or retracted sources

**None established in the afternoon source checks.** The tighter distinction between contrary evidence and scope qualifications corrects the briefing's framing; it is not a technical refutation or a publisher withdrawal. A future refutation must identify a precise claim and counterevidence, and a future retraction must cite the withdrawal notice.

### Delivery and verification limits

The package is prepared for manual upload. The comparison is against retained, approved morning files, not a verified copy of the live host. Private technical evidence remains unavailable. The release delivery reports the checks actually performed on the finished package; older validation statements describe their own releases.

## 1.1.0 — December 4, 2026 · Morning

**Research review date:** December 4, 2026. **Previous snapshot:** December 3, 2026.

### New sources in the briefing

These 11 sources expand the index from 15 to 26. “Added” means included in this release; it does not imply first publication on December 4.

| ID | Source | Role in the update |
| --- | --- | --- |
| [16] | [The Record: NCSC briefing](https://therecord.media/uk-cryptography-cyber-encryption) | Separates the private discovery from published lattice research. |
| [17] | [Google: Keeping HTTPS Connections Safe in Chrome](https://blog.google/security/keeping-https-connections-safe-in-chrome/) | Specific announced CA-key trust policy. |
| [18] | [Mozilla: Accelerating our post-quantum transition](https://blog.mozilla.org/en/mozilla/post-quantum-transition/) | Attributed assessment and interim browser measures. |
| [19] | [NIST's December 3 statement](https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security) | PQC assessment and forthcoming schedule revision. |
| [20] | [Cloudflare: Project Quantum Leap](https://blog.cloudflare.com/project-quantum-leap/) | Accelerated implementation target. |
| [21] | [Rob Joyce's LinkedIn post](https://www.linkedin.com/feed/update/urn:li:activity:7534248930247737345/) | Contrary expert assessment. |
| [22] | [Financial Times: disclosures behind the warning](https://www.ft.com/content/319cf763-44ce-4597-bfd6-518d73038f39) | Attributed reporting using unnamed sources. |
| [23] | [Liu, Zhang and Ren: IACR ePrint 2026/3020](https://eprint.iacr.org/2026/3020) | Revised theoretical discrete-logarithm preprint. |
| [24] | [Prove2Me formalization page](https://prove2.me/missions/A_Deterministic_Subexponential-time_Algorithm_for_the_Discrete_Logarithm_Problem) | Visible premise and verification-scope caveats. |
| [25] | [Bochum project's Lean README](https://github.com/bochum-crypto/subexponential-ecdl/blob/main/lean/README.md) | Explicit formalization limits. |
| [26] | [NCSC: Cryptographic agility](https://www.ncsc.gov.uk/blogs/cryptographic-agility-part-of-your-pqc-migration) | Additional migration guidance. |

### Changed site assessments

| Previous formulation or gap | Updated treatment |
| --- | --- |
| Public/private relationship unresolved | Attribute the distinction to the NCSC briefing [16]. |
| Computational requirements unclassified | Add Mozilla's characterization and its lack of technical disclosure [18]. |
| Smaller-curve concern based largely on interpretation | Add P-256-specific policy evidence without generalizing to all ECC [17]. |
| Guidance centered on the UK timetable | Add separate policy announcements, preserving their scopes and status [17]–[20]. |
| Limited contrary and follow-on research context | Add Joyce's assessment [21], the revised preprint [23], and formalization limits [24]–[25]. |

### Corrections to the research alert, not to the original website

- Narrow “no public attack algorithm” to the lack of an identified, independently validated public method for the private capability at practical deployed parameters.
- Omit the alert's percentage-width confidence bars; they were uncalibrated and did not appear on the original site.
- Preserve the existing qualifications around Mozilla's working assumption and Chrome's CA-key scope.

### Confirmed source revision

**Source [23]** records receipt on **November 24, 2026** and its latest revision on **December 3, 2026**. The exact version diff was not verified; no particular theorem or formalization change is assigned to that revision.

For other sources, changed notes record our reassessment or addition, not a verified publisher edit. Exhaustive publication histories were not established.

### Retained findings

The CIRG practical-cost assessment and PQC migration recommendation remain. The `2^1000` unit was already correct on the site. A practical production-scale break remains unestablished in the reviewed material. Source IDs [1]–[15] remain stable.

### Refuted or retracted sources

**None established in this audit.** This is a bounded finding about the reviewed evidence, not an assertion that every source is correct.

The old relationship wording is **superseded**; Joyce's view is **contrary**; a practical RSA/ECC break is **unverified**. None is a refuted or retracted research source. Future refutations must identify the precise claim and counterevidence; future retractions must link to the withdrawal notice.

### Delivery and verification limits

Static files are supplied for manual upload. Comparison used the retained December 3 package because the live site was unavailable to the reader. FT access was through indexed text; private evidence remains unavailable; complete proof developments were not independently rebuilt. The delivery message reports current package checks. See [MAINTENANCE.md](MAINTENANCE.md) for access details.

## 1.0.0 — December 3, 2026

Initial static briefing with 15 sources, a dated assessment, evidence ledger, historical timeline, technical caveats, and manual-upload documentation. It separated attributable statements, editorial assessments, and unverified claims, while distinguishing published lattice research from insufficiently described government disclosures.
