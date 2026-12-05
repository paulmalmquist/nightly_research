# November 11, 2026

Start with three inventory rows in a Power BI development report: they can reveal whether a consolidated “stock on hand” measure silently drops a bin that missed its latest count.

**1. Test a closing balance before consolidating its Power BI measure** · *Analytics / quick parity check*

Give one part two bins. On November 8, A holds 10 units and B holds 20. On November 9, only A reports, with 8. Summing every row gives **38**. Taking only the latest date gives **8**. Carrying each bin’s last observation forward gives **28**. SQLBI’s November 10, 2020 example explains why a last-date calculation can work on individual rows and fail at the total. [SQLBI, Semi-Additive Measures in DAX](https://www.sqlbi.com/articles/semi-additive-measures-in-dax/)

Try the three rows in a development copy of one inventory report. Ask the measure owner what a missing observation means and how long a reading stays valid. **Estimate: 30–45 minutes** with existing Power BI access. Success is a total and an “as of” label that express the agreed rule, including what readers see when B is stale.

**2. See whether BigQuery can distinguish two competing workloads** · *Platform engineering / read-only investigation*

BigQuery’s November 11 release lets Enterprise and Enterprise Plus customers route queries to reservations by the identity executing the job. That matters if interactive Dreamcatcher queries and scheduled transformations share capacity. The deciding detail is which identity BigQuery actually sees. [Google, BigQuery release notes](https://docs.cloud.google.com/bigquery/docs/release-notes#November_11_2026) · [Google, Manage workload assignments](https://docs.cloud.google.com/bigquery/docs/reservations-assignments)

With the platform owner, inspect one existing job from each workload in the same project. Record its executing identity, reservation and edition. **Estimate: 30 minutes** with access to job metadata, no new compute required. Success is knowing whether an identity-based assignment could separate these workloads. If both arrive under the same service account, this setting alone cannot distinguish them.

**3. Find the inspection label that two readers interpret differently** · *Manufacturing quality / workflow exercise*

Minitab’s undated worked example has inspectors rate the same specimens twice in random order. It distinguishes consistency with oneself, agreement between people and agreement with a known reference. That distinction is useful before charting a defect category or using it to train a classifier. [Minitab, Attribute agreement example](https://support.minitab.com/en-us/minitab/help-and-how-to/quality-and-process-improvement/measurement-system-analysis/how-to/attribute-agreement-analysis/attribute-agreement-analysis/before-you-start/example/)

Ask two willing reviewers to independently classify ten approved examples twice, shuffled and anonymized. Compare the exact label pairs behind disagreements. **Estimate: 45–60 minutes**, existing spreadsheet. Success is one clarified category boundary or evidence that the selected examples were unambiguous. Without a reference classification, report agreement only. Ten examples make this a wording pilot, too small to qualify inspectors.

**4. Make an ambiguous acronym return a choice** · *Knowledge retrieval / vocabulary experiment*

The W3C’s August 18, 2009 SKOS primer separates a concept from the preferred and alternative names people use for it. Try that idea in a spreadsheet for engineering search. “PM” could mean preventive maintenance or project manager. Expanding every occurrence to one phrase would silently choose a meaning for the reader. [W3C, SKOS Primer](https://www.w3.org/TR/2009/NOTE-skos-primer-20090818/)

Give each meaning its own ID, full name, alias and short description. Try three searches: “PM,” “PM interval,” and “PM assigned to project.” **Estimate: 45 minutes**, no graph service required. Success means the bare acronym offers both meanings and each longer phrase surfaces the intended one first. Verify real terminology with its owners before adding aliases to a catalog.

**5. Keep applied torque and inferred clamp load in separate fields** · *Aerospace manufacturing / data-model exercise*

NASA’s March 1, 1990 *Fastener Design Manual* explains how thread and bearing-surface friction affect the relationship between tightening torque and bolt preload. This matters for manufacturing analytics because a tool’s torque reading can look just as authoritative in a table as a directly measured force. [NASA, Fastener Design Manual](https://ntrs.nasa.gov/api/citations/19900009424/downloads/19900009424.pdf)

Sketch two synthetic installation records with identical torque and different lubrication conditions. Identify which values the tool measured, which came from the procedure, and which would require a model or an independent measurement. **Estimate: one hour** with a mechanical engineer and a spreadsheet. Success is that a reader can retrieve both torque readings while correctly reporting that measured preload is unavailable. This exercise concerns record design only.

**6. Let the SOS arrive before the audience sees its source** · *Creative production / editing experiment*

For the opening of *Space Dragon*, try a J-cut: audio from the incoming shot starts while the previous image is still on screen. Adobe’s August 22, 2025 guide illustrates the technique. It gives you a cheap way to decide when the family first senses something unusual, before committing to animation. [Adobe, Create J and L cuts](https://helpx.adobe.com/premiere/desktop/edit-projects/trim-clips/perform-j-cuts-and-l-cuts.html)

Use two stills and a short original distress signal. Cut one version with sound and picture arriving together and a second with the signal leading by half a second. **Estimate: 20–30 minutes** in any editor with separate audio and picture tracks. Ask a viewer when they noticed trouble and what they expected to see next. Keep the lead only if it creates the intended anticipation. 

**Diversity and coverage.** I reviewed proposal content in all 24 dated briefs found across both filename families for October 12–November 10, plus the Power BI consolidation brief. November 1–6 were unavailable, so novelty in that interval is unverified. The six picks span analytics, platform engineering, quality, retrieval, manufacturing data and editing. BigQuery routing is today’s release. The other five apply established methods. No internal configuration or experiment was verified.

## Source ledger

1. [SQLBI, Semi-Additive Measures in DAX](https://www.sqlbi.com/articles/semi-additive-measures-in-dax/). First published March 31, 2019, updated November 10, 2020. Read the authors’ worked balance example.
2. [Google, BigQuery release notes](https://docs.cloud.google.com/bigquery/docs/release-notes#November_11_2026). November 11, 2026. Read GA announcement and edition restrictions.
3. [Google, Manage workload assignments](https://docs.cloud.google.com/bigquery/docs/reservations-assignments). Living documentation checked November 11, 2026. Read assignment matching and principal formats.
4. [Minitab, Attribute agreement example](https://support.minitab.com/en-us/minitab/help-and-how-to/quality-and-process-improvement/measurement-system-analysis/how-to/attribute-agreement-analysis/attribute-agreement-analysis/before-you-start/example/). Undated. Read printed-fabric example and within/between/reference comparisons.
5. [W3C, SKOS Primer](https://www.w3.org/TR/2009/NOTE-skos-primer-20090818/). August 18, 2009. Read lexical-label and acronym sections.
6. [NASA, Fastener Design Manual](https://ntrs.nasa.gov/api/citations/19900009424/downloads/19900009424.pdf). March 1, 1990. Read torque, friction and lubrication passages and table assumptions.
7. [Adobe, Create J and L cuts](https://helpx.adobe.com/premiere/desktop/edit-projects/trim-clips/perform-j-cuts-and-l-cuts.html). Updated August 22, 2025. Read split-edit guidance.

## Selection and deduplication

The window contained 23 new-format briefs and one legacy brief. Yesterday’s lead was a production cost estimate. The lead today supplies an explicit missing-bin case for the existing semantic-model migration. Six selected from 13 candidates. The other seven considered were BigQuery project caps (same reservation owner and decision as identity routing), job comparison (overlaps the warehouse diagnostics already covered), Zstd functions (no demonstrated payload bottleneck), Grafana interactive filters (November 9 repeat), another graph-measure demo (November 10 repeat), DuckDB migration (no verified need for a version change), and numeric gauge repeatability (October 15 repeat). The rating exercise was retained specifically for categorical disagreements and reviewer agreement against a reference.

| Stable ID | Category / type | Intended user and problem | Inputs and mechanism | Outcome | Sources | Prior relationship |
|---|---|---|---|---|---|---|
| NRS-20261111-SNAPSHOT-BALANCE | Analytics / parity check | BI owner consolidating stock balances | Sparse bin snapshots, per-bin as-of rule | Correct grand total and stale-data semantics | 1 | Nov 10 concerned a join multiplying fact rows. Here an absent observation changes the total even in one table. |
| NRS-20261111-RESERVATION-IDENTITY | Platform / investigation | Platform owner separating interactive and batch capacity | Inspect principals on historical jobs and match assignment conditions | Decide routing feasibility before configuration | 2–3 | New Nov 11 capability, distinct from Oct 22 Cloud Run spend limits. |
| NRS-20261111-LABEL-AGREEMENT | Quality / workflow | Quality reviewer resolving ambiguous category definitions | Blinded repeated categorical ratings on same examples | Identify specific category confusion | 4 | Oct 15 addressed numeric gauge variation and Nov 7 detection versus ground truth. |
| NRS-20261111-ACRONYM-CHOICE | Retrieval / vocabulary experiment | Catalog reader encountering overloaded short form | Map one alias to two concept IDs and compare contextual queries | Ambiguity visible, contextual queries resolve | 5 | Oct 12 resolved entity identities; this deliberately preserves two concepts. Oct 14 concerned literal part IDs. |
| NRS-20261111-TORQUE-PRELOAD | Manufacturing / data modeling | Assembly analyst distinguishing measured and inferred properties | Two observations, lubrication metadata and measurement provenance | Explicit unknown clamp load | 6 | Oct 16 concerned units; Nov 7 concerned inspection detection. The issue here is conditional physical inference. |
| NRS-20261111-SOS-PRELAP | Creative / editing experiment | Composer choosing timing of a story reveal | Two stills and a sound, vary audio edit point | Viewer anticipates incoming event | 7 | Nov 7 preserved musical phase at a gameplay transition. Here the cue precedes a visual reveal. |
